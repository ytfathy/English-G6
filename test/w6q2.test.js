import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const files = ["data", "readskills", "grammar", "grammar2", "writing", "spelling", "lessons3", "reading3", "wanderer", "ixl6", "exam-review", "week6"];
const ctx = vm.createContext({ window: {} });
const run = f => vm.runInContext(readFileSync(new URL(`../${f}.js`, import.meta.url), "utf8"), ctx);
files.forEach(run);
const w = ctx.window;
const skills = { rp1: w.READSKILLS, rf1: w.READSKILLS, sp3: w.SPELLING, p23: w.GRAMMAR, p24: w.GRAMMAR };
const get = id => skills[id].find(g => g.id === id);
const wanderer = w.LESSONS.find(l => l.id === "wanderer");
const before = Object.fromEntries(Object.keys(skills).map(id => [id, get(id).qs.length]));
const mcqBefore = wanderer.mcq.length;
run("ixl-w6q2");

for (const id of Object.keys(skills)) test(`${id} gains 50 valid questions`, () => {
  const g = get(id);
  assert.equal(g.qs.length - before[id], 50);
  const keys = g.qs.map(q => q.q + "|" + (q.s || "") + "|" + (q.s ? "" : q.o[q.a]));
  assert.equal(new Set(keys).size, keys.length, "duplicate question");
  g.qs.slice(before[id]).forEach(q => {
    assert.ok(g.tags[q.tag], q.tag);
    assert.ok(q.ex && q.o.length >= 2 && new Set(q.o).size === q.o.length, q.s || q.q);
  });
});

test("wanderer gains 50 valid vocabulary questions", () => {
  assert.equal(wanderer.mcq.length - mcqBefore, 50);
  assert.equal(new Set(wanderer.mcq.map(m => m[0])).size, wanderer.mcq.length);
  wanderer.mcq.slice(mcqBefore).forEach(m => assert.ok(m[1].length === 4 && new Set(m[1]).size === 4 && m[3] && wanderer.tags[m[5]], m[0]));
});
