import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const read = f => readFileSync(new URL(`../${f}`, import.meta.url), "utf8");
const files = [...read("index.html").matchAll(/<script src="([\w-]+\.js)"/g)].map(m => m[1]).filter(f => !["app.js", "tests.js", "drafts.js"].includes(f));
const ctx = vm.createContext({ window: {} });
files.forEach(f => vm.runInContext(read(f), ctx));
const { READSKILLS, WRITING, GRAMMAR } = ctx.window;

for (const [id, list] of [["rd1", READSKILLS], ["rt1", READSKILLS], ["w3", WRITING], ["p25", GRAMMAR]]) test(`${id} has 50+ valid questions`, () => {
  const g = list.find(x => x.id === id);
  assert.ok(g.qs.length >= 50, String(g.qs.length));
  const keys = g.qs.map(q => q.q + "|" + (q.s || ""));
  assert.equal(keys.filter((k, i) => keys.indexOf(k) !== i).join(), "");
  g.qs.forEach(q => assert.ok(!(q.s || "").replace(/\*\*(.+?)\*\*/g, "").includes("**") && g.tags[q.tag] && q.ex && q.lv && new Set(q.o).size === q.o.length && q.o[q.a], q.q));
});
