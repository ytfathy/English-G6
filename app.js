{
const LS = window.LESSONS;
let L = LS[0];
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const KEY = "iee-english-mastery-v3";
const blank = () => ({ seen: {}, known: {}, quiz: null, quizN: 0, mastery: null, masteryN: 0, wrong: {}, right: {}, tf: {}, drafts: {}, fill: 0, self: {} });
let DB = { lessons: {}, last: null };
try { const d = JSON.parse(localStorage.getItem(KEY) || "null"); if (d && d.lessons) DB = d; } catch (e) {}
const st = id => (DB.lessons[id] = Object.assign(blank(), DB.lessons[id] || {}));
let S = st(L.id);
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(DB)); return true; } catch { return false; } };
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("show"); clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 1800); };
const log = (tag, ok) => { const o = ok ? S.right : S.wrong; o[tag] = (o[tag] || 0) + 1; };
const nm = l => l.shortTitle || l.title;

/* read aloud */
let speakingBtn = null;
const synth = window.speechSynthesis;
function speak(text, btn) {
  if (!synth) { toast("Read aloud is not available in this browser"); return; }
  if (speakingBtn === btn && synth.speaking) { synth.cancel(); btn.classList.remove("on"); speakingBtn = null; return; }
  synth.cancel(); if (speakingBtn) speakingBtn.classList.remove("on");
  const u = new SpeechSynthesisUtterance(text); u.lang = "en-US"; u.rate = .92;
  const v = synth.getVoices().find(v => /en(-|_)(US|GB)/i.test(v.lang)); if (v) u.voice = v;
  u.onend = u.onerror = () => { if (btn) btn.classList.remove("on"); speakingBtn = null; };
  speakingBtn = btn; if (btn) btn.classList.add("on"); synth.speak(u);
}
const sayBtn = (text, label = "Listen") => `<button class="say" data-say="${esc(text)}" aria-label="${esc(label || "Listen")}"><svg><use href="#spk"/></svg>${esc(label)}</button>`;

/* status */
function status(l) {
  const s = st(l.id);
  const seen = Object.keys(s.seen).length;
  if (s.mastery !== null && s.mastery >= 85) return [3, "Mastered"];
  if (s.seen.learn && s.seen.map && s.quiz !== null && s.mastery !== null) return [2, "Completed"];
  if (seen || s.quiz !== null) return [1, "In progress"];
  return [0, "Not started"];
}
function pct(l) {
  const s = st(l.id);
  const parts = [s.seen.learn, s.seen.map, Object.keys(s.known).length >= l.vocab.length, Object.keys(s.tf).length >= l.tf.length, s.quiz !== null, Object.keys(s.drafts).filter(k => wc(s.drafts[k]) > 10).length >= 1, s.mastery !== null];
  return Math.round(parts.filter(Boolean).length / parts.length * 100);
}
const ring = (p, col = "#f5b301") => `<svg class="ring" viewBox="0 0 64 64" aria-label="${p}% complete"><circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="8"/><circle cx="32" cy="32" r="26" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(p / 100 * 163.4).toFixed(1)} 200" transform="rotate(-90 32 32)"/><text x="32" y="38" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="Baloo 2">${p}%</text></svg>`;

/* pictures */
let uid = 0;
function tvSVG(anim) {
  const u = ++uid;
  const rows = Array.from({ length: 13 }, (_, i) => `<rect x="${86 + (i % 3) * 6}" y="${108 + i * 16}" width="${250 - (i % 4) * 22}" height="6" rx="3" fill="#7fd6ff" opacity="${.25 + (i % 5) * .1}"/>`).join("");
  return `<svg viewBox="0 0 520 400" role="img" aria-label="An old television set whose screen draws the picture line by line">
    <defs><clipPath id="scr${u}"><rect x="72" y="96" width="292" height="222" rx="26"/></clipPath>
    <linearGradient id="gl${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2f6f9a"/><stop offset="1" stop-color="#132a4a"/></linearGradient></defs>
    <use href="#tvset"/>
    <rect x="72" y="96" width="292" height="222" rx="26" fill="url(#gl${u})"/>
    <g clip-path="url(#scr${u})">${rows}
      <g opacity=".95"><circle cx="218" cy="178" r="34" fill="#cfefff"/><path d="M160 318c6-52 30-80 58-80s52 28 58 80z" fill="#cfefff"/><path d="M186 160c10-22 50-26 64 0" stroke="#132a4a" stroke-width="8" fill="none" stroke-linecap="round"/></g>
      ${anim ? `<rect class="scan" x="72" y="96" width="292" height="14" fill="#fff" opacity=".35"/>` : ""}
    </g>
    <path d="M92 116q40-14 90-8" stroke="#fff" stroke-width="6" opacity=".25" fill="none" stroke-linecap="round"/>
  </svg>`;
}
function lionSVG() {
  const u = ++uid;
  const grass = Array.from({ length: 26 }, (_, i) => `<path d="M${i * 21} 400q4-${22 + (i * 7) % 18} ${8 + (i % 3) * 3}-${34 + (i * 11) % 20}" stroke="#0d2a1c" stroke-width="5" fill="none" stroke-linecap="round"/>`).join("");
  const bulbs = [110, 200, 290, 380, 470].map((x, i) => `<g><path d="M${x} 196v14" stroke="#1b1308" stroke-width="3"/><circle class="blink" style="animation-delay:${i * .3}s" cx="${x}" cy="220" r="13" fill="#ffd84a"/><circle class="blink" style="animation-delay:${i * .3}s" cx="${x}" cy="220" r="34" fill="#ffd84a" opacity=".22"/></g>`).join("");
  return `<svg viewBox="0 0 520 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Flashing lion lights on a fence at night, with a lion's eyes watching from the dark">
    <defs><linearGradient id="sky${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1840"/><stop offset="1" stop-color="#2b3c7a"/></linearGradient></defs>
    <rect width="520" height="400" fill="url(#sky${u})"/>
    <circle cx="430" cy="70" r="30" fill="#f6edc9"/><circle cx="442" cy="62" r="28" fill="#1a2858"/>
    <g fill="#fff" opacity=".7"><circle cx="60" cy="50" r="2"/><circle cx="160" cy="90" r="1.6"/><circle cx="250" cy="40" r="2"/><circle cx="330" cy="110" r="1.4"/><circle cx="500" cy="140" r="1.6"/></g>
    <path d="M0 300q130-50 260-20t260-30v150H0z" fill="#13321f"/>
    <g><ellipse cx="400" cy="300" rx="70" ry="34" fill="#0a1d12"/><circle cx="382" cy="294" r="6" fill="#f5b301"/><circle cx="404" cy="294" r="6" fill="#f5b301"/><circle cx="382" cy="294" r="2.4" fill="#1a1205"/><circle cx="404" cy="294" r="2.4" fill="#1a1205"/></g>
    <g fill="#6b4524"><rect x="40" y="190" width="16" height="190" rx="3"/><rect x="250" y="186" width="16" height="194" rx="3"/><rect x="460" y="192" width="16" height="188" rx="3"/></g>
    <g fill="#8a5c31"><rect x="0" y="250" width="520" height="13" rx="4"/><rect x="0" y="300" width="520" height="13" rx="4"/></g>
    <path d="M0 196q130 22 260 0t260 0" stroke="#1b1308" stroke-width="3" fill="none"/>
    ${bulbs}
    <g fill="#e9e2d3"><ellipse cx="140" cy="352" rx="58" ry="28"/><circle cx="196" cy="336" r="18"/><rect x="100" y="364" width="10" height="36"/><rect x="164" y="364" width="10" height="36"/></g>
    <path d="M118 340q12 10 24 0" stroke="#3a2a1a" stroke-width="5" fill="none"/>
    ${grass}
  </svg>`;
}
function printSVG() {
  return `<svg viewBox="0 0 600 300" role="img" aria-label="A 3D printer building an object layer by layer"><rect width="600" height="300" fill="#41175f"/><g opacity=".12" stroke="#fff">${Array.from({length: 12}, (_, i) => `<path d="M${i * 55} 0v300"/>`).join("")}</g>
  <rect x="150" y="40" width="300" height="230" rx="14" fill="#2a0e3e" stroke="#f5b301" stroke-width="5"/><rect x="170" y="62" width="260" height="14" rx="7" fill="#f5b301"/>
  <g class="nozzle"><rect x="276" y="76" width="48" height="34" rx="6" fill="#fff"/><path d="M290 110h20l-10 16z" fill="#f5b301"/></g>
  <rect x="190" y="236" width="220" height="14" rx="4" fill="#b0305f"/>
  <g fill="#f5b301"><rect x="246" y="222" width="108" height="14" rx="3"/><rect x="254" y="208" width="92" height="14" rx="3" opacity=".9"/><rect x="262" y="194" width="76" height="14" rx="3" opacity=".8"/><rect x="270" y="180" width="60" height="14" rx="3" opacity=".7"/><rect x="280" y="166" width="40" height="14" rx="3" opacity=".6" class="blink"/></g>
  <g fill="#fff" font-family="Baloo 2" font-weight="800"><text x="40" y="120" font-size="26">3D</text><text x="478" y="150" font-size="20" fill="#f5b301">layer</text><text x="478" y="176" font-size="20">by layer</text></g></svg>`;
}
function boatSVG() {
  return `<svg viewBox="0 0 600 300" role="img" aria-label="A sailboat crossing the sea"><rect width="600" height="300" fill="#41175f"/><circle cx="480" cy="70" r="34" fill="#f5b301"/>
  <path d="M0 230q50-18 100 0t100 0 100 0 100 0 100 0 100 0v70H0z" fill="#2a0e3e"/><path d="M0 250q50-14 100 0t100 0 100 0 100 0 100 0 100 0" fill="none" stroke="#f5b301" stroke-width="3" opacity=".5"/>
  <path d="M190 200h220l-30 34H220z" fill="#b0305f"/><path d="M300 60v140" stroke="#fff" stroke-width="6"/><path d="M306 70l80 120h-80z" fill="#fff"/><path d="M294 90l-70 100h70z" fill="#f5b301"/></svg>`;
}
const art = (l, anim) => l.art === "lions" ? lionSVG() : l.art === "print" ? printSVG() : l.art === "boat" ? boatSVG() : tvSVG(anim);

/* views */
const isOpen = k => k === "reading" || (k === "spelling" && (window.SPELLING || []).length) || (k === "readskills" && (window.READSKILLS || []).length) || (k === "grammar" && (window.GRAMMAR || []).length) || (k === "writing" && (window.WRITING || []).length);
const MODS = [
  ["reading", "Reading", "m-r", "i-book", `${LS.length} lessons ready to read and practise.`],
  ["readskills", "Reading Skills", "m-k", "i-skill", (window.READSKILLS || []).length ? `${window.READSKILLS.length} skill ready: ${window.READSKILLS[0].title.toLowerCase()}.` : "Author's purpose, main idea, inference and more."],
  ["grammar", "Grammar", "m-g", "i-gram", (window.GRAMMAR || []).length ? `${window.GRAMMAR.length} skill ready: ${window.GRAMMAR[0].title.toLowerCase()}.` : "Rules, examples, common mistakes and graded exercises."],
  ["writing", "Writing", "m-w", "i-write", (window.WRITING || []).length ? `${window.WRITING.length} skill ready: ${window.WRITING[0].title.toLowerCase()}.` : "Paragraphs, letters, stories and a writing checklist."],
  ["spelling", "Spelling", "m-s", "i-spell", (window.SPELLING || []).length ? `${window.SPELLING.length} word lists ready to hear, spell and practise.` : "Syllables, phonics, listen-and-spell and word games."]
];
function current() { return LS.find(l => l.id === DB.last) || LS.find(l => status(l)[0] < 3) || LS[0]; }
function home() {
  return `<section class="band"><div class="wrap home">
    <div class="tv">${tvSVG(true)}</div>
    <div>
      <h1>Your English lessons, one line at a time</h1>
      <p class="lead">Every section is open: Reading, Reading Skills, Grammar, Writing and Spelling. Learn with infographics, practise with instant feedback, then test yourself.</p>
      <div class="row" style="margin:-4px 0 20px"><a class="btn gold" href="#test-create">Create a Test</a><a class="btn" href="#quick">Quick Review</a><a class="btn ghost" href="#progress">My progress</a></div>
      <div class="mods">${MODS.map(m => `<a class="mod ${m[2]} ${isOpen(m[0]) ? "" : "soon"}" href="#${m[0]}"><svg><use href="#${m[3]}"/></svg><h3>${m[1]}</h3><small>${m[4]}</small><span class="tag">${isOpen(m[0]) ? "Open" : "Coming soon"}</span></a>`).join("")}</div>
    </div></div></section>`;
}
function reading() {
  return `<section class="band plum"><div class="wrap">
    <h1>Reading</h1>
    <p class="lead">Each lesson has a study guide, story map, vocabulary cards, practice, a quiz, writing tasks and a mastery test, all built from your teacher's materials.</p>
    <div class="lessons">${LS.map((l, i) => { const [s, sl] = status(l); return `<div class="lcard"><div class="thumb">${art(l, false)}</div><div>
      <span class="ref" style="color:var(--mut)">Lesson ${i + 1}</span>
      <h2>${esc(l.title)}</h2><p style="color:var(--mut);margin:4px 0 0">${esc(l.sub)}${l.author ? " · " + esc(l.author) : ""}</p>
      <div class="meta"><span class="pill st-${s}">${esc(sl)}</span><span class="pill">${l.vocab.length} words</span><span class="pill">${l.mcq.length} MCQ · ${l.tf.length} true/false · ${l.short.length} short answers</span><span class="pill">${l.writing.length} writing tasks</span></div>
      <div class="bar" style="margin-bottom:14px"><i style="width:${pct(l)}%"></i></div>
      <div class="row"><a class="btn" href="#${l.id}-learn">${s ? "Continue lesson" : "Start lesson"}</a><a class="btn ghost" href="#${l.id}-quiz">Take the quiz</a><a class="btn ghost" href="#${l.id}-mastery">Mastery test</a></div>
    </div></div>`; }).join("")}</div>
    <p style="margin:18px 0 0;color:#e3d3f0">More reading lessons will be added here as new materials are uploaded.</p>
  </div></section>`;
}
const SOON = {
  grammar: ["Grammar", "#1d5bd6", "i-gram", ["Lessons by unit", "Simple rule explanations", "Grammar infographics", "Positive, negative and question forms", "Common mistakes", "Exercises that get harder", "Instant correction with reasons"]],
  spelling: ["Spelling", "#d9620a", "i-spell", ["Word meanings", "Syllable breakdown", "Phonics and pronunciation", "Missing-letter puzzles", "Unscramble the word", "Listen and spell", "Dictation"]],
  writing: ["Writing", "#1b8a4a", "i-write", ["Sentence and paragraph building", "Descriptive and narrative writing", "Opinion writing", "Formal and informal letters, emails", "Stories and essays", "Model answers", "Checklist feedback"]]
};
function soon(k) {
  const [n, c, ic, items] = SOON[k];
  return `<section class="band" style="background:${c}"><div class="wrap soonv">
    <div><h1>${n} is coming soon</h1><p class="lead" style="color:#fff;opacity:.9">This section opens as soon as its curriculum materials are uploaded. Here is what it will include:</p>
    <ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>
    <div class="row" style="margin-top:18px"><a class="btn gold" href="#reading">Go to Reading</a><a class="btn ghost" style="color:#fff;border-color:#fff" href="#home">Back home</a></div></div>
    <svg class="big" viewBox="0 0 48 48"><circle cx="24" cy="24" r="23" fill="rgba(255,255,255,.12)"/><use href="#${ic}" x="8" y="8" width="32" height="32"/></svg>
  </div></section>`;
}
const TABS = [["learn", "Learn"], ["map", "Story map"], ["vocab", "Vocabulary"], ["practice", "Practice"], ["short", "Short answers"], ["quiz", "Quiz"], ["writing", "Writing"], ["mastery", "Mastery test"]];
function lesson(tab) {
  S.seen[tab] = 1; DB.last = L.id; save();
  const guide = tab === "learn" || tab === "vocab" ? visualGuide(L, ICONS, esc) : "";
  const body = guide + { learn, map, vocab, practice, short, quiz, writing, mastery }[tab]();
  const idx = LS.indexOf(L);
  return `<section class="band plum" style="padding-bottom:22px"><div class="wrap lhead"><div><a href="#reading" style="color:#e3d3f0;font-weight:700">← Reading · Lesson ${idx + 1}</a><h1 style="margin-top:6px">${esc(L.title)}</h1><p style="margin:4px 0 0;color:#e3d3f0">${esc(L.sub)}${L.author ? " · " + esc(L.author) : ""}</p></div><div class="now" style="margin:0;background:rgba(255,255,255,.1)">${ring(pct(L))}<div><span>Lesson progress</span><b>${esc(status(L)[1])}</b></div></div></div></section>
  <div class="tabs" role="tablist">${TABS.map(t => `<a role="tab" href="#${L.id}-${t[0]}" class="${t[0] === tab ? "on" : ""}" aria-selected="${t[0] === tab}">${S.seen[t[0]] && t[0] !== tab ? "<i></i>" : ""}${L.vocabOnly && t[0] === "map" ? "Word map" : t[1]}</a>`).join("")}</div>
  <section class="band"><div class="wrap">${body}</div></section>`;
}
function learnWords() {
  const W = w => L.vocab.find(v => v.w === w);
  return `<div class="grid2"><div>
    <div class="sec"><div class="row" style="justify-content:space-between"><h2>This week's words</h2>${sayBtn(L.vocab.map(v => v.w + ". " + v.simple).join(" "), "Listen to all")}</div>
    <p style="font-size:18px;font-weight:700;margin:12px 0">${esc(L.mainIdea)}</p>
    ${L.groups.map(g => `<div class="panel sec"><h3 style="color:var(--read);margin-bottom:10px">${esc(g[0])}</h3><table class="stack"><tbody>${g[1].map(W).filter(Boolean).map(v => `<tr><td><b>${esc(v.w)}</b><br><span class="ref">${esc(v.pos)} · ${esc(v.syl)}</span></td><td>${esc(v.simple)}</td><td style="width:44px">${sayBtn(v.w + ". " + v.simple, "")}</td></tr>`).join("")}</tbody></table></div>`).join("")}</div>
    <div class="sec"><h2>Exam tips</h2><ul class="tick">${L.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div><div>
    <div class="panel sec"><h3 style="margin-bottom:10px">Learning objectives</h3><ul class="tick">${L.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
    <a class="btn" href="#${L.id}-map">Next: Word map →</a>
  </div></div>`;
}
function wordMap() {
  return `<div class="row" style="justify-content:space-between;margin-bottom:16px"><div><h2>Word map, card by card</h2><p style="color:var(--mut);margin:6px 0 0">Each card shows the word in syllables, its meaning, the sentence from the vocabulary card and a question to discuss with a partner.</p></div>${sayBtn(L.vocab.map(v => v.w + ". " + v.d).join(" "), "Read all")}</div>
  <div class="map">${L.vocab.map((v, i) => `<div class="mapc"><div class="top"><span class="num">${i + 1}</span><span class="ref">${esc(v.pos)} · ${esc(v.syl)}</span></div><h3>${esc(v.w)}</h3><p style="margin:0 0 8px">${esc(v.d)}</p><p style="margin:0 0 8px"><b>Example:</b> ${esc(v.ex)}</p>${v.talk ? `<p class="ref" style="margin:0;white-space:normal"><b>Talk about it:</b> ${esc(v.talk)}</p>` : ""}<div>${sayBtn(v.w + ". " + v.d + " " + v.ex)}</div></div>`).join("")}</div>`;
}
function learn() {
  if (L.vocabOnly) return learnWords();
  const nextL = LS[LS.indexOf(L) + 1];
  return `<div class="grid2"><div>
    <div class="sec"><div class="row" style="justify-content:space-between"><h2>Lesson summary</h2>${sayBtn(L.summary.join(" "), "Read whole summary")}</div>
    <p style="font-size:18px;font-weight:700;margin:12px 0">${esc(L.mainIdea)}</p>
    ${L.summary.map(p => `<div class="sumP"><p>${esc(p)}</p>${sayBtn(p, "")}</div>`).join("")}</div>
    ${L.genre ? `<div class="sec"><h2>Genre study</h2><div class="gen">${L.genre.map(g => `<div class="panel"><h3 style="color:var(--read);margin-bottom:6px">${esc(g[0])}</h3><p style="margin:0">${esc(g[1])}</p></div>`).join("")}</div></div>` : ""}
    <div class="sec"><h2>${esc(L.charHead || "Important characters")}</h2><table class="stack"><thead><tr><th>Name</th><th>Role</th></tr></thead><tbody>${L.characters.map(c => `<tr><td><b>${esc(c[0])}</b></td><td>${esc(c[1])}</td></tr>`).join("")}</tbody></table></div>
    <div class="sec"><h2>Exam tips</h2><ul class="tick">${L.tips.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div><div>
    <div class="panel sec"><h3 style="margin-bottom:10px">Learning objectives</h3><ul class="tick">${L.objectives.map(o => `<li>${esc(o)}</li>`).join("")}</ul></div>
    <div class="sec"><h2>${esc(L.tlHead || "Timeline")}</h2><ol class="tl">${L.timeline.map(t => `<li><b>${esc(t[0])}</b><span>${esc(t[1])}</span></li>`).join("")}</ol></div>
    <div class="panel sec"><h3 style="margin-bottom:8px">Key facts to memorize</h3><table><tbody>${L.facts.map(f => `<tr><td>${esc(f[0])}</td><td style="text-align:right;font-weight:800">${esc(f[1])}</td></tr>`).join("")}</tbody></table></div>
    <a class="btn" href="#${L.id}-map">Next: Story map →</a>
  </div></div>`;
}
function map() {
  if (L.vocabOnly) return wordMap();
  return `<div class="row" style="justify-content:space-between;margin-bottom:16px"><div><h2>Story map, part by part</h2><p style="color:var(--mut);margin:6px 0 0">Read each part in your textbook, then use these cards to check you understood it.</p></div>${sayBtn(L.map.map(m => m.t + ". " + m.s).join(" "), "Read all")}</div>
  <div class="map">${L.map.map((m, i) => `<div class="mapc"><div class="top"><span class="num">${i + 1}</span><span class="ref">${m.para}</span></div><h3>${esc(m.t)}</h3><p style="margin:0">${esc(m.s)}</p><div>${sayBtn(m.t + ". " + m.s)}</div></div>`).join("")}</div>`;
}
const ICONS = {
  scatter: '<g fill="#f5b301"><rect x="8" y="10" width="10" height="10" transform="rotate(20 13 15)"/><rect x="34" y="8" width="10" height="10" transform="rotate(-30 39 13)"/><rect x="22" y="30" width="10" height="10" transform="rotate(45 27 35)"/></g><rect x="40" y="36" width="10" height="10" fill="#fff" transform="rotate(10 45 41)"/>',
  eye: '<path d="M4 28q24-24 48 0-24 24-48 0z" fill="#fff"/><circle cx="28" cy="28" r="9" fill="#f5b301"/><circle cx="28" cy="28" r="4" fill="#41175f"/>',
  heart: '<path d="M28 48 8 28a11 11 0 0 1 20-14 11 11 0 0 1 20 14z" fill="#f5b301"/>',
  rows: '<g stroke="#fff" stroke-width="5" stroke-linecap="round"><path d="M8 14h40M8 24h40M8 34h40"/></g><path d="M8 44h40" stroke="#f5b301" stroke-width="5" stroke-linecap="round"/>',
  q: '<text x="10" y="40" font-size="34" font-weight="800" fill="#fff" font-family="Baloo 2">?</text><text x="30" y="30" font-size="24" font-weight="800" fill="#f5b301" font-family="Baloo 2">?</text><text x="36" y="50" font-size="18" font-weight="800" fill="#fff" font-family="Baloo 2">?</text>',
  bulb: '<path d="M28 6a15 15 0 0 0-9 27v7h18v-7A15 15 0 0 0 28 6z" fill="#f5b301"/><rect x="20" y="43" width="16" height="6" rx="2" fill="#fff"/>',
  sketch: '<path d="M8 40q8-20 16-6t16-14 10 6" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" stroke-dasharray="2 6"/><path d="M38 10l8 8-18 18h-8v-8z" fill="#f5b301"/>',
  cut: '<rect x="6" y="20" width="44" height="18" rx="4" fill="#fff"/><path d="M28 12v40" stroke="#f5b301" stroke-width="4" stroke-dasharray="5 4"/>',
  target: '<circle cx="28" cy="28" r="22" fill="#fff"/><circle cx="28" cy="28" r="14" fill="#41175f"/><circle cx="28" cy="28" r="6" fill="#f5b301"/>',
  spark: '<path d="M28 4l6 16 16 6-16 6-6 16-6-16-16-6 16-6z" fill="#f5b301"/>',
  house: '<path d="M6 28 28 8l22 20" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/><rect x="13" y="26" width="30" height="24" fill="#fff"/><rect x="24" y="34" width="9" height="16" fill="#f5b301"/>',
  cow: '<ellipse cx="28" cy="32" rx="16" ry="18" fill="#fff"/><ellipse cx="28" cy="42" rx="11" ry="7" fill="#f5b301"/><path d="M12 18 4 12M44 18l8-6" stroke="#fff" stroke-width="5" stroke-linecap="round"/><circle cx="21" cy="28" r="3" fill="#41175f"/><circle cx="35" cy="28" r="3" fill="#41175f"/>',
  paw: '<ellipse cx="28" cy="36" rx="13" ry="11" fill="#f5b301"/><g fill="#fff"><circle cx="12" cy="22" r="6"/><circle cx="22" cy="13" r="6"/><circle cx="34" cy="13" r="6"/><circle cx="44" cy="22" r="6"/></g>',
  whistle: '<path d="M8 22h26a12 12 0 1 1-12 12H8z" fill="#fff"/><circle cx="34" cy="34" r="5" fill="#f5b301"/><path d="M40 10l6-6M46 18h7" stroke="#f5b301" stroke-width="4" stroke-linecap="round"/>',
  field: '<path d="M2 50 22 22h12l20 28z" fill="#f5b301"/><g stroke="#41175f" stroke-width="3"><path d="M28 22v28M18 36l-6 14M38 36l6 14"/></g><circle cx="44" cy="12" r="7" fill="#fff"/>'
};
let match = null;
function vocab() {
  const known = Object.keys(S.known).length;
  return `<div class="row" style="justify-content:space-between;margin-bottom:14px"><div><h2>Vocabulary cards</h2><p style="color:var(--mut);margin:6px 0 0">Tap a card to flip it. Mark the words you know. You know <b id="kn">${known}</b> of ${L.vocab.length}.</p></div></div>
  <div class="cards">${L.vocab.map((v, i) => `<div class="card3d" data-i="${i}" tabindex="0" role="button" aria-label="Flip card: ${esc(v.w)}"><div class="in">
    <div class="face front"><div class="crow" style="justify-content:space-between"><svg class="ic" viewBox="0 0 56 56">${ICONS[v.ic] || ICONS.spark}</svg><span class="src">${v.src === "lesson" ? "Article word" : v.src === "card" ? "Vocabulary card" : "Glossary word"}</span></div>
      <div><div class="w">${esc(v.w)}</div><div style="opacity:.85">${esc(v.pos)} · ${esc(v.syl)}</div></div>
      <div class="crow"><button class="say" data-say="${esc(v.w)}" aria-label="Hear ${esc(v.w)}"><svg><use href="#spk"/></svg>Say it</button><button class="know ${S.known[v.w] ? "on" : ""}" data-know="${esc(v.w)}">${S.known[v.w] ? "Known ✓" : "I know it"}</button></div></div>
    <div class="face back"><div><b>Meaning:</b> ${esc(v.d)}</div><div><b>Simply:</b> ${esc(v.simple)}</div><div><b>Example:</b> ${esc(v.ex)}</div><div><b>${v.src === "card" && L.vocabOnly ? "Another example" : "In the text"}:</b> ${esc(v.ctx)}</div><div>${sayBtn(v.w + ". " + v.d + " " + v.ex)}</div></div>
  </div></div>`).join("")}</div>
  <div class="grid2" style="margin-top:34px"><div><h2>Match the meaning</h2><p style="color:var(--mut)">Pick a word, then its meaning. <span id="mstat"></span></p><div class="game" id="game"></div><button class="btn ghost sm" id="newgame" style="margin-top:12px">New round</button></div>
  <div><h2>Which word fits?</h2><p style="color:var(--mut)">Sentences from the lesson with one word missing.</p><div id="vq"></div></div></div>
  ${L.vocab.some(v => v.talk) ? `<div class="sec panel" style="margin-top:34px"><h2>Collaborative discussion</h2><p style="color:var(--mut)">Talk about these questions with a partner. Use the word in your answer.</p><ol style="padding-left:20px">${L.vocab.filter(v => v.talk).map(v => `<li style="margin-bottom:10px"><b>${esc(v.w)}:</b> ${esc(v.talk)} ${sayBtn(v.talk, "")}</li>`).join("")}</ol></div>` : ""}`;
}
const MN = () => Math.min(5, L.vocab.length);
function newMatch() {
  const pick = shuffle(L.vocab).slice(0, MN()).map(v => ({ w: v.w, simple: v.simple }));
  match = { words: shuffle(pick), defs: shuffle(pick.map(p => ({ ...p }))), sel: null, done: 0, miss: 0 };
  drawMatch();
}
function drawMatch() {
  const g = $("#game"); if (!g) return;
  g.innerHTML = match.words.map((v, i) => `<button class="tile ${match.sel === v.w ? "sel" : ""} ${v.ok ? "done" : ""}" data-mw="${esc(v.w)}" ${v.ok ? "disabled" : ""}>${esc(v.w)}</button><button class="tile ${match.defs[i].ok ? "done" : ""}" data-md="${esc(match.defs[i].w)}" ${match.defs[i].ok ? "disabled" : ""}>${esc(match.defs[i].simple)}</button>`).join("");
  $("#mstat").textContent = `${match.done}/${MN()} matched · ${match.miss} misses`;
}
let vqi = 0, vqs = [], vqScore = 0;
function vqDraw() {
  const box = $("#vq"); if (!box) return;
  if (vqi >= vqs.length) { box.innerHTML = `<div class="score"><span class="big">${vqScore}/${vqs.length}</span><div>Vocabulary check complete.<br><button class="btn gold sm" id="vqre" style="margin-top:8px">Try again</button></div></div>`; return; }
  const v = vqs[vqi]; const gap = v.ctx.replace(new RegExp(v.w.replace(/ /g, "\\s"), "i"), "_____");
  const opts = shuffle([v, ...shuffle(L.vocab.filter(x => x !== v)).slice(0, 3)]);
  box.innerHTML = `<div class="q"><div class="qt"><span>${vqi + 1}. ${esc(gap)}</span>${sayBtn(gap.replace("_____", "blank"), "")}</div><div class="opts">${opts.map(o => `<button class="opt" data-vq="${esc(o.w)}">${esc(o.w)}</button>`).join("")}</div><div id="vqfb"></div></div><div class="bar"><i style="width:${vqi / vqs.length * 100}%"></i></div>`;
}
let ord = [], ORD = [];
function practice() {
  const facts = L.fill.map((f, i) => `<li style="margin-bottom:12px">${esc(f[0])}<input type="text" class="inl" id="fill${i}" aria-label="Answer ${i + 1}" autocomplete="off">${esc(f[1])} <span id="fb${i}"></span></li>`).join("");
  return `<div class="grid2"><div>
    <h2>True or false</h2><p style="color:var(--mut)">Score: <b id="tfs">0</b> / ${L.tf.length}</p>
    ${L.tf.map((t, i) => `<div class="q"><div class="qt"><span>${i + 1}. ${esc(t[0])}</span>${sayBtn(t[0], "")}</div><div class="opts"><button class="opt" data-tf="${i}" data-v="1">True</button><button class="opt" data-tf="${i}" data-v="0">False</button></div><div id="tfb${i}"></div></div>`).join("")}
  </div><div>
    ${(L.order || L.orderIdx || []).length ? "" : "<!--"}<div class="sec"><h2>Put the events in order</h2><p style="color:var(--mut)">Use the arrows, then check.</p><ol class="order" id="ord"></ol><div class="row"><button class="btn sm" id="ordchk">Check order</button><button class="btn ghost sm" id="ordnew">Shuffle</button></div><div id="ordfb"></div></div>${(L.order || L.orderIdx || []).length ? "" : "-->"}
    <div class="sec panel"><h2>Fill in the blanks</h2><ol style="padding-left:20px;margin-top:12px">${facts}</ol><button class="btn sm" id="fillchk">Check answers</button></div>
    ${L.bank ? `<div class="sec panel"><h2>Complete the sentences</h2><p style="color:var(--mut)">Use: <b>${L.bank.words.map(esc).join(" · ")}</b></p><ol style="padding-left:20px">${L.bank.items.map((b, i) => `<li style="margin-bottom:12px">${esc(b[0])} <select class="inl" id="bk${i}" aria-label="Choose a word for sentence ${i + 1}"><option value="">Choose…</option>${L.bank.words.map(w => `<option>${esc(w)}</option>`).join("")}</select> ${esc(b[1])} <span id="bkf${i}"></span></li>`).join("")}</ol><button class="btn sm" id="bankchk">Check answers</button></div>` : ""}
  </div></div>`;
}
function drawOrd() { const o = $("#ord"); if (!o) return; o.innerHTML = ord.map((t, i) => `<li><span>${t[0] ? `<b>${esc(t[0])}</b> · ` : ""}${esc(t[1])}</span><button data-up="${i}" aria-label="Move up">↑</button><button data-dn="${i}" aria-label="Move down">↓</button></li>`).join(""); }
function short() {
  const groups = Object.keys(L.tags).filter(k => L.short.some(s => s[2] === k));
  return `<div class="grid2"><div><h2>Short-answer questions</h2><p style="color:var(--mut)">Answer in your head or on paper first, then reveal the model answer and mark yourself.</p>
    ${groups.map(g => `<h3 style="margin:22px 0 10px;color:var(--read)">${L.tags[g]}</h3>` + L.short.map((s, i) => s[2] !== g ? "" : `<div class="q"><div class="qt"><span>${i + 1}. ${esc(s[0])}</span>${sayBtn(s[0], "")}</div><details style="margin-top:6px"><summary>Show model answer</summary><div class="model">${esc(s[1])}</div><div class="row" style="margin-top:10px"><button class="btn sm ${S.self[i] === 1 ? "" : "ghost"}" data-self="${i}" data-v="1">I got it</button><button class="btn sm ${S.self[i] === 0 ? "" : "ghost"}" data-self="${i}" data-v="0">Review again</button></div></details></div>`).join("")).join("")}
  </div><div><div class="panel"><h2>Think deeper</h2><p style="color:var(--mut)">Critical-thinking questions. Discuss with a partner or write a paragraph.</p><ol style="padding-left:20px">${L.critical.map(c => `<li style="margin-bottom:8px">${esc(c)}</li>`).join("")}</ol><div class="model">${esc(L.criticalGuide)}</div></div></div></div>`;
}
let QZ = null;
function finishDraft(route) {
  if (save()) Drafts.remove(route);
  else toast("Result not saved. Check browser storage.");
}
function saveQuiz() {
  Drafts.save(L.id + "-quiz", L.title + " · Quiz", QZ, QZ.i + Number(QZ.ans));
}
function saveLessonTest(test, n) {
  const skill = !!test.g;
  const route = skill ? "g-" + test.g + "-test" : test.id + "-mastery";
  const title = skill ? G.title + " · Skill test" : L.title + " · Mastery test";
  if (n !== undefined) test.last = n;
  const count = Object.values(test.pick).filter(v => v !== "" && v !== undefined).length;
  Drafts.save(route, title, test, count);
}
function buildMCQ(list) { return list.map(m => { const idx = shuffle([0, 1, 2, 3]); return { q: m[0], o: idx.map(i => m[1][i]), a: idx.indexOf(m[2]), ex: m[3], tag: m[5], lv: m[6] }; }); }
function quiz() {
  QZ = Drafts.read(L.id + "-quiz")?.state || { id: L.id, items: buildMCQ(shuffle(L.mcq)), i: 0, score: 0, ans: false, done: false, tags: {} };
  saveQuiz();
  return Drafts.status(L.id + "-quiz") + `<div class="quiz" id="quizbox">${quizCard()}</div>`;
}
const tagBars = tags => Object.entries(tags).map(([t, v]) => `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>${L.tags[t]}</span><b>${v[0]}/${v[1]}</b></div><div class="bar"><i style="width:${v[0] / v[1] * 100}%"></i></div></div>`).join("");
function showQuizAnswer() {
  const it = QZ.items[QZ.i], ok = QZ.choice === it.a;
  document.querySelectorAll("[data-qo]").forEach(x => { x.disabled = true; if (+x.dataset.qo === it.a) x.classList.add("right"); else if (+x.dataset.qo === QZ.choice) x.classList.add("wrong"); }); $("#qfb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "Correct!" : "Not quite. The answer is " + esc(it.o[it.a]) + "."}</b> ${esc(it.ex)}</div><button class="btn" id="qn" style="margin-top:12px">${QZ.i + 1 < QZ.items.length ? "Next question" : "See results"}</button>`;
}
function quizCard() {
  const Q = QZ;
  if (Q.i >= Q.items.length) {
    document.getElementById("draft-status")?.parentElement.remove();
    Q.done = true; const p = Math.round(Q.score / Q.items.length * 100);
    if (!Q.saved) { Q.saved = 1; S.quiz = Math.max(S.quiz ?? 0, p); S.quizN++; finishDraft(Q.id + "-quiz"); }
    return `<div class="score"><span class="big">${Q.score}/${Q.items.length}</span><div><b style="font:700 24px 'Baloo 2'">${p}%</b><br>${p >= 85 ? "Excellent work!" : p >= 60 ? "Good effort. Review the parts below." : "Keep going. Reread the story map and try again."}</div></div>
    <h3 style="margin-bottom:8px">By section</h3>${tagBars(Q.tags)}
    <div class="row" style="margin-top:16px"><button class="btn" id="qre">New quiz</button><a class="btn ghost" href="#${L.id}-mastery">Mastery test</a></div>`;
  }
  const it = Q.items[Q.i];
  return `<div class="row" style="justify-content:space-between;margin-bottom:8px"><b>Question ${Q.i + 1} of ${Q.items.length}</b><span class="ref">${it.lv}</span></div><div class="bar" style="margin-bottom:14px"><i style="width:${Q.i / Q.items.length * 100}%"></i></div>
  <div class="q"><div class="qt"><h3>${esc(it.q)}</h3>${sayBtn(it.q + " " + it.o.map((o, k) => "ABCD"[k] + ", " + o).join(". "), "")}</div>
  <div class="opts">${it.o.map((o, k) => `<button class="opt" data-qo="${k}"><b>${"ABCD"[k]}</b>${esc(o)}</button>`).join("")}</div><div id="qfb"></div></div>`;
}
const wc = t => (t || "").trim().split(/\s+/).filter(Boolean).length;
function writing() {
  return `<h2>Reading comprehension and writing</h2><p style="color:var(--mut);max-width:60ch">Write your answer, then press Check to run the writing checklist. It checks length, capitals, end punctuation, text evidence and list format; your teacher marks the content. Drafts are saved in this browser.</p>
  ${L.writing.map((w, i) => `<div class="q" style="padding:18px"><div class="qt"><div><span class="ref">${esc(w.ref.replace(/^Reread pages? [\d–-]+/, "Reread the text"))}</span><h3 style="margin-top:4px">${i + 1}. ${esc(w.h)}</h3></div>${sayBtn(w.q, "")}</div><p style="margin-top:8px">${esc(w.q)}</p>
  ${w.note ? `<p class="ref" style="white-space:normal;margin-top:-4px">${esc(w.note)}</p>` : ""}
  <textarea id="wr${i}" data-wr="${i}" aria-label="Your answer to task ${i + 1}" placeholder="Write your answer here…">${esc(S.drafts[i] || "")}</textarea>
  <div class="row" style="justify-content:space-between;margin-top:8px"><span class="ref" id="wc${i}">${wc(S.drafts[i])} words · aim for ${w.min}+</span><div class="row"><button class="btn sm" data-chk="${i}">Check my writing</button>${w.m ? `<button class="btn ghost sm" data-model="${i}">Model answer</button>` : ""}</div></div>
  <div id="wfb${i}"></div>${w.m ? `<div class="model" id="wm${i}" hidden>${esc(w.m)}</div>` : ""}</div>`).join("")}`;
}
function checkWriting(i) {
  const w = L.writing[i], t = ($("#wr" + i).value || "").trim();
  const sents = t.split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean);
  const keysFound = w.keys.filter(k => t.toLowerCase().includes(k.toLowerCase()));
  const items = [
    [wc(t) >= w.min, `Length: ${wc(t)} words (aim for at least ${w.min})`],
    [sents.length > 0 && sents.every(s => /^[^a-z]/.test(s.replace(/^[\d.•\-\s)]+/, ""))), "Every sentence starts with a capital letter"],
    [t.length > 0 && /[.!?]$/.test(t), "Your answer ends with a full stop, question mark or exclamation mark"],
    [!/\bi\b/.test(t), 'The word "I" is always a capital letter'],
    [!/\b(\w+)\s+\1\b/i.test(t), "No repeated words by mistake"]
  ];
  if (w.keys.length) items.splice(4, 0, [keysFound.length >= Math.min(2, w.keys.length), `Uses details from the text (found: ${keysFound.join(", ") || "none yet"})`]);
  if (w.list) { const lines = t.split(/\n/).map(s => s.trim()).filter(Boolean); const nums = lines.filter(l => /^(\d+[.)]|[•\-*])/.test(l)).length; items.push([lines.length > 0 && !/^(\d+[.)]|[•\-*])/.test(lines[0]), "Has a title on the first line"], [nums >= w.list, `Lists ${w.list} things (found ${nums} numbered or bulleted lines)`]); }
  const ok = items.filter(x => x[0]).length;
  $("#wfb" + i).innerHTML = `<div class="fb ${ok === items.length ? "ok" : "no"}"><b>${ok} of ${items.length} checklist points</b><ul class="chk">${items.map(x => `<li><span class="${x[0] ? "y" : "n"}">${x[0] ? "✓" : "✗"}</span> ${esc(x[1])}</li>`).join("")}</ul>${ok === items.length ? (w.m ? "Great structure. Compare your ideas with the model answer." : "Great structure. Share your answer with your teacher.") : "Fix the ✗ points, then check again."}</div>`;
}
let MT = null;
function mastery() {
  if (!MT?.done || MT.id !== L.id) MT = Drafts.read(L.id + "-mastery")?.state;
  if (MT && MT.id === L.id && !MT.done) return Drafts.status(L.id + "-mastery") + masteryForm();
  return `<div class="grid2"><div><h2>Mastery test</h2><p style="color:var(--mut)">A fresh mixed test every time: multiple choice, true/false and vocabulary, spread evenly across all parts of the lesson. Score 85% or more to master the lesson.</p>
  <div class="panel" style="max-width:520px"><label for="mtf"><b>Test on</b></label><select id="mtf"><option value="all">Whole story</option><option value="vocab">Vocabulary only</option></select>
  <label for="mtn" style="display:block;margin-top:12px"><b>Number of questions</b></label><select id="mtn"><option value="12">12 questions</option><option value="20" selected>20 questions</option><option value="30">30 questions</option></select>
  <label for="mtt" style="display:block;margin-top:12px"><b>Time limit</b></label><select id="mtt"><option value="0">No timer</option><option value="10">10 minutes</option><option value="15" selected>15 minutes</option><option value="20">20 minutes</option></select>
  <button class="btn" id="mtgo" style="margin-top:16px">Start test</button></div></div>
  <div>${MT && MT.id === L.id && MT.done ? MT.result : `<div class="panel"><h3>Best score</h3><p style="font:800 48px/1 'Baloo 2';margin:8px 0">${S.mastery === null ? "–" : S.mastery + "%"}</p><p style="color:var(--mut)">${S.masteryN} attempt${S.masteryN === 1 ? "" : "s"}</p></div>`}</div></div>`;
}
function startMastery(n, mins, vocabOnly) {
  const pools = {}; Object.keys(L.tags).forEach(k => pools[k] = []);
  buildMCQ(L.mcq).forEach(m => pools[m.tag].push({ t: "mc", ...m }));
  L.tf.forEach(t => pools[t[4]].push({ t: "tf", q: t[0], o: ["True", "False"], a: t[1] ? 0 : 1, ex: t[2], tag: t[4] }));
  L.vocab.forEach(v => { const opts = shuffle([v.w, ...shuffle(L.vocab.filter(x => x !== v)).slice(0, 3).map(x => x.w)]); pools.vocab.push({ t: "mc", q: `Which word means: "${v.simple}"`, o: opts, a: opts.indexOf(v.w), ex: `${v.w}: ${v.d}`, tag: "vocab" }); });
  if (vocabOnly) Object.keys(pools).forEach(k => { if (k !== "vocab") pools[k] = []; });
  const order = Object.keys(pools); order.forEach(k => pools[k] = shuffle(pools[k]));
  const total = order.reduce((a, k) => a + pools[k].length, 0); n = Math.min(n, total);
  const items = []; let k = 0;
  while (items.length < n && k < 1000) { const p = pools[order[k % order.length]]; if (p.length) items.push(p.pop()); k++; }
  MT = { id: L.id, items: shuffle(items), pick: {}, done: false, end: mins ? Date.now() + mins * 60000 : 0 };
  saveLessonTest(MT);
  render();
}
function masteryForm() {
  return `<div class="quiz"><div class="row mbar" style="justify-content:space-between;position:sticky;top:140px;background:var(--bg);padding:8px 0;z-index:5"><b>Mastery test · ${MT.items.length} questions</b><span class="pill" id="timer">${MT.end ? "" : "No timer"}</span></div>
  ${MT.items.map((it, i) => `<div class="q"><div class="qt"><span>${i + 1}. ${esc(it.q)}</span><span class="ref">${it.t === "tf" ? "True/False" : it.tag === "vocab" ? "Vocabulary" : "Multiple choice"}</span></div><div class="opts">${it.o.map((o, k) => `<button class="opt ${MT.pick[i] === k ? "pick" : ""}" data-mt="${i}" data-k="${k}">${it.t === "tf" ? "" : `<b>${"ABCD"[k]}</b>`}${esc(o)}</button>`).join("")}</div></div>`).join("")}
  <div class="row"><button class="btn" id="mtsub">Submit test</button><span class="ref" id="mtleft"></span></div></div>`;
}
function submitMastery() {
  let sc = 0; const tags = {}; const rev = [];
  MT.items.forEach((it, i) => { const ok = MT.pick[i] === it.a; if (ok) sc++; log(it.tag, ok); tags[it.tag] = tags[it.tag] || [0, 0]; tags[it.tag][1]++; if (ok) tags[it.tag][0]++; else rev.push(`<div class="q"><b>${esc(it.q)}</b><div class="fb no">Your answer: ${MT.pick[i] === undefined ? "none" : esc(it.o[MT.pick[i]])} · Correct: <b>${esc(it.o[it.a])}</b><br>${esc(it.ex)}</div></div>`); });
  const p = Math.round(sc / MT.items.length * 100);
  S.mastery = Math.max(S.mastery ?? 0, p); S.masteryN++; finishDraft(MT.id + "-mastery");
  MT.done = true; clearInterval(MT.h);
  MT.result = `<div class="score"><span class="big">${p}%</span><div><b style="font:700 22px 'Baloo 2'">${sc} of ${MT.items.length} correct</b><br>${p >= 85 ? "Lesson mastered!" : "Review the answers below, then try a new test."}</div></div>
  ${tagBars(tags)}${rev.length ? `<h3 style="margin:18px 0 10px">Review your mistakes</h3>${rev.join("")}` : ""}`;
  render(); window.scrollTo({ top: 0 });
}
function progress() {
  const kp = LS.map(l => { const s = st(l.id); return [pct(l), s.mastery, Object.keys(s.known).length, l.vocab.length]; });
  const avg = Math.round(kp.reduce((a, k) => a + k[0], 0) / LS.length);
  const words = kp.reduce((a, k) => a + k[2], 0), wordsT = kp.reduce((a, k) => a + k[3], 0);
  const mastered = LS.filter(l => status(l)[0] === 3).length;
  const recs = [];
  const skills = LS.map(l => { const s = st(l.id);
    const rows = Object.keys(l.tags).map(t => { const r = s.right[t] || 0, w = s.wrong[t] || 0; const v = r + w ? Math.round(r / (r + w) * 100) : null; if (v !== null && v < 75) recs.push(t === "vocab" ? `${nm(l)}: practise the vocabulary cards and "Which word fits?" (${v}% so far).` : `${nm(l)}: reread the story map for "${l.tags[t]}" (${v}% so far), then redo the true/false questions.`); return `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>${l.tags[t]}</span><b>${v === null ? "No answers yet" : v + "%"}</b></div><div class="bar"><i style="width:${v || 0}%;background:${v !== null && v < 75 ? "var(--spell)" : "var(--read)"}"></i></div></div>`; }).join("");
    const unk = l.vocab.length - Object.keys(s.known).length; if (status(l)[0] && unk > 0) recs.push(`${nm(l)}: learn the ${unk} word${unk === 1 ? "" : "s"} you haven't marked as known.`);
    if (status(l)[0] && s.mastery === null) recs.push(`${nm(l)}: take the mastery test when you feel ready.`);
    return `<h3 style="margin:18px 0 10px;color:var(--read)">${esc(nm(l))}</h3>${rows}`; }).join("");
  const gskills = GR.map(g => { const s = gst(g.id); return `<h3 style="margin:18px 0 10px;color:var(--${g.sec === "writing" ? "write" : g.sec === "readskills" ? "rsk" : g.sec === "spelling" ? "spell" : "gram"})">${SEC[g.sec].name} ${esc(g.code)}: ${esc(g.title)}</h3>` + Object.keys(g.tags).map(t => { const r = s.right[t] || 0, w = s.wrong[t] || 0; const v = r + w ? Math.round(r / (r + w) * 100) : null; if (v !== null && v < 75) recs.push(`${g.code}: review "${g.tags[t]}" on the Learn tab (${v}% so far), then practise again.`); return `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>${g.tags[t]}</span><b>${v === null ? "No answers yet" : v + "%"}</b></div><div class="bar"><i style="width:${v || 0}%;background:${v !== null && v < 75 ? "var(--spell)" : "var(--gram)"}"></i></div></div>`; }).join(""); }).join("");
  if (!recs.length && !LS.some(l => status(l)[0])) recs.push(`Start with Lesson 1: ${nm(LS[0])}.`);
  return `<h1>Your progress</h1><p class="lead">Saved in this browser on this device.</p>
  <div class="kpis"><div class="kpi"><b>${avg}%</b><span>Reading complete</span></div><div class="kpi"><b>${mastered}/${LS.length}</b><span>Lessons mastered</span></div><div class="kpi"><b>${words}/${wordsT}</b><span>Words known</span></div><div class="kpi"><b>${LS.reduce((a, l) => a + Object.keys(st(l.id).drafts).filter(k => wc(st(l.id).drafts[k]) > 10).length, 0)}</b><span>Writing tasks started</span></div></div>
  <div class="grid2"><div><h2 style="margin-bottom:12px">Lessons</h2><table class="stack"><thead><tr><th>Module</th><th>Lesson</th><th>Best quiz</th><th>Best mastery</th><th>Status</th></tr></thead><tbody>
  ${LS.map(l => { const s = st(l.id); const [a, b] = status(l); return `<tr><td><b>Reading</b></td><td><a href="#${l.id}-learn">${esc(nm(l))}</a></td><td>${s.quiz === null ? "–" : s.quiz + "%"}</td><td>${s.mastery === null ? "–" : s.mastery + "%"}</td><td><span class="pill st-${a}">${b}</span></td></tr>`; }).join("")}
  ${GR.map(g => { const s = gst(g.id); const [a, b] = gStatus(g); return `<tr><td><b>${SEC[g.sec].name}</b></td><td><a href="#g-${g.id}-practice">${esc(g.code)} ${esc(g.title)}</a></td><td>SmartScore ${s.best}</td><td>${s.test === null ? "–" : s.test + "%"}</td><td><span class="pill st-${a}">${b}</span></td></tr>`; }).join("")}
  ${[...((window.SPELLING || []).length ? [] : ["Spelling"]), ...((window.WRITING || []).length ? [] : ["Writing"])].map(m => `<tr><td><b>${m}</b></td><td>No lessons yet</td><td>–</td><td>–</td><td><span class="pill">Coming soon</span></td></tr>`).join("")}</tbody></table>
  <h2 style="margin:26px 0 0">Skills</h2>${skills}${gskills}</div>
  <div><div class="panel"><h2 style="margin-bottom:10px">What to do next</h2>${recs.length ? `<ul class="tick">${recs.map(r => `<li>${esc(r)}</li>`).join("")}</ul>` : "<p>Everything looks strong. Well done!</p>"}<a class="btn" href="#${current().id}-learn" style="margin-top:10px">Open ${esc(nm(current()))}</a></div>
  <button class="btn ghost sm" id="reset" style="margin-top:16px">Reset my progress</button><div id="resetc"></div></div></div>`;
}

/* ---------- grammar ---------- */
const SEC = { spelling: { name: "Spelling", list: window.SPELLING || [], cls: "spl" }, readskills: { name: "Reading Skills", list: window.READSKILLS || [], cls: "rsk" }, grammar: { name: "Grammar", list: window.GRAMMAR || [], cls: "gram" }, writing: { name: "Writing", list: window.WRITING || [], cls: "wri" } };
Object.entries(SEC).forEach(([k, v]) => v.list.forEach(g => g.sec = k));
const GR = [...SEC.readskills.list, ...SEC.grammar.list, ...SEC.writing.list, ...SEC.spelling.list];
DB.grammar = DB.grammar || {};
const gst = id => (DB.grammar[id] = Object.assign({ score: 0, best: 0, answered: 0, correct: 0, right: {}, wrong: {}, test: null, testN: 0, recent: [] }, DB.grammar[id] || {}));
let G = GR[0], GS = null, GQ = null, GT = null;
function gStatus(g) { const s = gst(g.id); if (s.best >= 100) return [3, "Mastered"]; if (s.best >= 80 || (s.test ?? 0) >= 85) return [2, "Completed"]; if (s.answered || s.test !== null) return [1, "In progress"]; return [0, "Not started"]; }
const hl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<mark class="hl">$1</mark>').replace(/_{3,}/g, '<span class="blank" aria-label="blank"></span>');
const plain = s => s.replace(/\*\*/g, "").replace(/_{3,}/g, "blank");
const qSay = q => q.t === "spell" ? `${q.say}. ${q.s.replace(/_{3,}/, q.say)} ${q.say}.` : (q.s ? plain(q.s) + ". " : "") + q.q + " " + q.o.join(", ");
const spOk = (v, q) => String(v || "").trim().toLowerCase().replace(/[’']/g, "'") === q.o[0].toLowerCase().replace(/[’']/g, "'");
const spInput = (attrs, val) => `<div class="spin"><input type="text" ${attrs} value="${esc(val || "")}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Type the word"></div>`;
function gHome(k) {
  const S2 = SEC[k];
  return `<section class="band ${S2.cls} plum"><div class="wrap"><h1>${S2.name}</h1><p class="lead">Practise one skill at a time. Answer correctly to raise your SmartScore; reach 100 to master the skill.</p>
  <div class="lessons">${skillCards(S2.list)}</div>
  <p style="margin:18px 0 0;color:#e6efff">More skills will be added here as you send them.</p></div></section>`;
}
function skillCards(list) {
  return list.map(g => { const s = gst(g.id); const [a, b] = gStatus(g); return `<div class="lcard gcard"><div class="sscore"><span>SmartScore</span><b>${s.score}</b><small>best ${s.best}</small></div><div>
    <span class="ref" style="color:var(--mut)">${esc(g.grade)} · ${esc(g.code)}</span><h2>${esc(g.title)}</h2>
    <div class="meta"><span class="pill st-${a}">${b}</span><span class="pill">${g.qs.length} questions</span><span class="pill">${Object.keys(g.tags).length} topics</span>${s.answered ? `<span class="pill">${Math.round(s.correct / s.answered * 100)}% correct</span>` : ""}</div>
    <div class="row"><a class="btn" href="#g-${g.id}-practice">${s.answered ? "Keep practising" : "Start practice"}</a><a class="btn ghost" href="#g-${g.id}-learn">Learn the rule</a><a class="btn ghost" href="#g-${g.id}-test">Skill test</a></div></div></div>`; }).join("");
}
const GTABS = [["learn", "Learn"], ["practice", "Practice"], ["test", "Skill test"]];
function gPage(tab) {
  const guide = tab === "learn" ? visualGuide(G, ICONS, esc) : "";
  const body = guide + { learn: gLearn, practice: gPractice, test: gTest }[tab]();
  return `<div class="${SEC[G.sec].cls}"><section class="band plum" style="padding-bottom:22px"><div class="wrap lhead"><div><a href="#${G.sec}" style="color:#e6efff;font-weight:700">← ${SEC[G.sec].name} · ${esc(G.code)}</a><h1 style="margin-top:6px">${esc(G.title)}</h1><p style="margin:4px 0 0;color:#e6efff">${esc(G.grade)} · ${G.qs.length} questions in ${Object.keys(G.tags).length} topics</p></div><div class="now" style="margin:0;background:rgba(255,255,255,.12)"><div class="sscore sm"><span>SmartScore</span><b>${GS.score}</b></div><div><span>Status</span><b>${gStatus(G)[1]}</b></div></div></div></section>
  <div class="tabs" role="tablist">${GTABS.map(t => `<a role="tab" href="#g-${G.id}-${t[0]}" class="${t[0] === tab ? "on" : ""}" aria-selected="${t[0] === tab}">${t[1]}</a>`).join("")}</div>
  <section class="band"><div class="wrap">${body}</div></section></div>`;
}
const annText = s => s.replace(/\[\[(.+?)\|.+?\]\]/g, "$1");
function annotate(s, labels = {}) {
  return esc(s).replace(/\[\[(.+?)\|(.+?)\]\]/g, (m, w, l) => { if (!(l in labels)) labels[l] = Object.keys(labels).length % 5; return `<span class="ann a${labels[l]}"><span class="al">${l}</span><span class="aw">${w}</span></span>`; });
}
function gSlides(L2) {
  const sl = L2.slides;
  return `<div class="row" style="justify-content:space-between;align-items:flex-end;margin-bottom:6px"><div><h2>${esc(G.title)}</h2><p style="font-size:18px;font-weight:700;margin:8px 0 0">${esc(L2.intro)}</p></div>${sayBtn(sl.map(x => x.t + ". " + (x.rules || []).join(" ")).join(" "), "Listen to all")}</div>
  <nav class="igjump scroll" aria-label="Lesson parts">${sl.map((x, i) => `<a href="#g-${G.id}-learn" data-jump="ig${i}">${i + 1}. ${esc(x.t)}</a>`).join("")}</nav>
  <div class="ig">${sl.map((x, i) => `<article class="igc" id="ig${i}"><header><span class="ign">${i + 1}</span><h3>${esc(x.t)}</h3>${sayBtn(x.t + ". " + (x.rules || []).join(" ") + (x.paras ? " " + x.paras.map(p => p[1]).join(" ") : "") + (x.ex ? " For example: " + x.ex.map(annText).join(" ") : ""), "")}</header>
    <div class="igb">${(x.rules || []).map(r => `<p class="igr">${esc(r)}</p>`).join("")}
    ${x.paras ? `<div class="igessay">${x.paras.map((p, k) => `<div><span class="igtag">${k + 1}. ${esc(p[0])}</span><p>${esc(p[1])}</p></div>`).join("")}</div>` : ""}
    ${x.ex ? (lm => `<div class="igex">${x.ex.map(e => `<p>${annotate(e, lm)}</p>`).join("")}</div>`)({}) : ""}
    ${x.note ? `<p class="ref" style="white-space:normal">${esc(x.note)}</p>` : ""}
    ${x.table ? `${x.table.title ? `<h4>${esc(x.table.title)}</h4>` : ""}<div class="scroll"><table class="igt"><thead><tr>${x.table.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${x.table.rows.map(r => `<tr>${r.map((c, k) => `<td>${k === 0 ? `<b>${esc(c)}</b>` : esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : ""}
    ${x.compare ? `<div class="igcmp">${x.compare.map((c, k) => `<div class="${k ? "good" : "bad"}"><b>${esc(c[0])}</b><p>${esc(c[1]).replace(/\n/g, "<br>")}</p></div>`).join("")}</div>` : ""}
    </div></article>`).join("")}</div>
  <div class="row" style="margin-top:20px"><a class="btn" href="#g-${G.id}-practice">Start practice →</a><a class="btn ghost" href="#g-${G.id}-test">Skill test</a></div>`;
}
function gLearn() {
  const L2 = G.learn;
  if (L2.slides && !L2.rules) return gSlides(L2);
  const extra = L2.slides ? gSlides(L2) + `<hr class="igsep">` : "";
  return extra + `<div class="grid2"><div>
    <div class="row" style="justify-content:space-between"><h2>${esc(G.title)}</h2>${sayBtn(L2.intro + " " + L2.rules.map(r => r[0] + ". " + r[1]).join(" "), "Listen")}</div>
    <p style="font-size:18px;font-weight:700;margin:12px 0 16px">${esc(L2.intro)}</p>
    <div class="gen sec">${L2.rules.map(r => `<div class="panel"><h3 style="color:var(--read);margin-bottom:6px">${esc(r[0])}</h3><p>${esc(r[1])}</p><p style="margin:0"><b>Examples:</b> ${esc(r[2])}</p></div>`).join("")}</div>
    <div class="sec"><h2 style="margin-bottom:10px">Tricky cases</h2>${L2.tricky.map(t => `<div class="q"><b>${esc(t[0])}</b><p style="margin:4px 0">${esc(t[1])}</p><p class="ref" style="white-space:normal;margin:0">${esc(t[2])}</p></div>`).join("")}</div>
  </div><div>
    <div class="sec"><h2 style="margin-bottom:10px">${esc(L2.pairsTitle || "Common or proper?")}</h2><table><thead><tr><th>${esc((L2.pairsCols || ["Common noun", "Proper noun"])[0])}</th><th>${esc((L2.pairsCols || ["Common noun", "Proper noun"])[1])}</th></tr></thead><tbody>${L2.pairs.map(p => `<tr><td>${esc(p[0])}</td><td><b>${esc(p[1])}</b></td></tr>`).join("")}</tbody></table></div>
    <div class="panel sec"><h3 style="margin-bottom:8px">Common mistakes</h3><ul class="tick">${L2.mistakes.map(m => `<li>${esc(m)}</li>`).join("")}</ul></div>
    <a class="btn" href="#g-${G.id}-practice">Start practice →</a>
  </div></div>`;
}
function pickQ() {
  const lv = GS.score < 40 ? "easy" : GS.score < 75 ? "medium" : "hard";
  const keep = Math.min(20, Math.max(1, Math.floor(G.qs.length / 2)));
  const recent = GS.recent.slice(0, keep);
  let idx = G.qs.map((q, i) => i).filter(i => !recent.includes(i)); if (!idx.length) idx = G.qs.map((q, i) => i).filter(i => i !== GS.recent[0]);
  let pool = idx.filter(i => G.qs[i].lv === lv); if (!pool.length) pool = idx;
  return pool[Math.floor(Math.random() * pool.length)];
}
function newGQ() { const i = pickQ(); const q = G.qs[i]; const ord = q.t === "cp" ? [0, 1] : shuffle(q.o.map((_, k) => k)); GQ = { i, ord, done: false }; }
function gPractice() {
  if (!GQ || GQ.g !== G.id) { newGQ(); GQ.g = G.id; }
  return `<div class="pr"><div class="quiz" id="gqbox">${gCard()}</div>
  <aside class="pstat"><div class="sscore big"><span>SmartScore</span><b id="ss">${GS.score}</b><small>out of 100</small></div>
  <div class="bar" style="margin:12px 0"><i id="ssbar" style="width:${GS.score}%"></i></div>
  <div class="kpi"><b id="gans">${GS.answered}</b><span>questions answered</span></div>
  <p class="ref" style="white-space:normal;margin-top:12px">${GS.score >= 90 ? "Challenge zone: answer carefully. Mistakes cost more here." : "Questions get harder as your SmartScore rises."}</p></aside></div>`;
}
function gCard() {
  if (GS.score >= 100) return `<div class="score"><span class="big">100</span><div><b style="font:700 24px 'Baloo 2'">Skill mastered!</b><br>You reached a SmartScore of 100.<br><div class="row" style="margin-top:10px"><button class="btn gold sm" id="gagain">Practise again</button><a class="btn ghost sm" style="color:#fff;border-color:#fff" href="#g-${G.id}-test">Take the skill test</a></div></div></div>`;
  const q = G.qs[GQ.i];
  if (q.t === "spell") return `<div class="q gq"><div class="qt"><h3>${esc(q.q)}</h3></div>
  <div class="row" style="margin:10px 0">${sayBtn(qSay(q), "Hear the word")}</div><p class="gs">${hl(q.s)}</p>
  <div class="row">${spInput('id="gsp"', "")}<button class="btn" id="gspchk">Check</button></div><div id="gfb"></div></div>`;
  return `<div class="q gq"><div class="qt"><h3>${esc(q.q)}</h3>${sayBtn(qSay(q), "")}</div>
  ${q.s ? `<p class="gs">${hl(q.s)}</p>` : ""}
  <div class="opts ${q.t === "cp" ? "two" : ""}">${GQ.ord.map(k => `<button class="opt" data-go="${k}">${esc(q.o[k])}</button>`).join("")}</div><div id="gfb"></div></div>`;
}
function gAnswer(k, btn) {
  if (GQ.done) return; GQ.done = true;
  const q = G.qs[GQ.i], ok = q.t === "spell" ? spOk(k, q) : k === q.a;
  GS.answered++; if (ok) GS.correct++;
  const o = ok ? GS.right : GS.wrong; o[q.tag] = (o[q.tag] || 0) + 1;
  const s = GS.score;
  GS.score = ok ? Math.min(100, s + (s < 50 ? 10 : s < 80 ? 6 : s < 90 ? 4 : 2)) : Math.max(0, s - (s < 50 ? 4 : s < 80 ? 6 : 8));
  GS.best = Math.max(GS.best, GS.score);
  GS.recent = [GQ.i, ...GS.recent].slice(0, 20); save();
  document.querySelectorAll("[data-go]").forEach(x => { x.disabled = true; if (+x.dataset.go === q.a) x.classList.add("right"); else if (x === btn) x.classList.add("wrong"); });
  if (q.t === "spell") { const inp = $("#gsp"); inp.disabled = true; inp.classList.add(ok ? "right" : "wrong"); $("#gspchk").disabled = true; }
  $("#gfb").innerHTML = ok ? `<div class="fb ok"><b>${["Great job!", "Correct!", "Well done!", "Excellent!"][GS.answered % 4]}</b> ${esc(q.ex)}</div><button class="btn" id="gnext" style="margin-top:12px">Next question</button>`
    : `<div class="fb no"><b>Sorry, incorrect.</b> The correct answer is <b>${esc(q.o[q.a])}</b>.<br>${esc(q.ex)}</div><button class="btn" id="gnext" style="margin-top:12px">Got it</button>`;
  $("#ss").textContent = GS.score; $("#ssbar").style.width = GS.score + "%"; $("#gans").textContent = GS.answered;
  $("#gnext").focus();
}
function gTest() {
  if (!GT?.done || GT.g !== G.id) GT = Drafts.read("g-" + G.id + "-test")?.state;
  if (GT && GT.g === G.id && !GT.done) return Drafts.status("g-" + G.id + "-test") + gTestForm();
  return `<div class="grid2"><div><h2>Skill test</h2><p style="color:var(--mut)">A fresh test every time, spread evenly across all ${Object.keys(G.tags).length} topics of ${esc(G.code)}. Score 85% or more to pass.</p>
  <div class="panel" style="max-width:520px"><label for="gtn"><b>Number of questions</b></label><select id="gtn"><option value="10">10 questions</option><option value="20" selected>20 questions</option><option value="${G.qs.length}">All ${G.qs.length} questions</option></select>
  <button class="btn" id="gtgo" style="margin-top:16px">Start test</button></div></div>
  <div>${GT && GT.g === G.id && GT.done ? GT.result : `<div class="panel"><h3>Best test score</h3><p style="font:800 48px/1 'Baloo 2';margin:8px 0">${GS.test === null ? "–" : GS.test + "%"}</p><p style="color:var(--mut)">${GS.testN} attempt${GS.testN === 1 ? "" : "s"}</p></div>`}</div></div>`;
}
function gStartTest(n) {
  const pools = {}; Object.keys(G.tags).forEach(t => pools[t] = shuffle(G.qs.map((q, i) => i).filter(i => G.qs[i].tag === t)));
  const order = Object.keys(pools); const items = []; let k = 0;
  while (items.length < Math.min(n, G.qs.length) && k < 1000) { const p = pools[order[k % order.length]]; if (p.length) items.push(p.pop()); k++; }
  GT = { g: G.id, items: shuffle(items).map(i => ({ i, ord: G.qs[i].t === "cp" ? [0, 1] : shuffle(G.qs[i].o.map((_, j) => j)) })), pick: {}, done: false };
  saveLessonTest(GT);
  render();
}
function gTestForm() {
  return `<div class="quiz"><div class="row mbar" style="justify-content:space-between;position:sticky;top:140px;background:var(--bg);padding:8px 0;z-index:5"><b>${esc(G.code)} skill test · ${GT.items.length} questions</b><span class="ref" id="gtleft">${GT.items.length - Object.values(GT.pick).filter(v => v !== "").length} unanswered</span></div>
  ${GT.items.map((it, n) => { const q = G.qs[it.i]; if (q.t === "spell") return `<div class="q"><div class="qt"><span>${n + 1}. ${esc(q.q)}</span>${sayBtn(qSay(q), "Hear the word")}</div><p class="gs">${hl(q.s)}</p>${spInput(`data-gtsp="${n}"`, GT.pick[n])}</div>`; return `<div class="q"><div class="qt"><span>${n + 1}. ${esc(q.q)}</span>${sayBtn(qSay(q), "")}</div>${q.s ? `<p class="gs">${hl(q.s)}</p>` : ""}<div class="opts ${q.t === "cp" ? "two" : ""}">${it.ord.map(k => `<button class="opt ${GT.pick[n] === k ? "pick" : ""}" data-gt="${n}" data-k="${k}">${esc(q.o[k])}</button>`).join("")}</div></div>`; }).join("")}
  <button class="btn" id="gtsub">Submit test</button></div>`;
}
function gSubmitTest() {
  let sc = 0; const tags = {}; const rev = [];
  GT.items.forEach((it, n) => { const q = G.qs[it.i]; const ok = q.t === "spell" ? spOk(GT.pick[n], q) : GT.pick[n] === q.a; if (ok) sc++; const o = ok ? GS.right : GS.wrong; o[q.tag] = (o[q.tag] || 0) + 1; tags[q.tag] = tags[q.tag] || [0, 0]; tags[q.tag][1]++; if (ok) tags[q.tag][0]++; else rev.push(`<div class="q"><b>${esc(q.q)}</b>${q.s ? `<p class="gs" style="margin:6px 0">${hl(q.s)}</p>` : ""}<div class="fb no">Your answer: ${GT.pick[n] === undefined || GT.pick[n] === "" ? "none" : esc(q.t === "spell" ? GT.pick[n] : q.o[GT.pick[n]])} · Correct: <b>${esc(q.o[q.a])}</b><br>${esc(q.ex)}</div></div>`); });
  const p = Math.round(sc / GT.items.length * 100);
  GS.test = Math.max(GS.test ?? 0, p); GS.testN++; GT.done = true; finishDraft("g-" + GT.g + "-test");
  GT.result = `<div class="score"><span class="big">${p}%</span><div><b style="font:700 22px 'Baloo 2'">${sc} of ${GT.items.length} correct</b><br>${p >= 85 ? "Test passed!" : "Review the answers below, then practise more."}</div></div>
  ${Object.entries(tags).map(([t, v]) => `<div style="margin-bottom:10px"><div class="row" style="justify-content:space-between"><span>${G.tags[t]}</span><b>${v[0]}/${v[1]}</b></div><div class="bar"><i style="width:${v[0] / v[1] * 100}%"></i></div></div>`).join("")}
  ${rev.length ? `<h3 style="margin:18px 0 10px">Review your mistakes</h3>${rev.join("")}` : ""}`;
  render(); window.scrollTo({ top: 0 });
}
document.addEventListener("click", e => {
  const j = e.target.closest("[data-jump]"); if (j) { e.preventDefault(); document.getElementById(j.dataset.jump)?.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
  const b = e.target.closest("button"); if (!b) return;
  if (b.matches("[data-go]")) return gAnswer(+b.dataset.go, b);
  if (b.id === "gspchk") { const v = $("#gsp").value; if (!v.trim()) { toast("Type the word first"); return; } return gAnswer(v, b); }
  if (b.id === "gnext") { newGQ(); GQ.g = G.id; $("#gqbox").innerHTML = gCard(); const p = $(".pstat .ref"); if (p) p.textContent = GS.score >= 90 ? "Challenge zone: answer carefully. Mistakes cost more here." : "Questions get harder as your SmartScore rises."; return; }
  if (b.id === "gagain") { GS.score = 0; GS.recent = []; save(); newGQ(); GQ.g = G.id; return render(); }
  if (b.id === "gtgo") return gStartTest(+$("#gtn").value);
  if (b.matches("[data-gt]")) { const n = +b.dataset.gt; GT.pick[n] = +b.dataset.k; saveLessonTest(GT, n); b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("pick", x === b)); $("#gtleft").textContent = `${GT.items.length - Object.keys(GT.pick).length} unanswered`; return; }
  if (b.id === "gtsub") { const left = GT.items.length - Object.keys(GT.pick).length; if (left && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Submit with ${left} unanswered?`; return; } return gSubmitTest(); }
});

/* router */
const RX = new RegExp(`^(${LS.map(l => l.id).join("|")})-(learn|map|vocab|practice|short|quiz|writing|mastery)$`);
function render() {
  if (MT?.h) clearInterval(MT.h);
  const h = (location.hash || "#home").slice(1);
  let html, nav = "home", m = h.match(RX), gm = h.match(/^g-(\w+)-(learn|practice|test)$/); if (gm && !GR.find(g => g.id === gm[1])) gm = null;
  if (m) { L = LS.find(l => l.id === m[1]); S = st(L.id); }
  const tr = window.TESTS && window.TESTS.route(h), qr = QuickReview.route(h, { LS, GR }, esc);
  if (tr) { html = tr.html; nav = tr.nav; }
  else if (qr) html = qr;
  else if (h === "reading") { html = reading(); nav = "reading"; }
  else if (h === "progress") { html = `<section class="band"><div class="wrap">${progress()}</div></section>`; nav = "progress"; }
  else if (SEC[h] && SEC[h].list.length) { html = gHome(h); nav = h; }
  else if (gm) { G = GR.find(g => g.id === gm[1]); GS = gst(G.id); html = gPage(gm[2]); nav = G.sec; }
  else if (SOON[h]) html = soon(h);
  else if (m) { html = lesson(m[2]); nav = "reading"; }
  else html = home();
  if (synth) synth.cancel();
  if (["home", "progress", "test-create"].includes(h)) html = Drafts.panel(esc) + html;
  $("#view").innerHTML = html;
  if (m && m[2] === "quiz" && QZ?.ans) showQuizAnswer();
  const active = gm?.[2] === "test" ? GT : m?.[2] === "mastery" ? MT : null;
  if (active && !active.done && active.last !== undefined) {
    const target = document.querySelectorAll(".quiz .q")[active.last];
    if (target) requestAnimationFrame(() => target.scrollIntoView({block: "center"}));
  }
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("on", a.dataset.r === nav));
  if (tr && tr.after) tr.after();
  if (qr) QuickReview.after({ LS, GR }, ICONS);
  if (m && m[2] === "vocab") { newMatch(); vqs = shuffle(L.vocab); vqi = 0; vqScore = 0; vqDraw(); }
  if (m && m[2] === "practice") { ORD = L.order ? L.order.map(x => ["", x]) : L.orderIdx.map(i => L.timeline[i]); ord = shuffle(ORD); drawOrd(); Object.entries(S.tf).forEach(([i, v]) => answerTF(+i, v, true)); }
  if (m && m[2] === "mastery" && MT && MT.id === L.id && !MT.done && MT.end) tick();
}
function answerTF(i, v, silent) {
  const t = L.tf[i]; if (!t) return; const ok = (v === 1) === t[1];
  document.querySelectorAll(`[data-tf="${i}"]`).forEach(b => { b.disabled = true; if ((+b.dataset.v === 1) === t[1]) b.classList.add("right"); else if (+b.dataset.v === v) b.classList.add("wrong"); });
  $("#tfb" + i).innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${ok ? "Correct." : "Not quite."}</b> ${esc(t[2])}</div>`;
  if (!silent) { S.tf[i] = v; log(t[4], ok); save(); }
  $("#tfs").textContent = Object.entries(S.tf).filter(([k, val]) => L.tf[k] && (val === 1) === L.tf[k][1]).length;
}
function tick() {
  clearInterval(MT.h);
  const f = () => { const el = $("#timer"); const left = MT.end - Date.now(); if (left <= 0) { clearInterval(MT.h); toast("Time is up"); submitMastery(); return; } if (el) el.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, "0")} left`; };
  MT.h = setInterval(f, 1000); f();
}
const norm = v => v.trim().toLowerCase().replace(/^\$/, "").replace(/^mr\.?\s*/, "").replace(/^(a|an|the)\s+/, "").replace(/\.$/, "");
document.addEventListener("click", e => {
  const b = e.target.closest("button, .card3d"); if (!b) return;
  if (b.matches("[data-say]")) { e.stopPropagation(); speak(b.dataset.say, b); return; }
  if (b.matches("[data-know]")) { e.stopPropagation(); const w = b.dataset.know; if (S.known[w]) delete S.known[w]; else S.known[w] = 1; save(); b.classList.toggle("on", !!S.known[w]); b.textContent = S.known[w] ? "Known ✓" : "I know it"; $("#kn").textContent = Object.keys(S.known).length; return; }
  if (b.matches(".card3d")) { if (!e.target.closest("button")) b.classList.toggle("flip"); return; }
  if (b.id === "newgame") return newMatch();
  if (b.matches("[data-mw]")) { match.sel = b.dataset.mw; return drawMatch(); }
  if (b.matches("[data-md]")) { if (!match.sel) { toast("Pick a word first"); return; } if (match.sel === b.dataset.md) { match.words.find(v => v.w === match.sel).ok = 1; match.defs.find(v => v.w === match.sel).ok = 1; match.done++; match.sel = null; drawMatch(); if (match.done === MN()) toast(match.miss ? `All matched with ${match.miss} misses` : "Perfect round!"); } else { match.miss++; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 300); $("#mstat").textContent = `${match.done}/${MN()} matched · ${match.miss} misses`; } return; }
  if (b.matches("[data-vq]")) { const v = vqs[vqi]; const ok = b.dataset.vq === v.w; if (ok) vqScore++; log("vocab", ok); save(); document.querySelectorAll("[data-vq]").forEach(x => { x.disabled = true; if (x.dataset.vq === v.w) x.classList.add("right"); else if (x === b) x.classList.add("wrong"); }); $("#vqfb").innerHTML = `<div class="fb ${ok ? "ok" : "no"}"><b>${esc(v.w)}</b>: ${esc(v.simple)}</div><button class="btn sm" id="vqn" style="margin-top:10px">Next</button>`; return; }
  if (b.id === "vqn") { vqi++; return vqDraw(); }
  if (b.id === "vqre") { vqs = shuffle(L.vocab); vqi = 0; vqScore = 0; return vqDraw(); }
  if (b.matches("[data-tf]")) return answerTF(+b.dataset.tf, +b.dataset.v);
  if (b.matches("[data-up],[data-dn]")) { const up = b.dataset.up !== undefined; const i = +(up ? b.dataset.up : b.dataset.dn), j = up ? i - 1 : i + 1; if (j < 0 || j >= ord.length) return; [ord[i], ord[j]] = [ord[j], ord[i]]; drawOrd(); $("#ord").querySelectorAll("button")[j * 2 + (up ? 0 : 1)]?.focus(); return; }
  if (b.id === "ordnew") { ord = shuffle(ORD); $("#ordfb").innerHTML = ""; return drawOrd(); }
  if (b.id === "ordchk") { const right = ord.filter((t, i) => t === ORD[i]).length; const all = right === ORD.length; log(Object.keys(L.tags)[0], all); save(); $("#ordfb").innerHTML = `<div class="fb ${all ? "ok" : "no"}">${all ? "<b>Perfect order!</b>" : `<b>${right} of ${ORD.length} in the right place.</b> Check the Learn tab and try again.`}</div>`; return; }
  if (b.id === "fillchk") { let n = 0; L.fill.forEach((f, i) => { const ok = f[2].includes(norm($("#fill" + i).value || "")); if (ok) n++; $("#fb" + i).innerHTML = ok ? '<b style="color:var(--ok)">✓</b>' : `<b style="color:var(--bad)">✗</b> <span class="ref">${esc(f[2][0].replace(/^\w/, c => c.toUpperCase()))}</span>`; }); S.fill = Math.max(S.fill, n); save(); toast(`${n} of ${L.fill.length} correct`); return; }
  if (b.id === "bankchk") { let n = 0; L.bank.items.forEach((it, i) => { const ok = $("#bk" + i).value === it[2]; if (ok) n++; log("vocab", ok); $("#bkf" + i).innerHTML = ok ? '<b style="color:var(--ok)">✓</b>' : `<b style="color:var(--bad)">✗</b> <span class="ref">${esc(it[2])}</span>`; }); save(); toast(`${n} of ${L.bank.items.length} correct`); return; }
  if (b.matches("[data-self]")) { S.self[b.dataset.self] = +b.dataset.v; save(); b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("ghost", x !== b)); return; }
  if (b.matches("[data-qo]")) { const it = QZ.items[QZ.i]; if (QZ.ans) return; QZ.ans = true; const k = +b.dataset.qo, ok = k === it.a; if (ok) QZ.score++; QZ.tags[it.tag] = QZ.tags[it.tag] || [0, 0]; QZ.tags[it.tag][1]++; if (ok) QZ.tags[it.tag][0]++; log(it.tag, ok); save(); QZ.choice = k; saveQuiz(); showQuizAnswer(); $("#qn").focus(); return; }
  if (b.id === "qn") { QZ.i++; QZ.ans = false; if (QZ.i < QZ.items.length) saveQuiz(); $("#quizbox").innerHTML = quizCard(); return; }
  if (b.id === "qre") { QZ = null; return render(); }
  if (b.matches("[data-chk]")) return checkWriting(+b.dataset.chk);
  if (b.matches("[data-model]")) { const m = $("#wm" + b.dataset.model); m.hidden = !m.hidden; b.textContent = m.hidden ? "Model answer" : "Hide model answer"; return; }
  if (b.id === "mtgo") return startMastery(+$("#mtn").value, +$("#mtt").value, $("#mtf").value === "vocab");
  if (b.matches("[data-mt]")) { const i = +b.dataset.mt; MT.pick[i] = +b.dataset.k; saveLessonTest(MT, i); b.parentElement.querySelectorAll("button").forEach(x => x.classList.toggle("pick", x === b)); $("#mtleft").textContent = `${MT.items.length - Object.keys(MT.pick).length} unanswered`; return; }
  if (b.id === "mtsub") { const left = MT.items.length - Object.keys(MT.pick).length; if (left && !b.dataset.sure) { b.dataset.sure = 1; b.textContent = `Submit with ${left} unanswered?`; return; } return submitMastery(); }
  if (b.id === "reset") { $("#resetc").innerHTML = `<div class="fb no" style="margin-top:10px">This clears unfinished tests, all scores, words and drafts for every lesson. <button class="btn sm" id="reset2" style="margin-left:6px">Yes, reset</button></div>`; return; }
  if (b.id === "reset2") { try { localStorage.removeItem(KEY); Drafts.list().forEach(d => Drafts.remove(d.route)); } catch (e) {} location.reload(); }
});
document.addEventListener("input", e => { const t = e.target; if (t.dataset.gtsp !== undefined) { GT.pick[+t.dataset.gtsp] = t.value; saveLessonTest(GT, +t.dataset.gtsp); const el = $("#gtleft"); if (el) el.textContent = `${GT.items.length - Object.values(GT.pick).filter(v => v !== "" && v !== undefined).length} unanswered`; return; } if (t.dataset.wr !== undefined) { S.drafts[t.dataset.wr] = t.value; save(); $("#wc" + t.dataset.wr).textContent = `${wc(t.value)} words · aim for ${L.writing[+t.dataset.wr].min}+`; } });
document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "gsp") { e.preventDefault(); $("#gspchk")?.click(); return; } const c = e.target.closest?.(".card3d"); if (c && (e.key === "Enter" || e.key === " ") && e.target === c) { e.preventDefault(); c.classList.toggle("flip"); } });
window.EM = { progress, esc, sayBtn, st, status, pct, LS, GR, SEC, toast, shuffle, render: () => render() };
window.addEventListener("hashchange", () => { render(); window.scrollTo({ top: 0 }); });
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render); else render();
}
