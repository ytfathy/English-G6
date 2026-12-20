/* Smart Test Generator + Student Progress Tracking */
{
const EM = () => window.EM;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const norm = v => String(v || "").trim().toLowerCase().replace(/^\$/, "").replace(/^mr\.?\s*/, "").replace(/^(a|an|the)\s+/, "").replace(/[.!]$/, "").replace(/\s+/g, " ");
const TYPES = { mc: "Multiple Choice", tf: "True or False", fill: "Fill in the Blanks", match: "Matching", short: "Short Answer" };
const MARKS = { mc: 1, tf: 1, fill: 1, short: 2 };
const MINUTES = { mc: 1, tf: 0.5, fill: 1, match: 2, short: 3 };
const LV = { Recall: "easy", Understanding: "medium", Application: "hard", Analysis: "hard", Inference: "hard" };
const fmtDate = d => new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const fmtTime = s => `${Math.floor(s / 60)}m ${String(s % 60).padStart(2, "0")}s`;
const band = p => p === null || p === undefined ? ["Not Assessed", "na"] : p >= 90 ? ["Excellent", "ex"] : p >= 75 ? ["Good", "gd"] : p >= 50 ? ["Needs Practice", "np"] : ["Needs Improvement", "ni"];

/* ---------- question bank: built only from existing lesson content ---------- */
let BANK = null;
function buildBank() {
  const subjects = [], lessons = {}, qs = [];
  const add = q => { qs.push(q); lessons[q.lesson].count++; };
  const reg = (subj, unit, id, name, sec, link) => { lessons[id] = { id, name, subject: subj, unit, sec, link, count: 0 }; return id; };
  // Reading lessons
  const rd = { id: "reading", name: "Reading", units: [{ id: "reading-u1", name: "Stories and articles", lessons: [] }] };
  (window.LESSONS || []).forEach(L => {
    const lid = reg("reading", "reading-u1", L.id, L.shortTitle || L.title, "reading", `#${L.id}-learn`);
    rd.units[0].lessons.push(lid);
    L.mcq.forEach((m, i) => add({ id: `${lid}:m${i}`, lesson: lid, type: "mc", diff: LV[m[6]] || "medium", prompt: m[0], options: m[1], answer: m[2], ex: m[3], vocab: m[5] === "vocab" }));
    L.tf.forEach((t, i) => add({ id: `${lid}:t${i}`, lesson: lid, type: "tf", diff: "easy", prompt: t[0], options: ["True", "False"], answer: t[1] ? 0 : 1, ex: t[2], vocab: t[4] === "vocab" }));
    (L.fill || []).forEach((f, i) => add({ id: `${lid}:f${i}`, lesson: lid, type: "fill", diff: "medium", prompt: "Fill in the blank.", pre: f[0], post: f[1], accept: f[2], ex: `Answer: ${f[2][0]}.` }));
    if (L.bank) L.bank.items.forEach((b, i) => add({ id: `${lid}:b${i}`, lesson: lid, type: "fill", diff: "easy", prompt: "Complete the sentence with a word from the box.", pre: b[0], post: b[1], accept: [b[2]], bank: L.bank.words, ex: `Answer: ${b[2]}.`, vocab: true }));
    const v = L.vocab; for (let i = 0; i < v.length; i += 4) { let g = v.slice(i, i + 4); if (g.length < 3) g = g.concat(v.slice(0, 4 - g.length)); add({ id: `${lid}:v${i}`, lesson: lid, type: "match", diff: "medium", prompt: "Match each word with its meaning.", pairs: g.map(x => [x.w, x.simple]), ex: g.map(x => `${x.w}: ${x.simple}`).join(" · "), vocab: true }); }
    if (v.length >= 4) v.forEach((x, i) => add({ id: `${lid}:w${i}`, lesson: lid, type: "mc", diff: "easy", prompt: `Which word means: "${x.simple}"?`, options: [x.w, ...shuffle(v.filter(y => y !== x)).slice(0, 3).map(y => y.w)], answer: 0, ex: `${x.w}: ${x.d}`, vocab: true }));
    L.short.forEach((s, i) => add({ id: `${lid}:s${i}`, lesson: lid, type: "short", diff: "medium", prompt: s[0], model: s[1], ex: s[1] }));
  });
  subjects.push(rd);
  // Skills: Reading Skills, Grammar, Writing
  const sk = [["readskills", "Reading Skills", window.READSKILLS], ["grammar", "Grammar", window.GRAMMAR], ["writing", "Writing", window.WRITING], ["spelling", "Spelling", window.SPELLING]];
  sk.forEach(([sid, sname, list]) => {
    if (!list || !list.length) return;
    const S = { id: sid, name: sname, units: [] };
    list.forEach(g => {
      const uname = g.unit || "Skills"; let U = S.units.find(u => u.name === uname);
      if (!U) { U = { id: `${sid}-${S.units.length + 1}`, name: uname, lessons: [] }; S.units.push(U); }
      const lid = reg(sid, U.id, g.id, `${g.code} ${g.title}`, sid, `#g-${g.id}-learn`);
      U.lessons.push(lid);
      g.qs.forEach((q, i) => { if (q.t === "spell") { const [pre, post] = q.s.split(/_{3,}/); return add({ id: `${lid}:q${i}`, lesson: lid, type: "fill", diff: q.lv || "medium", prompt: q.q, pre: pre.trim(), post: (post || "").trim(), accept: [q.o[0]], say: `${q.say}. ${q.s.replace(/_{3,}/, q.say)}`, ex: q.ex }); }
        add({ id: `${lid}:q${i}`, lesson: lid, type: q.o.length === 2 && /true/i.test(q.o[0]) ? "tf" : "mc", diff: q.lv || "medium", prompt: q.q, passage: q.s, options: q.o, answer: q.a, ex: q.ex }); });
    });
    subjects.push(S);
  });
  BANK = { subjects, lessons, qs };
  return BANK;
}
const bank = () => BANK || buildBank();
const qMax = q => q.type === "match" ? q.pairs.length : MARKS[q.type];

/* ---------- storage: per-student records ---------- */
const Store = { mode: "local", uid: null, db: null, user: null, teacher: false, ready: false, attempts: [], note: "", saving: false };
const LKEY = "iee-em-tests-v1";
const localData = () => { try { return JSON.parse(localStorage.getItem(LKEY) || "null") || { attempts: [], details: {} }; } catch (e) { return { attempts: [], details: {} }; } };
const localSave = d => { try { localStorage.setItem(LKEY, JSON.stringify(d)); return true; } catch (e) { return false; } };
const withTimeout = (p, ms = 10000) => Promise.race([p, new Promise((_, r) => setTimeout(() => r({ code: "timeout" }), ms))]);
async function initStore() {
  Store.mode = "local"; Store.attempts = localData().attempts; Store.ready = true;
}
async function saveAttempt(a) {
  const { answers, ...summary } = a;
  const d = localData();
  if (!d.attempts.some(x => x.id === a.id)) d.attempts.push(summary);
  d.details[a.id] = a; const ok = localSave(d); Store.attempts = d.attempts;
  if (!ok) Store.note = "This browser's storage is full or blocked, so the result could not be saved.";
  return ok ? "local" : "none";
}
async function updateAttempt(a) {
  const { answers, ...summary } = a; const d = localData();
  d.attempts = d.attempts.map(x => x.id === a.id ? summary : x); d.details[a.id] = a; localSave(d); Store.attempts = d.attempts;
}
async function loadAttempt(uid, id) { return localData().details[id] || null; }

/* ---------- grading ---------- */
function gradeItem(q, given) {
  const max = qMax(q);
  if (q.type === "short") return { ok: null, marks: 0, max, pending: !!(given && String(given).trim()) };
  if (q.type === "match") { const m = (given || []).reduce((n, g, i) => n + (g === i ? 1 : 0), 0); return { ok: m === max, marks: m, max }; }
  if (q.type === "fill") { const ok = q.accept.map(norm).includes(norm(given)); return { ok, marks: ok ? 1 : 0, max }; }
  const ok = given === q.answer; return { ok, marks: ok ? 1 : 0, max };
}
function totals(answers) {
  let got = 0, max = 0, correct = 0, incorrect = 0, pending = 0; const lessons = {};
  answers.forEach(a => {
    if (a.pending) { pending++; return; }
    got += a.marks; max += a.max; a.ok ? correct++ : incorrect++;
    const L = lessons[a.lesson] = lessons[a.lesson] || [0, 0]; L[0] += a.marks; L[1] += a.max;
  });
  return { got, max, correct, incorrect, pending, pct: max ? Math.round(got / max * 100) : 0, lessonScores: lessons };
}

/* ---------- test configuration ---------- */
let CFG = null, T = null, R = null;
function defaultCfg(subject) {
  const B = bank(); const S = B.subjects.find(s => s.id === subject) || B.subjects[0];
  return { subjects: [S.id], unit: "all", lessons: S.units.flatMap(u => u.lessons), diff: "mixed", types: Object.keys(TYPES), n: 10, title: "", focus: "all" };
}
// focus "vocab": Reading lessons give only their vocabulary questions; other subjects are unchanged.
const inFocus = (c, q) => c.focus !== "vocab" || q.vocab || subjOf(q.lesson) !== "reading";
const subjOf = l => (bank().lessons[l] || {}).subject;
const shownUnits = c => bank().subjects.filter(S => c.subjects.includes(S.id)).flatMap(S => S.units.map(u => ({ ...u, S })));
const unitLessons = c => shownUnits(c).filter(u => c.unit === "all" || u.id === c.unit).flatMap(u => u.lessons);
const subjNames = ids => ids.map(id => (bank().subjects.find(s => s.id === id) || {}).name || id);
function attSubjects(a) { return a.subjects || [...new Set((a.lessons || Object.keys(a.lessonScores || {})).map(subjOf).filter(Boolean))]; }
function subjPct(a, sid) { let g = 0, m = 0; Object.entries(a.lessonScores || {}).forEach(([l, v]) => { if (subjOf(l) === sid) { g += v[0]; m += v[1]; } }); return m ? Math.round(g / m * 100) : null; }
function pool(c) {
  const B = bank();
  return B.qs.filter(q => c.lessons.includes(q.lesson) && c.types.includes(q.type) && (c.diff === "mixed" || q.diff === c.diff) && inFocus(c, q));
}
function autoTitle(c) {
  const B = bank(); const subs = [...new Set(c.lessons.map(subjOf))];
  const names = c.lessons.map(l => B.lessons[l].name);
  return `${subs.length > 1 ? "Mixed" : subjNames(subs)[0] || "English"}${c.focus === "vocab" && subs.includes("reading") ? " vocabulary" : ""} test: ${names.length === 1 ? names[0] : names.length + " lessons"}`;
}
function generate(c, only) {
  const B = bank(); const P = only || pool(c);
  const by = {}; c.lessons.forEach(l => by[l] = shuffle(P.filter(q => q.lesson === l)));
  const pick = []; let k = 0; const ls = c.lessons.filter(l => by[l].length);
  while (pick.length < Math.min(c.n, P.length) && ls.length && k < 5000) { const l = ls[k % ls.length]; if (by[l].length) pick.push(by[l].pop()); k++; }
  const items = shuffle(pick).map(q => ({ q, ord: q.options ? (q.type === "tf" ? [0, 1] : shuffle(q.options.map((_, i) => i))) : null, mord: q.type === "match" ? shuffle(q.pairs.map((_, i) => i)) : null }));
  const lessons = c.lessons.filter(l => pick.some(q => q.lesson === l));
  const subs = [...new Set(lessons.map(subjOf))];
  const units = [...new Set(lessons.map(l => B.lessons[l].unit))].map(u => B.subjects.flatMap(S => S.units).find(x => x.id === u).name);
  return { id: "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), title: c.title || autoTitle(c), subject: subs.length === 1 ? subs[0] : "mixed", subjects: subs, subjectName: subjNames(subs).join(" + "), unit: units.join(", "), lessons, items, answers: {}, flags: {}, i: 0, start: null, submitted: false };
}

const wrongOf = A => A.answers.filter(a => !a.ok && !a.pending);
// A new test made only of the questions answered wrong (or left empty) in attempt A.
function retryTest(A) {
  const B = bank(); const qs = wrongOf(A).map(a => B.qs.find(q => q.id === a.qid)).filter(Boolean);
  const c = { subjects: attSubjects(A), unit: "all", lessons: [...new Set(qs.map(q => q.lesson))], diff: "mixed", types: Object.keys(TYPES), n: qs.length, title: "Retry: " + A.title.replace(/^Retry: /, "") };
  return generate(c, qs);
}

/* ---------- views ---------- */
function syncBanner() {
  return `<div class="tnote ok">Your tests and progress are saved in this browser on this device.${Store.note ? " " + esc(Store.note) : ""}</div>`;
}
function createView() {
  const B = bank(); if (!CFG) CFG = defaultCfg(B.subjects[0].id);
  const allUnits = shownUnits(CFG); const units = allUnits.filter(u => CFG.unit === "all" || u.id === CFG.unit);
  const multi = CFG.subjects.length > 1;
  const avail = pool(CFG).length; CFG.n = Math.max(1, Math.min(CFG.n, avail || 1));
  const typeCount = t => B.qs.filter(q => CFG.lessons.includes(q.lesson) && q.type === t && (CFG.diff === "mixed" || q.diff === CFG.diff) && inFocus(CFG, q)).length;
  return `<section class="band tband"><div class="wrap"><h1>Create a Test</h1><p class="lead" style="color:#e9ecff">Choose the lessons and question types. The test uses only questions from the lessons you pick.</p>${syncBanner()}</div></section>
  <section class="band"><div class="wrap tcreate">

    <div class="tstep"><span class="sn">1</span><div><div class="row" style="justify-content:space-between"><b>Subjects</b><span class="row"><button class="btn ghost sm" id="tc-sall">All subjects</button></span></div><p class="ref" style="white-space:normal;margin:2px 0 0">Choose one subject, or several to make a mixed test.</p><div class="chips">${B.subjects.map(s => `<label class="chip ${CFG.subjects.includes(s.id) ? "on" : ""}"><input type="checkbox" data-ts="${s.id}" ${CFG.subjects.includes(s.id) ? "checked" : ""}>${esc(s.name)}</label>`).join("")}</div>
      ${CFG.subjects.includes("reading") ? `<div style="margin-top:12px"><b>Reading stories: test on</b><div class="chips">${[["all", "Whole story"], ["vocab", "Vocabulary only"]].map(([k, v]) => `<button class="chip ${(CFG.focus || "all") === k ? "on" : ""}" data-tf="${k}">${v}</button>`).join("")}</div></div>` : ""}</div></div>
    <div class="tstep"><span class="sn">2</span><div><label for="tc-unit"><b>Unit</b></label><select id="tc-unit" ${allUnits.length ? "" : "disabled"}><option value="all">All units (${allUnits.length})</option>${allUnits.map(u => `<option value="${u.id}" ${u.id === CFG.unit ? "selected" : ""}>${multi ? esc(u.S.name) + ": " : ""}${esc(u.name)}</option>`).join("")}</select></div></div>
    <div class="tstep"><span class="sn">3</span><div><div class="row" style="justify-content:space-between"><b>Lessons</b><span class="row"><button class="btn ghost sm" id="tc-all">Select all</button><button class="btn ghost sm" id="tc-none">Deselect all</button></span></div>
      <div class="tlessons">${units.map(u => `<div class="tunit"><span class="ref">${multi ? `<b>${esc(u.S.name)}</b> · ` : ""}${esc(u.name)}</span>${u.lessons.map(l => `<label class="tchk"><input type="checkbox" data-tl="${l}" ${CFG.lessons.includes(l) ? "checked" : ""}><span>${esc(B.lessons[l].name)}</span><small>${B.lessons[l].count} questions</small></label>`).join("")}</div>`).join("")}</div></div></div>
    <div class="tstep"><span class="sn">4</span><div><b>Difficulty</b><div class="chips">${["easy", "medium", "hard", "mixed"].map(d => `<button class="chip ${CFG.diff === d ? "on" : ""}" data-td="${d}">${d[0].toUpperCase() + d.slice(1)}</button>`).join("")}</div></div></div>
    <div class="tstep"><span class="sn">5</span><div><b>Question types</b><div class="chips">${Object.entries(TYPES).map(([k, v]) => `<label class="chip ${CFG.types.includes(k) ? "on" : ""}"><input type="checkbox" data-tt="${k}" ${CFG.types.includes(k) ? "checked" : ""}>${v} <small>(${typeCount(k)})</small></label>`).join("")}</div></div></div>
    <div class="tstep"><span class="sn">6</span><div><label for="tc-n"><b>Number of questions</b></label><div class="row"><input type="range" id="tc-n" min="1" max="${Math.max(1, avail)}" value="${CFG.n}" ${avail ? "" : "disabled"}><output id="tc-nv" class="big">${avail ? CFG.n : 0}</output><span class="ref">of ${avail} available</span></div></div></div>
    <div class="tstep"><span class="sn">7</span><div><label for="tc-title"><b>Test title</b> <span class="ref">optional</span></label><input type="text" id="tc-title" maxlength="80" placeholder="${esc(autoTitle(CFG))}" value="${esc(CFG.title)}"></div></div>
    <div class="row"><button class="btn gold" id="tc-go" ${avail ? "" : "disabled"}>Review test</button>${avail ? "" : `<span class="ref" style="white-space:normal">No questions match. Select at least one lesson and question type, or choose Mixed difficulty.</span>`}</div>
  </div></section>`;
}
function readyView() {
  if (!T || T.submitted) return createView();
  const B = bank(); const marks = T.items.reduce((n, it) => n + qMax(it.q), 0); const mins = Math.max(1, Math.round(T.items.reduce((n, it) => n + MINUTES[it.q.type], 0)));
  const byType = {}; T.items.forEach(it => byType[it.q.type] = (byType[it.q.type] || 0) + 1);
  return `<section class="band tband"><div class="wrap"><h1>${esc(T.title)}</h1><p class="lead" style="color:#e9ecff">${esc(T.subjectName)} · ${esc(T.unit)}</p></div></section>
  <section class="band"><div class="wrap grid2"><div>
    <div class="kpis"><div class="kpi"><b>${T.items.length}</b><span>Total questions</span></div><div class="kpi"><b>${marks}</b><span>Total marks</span></div><div class="kpi"><b>~${mins} min</b><span>Estimated time</span></div></div>
    <h3 style="margin-bottom:8px">Lessons in this test</h3><ul class="tick">${T.lessons.map(l => `<li>${esc(B.lessons[l].name)} <span class="ref">${T.items.filter(it => it.q.lesson === l).length} questions</span></li>`).join("")}</ul>
    <h3 style="margin:16px 0 8px">Question types</h3><p>${Object.entries(byType).map(([k, v]) => `${TYPES[k]}: ${v}`).join(" · ")}</p>
  </div><div class="panel"><h3>Before you start</h3><ul class="tick"><li>One question at a time. Use Next, Previous or the question panel to move around.</li><li>Flag any question you want to come back to.</li><li>Multiple choice, true or false, fill-in and matching are marked automatically. For short answers, you compare your answer with the model answer and mark it yourself after you submit.</li><li>Your result is saved when you submit.</li></ul>
  <div class="row" style="margin-top:14px"><button class="btn gold" id="tr-start">Start test</button><a class="btn ghost" href="#test-create">Change settings</a></div></div></div></section>`;
}
function qBody(it, i, review) {
  const q = it.q, a = T.answers[i];
  const say = q.say ? window.EM.sayBtn(q.say, "Hear the word") : window.EM.sayBtn(q.prompt + (q.passage ? " " + q.passage.replace(/\*\*/g, "").replace(/_{3,}/g, "blank") : ""), "");
  let body = "";
  if (q.passage) body += `<p class="gs">${esc(q.passage).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>').replace(/_{3,}/g, '<span class="blank"></span>')}</p>`;
  if (q.type === "mc" || q.type === "tf") body += `<div class="opts ${q.type === "tf" ? "two" : ""}">${it.ord.map(k => `<button class="opt ${a === k ? "pick" : ""}" data-ta="${k}">${q.type === "mc" ? `<b>${"ABCD"[it.ord.indexOf(k)]}</b>` : ""}${esc(q.options[k])}</button>`).join("")}</div>`;
  if (q.type === "fill") body += `<p class="gs">${esc(q.pre)} ${q.bank ? `<select id="tfill" class="inl" aria-label="Your answer"><option value="">Choose…</option>${q.bank.map(w => `<option ${a === w ? "selected" : ""}>${esc(w)}</option>`).join("")}</select>` : `<input type="text" id="tfill" class="inl" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" value="${esc(a || "")}">`} ${esc(q.post)}</p>${q.bank ? `<p class="ref">Word box: ${q.bank.map(esc).join(" · ")}</p>` : ""}`;
  if (q.type === "match") body += `<div class="tmatch">${q.pairs.map((p, r) => `<div class="tmrow"><b>${esc(p[0])}</b><select data-tm="${r}" aria-label="Meaning of ${esc(p[0])}"><option value="">Choose the meaning…</option>${it.mord.map(k => `<option value="${k}" ${a && a[r] === k ? "selected" : ""}>${esc(q.pairs[k][1])}</option>`).join("")}</select></div>`).join("")}</div>`;
  if (q.type === "short") body += `<textarea id="tshort" aria-label="Your answer" placeholder="Write your answer in a complete sentence…">${esc(a || "")}</textarea>`;
  return `<div class="q tq"><div class="qt"><div><span class="ref">${TYPES[q.type]} · ${qMax(q)} mark${qMax(q) > 1 ? "s" : ""}</span><h3 style="margin-top:4px">${i + 1}. ${esc(q.prompt)}</h3></div>${say}</div>${body}</div>`;
}
const answered = i => { const a = T.answers[i], q = T.items[i].q; if (a === undefined || a === null || a === "") return false; if (q.type === "match") return a.every(x => x !== null && x !== undefined); return String(a).trim() !== ""; };
function saveRun() {
  if (!T || T.submitted || !T.start) return;
  Drafts.save("test-run-" + T.id, T.title, T, T.items.filter((_, i) => answered(i)).length);
}
function runView() {
  if (!T || T.submitted) return createView();
  if (!T.start) T.start = Date.now();
  saveRun();
  const n = T.items.length, done = T.items.filter((_, i) => answered(i)).length;
  return `<section class="band trun"><div class="wrap">
    ${Drafts.status("test-run-" + T.id)}<div class="tbar"><div><b>${esc(T.title)}</b><span class="ref" id="ttime"></span></div><div class="bar" style="flex:1;min-width:120px"><i id="tprog" style="width:${done / n * 100}%"></i></div><span class="ref" id="tdone">${done}/${n} answered</span><button class="btn gold sm" id="tsub">Submit test</button></div>
    <div class="tlay"><div id="tq">${qBody(T.items[T.i], T.i)}</div>
      <aside class="tnav"><b>Questions</b><div class="tgrid">${T.items.map((_, i) => `<button class="tn ${i === T.i ? "cur" : ""} ${answered(i) ? "ans" : ""} ${T.flags[i] ? "flag" : ""}" data-tg="${i}" aria-label="Question ${i + 1}${answered(i) ? ", answered" : ", unanswered"}${T.flags[i] ? ", flagged" : ""}">${i + 1}</button>`).join("")}</div>
      <div class="tleg"><span><i class="ans"></i>Answered</span><span><i></i>Unanswered</span><span><i class="flag"></i>Flagged</span></div></aside></div>
    <div class="row tctl"><button class="btn ghost" id="tprev" ${T.i ? "" : "disabled"}>← Previous</button><button class="btn ghost" id="tflag">${T.flags[T.i] ? "Unflag" : "Flag for review"}</button><button class="btn" id="tnext" ${T.i < n - 1 ? "" : "disabled"}>Next →</button></div>
  </div></section><div id="tmodal"></div>`;
}
function resultView(A) {
  if (!A) return createView();
  const B = bank();
  const weak = Object.entries(A.lessonScores).map(([l, v]) => [l, Math.round(v[0] / v[1] * 100)]).filter(x => x[1] < 75);
  const items = A.answers.map((a, i) => { const q = B.qs.find(x => x.id === a.qid); if (!q) return ""; let your = "", right = "";
    if (q.type === "mc" || q.type === "tf") { your = a.given === null || a.given === undefined ? "No answer" : q.options[a.given]; right = q.options[q.answer]; }
    if (q.type === "fill") { your = a.given || "No answer"; right = q.accept[0]; }
    if (q.type === "match") { your = (a.given || []).map((g, r) => `${q.pairs[r][0]} → ${g === null || g === undefined ? "?" : q.pairs[g][1]}`).join("; "); right = q.pairs.map(p => `${p[0]} → ${p[1]}`).join("; "); }
    if (q.type === "short") { your = a.given || "No answer"; right = q.model; }
    const st = a.pending ? ["Check with the model answer", "pend"] : a.ok ? ["Correct", "ok"] : q.type === "match" && a.marks ? [`${a.marks}/${a.max} pairs correct`, "no"] : ["Incorrect", "no"];
    return `<details class="q rv ${st[1]}" ${!a.ok && !a.pending ? "open" : ""}><summary><span>${i + 1}. ${esc(q.prompt)}${q.passage ? ` <span class="ref">${esc(q.passage.replace(/\*\*/g, "").slice(0, 60))}${q.passage.length > 60 ? "…" : ""}</span>` : ""}</span><span class="pill ${st[1]}">${st[0]}</span></summary>
      <p><b>Your answer:</b> ${esc(your)}</p><p><b>${q.type === "short" ? "Model answer" : "Correct answer"}:</b> ${esc(right)}</p>${q.type !== "short" ? `<p class="ref" style="white-space:normal">${esc(q.ex)}</p>` : ""}<p class="ref">${esc(B.lessons[q.lesson].name)} · ${a.marks}/${a.max} mark${a.max > 1 ? "s" : ""}</p></details>`; }).join("");
  return `<section class="band tband"><div class="wrap"><h1>${esc(A.title)}</h1><p class="lead" style="color:#e9ecff">${esc(A.subjectName)} · ${fmtDate(A.date)} · time taken ${fmtTime(A.time)}</p></div></section>
  <section class="band"><div class="wrap">
    ${R && R.id === A.id && R.savedTo ? `<div class="tnote ${R.savedTo === "db" ? "ok" : ""}">${R.savedTo === "db" ? "Saved to your progress record." : esc(Store.note)}</div>` : ""}
    ${selfMark(A)}
    <div class="score"><span class="big">${A.pct}%</span><div><b style="font:700 22px 'Baloo 2'">${A.got} of ${A.max} marks</b><br>${A.correct} correct · ${A.incorrect} incorrect${A.pending ? ` · ${A.pending} short answer${A.pending > 1 ? "s" : ""} still to check` : ""}</div></div>
    ${wrongOf(A).length ? `<div class="row" style="margin:0 0 16px"><button class="btn gold" data-retry="${esc(A.id)}">Retry wrong questions (${wrongOf(A).length})</button></div>` : ""}
    <div class="grid2"><div><h2 style="margin-bottom:10px">Answers and explanations</h2>${items}</div>
    <div><div class="panel"><h3 style="margin-bottom:10px">By lesson</h3>${Object.entries(A.lessonScores).map(([l, v]) => { const p = Math.round(v[0] / v[1] * 100); return lessonBar(B.lessons[l] ? B.lessons[l].name : l, p); }).join("")}</div>
    <div class="panel" style="margin-top:14px"><h3 style="margin-bottom:8px">Needs improvement</h3>${weak.length ? weak.map(([l, p]) => `<div class="row" style="justify-content:space-between;margin-bottom:8px"><span>${esc(B.lessons[l].name)} (${p}%)</span><button class="btn sm" data-prac="${l}">Practice this lesson</button></div>`).join("") : "<p>No weak lessons in this test. Well done!</p>"}</div>
    <div class="row" style="margin-top:14px"><a class="btn" href="#progress">See my progress</a><a class="btn ghost" href="#test-create">Create another test</a></div></div></div>
  </div></section>`;
}
const lessonBar = (name, p, extra = "") => { const [lab, cls] = band(p); return `<div class="lbar"><div class="row" style="justify-content:space-between"><span>${esc(name)}</span><span class="badge ${cls}">${p === null ? lab : `${p}% · ${lab}`}</span></div><div class="bar"><i class="${cls}" style="width:${p || 0}%"></i></div>${extra}</div>`; };

/* ---------- progress dashboard ---------- */
let VIEW = null, FIL = { subject: "all", unit: "all", lesson: "all", from: "", to: "" }, chartRO = null;
function stats(atts) {
  const B = bank(); const per = {};
  atts.forEach(a => Object.entries(a.lessonScores || {}).forEach(([l, v]) => { if (!v[1]) return; const P = per[l] = per[l] || { pcts: [], last: null, n: 0 }; P.pcts.push(v[0] / v[1] * 100); P.n++; if (!P.last || a.date > P.last) P.last = a.date; }));
  Object.values(per).forEach(P => P.avg = Math.round(P.pcts.reduce((x, y) => x + y, 0) / P.pcts.length));
  const subj = {}; atts.forEach(a => attSubjects(a).forEach(sid => { const p = subjPct(a, sid); if (p !== null) (subj[sid] = subj[sid] || []).push(p); }));
  const savg = Object.entries(subj).map(([s, v]) => [s, Math.round(v.reduce((x, y) => x + y, 0) / v.length)]);
  return { per, savg, B };
}
function dashboard(atts, who) {
  const { per, savg, B } = stats(atts);
  const tests = atts.length, avg = tests ? Math.round(atts.reduce((n, a) => n + a.pct, 0) / tests) : null, qn = atts.reduce((n, a) => n + a.total, 0);
  const sname = id => (B.subjects.find(s => s.id === id) || {}).name || id;
  const best = savg.slice().sort((a, b) => b[1] - a[1])[0], worst = savg.slice().sort((a, b) => a[1] - b[1])[0];
  const recs = [];
  Object.entries(per).sort((a, b) => b[1].avg - a[1].avg).forEach(([l, P]) => { const n = B.lessons[l] ? B.lessons[l].name : l; if (P.avg >= 90) recs.push([`You have mastered ${n} with an average of ${P.avg}%.`, null]); else if (P.avg < 75) recs.push([`You need more practice in ${n}. Your average score is ${P.avg}%.`, l]); });
  Object.values(B.lessons).filter(L => !per[L.id]).slice(0, 3).forEach(L => recs.push([`Try an assessment on ${L.name}. It has not been tested yet.`, L.id]));
  const subjects = B.subjects.map(S => `<div class="scard"><div class="row" style="justify-content:space-between"><h3>${esc(S.name)}</h3>${(() => { const s = savg.find(x => x[0] === S.id); return s ? `<span class="badge ${band(s[1])[1]}">${s[1]}% average</span>` : `<span class="badge na">Not Assessed</span>`; })()}</div>
    ${S.units.map(U => `<div class="sunit"><span class="ref">${esc(U.name)}</span>${U.lessons.map(l => { const P = per[l]; const L = B.lessons[l];
      return lessonBar(L.name, P ? P.avg : null, `<div class="lmeta"><span>${P ? `${P.n} attempt${P.n > 1 ? "s" : ""} · average ${P.avg}% · last ${fmtDate(P.last)}` : "No completed tests yet"}</span>${!who.other && (!P || P.avg < 75) ? `<button class="btn sm ${P ? "" : "ghost"}" data-prac="${l}">${P ? "Practice this lesson" : "Test this lesson"}</button>` : ""}</div>`); }).join("")}</div>`).join("")}</div>`).join("");
  const units = FIL.subject === "all" ? [] : B.subjects.find(s => s.id === FIL.subject).units;
  const lessonsF = Object.values(B.lessons).filter(L => (FIL.subject === "all" || L.subject === FIL.subject) && (FIL.unit === "all" || L.unit === FIL.unit));
  const hist = atts.slice().sort((a, b) => b.date.localeCompare(a.date));
  return `${tests ? "" : `<div class="tnote">${who.other ? "This student has not completed any tests yet." : "You haven't completed a test yet. Create one to start tracking your progress."} <a class="btn sm gold" href="#test-create" ${who.other ? "hidden" : ""}>Create a Test</a></div>`}
  <div class="kpis"><div class="kpi"><b>${tests}</b><span>Tests completed</span></div><div class="kpi"><b>${avg === null ? "–" : avg + "%"}</b><span>Overall average</span></div><div class="kpi"><b>${qn}</b><span>Questions answered</span></div><div class="kpi"><b class="sm">${best && (savg.length > 1 || best[1] >= 75) ? esc(sname(best[0])) : "–"}</b><span>Strongest subject</span></div><div class="kpi"><b class="sm">${worst && (savg.length > 1 ? worst[0] !== best[0] : worst[1] < 75) ? esc(sname(worst[0])) : "–"}</b><span>Needs improvement</span></div></div>
  <div class="grid2"><div>
    <h2 style="margin-bottom:6px">Assessment progress by lesson</h2><p class="ref" style="white-space:normal;margin-bottom:12px">Each bar is the average score on tests that covered that lesson. This is separate from lesson completion, which is shown under Learning activity.</p>
    <div class="scards">${subjects}</div>
  </div><div>
    <div class="panel"><h3 style="margin-bottom:10px">Progress over time</h3>
      <div class="filt"><select id="pf-sub" aria-label="Subject"><option value="all">All subjects</option>${B.subjects.map(s => `<option value="${s.id}" ${FIL.subject === s.id ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select>
      <select id="pf-unit" aria-label="Unit" ${units.length ? "" : "disabled"}><option value="all">All units</option>${units.map(u => `<option value="${u.id}" ${FIL.unit === u.id ? "selected" : ""}>${esc(u.name)}</option>`).join("")}</select>
      <select id="pf-les" aria-label="Lesson"><option value="all">All lessons</option>${lessonsF.map(L => `<option value="${L.id}" ${FIL.lesson === L.id ? "selected" : ""}>${esc(L.name)}</option>`).join("")}</select>
      <label>From <input type="date" id="pf-from" value="${FIL.from}"></label><label>To <input type="date" id="pf-to" value="${FIL.to}"></label></div>
      <div class="fig" id="pchart"><svg></svg></div><p class="ref" id="pchart-note" style="white-space:normal"></p></div>
    <div class="panel" style="margin-top:14px"><h3 style="margin-bottom:8px">Recommendations</h3>${recs.length ? `<ul class="recs">${recs.slice(0, 8).map(r => `<li><span>${esc(r[0])}</span>${r[1] && !who.other ? `<button class="btn sm ghost" data-prac="${r[1]}">Practice</button>` : ""}</li>`).join("")}</ul>` : "<p>Complete a test to get recommendations.</p>"}</div>
    <div class="panel" style="margin-top:14px"><h3 style="margin-bottom:8px">Test history</h3>${hist.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Test</th><th>Score</th><th>Time</th><th></th></tr></thead><tbody>${hist.map(a => `<tr><td style="white-space:nowrap">${fmtDate(a.date)}</td><td>${esc(a.title)}${a.pending ? ` <span class="badge np">${a.pending} to review</span>` : ""}</td><td style="text-align:right;white-space:nowrap"><b>${a.pct}%</b> <span class="ref">${a.got}/${a.max}</span></td><td style="white-space:nowrap">${fmtTime(a.time)}</td><td><button class="btn sm ghost" data-rev="${esc(a.id)}">Review</button></td></tr>`).join("")}</tbody></table></div>` : "<p>No tests yet.</p>"}</div>
  </div></div>`;
}
function chartPoints(atts) {
  return atts.filter(a => (FIL.subject === "all" || attSubjects(a).includes(FIL.subject)) && (FIL.unit === "all" || (a.units || []).includes(FIL.unit)) && (!FIL.from || a.date.slice(0, 10) >= FIL.from) && (!FIL.to || a.date.slice(0, 10) <= FIL.to))
    .map(a => { if (FIL.lesson === "all" && FIL.unit !== "all") { let g = 0, m = 0; Object.entries(a.lessonScores || {}).forEach(([l, v]) => { if ((bank().lessons[l] || {}).unit === FIL.unit) { g += v[0]; m += v[1]; } }); return m ? { d: a.date, p: Math.round(g / m * 100), t: a.title } : null; }
      if (FIL.lesson === "all") { const p = FIL.subject === "all" ? a.pct : subjPct(a, FIL.subject); return p === null ? null : { d: a.date, p, t: a.title }; } const v = (a.lessonScores || {})[FIL.lesson]; return v && v[1] ? { d: a.date, p: Math.round(v[0] / v[1] * 100), t: a.title } : null; })
    .filter(Boolean).sort((x, y) => x.d.localeCompare(y.d));
}
function drawChart(atts) {
  const box = $("#pchart"); if (!box) return; const svg = box.querySelector("svg");
  const pts = chartPoints(atts); const note = $("#pchart-note");
  const draw = () => {
    const W = box.clientWidth, H = box.clientHeight, ml = 40, mr = 16, mt = 16, mb = 34, w = W - ml - mr, h = H - mt - mb;
    if (!pts.length) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" fill="currentColor" opacity=".6" font-size="14">No tests match these filters yet</text>`; note.textContent = ""; return; }
    const x = i => ml + (pts.length === 1 ? w / 2 : i / (pts.length - 1) * w), y = p => mt + h - p / 100 * h;
    let s = [0, 25, 50, 75, 100].map(v => `<line x1="${ml}" x2="${ml + w}" y1="${y(v)}" y2="${y(v)}" stroke="currentColor" opacity=".12"/><text x="${ml - 8}" y="${y(v) + 4}" text-anchor="end" font-size="12" fill="currentColor" opacity=".7">${v}%</text>`).join("");
    s += `<line x1="${ml}" x2="${ml + w}" y1="${y(75)}" y2="${y(75)}" stroke="var(--ok)" stroke-dasharray="4 4" opacity=".6"/>`;
    s += `<polyline fill="none" stroke="var(--read)" stroke-width="3" stroke-linejoin="round" points="${pts.map((p, i) => `${x(i)},${y(p.p)}`).join(" ")}"/>`;
    const step = Math.ceil(pts.length / Math.max(1, Math.floor(w / 80)));
    s += pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.p)}" r="5" fill="var(--bg)" stroke="var(--read)" stroke-width="3"><title>${esc(p.t)}: ${p.p}%</title></circle>${i % step === 0 || i === pts.length - 1 ? `<text x="${x(i)}" y="${H - 10}" text-anchor="middle" font-size="12" fill="currentColor" opacity=".7">${new Date(p.d).toLocaleDateString("en-GB", { day: "numeric", month: "short" })}</text>` : ""}`).join("");
    const last = pts[pts.length - 1]; s += `<text x="${Math.min(x(pts.length - 1), ml + w - 4)}" y="${y(last.p) - 12}" text-anchor="end" font-size="13" font-weight="800" fill="var(--read)" style="paint-order:stroke;stroke:var(--panel);stroke-width:4px">${last.p}%</text>`;
    svg.innerHTML = s;
    note.textContent = pts.length > 1 ? `${pts.length} tests. Change from first to latest: ${last.p - pts[0].p >= 0 ? "+" : ""}${last.p - pts[0].p} points. Dashed line marks 75% (Good).` : "One test so far. Take another to see your trend.";
  };
  if (chartRO) chartRO.disconnect(); chartRO = new ResizeObserver(draw); chartRO.observe(box); draw();
}
function progressView() {
  const activity = window.EM.progress().replace("<h1>Your progress</h1>", "<h2>Learning activity</h2>").replace('<p class="lead">Saved in this browser on this device.</p>', '<p class="ref" style="white-space:normal;margin-bottom:12px">Lesson completion from practice activities, saved in this browser.</p>');
  VIEW = { atts: Store.attempts, other: false };
  return `<section class="band tband"><div class="wrap lhead"><div><h1>My progress</h1><p class="lead" style="color:#e9ecff">Test results, lesson by lesson, and how your scores change over time.</p></div><div class="row"><a class="btn gold" href="#test-create">Create a Test</a></div></div></section>
  <section class="band"><div class="wrap">${syncBanner()}${Store.ready ? dashboard(Store.attempts, { other: false }) : "<p>Loading your results…</p>"}</div></section>
  <section class="band" style="border-top:1px solid var(--line)"><div class="wrap">${activity}</div></section>`;
}

/* ---------- review a past attempt (and teacher marking) ---------- */
let REV = null;
async function openReview(id) {
  const uid = VIEW && VIEW.other ? VIEW.uid : Store.uid;
  REV = { id, uid, loading: true, other: !!(VIEW && VIEW.other) }; location.hash = "review-" + id;
  REV.a = await loadAttempt(uid, id); REV.loading = false; if ((location.hash || "").slice(1) === "review-" + id) EM().render();
}
function reviewView(id) {
  if (!REV || REV.id !== id) return `<section class="band"><div class="wrap"><p>This test review isn't open. <a href="#progress">Back to progress</a></p></div></section>`;
  if (REV.loading) return `<section class="band"><div class="wrap"><p>Loading test…</p></div></section>`;
  if (!REV.a) return `<section class="band"><div class="wrap"><p>The details of this test could not be found. <a href="#progress">Back to progress</a></p></div></section>`;
  let html = resultView(REV.a);
  const back = `<a class="btn ghost" href="#progress">← Back to progress</a>`;
  html = html.replace('<div class="row" style="margin-top:14px"><a class="btn" href="#progress">See my progress</a><a class="btn ghost" href="#test-create">Create another test</a></div>', `<div class="row" style="margin-top:14px">${back}</div>`);
  return html;
}
function selfMark(A) {
  const B = bank(); const sh = A.answers.map((a, i) => [a, i]).filter(([a]) => a.type === "short");
  if (!sh.length) return "";
  return `<div class="panel tmark" style="margin-bottom:16px"><h2 style="margin-bottom:6px">Check your short answers</h2><p class="ref" style="white-space:normal">Compare your answer with the model answer from the lesson and choose your marks honestly. Your score updates when you save.</p>${sh.map(([a, i]) => { const q = B.qs.find(x => x.id === a.qid); return `<div class="q"><b>${esc(q.prompt)}</b><p><b>Your answer:</b> ${esc(a.given || "No answer")}</p><p><b>Model answer:</b> ${esc(q.model)}</p><div class="row">${[[2, "Matches the model"], [1, "Partly right"], [0, "Not yet"]].map(([m, l]) => `<label class="chip ${!a.pending && a.marks === m ? "on" : ""}"><input type="radio" name="mk${i}" value="${m}" data-mk="${i}" ${!a.pending && a.marks === m ? "checked" : ""}>${l} (${m})</label>`).join("")}</div></div>`; }).join("")}<button class="btn" id="mk-save">Save my marks</button> <span class="ref" id="mk-note"></span></div>`;
}
async function saveMarks(A) {
  const a = JSON.parse(JSON.stringify(A));
  document.querySelectorAll("[data-mk]:checked").forEach(r => { const i = +r.dataset.mk, m = +r.value; a.answers[i].marks = m; a.answers[i].pending = false; a.answers[i].ok = m === a.answers[i].max; });
  Object.assign(a, totals(a.answers), { total: a.answers.length });
  await updateAttempt(a);
  if (R && R.id === a.id) R.a = a; if (REV && REV.id === a.id) REV.a = a;
  EM().render(); EM().toast("Marks saved");
}

/* ---------- submit ---------- */
async function submit() {
  if (!T || T.submitted || T.submitting) return; T.submitting = true;
  const B = bank();
  const answers = T.items.map((it, i) => { const g = T.answers[i] === undefined ? null : T.answers[i]; const r = gradeItem(it.q, g); return { qid: it.q.id, lesson: it.q.lesson, type: it.q.type, given: g, ...r }; });
  const t = totals(answers);
  const A = { id: T.id, uid: Store.uid || "local", title: T.title, subject: T.subject, subjects: T.subjects, subjectName: T.subjectName, unit: T.unit, units: [...new Set(T.lessons.map(l => B.lessons[l].unit))], lessons: T.lessons, date: new Date().toISOString(), total: answers.length, time: Math.round((Date.now() - T.start) / 1000), answers, ...t };
  if (localData().details[A.id]) { T.submitted = true; Drafts.remove("test-run-" + T.id); location.hash = "progress"; return; }
  const where = await saveAttempt(A);
  if (where === "local") Drafts.remove("test-run-" + A.id);
  T.submitted = true; R = { id: A.id, a: A, savedTo: where };
  location.hash = "test-result";
}
function confirmModal() {
  const n = T.items.length, done = T.items.filter((_, i) => answered(i)).length, fl = Object.values(T.flags).filter(Boolean).length;
  $("#tmodal").innerHTML = `<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mtitle"><div class="mbox"><h2 id="mtitle">Submit your test?</h2><p>You answered <b>${done} of ${n}</b> questions.${n - done ? ` <b>${n - done}</b> ${n - done > 1 ? "are" : "is"} unanswered and will be marked incorrect.` : ""}${fl ? ` ${fl} question${fl > 1 ? "s are" : " is"} flagged for review.` : ""}</p><p class="ref" style="white-space:normal">You can't change your answers after submitting.</p><div class="row"><button class="btn gold" id="tsub-yes">Submit test</button><button class="btn ghost" id="tsub-no">Keep working</button></div></div></div>`;
  $("#tsub-yes").focus();
}
function refreshRun() {
  saveRun();
  const n = T.items.length, done = T.items.filter((_, i) => answered(i)).length;
  $("#tprog").style.width = done / n * 100 + "%"; $("#tdone").textContent = `${done}/${n} answered`;
  document.querySelectorAll("[data-tg]").forEach(b => { const i = +b.dataset.tg; b.className = `tn ${i === T.i ? "cur" : ""} ${answered(i) ? "ans" : ""} ${T.flags[i] ? "flag" : ""}`; });
}
function go(i) { T.i = Math.max(0, Math.min(T.items.length - 1, i)); $("#tq").innerHTML = qBody(T.items[T.i], T.i); $("#tprev").disabled = !T.i; $("#tnext").disabled = T.i >= T.items.length - 1; $("#tflag").textContent = T.flags[T.i] ? "Unflag" : "Flag for review"; refreshRun(); $("#tq h3").focus?.(); }
let tick = null;
function startTick() { clearInterval(tick); tick = setInterval(() => { const el = $("#ttime"); if (!el || !T || T.submitted) { clearInterval(tick); return; } el.textContent = " · " + fmtTime(Math.round((Date.now() - T.start) / 1000)); }, 1000); }

/* ---------- events ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button, label.chip"); if (!b) return;
  if (b.id === "tc-all" || b.id === "tc-none") { CFG.lessons = b.id === "tc-all" ? unitLessons(CFG) : []; return EM().render(); }
  if (b.id === "tc-sall") { CFG.subjects = bank().subjects.map(s => s.id); CFG.unit = "all"; CFG.lessons = unitLessons(CFG); return EM().render(); }
  if (b.dataset.td) { CFG.diff = b.dataset.td; return EM().render(); }
  if (b.dataset.tf) { CFG.focus = b.dataset.tf; return EM().render(); }
  if (b.id === "tc-go") { CFG.title = ($("#tc-title").value || "").trim(); T = generate(CFG); location.hash = "test-ready"; return; }
  if (b.id === "tr-start") { T.start ||= Date.now(); saveRun(); location.hash = "test-run-" + T.id; return; }
  if (b.dataset.ta !== undefined && T && !T.submitted) { T.answers[T.i] = +b.dataset.ta; b.parentElement.querySelectorAll(".opt").forEach(x => x.classList.toggle("pick", x === b)); refreshRun(); return; }
  if (b.id === "tnext") return go(T.i + 1);
  if (b.id === "tprev") return go(T.i - 1);
  if (b.dataset.tg !== undefined) return go(+b.dataset.tg);
  if (b.id === "tflag") { T.flags[T.i] = !T.flags[T.i]; b.textContent = T.flags[T.i] ? "Unflag" : "Flag for review"; return refreshRun(); }
  if (b.id === "tsub") return confirmModal();
  if (b.id === "tsub-no") { $("#tmodal").innerHTML = ""; return; }
  if (b.id === "tsub-yes") { b.disabled = true; b.textContent = "Saving…"; return submit(); }
  if (b.dataset.prac) { const l = b.dataset.prac, L = bank().lessons[l]; CFG = { subjects: [L.subject], unit: L.unit, lessons: [l], diff: "mixed", types: Object.keys(TYPES), n: 10, title: `Practice: ${L.name}` }; CFG.n = Math.min(10, pool(CFG).length); T = generate(CFG); location.hash = "test-ready"; return; }
  if (b.dataset.retry) { const A = [R && R.a, REV && REV.a].find(x => x && x.id === b.dataset.retry); if (A) { T = retryTest(A); location.hash = "test-ready"; } return; }
  if (b.dataset.rev) return openReview(b.dataset.rev);
  if (b.id === "mk-save") { const h = (location.hash || "").slice(1); return saveMarks(h.startsWith("review-") ? REV.a : R.a); }
});
document.addEventListener("change", e => {
  const t = e.target;
  if (t.dataset.ts) { const id = t.dataset.ts; const B = bank(); const S = B.subjects.find(s => s.id === id); const ls = S.units.flatMap(u => u.lessons);
    if (t.checked) { CFG.subjects = B.subjects.map(s => s.id).filter(x => x === id || CFG.subjects.includes(x)); CFG.lessons = [...new Set([...CFG.lessons, ...ls])]; }
    else { CFG.subjects = CFG.subjects.filter(x => x !== id); CFG.lessons = CFG.lessons.filter(l => !ls.includes(l)); if (CFG.unit !== "all" && !shownUnits(CFG).some(u => u.id === CFG.unit)) CFG.unit = "all"; }
    return EM().render(); }
  if (t.id === "tc-unit") { CFG.unit = t.value; CFG.lessons = unitLessons(CFG); return EM().render(); }
  if (t.dataset.tl) { CFG.lessons = t.checked ? [...new Set([...CFG.lessons, t.dataset.tl])] : CFG.lessons.filter(l => l !== t.dataset.tl); return EM().render(); }
  if (t.dataset.tt) { CFG.types = t.checked ? [...new Set([...CFG.types, t.dataset.tt])] : CFG.types.filter(x => x !== t.dataset.tt); return EM().render(); }
  if (t.id === "tfill" && t.tagName === "SELECT") { T.answers[T.i] = t.value; return refreshRun(); }
  if (t.dataset.tm !== undefined) { const it = T.items[T.i]; const arr = (T.answers[T.i] || it.q.pairs.map(() => null)).slice(); arr[+t.dataset.tm] = t.value === "" ? null : +t.value; T.answers[T.i] = arr; return refreshRun(); }
  if (["pf-sub", "pf-unit", "pf-les", "pf-from", "pf-to"].includes(t.id)) {
    if (t.id === "pf-sub") { FIL.subject = t.value; FIL.unit = "all"; FIL.lesson = "all"; }
    if (t.id === "pf-unit") { FIL.unit = t.value; FIL.lesson = "all"; }
    if (t.id === "pf-les") FIL.lesson = t.value;
    if (t.id === "pf-from") FIL.from = t.value;
    if (t.id === "pf-to") FIL.to = t.value;
    const y = scrollY; EM().render(); scrollTo(0, y); return;
  }
});
document.addEventListener("input", e => {
  const t = e.target;
  if (t.id === "tc-n") { CFG.n = +t.value; $("#tc-nv").textContent = t.value; return; }
  if (t.id === "tc-title") { CFG.title = t.value; return; }
  if ((t.id === "tfill" && t.tagName === "INPUT") || t.id === "tshort") { T.answers[T.i] = t.value; refreshRun(); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape" && $("#tmodal .modal")) $("#tmodal").innerHTML = ""; });


/* ---------- router hook ---------- */
window.TESTS = {
  route(h) {
    if (h === "test-create") return { html: createView(), nav: "test" };
    if (h === "test-ready") return { html: readyView(), nav: "test" };
    if (/^test-run-[a-z0-9]+$/.test(h) || h === "test-run") {
      const route = h === "test-run" ? Drafts.list().find(d => d.route.startsWith("test-run-"))?.route : h;
      if (!route) return { html: createView(), nav: "test" };
      T = Drafts.read(route)?.state;
      if (!T || route !== "test-run-" + T.id || localData().details[T.id]) {
        Drafts.remove(route);
        return { html: createView(), nav: "test" };
      }
      return { html: runView(), nav: "test", after: startTick };
    }
    if (h === "test-result") return { html: resultView(R && R.a), nav: "test" };
    if (h === "progress") return { html: progressView(), nav: "progress", after: () => { if (Store.ready) drawChart(Store.attempts); } };
    if (h.startsWith("review-")) return { html: reviewView(h.slice(7)), nav: "progress" };
    return null;
  },
  _debug: () => ({ Store, bank: bank(), T, R })
};
initStore();
}
