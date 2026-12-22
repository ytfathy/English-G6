import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = f => readFileSync(new URL("../" + f, import.meta.url), "utf8");
const files = [...read("index.html").matchAll(/<script src="([\w-]+\.js)"/g)].map(m => m[1]).filter(f => !["app.js", "tests.js", "drafts.js"].includes(f));
const window = {};
const { sheets } = runInNewContext(files.map(read).join("\n;") + "\nQuickReview", { window });
const LS = window.LESSONS, GR = [];
for (const sec of ["grammar", "readskills", "writing"]) for (const g of window[sec.toUpperCase()]) GR.push(Object.assign(g, { sec }));

test("every grammar lesson, reading skill and story word list has a filled sheet", () => {
  const all = sheets({ LS, GR });
  assert.equal(all.length, window.GRAMMAR.length + window.READSKILLS.length + LS.length);
  assert.equal(new Set(all.map(s => s.key)).size, all.length);
  for (const s of all) assert.ok((s.words || s.cards).length, s.key);
});

test("a newly added lesson gets a sheet by itself", () => {
  const story = { id: "new1", title: "New story", vocab: [{ w: "calm", simple: "Quiet." }] };
  const skill = { id: "new2", sec: "grammar", code: "9.9", title: "New rule", learn: { intro: "Hi.", slides: [{ t: "One", rules: ["Do it."] }] } };
  const keys = sheets({ LS: [...LS, story], GR: [...GR, skill] }).map(s => s.key);
  assert.ok(keys.includes("v-new1") && keys.includes("g-new2"));
});

test("every short text belongs to a lesson and every sticker file exists", () => {
  const ids = GR.map(g => g.id);
  for (const id of Object.keys(window.CHEATS)) assert.ok(ids.includes(id), id);
  const used = new Set(["star", "pencil"]);
  for (const s of sheets({ LS, GR })) { if (s.tip) used.add(s.tipArt); for (const c of s.words || s.cards) if (c.art) used.add(c.art); }
  for (const f of used) assert.ok(existsSync(new URL(`../stickers/${f}.webp`, import.meta.url)), f);
});
