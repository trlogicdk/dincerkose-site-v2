/*
 * DCMA criterion 12 – Critical Path Test, computed with cpp-cpm-engine
 * (MIT, (c) Dana Fitkowski / Critical Path Partners; v2.10.15 vendored unmodified as cpm-engine.js).
 * Runs entirely in the browser. No data leaves the device.
 *
 * Method (DCMA-EA PAM 200.1, criterion 12): add a large delay (600 working days) to an
 * incomplete critical activity that lies upstream of the project finish and check that the
 * project finish moves by the same amount. Both runs use the same engine, so stale dates
 * stored in the file do not affect the result.
 */
(function (root) {
  'use strict';

  const TEST_DELAY_DAYS = 600;

  function getEngine() {
    if (typeof module !== 'undefined' && module.exports) return require('./cpm-engine.js');
    return root.CPMEngine || null;
  }

  function table(text, name) {
    const lines = text.split(/\r?\n/);
    const out = [];
    let on = false, fields = null;
    for (const l of lines) {
      const p = l.split('\t');
      if (p[0] === '%T') { on = p[1] === name; continue; }
      if (!on) continue;
      if (p[0] === '%F') fields = p.slice(1);
      else if (p[0] === '%R' && fields) { const o = {}; fields.forEach((f, i) => { o[f] = p[i + 1] || ''; }); out.push(o); }
    }
    return out;
  }

  /* ---------- inputs: XER via the engine's own P6 parser (calendars in hours, P6 options) ---------- */
  function inputsFromXER(E, text, projId) {
    // The engine parses one project; keep only the selected project's tables when the XER holds several.
    const multi = (text.match(/\n%T\tPROJECT[\s\S]*?(?=\n%T)/) || [''])[0].split('\n%R\t').length - 1 > 1;
    const src = projId && multi ? filterXerToProject(text, projId) : text;
    E.resetMC();
    const p = E.parseXER(src);
    const t = E.getTasks();
    const calMap = E.getCalMap();
    const proj = table(src, 'PROJECT')[0] || {};
    const so = p.sched_options || {};
    const acts = Object.values(t).map(k => Object.assign({
      code: k.code, duration_days: k.is_complete ? 0 : k.remaining, clndr_id: k.clndr_id,
      task_type: k.task_type, expected_finish: k.expected_finish, constraint: k.constraint,
      constraint2: k.constraint2, external_early_start: k.external_early_start,
      external_late_finish: k.external_late_finish, suspend_date: k.suspend_date, resume_date: k.resume_date,
      resource_assignments: k.resource_assignments, successors_left_out: k.successors_left_out
    }, !k.is_complete ? { remaining_hours: k.remaining_hours, remaining_hours_days: k.remaining_hours_days } : {},
    k.assignments ? { assignments: k.assignments } : {},
    k.actual_start ? { actual_start: k.actual_start } : {},
    k.actual_start && !k.is_complete ? { remaining_duration: k.remaining } : {},
    k.actual_finish ? { actual_finish: k.actual_finish, is_complete: true } : {}));
    const rels = E.getRelationships().filter(r => t[r.predTaskId] && t[r.taskId]).map(r => ({
      from_code: t[r.predTaskId].code, to_code: t[r.taskId].code, type: r.type, lag_days: r.lag, lag_hours: r.lag_hours
    }));
    const opts = {
      dataDate: p.data_date || proj.last_recalc_date, calMap, projectCalendar: proj.clndr_id,
      scheduleMode: String(so.sched_progress_override || '').trim() === 'Y' ? 'progress_override' : 'retained_logic',
      ssLagFrom: String(so.sched_lag_early_start_flag || 'Y').trim() || 'Y',
      floatType: p.sched_float_type || 'FT_FF',
      relationshipLagCalendar: p.sched_calendar_on_relationship_lag,
      useExpectedFinish: p.use_expected_finish, projectFinish: p.project_finish || '',
      useExternalDates: p.use_external_dates, openCritical: p.open_critical,
      multipleFloatPaths: p.multiple_float_paths, floatPathEnd: p.float_path_end
    };
    return { acts, rels, opts, calendarNote: 'p6',
      blankLags: ((p.parse_alerts || []).find(a => a.context === 'lag-blank-as-zero') ? Number(((p.parse_alerts || []).find(a => a.context === 'lag-blank-as-zero').message.match(/(\d+) rows/) || [])[1]) || 0 : 0) };
  }

  function filterXerToProject(text, projId) {
    // Keep header, all non-project tables, and only rows of project-scoped tables that belong to projId.
    const lines = text.split(/\r?\n/);
    const out = [];
    let fields = null, projCol = -1;
    for (const l of lines) {
      const p = l.split('\t');
      if (p[0] === '%T') { fields = null; projCol = -1; out.push(l); continue; }
      if (p[0] === '%F') { fields = p.slice(1); projCol = fields.indexOf('proj_id'); out.push(l); continue; }
      // rows without a project (global calendars, resources) stay; rows of other projects go
      if (p[0] === '%R' && projCol >= 0 && p[projCol + 1] && p[projCol + 1] !== projId) continue;
      out.push(l);
    }
    return out.join('\r\n');
  }

  /* ---------- inputs: MS Project (5-day calendar from the file's hours per day) ---------- */
  function iso(d) {
    if (!d) return '';
    const z = n => String(n).padStart(2, '0');
    return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + ' ' + z(d.getHours()) + ':' + z(d.getMinutes());
  }
  function inputsFromProject(pr) {
    const isWork = a => a.type === 'task' || a.type === 'milestone';
    const succ = new Set(pr.relationships.map(r => r.pred));
    const acts = pr.activities.filter(isWork).map(a => {
      const done = a.status === 'complete';
      const o = {
        code: String(a.key), duration_days: done ? 0 : Math.max(0, Math.round(a.remDurDays * 100) / 100), clndr_id: 'STD',
        task_type: a.type === 'milestone' ? (succ.has(a.key) ? 'TT_Mile' : 'TT_FinMile') : 'TT_Task'
      };
      if (a.actualStart) o.actual_start = iso(a.actualStart);
      if (a.actualStart && !done) o.remaining_duration = o.duration_days;
      if (done && a.actualFinish) { o.actual_finish = iso(a.actualFinish); o.is_complete = true; }
      return o;
    });
    const keys = new Set(acts.map(a => a.code));
    const rels = pr.relationships.filter(r => keys.has(String(r.pred)) && keys.has(String(r.succ)))
      .map(r => ({ from_code: String(r.pred), to_code: String(r.succ), type: r.type, lag_days: Math.round(r.lagDays * 100) / 100 }));
    const dd = pr.dataDate || pr.activities.reduce((m, a) => (a.start && (!m || a.start < m) ? a.start : m), null);
    const opts = { dataDate: iso(dd).slice(0, 10), calMap: { STD: { work_days: [1, 2, 3, 4, 5], holidays: [] } }, projectCalendar: 'STD' };
    return { acts, rels, opts, calendarNote: 'std5' };
  }

  /* ---------- the test ---------- */
  function finishNode(res, acts, succMap) {
    const rank = a => (a.task_type === 'TT_FinMile' ? 2 : 0) + (!(succMap[a.code] || []).length ? 1 : 0);
    let best = null;
    for (const a of acts) {
      const n = res.nodes[a.code];
      if (!n || n.is_complete) continue;
      if (!best || n.ef > best.n.ef || (n.ef === best.n.ef && rank(a) > best.rank)) best = { code: a.code, n, rank: rank(a) };
    }
    return best;
  }

  function criticalPathTest(input) {
    const E = getEngine();
    if (!E) throw new Error('ENGINE_MISSING');
    const { acts, rels, opts } = input;
    const base = E.computeCPMSalvaging(acts, rels, opts);
    const succMap = Object.create(null), predCount = Object.create(null);
    rels.forEach(r => { (succMap[r.from_code] = succMap[r.from_code] || []).push(r.to_code); predCount[r.to_code] = (predCount[r.to_code] || 0) + 1; });
    const fin = finishNode(base, acts, succMap);
    if (!fin) return { status: 'na', reason: 'noOpenWork', engine: E.ENGINE_VERSION, base, chain: [] };
    // Driving path (longest path), walked back from the finish through the engine's driving predecessors.
    const actByCode = Object.create(null);
    acts.forEach(a => { actByCode[a.code] = a; });
    const chain = [];
    const seen = new Set([fin.code]);
    let cur = base.nodes[fin.code];
    while (cur && cur.driving_predecessor && cur.driving_predecessor.code && !seen.has(cur.driving_predecessor.code)) {
      const c = cur.driving_predecessor.code;
      seen.add(c); chain.push(c); cur = base.nodes[c];
    }
    const out = { engine: E.ENGINE_VERSION, finishCode: fin.code, finishBefore: fin.n.ef_date, delayDays: TEST_DELAY_DAYS,
      base, chain: chain.slice().reverse().concat([fin.code]) };

    if (!predCount[fin.code]) return Object.assign(out, { status: 'fail', reason: 'finishNoPred' });

    // Test activity: the earliest incomplete activity with remaining work on the driving path.
    // This follows the logic, not the float value.
    const onPath = chain.filter(c => actByCode[c] && !actByCode[c].is_complete && actByCode[c].duration_days > 0);
    const testCode = onPath.length ? onPath[onPath.length - 1] : null;
    out.drivingPathLength = chain.length;
    if (!testCode) return Object.assign(out, { status: 'fail', reason: chain.length ? 'noOpenWorkOnPath' : 'finishNotDriven' });
    const test = actByCode[testCode];

    const delayed = acts.map(a => {
      if (a.code !== test.code) return a;
      const b = Object.assign({}, a);
      const hpd = a.remaining_hours && a.remaining_hours_days ? a.remaining_hours / a.remaining_hours_days : null;
      b.duration_days = a.duration_days + TEST_DELAY_DAYS;
      if (a.remaining_duration !== undefined) b.remaining_duration = a.remaining_duration + TEST_DELAY_DAYS;
      if (hpd) { b.remaining_hours_days = a.remaining_hours_days + TEST_DELAY_DAYS; b.remaining_hours = a.remaining_hours + TEST_DELAY_DAYS * hpd; }
      return b;
    });
    const after = E.computeCPMSalvaging(delayed, rels, opts);
    const tBefore = base.nodes[test.code], tAfter = after.nodes[test.code];
    const fAfter = after.nodes[fin.code];
    const testShift = tAfter.ef - tBefore.ef;          // calendar days the test activity's finish moved
    const finishShift = fAfter.ef - fin.n.ef;           // calendar days the project finish moved
    const pass = testShift > 0 && finishShift >= testShift - 2;   // tolerance: calendar rounding at the boundary
    return Object.assign(out, {
      status: pass ? 'pass' : 'fail', reason: pass ? 'finishFollows' : 'finishDoesNotFollow',
      testCode: test.code, testShift, finishShift, finishAfter: fAfter.ef_date
    });
  }

  function run(project, xerText) {
    const E = getEngine();
    if (!E) throw new Error('ENGINE_MISSING');
    const input = project.format === 'XER' && xerText
      ? inputsFromXER(E, xerText, project.projId)
      : inputsFromProject(project);
    const r = criticalPathTest(input);
    r.calendarNote = input.calendarNote;
    r.dataDate = input.opts.dataDate;
    // engine node lookup by the activity key used in dcma-core (XER: task_code; MSP: UID)
    r.nodeFor = a => (r.base && r.base.nodes ? r.base.nodes[input.calendarNote === 'std5' ? String(a.key) : a.id] : null);
    r.chainActs = (r.chain || []).map(c => input.calendarNote === 'std5' ? project.byKey[c] : project.activities.find(a => a.id === c)).filter(Boolean);
    if (input.blankLags) r.blankLags = input.blankLags;
    // map engine codes back to the IDs users see
    if (input.calendarNote === 'std5') {
      const id = code => (project.byKey[code] ? project.byKey[code].id : code);
      if (r.testCode) r.testCode = id(r.testCode);
      if (r.finishCode) r.finishCode = id(r.finishCode);
    }
    return r;
  }

  const api = { run, criticalPathTest, inputsFromXER, inputsFromProject, TEST_DELAY_DAYS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.DCMA_CPM = api;
})(typeof window !== 'undefined' ? window : globalThis);
