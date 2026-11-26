/*
 * DCMA-14 Schedule Health Check – core engine
 * Runs entirely in the browser (or Node for tests). No data leaves the device.
 * Supports: Primavera P6 XER, Microsoft Project XML (MSPDI).
 * (c) Dincer Kose – free to use.
 */
(function (root) {
  'use strict';

  const HIGH_DAYS = 44;
  const HARD = new Set(['MSO', 'MFO', 'SNLT', 'FNLT', 'MANDSTART', 'MANDFIN']);

  /* ---------- helpers ---------- */
  function parseP6Date(s) {
    if (!s) return null;
    const m = /^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/.exec(s.trim());
    if (!m) return null;
    return new Date(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0));
  }
  function dayKey(d) { return d ? d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate() : null; }
  function num(v, def) { const n = parseFloat(v); return Number.isFinite(n) ? n : def; }
  // Mon–Fri working days between two dates (signed). Approximation used where no calendar engine is available.
  function weekdaysBetween(a, b) {
    if (!a || !b) return null;
    let sign = 1, s = new Date(a.getFullYear(), a.getMonth(), a.getDate()), e = new Date(b.getFullYear(), b.getMonth(), b.getDate());
    if (e < s) { sign = -1; [s, e] = [e, s]; }
    let n = 0;
    for (let d = new Date(s); d < e; d.setDate(d.getDate() + 1)) { const w = d.getDay(); if (w !== 0 && w !== 6) n++; }
    return sign * n;
  }

  /* ---------- XER ---------- */
  function parseXERTables(text) {
    const tables = {};
    let cur = null, fields = null;
    const lines = text.split(/\r?\n/);
    for (const line of lines) {
      if (!line) continue;
      const parts = line.split('\t');
      const tag = parts[0];
      if (tag === '%T') { cur = parts[1]; tables[cur] = []; fields = null; }
      else if (tag === '%F') { fields = parts.slice(1); }
      else if (tag === '%R' && cur && fields) {
        const row = {};
        for (let i = 0; i < fields.length; i++) row[fields[i]] = parts[i + 1] !== undefined ? parts[i + 1] : '';
        tables[cur].push(row);
      }
    }
    return tables;
  }

  const P6_CSTR = {
    CS_MSO: 'MSO', CS_MEO: 'MFO', CS_MSOB: 'SNLT', CS_MEOB: 'FNLT', CS_MANDSTART: 'MANDSTART', CS_MANDFIN: 'MANDFIN',
    CS_MSOA: 'SNET', CS_MEOA: 'FNET', CS_ALAP: 'ALAP'
  };
  const P6_REL = { PR_FS: 'FS', PR_SS: 'SS', PR_FF: 'FF', PR_SF: 'SF' };

  function xerToProjects(text, sourceName) {
    const t = parseXERTables(text);
    if (!t.TASK || !t.PROJECT) throw new Error('XER_NO_TASK');
    const cal = {};
    (t.CALENDAR || []).forEach(c => { cal[c.clndr_id] = num(c.day_hr_cnt, 8) || 8; });
    const rsrcTasks = new Set((t.TASKRSRC || []).map(r => r.task_id));
    const projects = {};
    t.PROJECT.forEach(p => {
      projects[p.proj_id] = {
        key: sourceName + '#' + p.proj_id,
        projId: p.proj_id,
        source: sourceName,
        name: (p.proj_short_name || p.proj_id) + (p.proj_name ? ' – ' + p.proj_name : ''),
        shortName: p.proj_short_name || p.proj_id,
        // P6 never schedules from a data date before the project's planned start: it lifts it (as P6 does on open).
        dataDate: (function () {
          const dd = parseP6Date(p.last_recalc_date || p.next_data_date), ps = parseP6Date(p.plan_start_date);
          return ps && (!dd || dayKey(ps) > dayKey(dd)) ? ps : dd;
        })(),
        dataDateLifted: (function () {
          const dd = parseP6Date(p.last_recalc_date || p.next_data_date), ps = parseP6Date(p.plan_start_date);
          return !!(ps && dd && dayKey(ps) > dayKey(dd));
        })(),
        mustFinish: parseP6Date(p.plan_end_date),
        format: 'XER', activities: [], relationships: [], byKey: {}
      };
    });
    const projDefaultCal = {};
    t.PROJECT.forEach(p => { projDefaultCal[p.proj_id] = p.clndr_id; });

    const wbsName = {};
    (t.PROJWBS || []).forEach(w => { wbsName[w.wbs_id] = (w.wbs_short_name || '') + (w.wbs_name ? ' ' + w.wbs_name : ''); });
    t.TASK.forEach(r => {
      const pr = projects[r.proj_id]; if (!pr) return;
      const hpd = cal[r.clndr_id] || cal[projDefaultCal[r.proj_id]] || 8;
      const tt = r.task_type;
      const type = tt === 'TT_Mile' || tt === 'TT_FinMile' ? 'milestone' : tt === 'TT_LOE' ? 'loe' : tt === 'TT_WBS' ? 'summary' : 'task';
      const status = r.status_code === 'TK_Complete' ? 'complete' : r.status_code === 'TK_Active' ? 'inprogress' : 'notstarted';
      const c1 = P6_CSTR[r.cstr_type] || null, c2 = P6_CSTR[r.cstr_type2] || null;
      const actualStart = parseP6Date(r.act_start_date);
      const actualFinish = parseP6Date(r.act_end_date) || (r.status_code === 'TK_Complete' ? actualStart : null);
      const a = {
        key: r.task_id, id: r.task_code, name: r.task_name, type, status,
        milestoneKind: tt === 'TT_Mile' ? 'start' : tt === 'TT_FinMile' ? 'finish' : null,
        tfDays: r.total_float_hr_cnt === '' || r.total_float_hr_cnt === undefined ? null : num(r.total_float_hr_cnt, 0) / hpd,
        origDurDays: num(r.target_drtn_hr_cnt, 0) / hpd,
        remDurDays: num(r.remain_drtn_hr_cnt, 0) / hpd,
        constraints: [c1, c2].filter(Boolean),
        start: actualStart || parseP6Date(r.restart_date) || parseP6Date(r.early_start_date) || parseP6Date(r.target_start_date),
        finish: actualFinish || parseP6Date(r.reend_date) || parseP6Date(r.early_end_date) || parseP6Date(r.target_end_date),
        actualStart, actualFinish,
        hasResource: rsrcTasks.has(r.task_id),
        wbs: wbsName[r.wbs_id] || '',
        esRaw: (r.early_start_date || '').trim(), efRaw: (r.early_end_date || '').trim(),
        rawActStart: !!(r.act_start_date || '').trim(), rawActFinish: !!(r.act_end_date || '').trim(),
        pct: r.phys_complete_pct === undefined || r.phys_complete_pct === '' ? null : num(r.phys_complete_pct, 0),
        blStart: null, blFinish: null
      };
      pr.activities.push(a); pr.byKey[a.key] = a;
    });
    (t.TASKPRED || []).forEach(r => {
      const pr = projects[r.proj_id] || projects[r.pred_proj_id];
      if (!pr) return;
      const succ = pr.byKey[r.task_id], pred = pr.byKey[r.pred_task_id];
      if (!succ || !pred) return; // external links ignored
      const hpd = 8; // lag converted for display only; sign drives the checks
      pr.relationships.push({ pred: pred.key, succ: succ.key, type: P6_REL[r.pred_type] || 'FS', lagDays: num(r.lag_hr_cnt, 0) / hpd });
    });
    return Object.values(projects).filter(p => p.activities.length);
  }

  /* ---------- MSPDI (MS Project XML) ---------- */
  function isoDurHours(s) {
    if (!s) return 0;
    const m = /^-?PT(?:(\d+(?:\.\d+)?)H)?(?:(\d+(?:\.\d+)?)M)?(?:(\d+(?:\.\d+)?)S)?/.exec(s.trim());
    if (!m) return 0;
    const v = num(m[1], 0) + num(m[2], 0) / 60 + num(m[3], 0) / 3600;
    return s.trim().startsWith('-') ? -v : v;
  }
  function kid(el, name) {
    for (const c of el.childNodes || []) if (c.nodeType === 1 && (c.localName || c.nodeName) === name) return c;
    return null;
  }
  function kids(el, name) {
    const out = [];
    for (const c of el.childNodes || []) if (c.nodeType === 1 && (c.localName || c.nodeName) === name) out.push(c);
    return out;
  }
  function txt(el, name) { const k = kid(el, name); return k ? (k.textContent || '').trim() : ''; }
  const MSP_CSTR = { '2': 'MSO', '3': 'MFO', '5': 'SNLT', '7': 'FNLT', '4': 'SNET', '6': 'FNET', '1': 'ALAP' };
  const MSP_REL = { '0': 'FF', '1': 'FS', '2': 'SF', '3': 'SS' };

  function mspdiToProjects(doc, sourceName) {
    const proj = doc.documentElement;
    if (!proj || (proj.localName || proj.nodeName) !== 'Project') throw new Error('XML_NOT_MSPDI');
    const mpd = num(txt(proj, 'MinutesPerDay'), 480) || 480;
    const hpd = mpd / 60;
    const dataDate = parseP6Date(txt(proj, 'StatusDate')) || null;
    const pr = {
      key: sourceName + '#msp', source: sourceName,
      name: txt(proj, 'Title') || txt(proj, 'Name') || sourceName, shortName: txt(proj, 'Name') || sourceName,
      dataDate, dataDateMissing: !dataDate, mustFinish: null,
      format: 'MSPDI', activities: [], relationships: [], byKey: {}
    };
    const tasksEl = kid(proj, 'Tasks');
    const rsrcTasks = new Set();
    const asg = kid(proj, 'Assignments');
    if (asg) kids(asg, 'Assignment').forEach(a => { const ru = txt(a, 'ResourceUID'); if (ru && ru !== '-65535') rsrcTasks.add(txt(a, 'TaskUID')); });
    const pendingLinks = [];
    if (tasksEl) kids(tasksEl, 'Task').forEach(t => {
      const uid = txt(t, 'UID');
      if (uid === '0' || txt(t, 'IsNull') === '1' || txt(t, 'External') === '1') return;
      const summary = txt(t, 'Summary') === '1';
      const milestone = txt(t, 'Milestone') === '1';
      const actualStart = parseP6Date(txt(t, 'ActualStart')), actualFinish = parseP6Date(txt(t, 'ActualFinish'));
      const pct = num(txt(t, 'PercentComplete'), 0);
      const status = actualFinish || pct >= 100 ? 'complete' : (actualStart || pct > 0) ? 'inprogress' : 'notstarted';
      const ef = parseP6Date(txt(t, 'EarlyFinish')) || parseP6Date(txt(t, 'Finish'));
      const lf = parseP6Date(txt(t, 'LateFinish'));
      let tf = null;
      if (ef && lf && lf.getFullYear() < 2100) tf = weekdaysBetween(ef, lf);
      let blStart = null, blFinish = null;
      let blDur = null;
      kids(t, 'Baseline').forEach(b => { if (txt(b, 'Number') === '0') { blStart = parseP6Date(txt(b, 'Start')); blFinish = parseP6Date(txt(b, 'Finish')); const d = txt(b, 'Duration'); blDur = d ? isoDurHours(d) / hpd : null; } });
      const c = MSP_CSTR[txt(t, 'ConstraintType')] || null;
      const a = {
        key: uid, id: txt(t, 'ID') || uid, name: txt(t, 'Name'),
        type: summary ? 'summary' : milestone ? 'milestone' : 'task', status, milestoneKind: null,
        tfDays: tf,
        origDurDays: isoDurHours(txt(t, 'Duration')) / hpd,
        remDurDays: isoDurHours(txt(t, 'RemainingDuration')) / hpd,
        constraints: c ? [c] : [],
        start: actualStart || parseP6Date(txt(t, 'Start')), finish: actualFinish || parseP6Date(txt(t, 'Finish')),
        actualStart, actualFinish, hasResource: rsrcTasks.has(uid), blStart, blFinish, blDur, fileBlStart: blStart, fileBlFinish: blFinish, fileBlDur: blDur,
        wbs: txt(t, 'WBS') || txt(t, 'OutlineNumber'), rawActStart: !!actualStart, rawActFinish: !!actualFinish, pct, outlineLevel: num(txt(t, 'OutlineLevel'), 0)
      };
      pr.activities.push(a); pr.byKey[uid] = a;
      kids(t, 'PredecessorLink').forEach(l => {
        if (txt(l, 'CrossProject') === '1') return;
        pendingLinks.push({ pred: txt(l, 'PredecessorUID'), succ: uid, type: MSP_REL[txt(l, 'Type')] || 'FS', lagDays: num(txt(l, 'LinkLag'), 0) / 10 / mpd });
      });
    });
    pendingLinks.forEach(l => { if (pr.byKey[l.pred] && pr.byKey[l.succ]) pr.relationships.push(l); });
    // A start milestone = milestone without predecessors; finish milestone = without successors (MSP has no explicit kind)
    return [pr];
  }

  /* ---------- baseline ---------- */
  function applyBaseline(pr, bl) {
    if (!bl) {
      pr.activities.forEach(a => { a.blStart = a.fileBlStart || null; a.blFinish = a.fileBlFinish || null; a.blDur = a.fileBlDur ?? null; });
      return pr.activities.some(a => a.blFinish);
    }
    // P6: match on Activity ID. MS Project: match on the unique ID (UID); the row ID shifts when tasks are inserted.
    const byUid = pr.format === 'MSPDI' && bl.format === 'MSPDI';
    const k = a => (byUid ? a.key : a.id);
    const map = {};
    bl.activities.forEach(a => { map[k(a)] = a; });
    let matched = 0;
    pr.activities.forEach(a => {
      const b = map[k(a)];
      if (b) { a.blStart = b.actualStart || b.start; a.blFinish = b.actualFinish || b.finish; a.blDur = b.origDurDays; matched++; }
      else { a.blStart = null; a.blFinish = null; a.blDur = null; }
    });
    return matched > 0;
  }

  /* ---------- checks ---------- */
  function analyse(pr, opts) {
    opts = opts || {};
    const hasBaseline = applyBaseline(pr, opts.baseline || null);
    const dd = pr.dataDate;
    const ddK = dayKey(dd);
    const acts = pr.activities;
    const byKey = pr.byKey;
    const isWork = a => a.type === 'task' || a.type === 'milestone';
    const incomplete = acts.filter(a => isWork(a) && a.status !== 'complete');
    const tasksInc = incomplete.filter(a => a.type === 'task');
    const preds = {}, succs = {};
    pr.relationships.forEach(r => { (preds[r.succ] = preds[r.succ] || []).push(r); (succs[r.pred] = succs[r.pred] || []).push(r); });
    const relsInScope = pr.relationships.filter(r => { const s = byKey[r.succ], p = byKey[r.pred]; return s && p && isWork(s) && isWork(p) && s.status !== 'complete'; });
    const res = [];
    const pct = (n, d) => d ? (n / d) * 100 : 0;
    const mk = (id, items, base, thr, cmp, extra) => {
      const v = pct(items.length, base);
      let status = base === 0 ? 'na' : cmp(v) ? 'pass' : 'fail';
      res.push(Object.assign({ id, count: items.length, base, value: v, unit: '%', threshold: thr, status, items }, extra || {}));
    };

    // 1 Logic
    // Only ONE project start (earliest open-start milestone) and ONE project finish (latest open-end milestone)
    // may legitimately lack a predecessor / successor. Every other open end counts.
    const noPred = a => !(preds[a.key] && preds[a.key].length), noSucc = a => !(succs[a.key] && succs[a.key].length);
    const ms = acts.filter(a => a.type === 'milestone');
    const startCand = ms.filter(a => noPred(a) && (a.milestoneKind === 'start' || (pr.format === 'MSPDI' && !noSucc(a)))).sort((x, y) => (x.start || 0) - (y.start || 0))[0];
    const finCand = ms.filter(a => noSucc(a) && (a.milestoneKind === 'finish' || (pr.format === 'MSPDI' && !noPred(a)))).sort((x, y) => (y.finish || 0) - (x.finish || 0))[0];
    const logicItems = incomplete.filter(a => (noPred(a) && a !== startCand) || (noSucc(a) && a !== finCand)).map(a => ({ a, note: [!(preds[a.key] || []).length ? 'noPred' : null, !(succs[a.key] || []).length ? 'noSucc' : null].filter(Boolean).join(',') }));
    mk(1, logicItems, incomplete.length, '≤ 5 %', v => v <= 5);
    // 2 Leads
    const leads = relsInScope.filter(r => r.lagDays < 0).map(r => ({ r }));
    mk(2, leads, relsInScope.length, '0 %', v => v === 0);
    // 3 Lags
    const lags = relsInScope.filter(r => r.lagDays > 0).map(r => ({ r }));
    mk(3, lags, relsInScope.length, '≤ 5 %', v => v <= 5);
    // 4 Relationship types (FS share)
    const nonFS = relsInScope.filter(r => r.type !== 'FS').map(r => ({ r }));
    const fsShare = relsInScope.length ? pct(relsInScope.length - nonFS.length, relsInScope.length) : 0;
    res.push({ id: 4, count: nonFS.length, base: relsInScope.length, value: fsShare, unit: '% FS', threshold: '≥ 90 % FS', status: relsInScope.length === 0 ? 'na' : fsShare >= 90 ? 'pass' : 'fail', items: nonFS });
    // 5 Hard constraints
    const hard = incomplete.filter(a => a.constraints.some(c => HARD.has(c))).map(a => ({ a, note: a.constraints.join(', ') }));
    mk(5, hard, incomplete.length, '≤ 5 %', v => v <= 5);
    // 6 High float
    const withTF = incomplete.filter(a => a.tfDays !== null);
    const hf = withTF.filter(a => a.tfDays > HIGH_DAYS).map(a => ({ a, note: fmtDays(a.tfDays) }));
    mk(6, hf, withTF.length, '≤ 5 %', v => v <= 5);
    // 7 Negative float
    const nf = withTF.filter(a => a.tfDays < 0).map(a => ({ a, note: fmtDays(a.tfDays) }));
    mk(7, nf, withTF.length, '0 %', v => v === 0);
    // 8 High duration
    const hd = tasksInc.filter(a => a.origDurDays > HIGH_DAYS).map(a => ({ a, note: fmtDays(a.origDurDays) }));
    mk(8, hd, tasksInc.length, '≤ 5 %', v => v <= 5);
    // 9 Invalid dates
    let inv = [];
    if (dd) {
      acts.filter(isWork).forEach(a => {
        const issues = [];
        if (a.status !== 'complete') {
          if (a.status === 'notstarted' && a.start && dayKey(a.start) < ddK) issues.push('fcStart<DD');
          if (!a.actualFinish && a.finish && dayKey(a.finish) < ddK) issues.push('fcFinish<DD');
        }
        if (a.actualStart && dayKey(a.actualStart) > ddK) issues.push('actStart>DD');
        if (a.actualFinish && dayKey(a.actualFinish) > ddK) issues.push('actFinish>DD');
        if (issues.length) inv.push({ a, note: issues.join(', ') });
      });
    }
    mk(9, inv, dd ? acts.filter(isWork).length : 0, '0 %', v => v === 0);
    // 10 Resources (informational)
    const anyRes = acts.some(a => a.hasResource);
    const noRes = tasksInc.filter(a => a.origDurDays > 0 && !a.hasResource).map(a => ({ a }));
    res.push({ id: 10, count: noRes.length, base: tasksInc.length, value: pct(noRes.length, tasksInc.length), unit: '%', threshold: 'info', status: tasksInc.length === 0 ? 'na' : 'info', note: anyRes ? null : 'noResourcesAtAll', items: noRes });
    // 11 Missed tasks & 14 BEI need baseline
    if (hasBaseline && dd) {
      const due = acts.filter(a => isWork(a) && a.blFinish && dayKey(a.blFinish) <= ddK);
      const missed = due.filter(a => !a.actualFinish || dayKey(a.actualFinish) > dayKey(a.blFinish)).map(a => ({ a, note: 'BL ' + fmtDate(a.blFinish) + (a.actualFinish ? ' / AF ' + fmtDate(a.actualFinish) : ' / –') }));
      mk(11, missed, due.length, '≤ 5 %', v => v <= 5);
      const completed = acts.filter(a => isWork(a) && a.status === 'complete').length;
      const bei = due.length ? completed / due.length : null;
      res.push({ id: 14, count: completed, base: due.length, value: bei, unit: 'idx', threshold: '≥ 0,95', status: bei === null ? 'na' : bei >= 0.95 ? 'pass' : 'fail', items: [] });
    } else {
      res.push({ id: 11, count: 0, base: 0, value: null, unit: '%', threshold: '≤ 5 %', status: 'nobl', items: [] });
      res.push({ id: 14, count: 0, base: 0, value: null, unit: 'idx', threshold: '≥ 0,95', status: 'nobl', items: [] });
    }
    // 12 Critical path test – requires a CPM engine
    res.push({ id: 12, count: 0, base: 0, value: null, unit: '', threshold: 'manual', status: 'manual', items: [] });
    // 13 CPLI (approximation)
    let cpli = null, cpliNote = null;
    const finishAct = incomplete.filter(a => a.finish).sort((x, y) => (y.finish - x.finish) || ((x.tfDays ?? 1e9) - (y.tfDays ?? 1e9)))[0];
    if (dd && finishAct && finishAct.tfDays !== null) {
      const cpl = weekdaysBetween(dd, finishAct.finish);
      if (cpl > 0) { cpli = (cpl + finishAct.tfDays) / cpl; cpliNote = { act: finishAct, cpl, tf: finishAct.tfDays }; }
    }
    res.push({ id: 13, count: 0, base: 0, value: cpli, unit: 'idx', threshold: '≥ 0,95', status: cpli === null ? 'na' : cpli >= 0.95 ? 'pass' : 'fail', items: [], cpliNote });

    res.sort((x, y) => x.id - y.id);
    const finish = incomplete.reduce((m, a) => (a.finish && (!m || a.finish > m) ? a.finish : m), null);
    const summary = {
      project: pr.name, format: pr.format, dataDate: dd, dataDateMissing: !dd, dataDateLifted: !!pr.dataDateLifted,
      activities: acts.filter(isWork).length, incomplete: incomplete.length,
      complete: acts.filter(a => isWork(a) && a.status === 'complete').length,
      loe: acts.filter(a => a.type === 'loe').length,
      relationships: pr.relationships.length, finish, hasBaseline,
      passed: res.filter(r => r.status === 'pass').length,
      assessed: res.filter(r => r.status === 'pass' || r.status === 'fail').length
    };
    return { summary, results: res, project: pr };
  }

  function fmtDays(d) { return (Math.round(d * 10) / 10).toString().replace('.', ',') + ' d'; }
  function fmtDate(d) { if (!d) return '–'; const p = n => String(n).padStart(2, '0'); return p(d.getDate()) + '.' + p(d.getMonth() + 1) + '.' + d.getFullYear(); }

  function loadText(text, sourceName, xmlParser) {
    const head = text.slice(0, 2000);
    if (/^ERMHDR/.test(text.trim()) || head.indexOf('%T\t') >= 0) return xerToProjects(text, sourceName);
    if (head.indexOf('<') >= 0) {
      if (/<APIBusinessObjects/.test(head)) throw new Error('P6XML_UNSUPPORTED');
      const parser = xmlParser || (typeof DOMParser !== 'undefined' ? new DOMParser() : null);
      if (!parser) throw new Error('NO_XML_PARSER');
      const doc = parser.parseFromString(text, 'application/xml');
      return mspdiToProjects(doc, sourceName);
    }
    throw new Error('UNKNOWN_FORMAT');
  }

  const api = { loadText, analyse, parseXERTables, fmtDate, fmtDays, weekdaysBetween, HIGH_DAYS, dayKey, isHard: c => HARD.has(c) };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DCMA = api;
})(typeof window !== 'undefined' ? window : globalThis);
