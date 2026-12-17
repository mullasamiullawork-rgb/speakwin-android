/* SpeakWin offline tests: scoring, prompts, modes, quiz. Run: node tests/app_test.js */
"use strict";
const assert = require("assert");
const path = require("path");
function load(n) { return require(path.join(__dirname, "..", "app", "src", "main", "assets", n)); }
const scoring = load("scoring.js");
const prompts = load("prompts.js");
const modes = load("modes.js");
const quiz = load("quiz.js");
let passed = 0;
function check(name, fn) { fn(); passed++; console.log("ok - " + name); }

/* scoring */
check("filler phrases counted once, phrases before single words", function () {
  const r = scoring.countFillers("i mean um you know like well today");
  assert.strictEqual(r.count, 5, JSON.stringify(r));
  assert.strictEqual(scoring.countFillers("today i went to school and studied maths").count, 0);
});
check("no transcript: only completion scored, total null", function () {
  const r = scoring.scoreAttempt({ transcript: "", durationSec: 30, targetSec: 60 });
  assert.strictEqual(r.hasTranscript, false);
  assert.strictEqual(r.total, null);
  assert.strictEqual(r.completionPts, 15);
});
check("with transcript: total is sum of components, pace band 110-150 gets full pace", function () {
  const vocab = "river mountain village school market garden morning evening friend family study health honest brave kind clever simple bright window journey harvest festival kitchen bicycle umbrella notebook".split(" ");
  const words = [];
  for (let i = 0; i < 130; i++) words.push(vocab[i % vocab.length]);
  words.push("because", "example", "finally");
  const text = words.join(" ") + ".";
  const r = scoring.scoreAttempt({ transcript: text, durationSec: 60, targetSec: 60 });
  assert.strictEqual(r.hasTranscript, true);
  assert.ok(r.total !== null);
  assert.strictEqual(r.total, r.completionPts + r.pacePts + r.fillerPts + r.varietyPts + r.sentencePts);
  assert.strictEqual(r.pacePts, 25, "wpm=" + r.wpm);
  assert.ok(r.wpm >= 110 && r.wpm <= 150, "wpm=" + r.wpm);
});
check("completion capped at target time", function () {
  const r = scoring.scoreAttempt({ transcript: "one two three four five six seven eight nine ten", durationSec: 999, targetSec: 60 });
  assert.strictEqual(r.completionPts, 30);
});
check("speaking streak: consecutive days, alive if last attempt yesterday", function () {
  const today = new Date(2026, 11, 17);
  const attempts = [{ date: "2026-12-17" }, { date: "2026-12-16" }, { date: "2026-12-15" }, { date: "2026-12-13" }];
  assert.strictEqual(scoring.computeStreak(attempts, today), 3);
  const noToday = [{ date: "2026-12-16" }, { date: "2026-12-15" }];
  assert.strictEqual(scoring.computeStreak(noToday, today), 2);
  assert.strictEqual(scoring.computeStreak([{ date: "2026-12-10" }], today), 0);
});

/* prompts */
check("prompt pool at least 40 with all six categories", function () {
  assert.ok(prompts.PROMPTS.length >= 40, "pool=" + prompts.PROMPTS.length);
  const cats = {};
  prompts.PROMPTS.forEach(function (p) { cats[p.cat] = (cats[p.cat] || 0) + 1; });
  ["daily", "intro", "viva", "interview", "presentation", "debate"].forEach(function (c) {
    assert.ok(cats[c] >= 5, c + "=" + cats[c]);
  });
});
check("every prompt has starters, useful words and a valid timer length", function () {
  prompts.PROMPTS.forEach(function (p) {
    assert.ok(p.title && p.prompt, p.id);
    assert.ok((p.starters || []).length >= 2, p.id);
    assert.ok((p.words || []).length >= 3, p.id);
    assert.ok([30, 60, 120].indexOf(p.sec) > -1, p.id + " sec=" + p.sec);
  });
});
check("promptForDate is deterministic per day and changes next day", function () {
  const a = prompts.promptForDate(new Date(2026, 11, 17));
  const b = prompts.promptForDate(new Date(2026, 11, 17, 23, 30));
  const c = prompts.promptForDate(new Date(2026, 11, 18));
  assert.strictEqual(a.id, b.id);
  assert.notStrictEqual(a.id, c.id);
});

/* modes + free talk */
check("six practice modes, each with at least 3 complete prompts", function () {
  assert.strictEqual(modes.MODES.length, 6);
  const ids = modes.MODES.map(function (m) { return m.id; }).sort().join(",");
  assert.strictEqual(ids, ["behav", "debate", "explain", "present", "shark", "tech"].sort().join(","));
  modes.MODES.forEach(function (m) {
    assert.ok(m.title && m.desc && m.color, m.id);
    assert.ok(m.prompts.length >= 3, m.id);
    m.prompts.forEach(function (p) {
      assert.ok(p.title && p.prompt, m.id + "/" + p.id);
      assert.ok((p.starters || []).length >= 2, p.id);
      assert.ok((p.words || []).length >= 3, p.id);
      assert.ok([30, 60, 120].indexOf(p.sec) > -1, p.id);
    });
  });
  assert.ok(modes.FREE_TOPICS.length >= 10);
});

/* quiz */
check("quiz pool at least 100, every question valid with exactly one correct answer", function () {
  assert.ok(quiz.QUESTIONS.length >= 100, "pool=" + quiz.QUESTIONS.length);
  const cats = {};
  quiz.QUESTIONS.forEach(function (q) {
    cats[q.cat] = (cats[q.cat] || 0) + 1;
    assert.ok(q.q && q.correct && q.explain && q.explain.length > 10, q.id);
    assert.strictEqual(q.wrong.length, 3, q.id);
    assert.strictEqual(new Set([q.correct].concat(q.wrong)).size, 4, q.id + " duplicates");
  });
  ["affairs", "polity", "science", "economy", "sports", "reasoning"].forEach(function (c) {
    assert.ok(cats[c] >= 10, c + "=" + cats[c]);
  });
});
check("dailySet: same all day, different tomorrow, 5 distinct, no repeat until pool cycles", function () {
  const d1 = new Date(2026, 11, 17);
  const s1 = quiz.dailySet(d1).map(function (q) { return q.id; });
  const s1b = quiz.dailySet(new Date(2026, 11, 17, 23, 59)).map(function (q) { return q.id; });
  assert.deepStrictEqual(s1, s1b);
  assert.strictEqual(s1.length, 5);
  assert.strictEqual(new Set(s1).size, 5);
  const s2 = quiz.dailySet(new Date(2026, 11, 18)).map(function (q) { return q.id; });
  assert.notDeepStrictEqual(s1, s2);
  const days = quiz.QUESTIONS.length / 5;
  const seen = new Set();
  for (let i = 0; i < days; i++) {
    const d = new Date(2026, 11, 17); d.setDate(d.getDate() + i);
    quiz.dailySet(d).forEach(function (q) { seen.add(q.id); });
  }
  assert.strictEqual(seen.size, quiz.QUESTIONS.length, "full cycle should cover pool exactly once");
});
check("optionsFor: 4 options, exactly one correct, deterministic for the day", function () {
  const q = quiz.QUESTIONS[0];
  const d = new Date(2026, 11, 17);
  const o1 = quiz.optionsFor(q, d);
  const o2 = quiz.optionsFor(q, new Date(2026, 11, 17, 12, 0));
  assert.strictEqual(o1.length, 4);
  assert.strictEqual(o1.filter(function (o) { return o.correct; }).length, 1);
  assert.strictEqual(o1.filter(function (o) { return o.correct; })[0].text, q.correct);
  assert.deepStrictEqual(o1.map(function (o) { return o.text; }), o2.map(function (o) { return o.text; }));
});
check("quiz history: first entry per day wins, streak and accuracy use normalised history", function () {
  const hist = [
    { date: "2026-12-17", score: 4, total: 5 },
    { date: "2026-12-16", score: 3, total: 5 },
    { date: "2026-12-16", score: 5, total: 5 }
  ];
  assert.strictEqual(quiz.normalizeHistory(hist).length, 2);
  assert.strictEqual(quiz.computeQuizStreak(hist, new Date(2026, 11, 17)), 2);
  assert.strictEqual(quiz.overallAccuracy(hist), 70);
  const week = quiz.last7Days(hist, new Date(2026, 11, 17));
  assert.strictEqual(week.length, 7);
  assert.ok(week[6].entry && week[6].entry.score === 4);
  assert.strictEqual(week[0].entry, null);
});

console.log("ALL " + passed + " SPEAKWIN TEST GROUPS PASSED");
