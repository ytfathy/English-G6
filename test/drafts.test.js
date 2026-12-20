import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../drafts.js", import.meta.url), "utf8");
function browser() {
  const data = new Map();
  const storage = {
    get length() { return data.size; },
    key: i => [...data.keys()][i],
    getItem: key => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
    removeItem: key => data.delete(key)
  };
  function open(profile = "student") {
    const document = { cookie: "em_profile=" + profile, getElementById: () => null };
    return runInNewContext(source + "\nDrafts", {
      localStorage: storage, document, window: { addEventListener() {} }
    });
  }
  return { open, storage };
}

test("reopening retains randomized questions, typed text, partial matches, flags and position", () => {
  const { open } = browser();
  const state = {
    items: [{ ord: [2, 1, 0] }, { mord: [1, 0] }, { q: { type: "short" } }],
    answers: { 0: 0, 1: [0, null], 2: "A draft answer" }, flags: { 1: true }, i: 2
  };
  open().save("test-run-a1", "Reading", state, 2);
  assert.deepEqual(JSON.parse(JSON.stringify(open().read("test-run-a1").state)), state);
  assert.equal(open("other").list().length, 0);
});

test("submitting one test leaves all other drafts and deadlines intact", () => {
  const { open } = browser();
  const state = { items: [{ i: 0 }], pick: {}, end: 123456 };
  const drafts = open();
  drafts.save("tv-mastery", "Timed", state, 0);
  drafts.save("g-p23-test", "Skill", state, 0);
  drafts.remove("g-p23-test");
  assert.equal(open().list().length, 1);
  assert.equal(open().read("tv-mastery").state.end, 123456);
});

test("quota errors warn the student, keep the live answer and recover on the next save", () => {
  const { open, storage } = browser();
  const drafts = open();
  const state = { items: [{}], pick: { 0: "word" } };
  const set = storage.setItem;
  storage.setItem = () => { throw Error("quota exceeded"); };
  drafts.save("g-sp3-test", "Spelling", state, 1);
  assert.match(drafts.status("g-sp3-test"), /Not saved/);
  assert.equal(drafts.read("g-sp3-test").state.pick[0], "word");
  storage.setItem = set;
  drafts.save("g-sp3-test", "Spelling", state, 1);
  assert.equal(open().read("g-sp3-test").state.pick[0], "word");
});
