/*
 * Extended schedule checks beyond DCMA-14 (logic quality, update quality, critical path, baseline).
 * Definitions, thresholds and sources: see the check catalogue (Methodik sheet of the Excel report).
 * Runs entirely in the browser. No data leaves the device.
 */
(function (root) {
  'use strict';

  const MERGE_MIN_PREDS = 6;

  const DEFS = {
    B01: { layer: 'B', thr: '0', kind: 'zero' },
    B02: { layer: 'B', thr: '0', kind: 'zero' },
    B03: { layer: 'B', thr: '≥ ' + MERGE_MIN_PREDS, kind: 'info' },
    B06: { layer: 'B', thr: '0', kind: 'zero' },
    B07: { layer: 'B', thr: '0', kind: 'zero' },
    B08: { layer: 'B', thr: '0', kind: 'zero' },
    B10: { layer: 'B', thr: '2–4', kind: 'info' },
    B11: { layer: 'B', thr: '0', kind: 'zero' },
    B13: { layer: 'B', thr: 'info', kind: 'info' },
    B14: { layer: 'B', thr: '0', kind: 'zero' },
    C01: { layer: 'C', thr: '0', kind: 'zero' },
    C02: { layer: 'C', thr: '0', kind: 'zero' },
    C05: { layer: 'C', thr: '0', kind: 'engine' },
    D01: { layer: 'D', thr: 'yes', kind: 'engine' },
    D02: { layer: 'D', thr: 'no', kind: 'engine' },
    D03: { layer: 'D', thr: 'info', kind: 'info' },
    E01: { layer: 'E', thr: '≥ 95 %', kind: 'bl' },
    E02: { layer: 'E', thr: 'info', kind: 'bl' },
    E03: { layer: 'E', thr: 'info', kind: 'bl' },
    E04: { layer: 'E', thr: 'info', kind: 'bl' },
    E05: { layer: 'E', thr: 'info', kind: 'bl' }
  };
  const ORDER = Object.keys(DEFS);

  function graph(pr) {
    const preds = Object.create(null), succs = Object.create(null);
    pr.relationships.forEach(r => { (preds[r.succ] = preds[r.succ] || []).push(r); (succs[r.pred] = succs[r.pred] || []).push(r); });
    return { preds, succs };
  }

  // Tarjan's strongly connected components – iterative, safe for large schedules.
  function cycles(pr, succs) {
    const index = new Map(), low = new Map(), onStack = new Set(), stack = [];
    let i = 0;
    const out = [];
    for (const start of pr.activities.map(a => a.key)) {
      if (index.has(start)) continue;
      const work = [[start, 0]];
      while (work.length) {
        const frame = work[work.length - 1];
        const [v] = frame;
        if (frame[1] === 0) { index.set(v, i); low.set(v, i); i++; stack.push(v); onStack.add(v); }
        const ss = succs[v] || [];
        if (frame[1] < ss.length) {
          const w = ss[frame[1]++].succ;
          if (!index.has(w)) work.push([w, 0]);
          else if (onStack.has(w)) low.set(v, Math.min(low.get(v), index.get(w)));
          continue;
        }
        work.pop();
        if (work.length) { const u = work[work.length - 1][0]; low.set(u, Math.min(low.get(u), low.get(v))); }
        if (low.get(v) === index.get(v)) {
          const comp = [];
          let w;
          do { w = stack.pop(); onStack.delete(w); comp.push(w); } while (w !== v);
          const selfLoop = (succs[v] || []).some(r => r.succ === v);
          if (comp.length > 1 || selfLoop) out.push(comp);
        }
      }
    }
    return out;
  }

  function run(pr, dcma, cpm) {
    const D = root.DCMA || (typeof require !== 'undefined' ? require('./dcma-core.js') : null);
    const isWork = a => a.type === 'task' || a.type === 'milestone';
    const acts = pr.activities;
    const byKey = pr.byKey;
    const incomplete = acts.filter(a => isWork(a) && a.status !== 'complete');
    const { preds, succs } = graph(pr);
    const res = [];
    const pct = (n, d) => (d ? (n / d) * 100 : 0);
    const push = (id, items, base, extra) => {
      const def = DEFS[id];
      let status;
      if (def.kind === 'info') status = base === 0 ? 'na' : 'info';
      else status = base === 0 ? 'na' : items.length === 0 ? 'pass' : 'fail';
      res.push(Object.assign({ id, layer: def.layer, count: items.length, base, value: pct(items.length, base), unit: '%', threshold: def.thr, status, items }, extra || {}));
    };

    // B01 open start: has predecessors, none of them drives the start (no FS / SS)
    push('B01', incomplete.filter(a => (preds[a.key] || []).length && !(preds[a.key] || []).some(r => r.type === 'FS' || r.type === 'SS'))
      .map(a => ({ a, note: (preds[a.key] || []).map(r => r.type).join(', ') })), incomplete.length);
    // B02 open finish: has successors, none of them ties the finish (no FS / FF)
    push('B02', incomplete.filter(a => (succs[a.key] || []).length && !(succs[a.key] || []).some(r => r.type === 'FS' || r.type === 'FF'))
      .map(a => ({ a, note: (succs[a.key] || []).map(r => r.type).join(', ') })), incomplete.length);
    // B03 merge hotspots
    push('B03', incomplete.filter(a => (preds[a.key] || []).length >= MERGE_MIN_PREDS)
      .sort((x, y) => (preds[y.key] || []).length - (preds[x.key] || []).length)
      .map(a => ({ a, note: String((preds[a.key] || []).length), n: (preds[a.key] || []).length })), incomplete.length);
    // B06 circular logic
    const cyc = cycles(pr, succs);
    const cycItems = [];
    cyc.forEach((comp, ci) => comp.forEach(k => { if (byKey[k]) cycItems.push({ a: byKey[k], note: '#' + (ci + 1) + ' (' + comp.length + ')' }); }));
    push('B06', cycItems, acts.filter(isWork).length);
    // B07 duplicate relationships between the same pair
    const pairCount = new Map();
    pr.relationships.forEach(r => { const k = r.pred + '>' + r.succ; pairCount.set(k, (pairCount.get(k) || 0) + 1); });
    const seenDup = new Set();
    const dups = pr.relationships.filter(r => {
      const k = r.pred + '>' + r.succ;
      if (pairCount.get(k) > 1 && !seenDup.has(k)) { seenDup.add(k); return true; }
      return false;
    }).map(r => ({ r, note: pr.relationships.filter(x => x.pred === r.pred && x.succ === r.succ).map(x => x.type).join(' + ') }));
    push('B07', dups, pr.relationships.length);
    // B08 start-to-finish links
    push('B08', pr.relationships.filter(r => r.type === 'SF').map(r => ({ r })), pr.relationships.length);
    // B10 logic density (relationships touching open work per open activity)
    const openKeys = new Set(incomplete.map(a => a.key));
    const touching = pr.relationships.filter(r => openKeys.has(r.pred) || openKeys.has(r.succ)).length;
    const density = incomplete.length ? touching / incomplete.length : null;
    res.push({ id: 'B10', layer: 'B', count: touching, base: incomplete.length, value: density, unit: 'ratio', threshold: '2–4',
      status: density === null ? 'na' : 'info', flag: density !== null && (density < 2 || density > 4), items: [] });
    // B11 zero-duration tasks that are not milestones
    const tasksInc = incomplete.filter(a => a.type === 'task');
    push('B11', tasksInc.filter(a => a.origDurDays === 0).map(a => ({ a })), tasksInc.length);
    // B13 soft constraints
    push('B13', incomplete.filter(a => a.constraints.some(c => c === 'SNET' || c === 'FNET' || c === 'ALAP')).map(a => ({ a, note: a.constraints.join(', ') })), incomplete.length);
    // B14 LOE with successors
    const loe = acts.filter(a => a.type === 'loe' && a.status !== 'complete');
    push('B14', loe.filter(a => (succs[a.key] || []).length).map(a => ({ a, note: String((succs[a.key] || []).length) })), loe.length);

    // C01 out-of-sequence progress
    const oos = [];
    pr.relationships.forEach(r => {
      const p = byKey[r.pred], s = byKey[r.succ];
      if (!p || !s || !s.actualStart || !isWork(p) || !isWork(s)) return;
      const sStart = D.dayKey(s.actualStart);
      if (r.type === 'FS' && (!p.actualFinish || D.dayKey(p.actualFinish) > sStart)) oos.push({ r, note: 'FS' });
      else if (r.type === 'SS' && (!p.actualStart || D.dayKey(p.actualStart) > sStart)) oos.push({ r, note: 'SS' });
    });
    const progressedRels = pr.relationships.filter(r => byKey[r.succ] && byKey[r.succ].actualStart && (r.type === 'FS' || r.type === 'SS')).length;
    push('C01', oos, progressedRels);
    // C02 inconsistent status
    const inc = [];
    acts.filter(isWork).forEach(a => {
      const why = [];
      if (a.status === 'complete' && !a.rawActFinish && a.type !== 'milestone') why.push('noActFinish');
      if (a.status === 'inprogress' && !a.rawActStart) why.push('noActStart');
      if (a.status === 'notstarted' && (a.rawActStart || a.rawActFinish)) why.push('actualsNotStarted');
      if (a.actualStart && a.actualFinish && a.actualFinish < a.actualStart) why.push('finishBeforeStart');
      if (why.length) inc.push({ a, note: why.join(',') });
    });
    push('C02', inc, acts.filter(isWork).length);

    // C05 / D01 / D02 need the CPM engine; until it has run they show as pending
    engineChecks(pr, res, cpm, incomplete, preds, D);

    // D03 critical share
    const withTF = incomplete.filter(a => a.tfDays !== null);
    const crit = withTF.filter(a => a.tfDays <= 0);
    res.push({ id: 'D03', layer: 'D', count: crit.length, base: withTF.length, value: pct(crit.length, withTF.length), unit: '%', threshold: 'info',
      status: withTF.length ? 'info' : 'na', items: crit.map(a => ({ a, note: D.fmtDays(a.tfDays) })) });

    // E01 baseline present and matched / E02 finish variance
    const hasBL = dcma.summary.hasBaseline;
    const matched = acts.filter(a => isWork(a) && a.blFinish).length;
    const total = acts.filter(isWork).length;
    if (!hasBL) {
      res.push({ id: 'E01', layer: 'E', count: 0, base: total, value: null, unit: '%', threshold: '≥ 95 %', status: 'nobl', items: [] });
      res.push({ id: 'E02', layer: 'E', count: 0, base: 0, value: null, unit: 'wd', threshold: 'info', status: 'nobl', items: [] });
      ['E03', 'E04', 'E05'].forEach(id => res.push({ id, layer: 'E', count: 0, base: 0, value: null, unit: '', threshold: 'info', status: 'nobl', items: [] }));
    } else {
      const share = pct(matched, total);
      const missing = acts.filter(a => isWork(a) && !a.blFinish).map(a => ({ a }));
      res.push({ id: 'E01', layer: 'E', count: matched, base: total, value: share, unit: '%', threshold: '≥ 95 %', status: share >= 95 ? 'pass' : 'fail', items: missing });
      const curFin = acts.filter(isWork).reduce((m, a) => (a.finish && (!m || a.finish > m) ? a.finish : m), null);
      const blFin = acts.filter(isWork).reduce((m, a) => (a.blFinish && (!m || a.blFinish > m) ? a.blFinish : m), null);
      const v = curFin && blFin ? D.weekdaysBetween(blFin, curFin) : null;
      res.push({ id: 'E02', layer: 'E', count: 0, base: 0, value: v, unit: 'wd', threshold: 'info', status: v === null ? 'na' : 'info',
        flag: v !== null && v > 0, items: [], curFin, blFin });
      variance(pr, res, D, isWork);
    }
    res.sort((x, y) => ORDER.indexOf(x.id) - ORDER.indexOf(y.id));
    return res;
  }

  // Activity-level variance against the baseline (working days, Mon–Fri).
  function variance(pr, res, D, isWork) {
    const wd = (a, b) => (a && b ? D.weekdaysBetween(a, b) : null);
    const rows = pr.activities.filter(a => isWork(a) && a.blFinish).map(a => ({
      a, blStart: a.blStart, blFinish: a.blFinish, start: a.start, finish: a.finish,
      vStart: wd(a.blStart, a.start), vFinish: wd(a.blFinish, a.finish),
      blDur: a.blDur, dur: a.origDurDays, vDur: a.blDur === null || a.blDur === undefined ? null : Math.round((a.origDurDays - a.blDur) * 10) / 10
    }));
    pr.varianceRows = rows;
    const withF = rows.filter(r => r.vFinish !== null);
    const late = withF.filter(r => r.vFinish > 0).sort((x, y) => y.vFinish - x.vFinish);
    const early = withF.filter(r => r.vFinish < 0).length;
    const onTime = withF.filter(r => r.vFinish === 0).length;
    const sorted = withF.map(r => r.vFinish).sort((x, y) => x - y);
    const median = sorted.length ? sorted[Math.floor(sorted.length / 2)] : null;
    res.push({ id: 'E03', layer: 'E', count: late.length, base: withF.length, value: withF.length ? (late.length / withF.length) * 100 : null, unit: '%', threshold: 'info',
      status: withF.length ? 'info' : 'na', split: { late: late.length, onTime, early }, median, maxLate: late.length ? late[0].vFinish : 0,
      items: late.map(r => ({ a: r.a, note: D.fmtDate(r.blFinish) + ' → ' + D.fmtDate(r.finish) + ' (+' + r.vFinish + ')' })) });
    const durChg = rows.filter(r => r.vDur !== null && Math.abs(r.vDur) >= 0.5).sort((x, y) => Math.abs(y.vDur) - Math.abs(x.vDur));
    res.push({ id: 'E04', layer: 'E', count: durChg.length, base: rows.filter(r => r.vDur !== null).length, value: null, unit: '%', threshold: 'info',
      status: rows.some(r => r.vDur !== null) ? 'info' : 'na',
      items: durChg.map(r => ({ a: r.a, note: D.fmtDays(r.blDur) + ' → ' + D.fmtDays(r.dur) + ' (' + (r.vDur > 0 ? '+' : '') + String(r.vDur).replace('.', ',') + ')' })) });
    if (res[res.length - 1].base) res[res.length - 1].value = (durChg.length / res[res.length - 1].base) * 100;
    // by WBS: count, late, worst and median finish variance
    const groups = new Map();
    withF.forEach(r => { const k = r.a.wbs || '–'; if (!groups.has(k)) groups.set(k, []); groups.get(k).push(r.vFinish); });
    const wbsRows = [...groups.entries()].map(([wbs, v]) => {
      const s = v.slice().sort((x, y) => x - y);
      return { wbs, n: v.length, late: v.filter(x => x > 0).length, max: s[s.length - 1], median: s[Math.floor(s.length / 2)] };
    }).sort((x, y) => y.max - x.max || y.late - x.late);
    res.push({ id: 'E05', layer: 'E', count: wbsRows.filter(w => w.late).length, base: wbsRows.length, value: null, unit: '', threshold: 'info',
      status: wbsRows.length ? 'info' : 'na', wbsRows, items: [] });
  }

  function engineChecks(pr, res, cpm, incomplete, preds, D) {
    const pending = id => res.push({ id, layer: DEFS[id].layer, count: 0, base: 0, value: null, unit: '', threshold: DEFS[id].thr,
      status: cpm && cpm.running ? 'running' : 'na', items: [] });
    if (!cpm || cpm.running || cpm.error || !cpm.base) { ['C05', 'D01', 'D02'].forEach(pending); return; }

    // C05 schedule not recalculated: stored early dates differ from the engine's recalculation (P6 only)
    if (cpm.calendarNote !== 'p6') {
      res.push({ id: 'C05', layer: 'C', count: 0, base: 0, value: null, unit: '%', threshold: '0', status: 'na', reason: 'msp', items: [] });
    } else {
      const items = [];
      let compared = 0;
      incomplete.forEach(a => {
        const n = cpm.nodeFor(a);
        if (!n || !a.esRaw || !a.efRaw) return;
        compared++;
        const es = n.early_start_dt || '', ef = n.early_finish_dt || '';
        if (es && ef && (es !== a.esRaw || ef !== a.efRaw)) items.push({ a, note: a.esRaw + ' → ' + es + ' | ' + a.efRaw + ' → ' + ef });
      });
      res.push({ id: 'C05', layer: 'C', count: items.length, base: compared, value: compared ? (items.length / compared) * 100 : 0, unit: '%', threshold: '0',
        status: compared ? (items.length ? 'fail' : 'pass') : 'na', items });
    }

    // D01 critical path starts at the data date
    const chain = cpm.chainActs || [];
    const first = chain.find(a => a.status !== 'complete');
    if (!first || chain.length < 2) res.push({ id: 'D01', layer: 'D', count: 0, base: 0, value: null, unit: '', threshold: 'yes', status: 'na', items: [] });
    else {
      const n = cpm.nodeFor(first);
      const esDay = n && n.early_start_dt ? n.early_start_dt.slice(0, 10) : '';
      const dd = String(cpm.dataDate || '').slice(0, 10);
      const ok = first.status === 'inprogress' || (esDay && dd && esDay <= dd);
      res.push({ id: 'D01', layer: 'D', count: ok ? 0 : 1, base: 1, value: null, unit: '', threshold: 'yes', status: ok ? 'pass' : 'fail',
        items: [{ a: first, note: first.status === 'inprogress' ? 'inProgress' : 'ES ' + esDay + ' · DD ' + dd }] });
    }

    // D02 finish driven by a constraint or a date instead of logic
    const fin = chain.length ? chain[chain.length - 1] : null;
    if (!fin) res.push({ id: 'D02', layer: 'D', count: 0, base: 0, value: null, unit: '', threshold: 'no', status: 'na', items: [] });
    else {
      const why = [];
      if (cpm.reason === 'finishNoPred' || cpm.reason === 'finishNotDriven') why.push(cpm.reason);
      const hard = fin.constraints.filter(c => D.isHard(c));
      if (hard.length) why.push(hard.join(', '));
      res.push({ id: 'D02', layer: 'D', count: why.length ? 1 : 0, base: 1, value: null, unit: '', threshold: 'no', status: why.length ? 'fail' : 'pass',
        items: [{ a: fin, note: why.length ? why.join(', ') : 'logicDriven' }] });
    }
  }

  const api = { run, DEFS, ORDER, MERGE_MIN_PREDS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DCMA_EXT = api;
})(typeof window !== 'undefined' ? window : globalThis);
