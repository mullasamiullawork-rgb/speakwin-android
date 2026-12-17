/* SpeakWin "Practice score (basic)" — transparent on-device heuristics only.
   This is NOT an AI examiner and makes no grammar/pronunciation claims.
   Every point comes from signals visible in the transcript and timing:
     completion   30 pts — how much of the target time was actually used
     pace         25 pts — words per minute compared with a 110-150 band
     fillers      20 pts — filler words as a share of all words
     variety      15 pts — unique words as a share of all words
     sentences    10 pts — sentence-ending punctuation found in the transcript
   If there is no transcript, only completion is scored and total is null. */
(function (global) {
  "use strict";

  var FILLER_PHRASES = ["you know", "i mean", "kind of", "sort of", "actually", "basically", "literally"];
  var FILLER_WORDS = ["um", "umm", "uh", "uhh", "er", "erm", "hmm", "like", "well", "see"];

  function tokenize(text) {
    if (!text) return [];
    var m = String(text).toLowerCase().match(/[a-z']+/g);
    return m || [];
  }

  function countFillers(text) {
    var lower = " " + String(text || "").toLowerCase().replace(/[^a-z']+/g, " ") + " ";
    var count = 0;
    var hits = [];
    FILLER_PHRASES.forEach(function (p) {
      var idx = 0;
      while (true) {
        var pos = lower.indexOf(" " + p + " ", idx);
        if (pos < 0) break;
        count++; hits.push(p); idx = pos + p.length + 1;
      }
    });
    /* remove phrase hits before counting single words so "you know" is not double-counted */
    var rest = lower;
    FILLER_PHRASES.forEach(function (p) { rest = rest.split(" " + p + " ").join(" "); });
    var words = tokenize(rest);
    words.forEach(function (w) {
      if (FILLER_WORDS.indexOf(w) !== -1) { count++; hits.push(w); }
    });
    return { count: count, hits: hits };
  }

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function countSentences(text) {
    var t = String(text || "").trim();
    if (!t) return 0;
    var m = t.match(/[.!?]+/g);
    var n = m ? m.length : 0;
    return n > 0 ? n : 1;
  }

  /* input: {transcript, durationSec, targetSec}
     returns breakdown object; total is null when there is no transcript. */
  function scoreAttempt(input) {
    var transcript = String((input && input.transcript) || "").trim();
    var durationSec = Math.max(0, Number(input && input.durationSec) || 0);
    var targetSec = Math.max(1, Number(input && input.targetSec) || 60);
    var words = tokenize(transcript);
    var wordCount = words.length;

    var completionFrac = targetSec > 0 ? clamp(durationSec / targetSec, 0, 1) : 0;
    var completionPts = Math.round(completionFrac * 30);

    var out = {
      hasTranscript: wordCount > 0,
      transcript: transcript,
      durationSec: Math.round(durationSec),
      targetSec: targetSec,
      words: wordCount,
      wpm: 0,
      fillers: 0,
      fillerHits: [],
      uniqueWords: 0,
      varietyRatio: 0,
      sentences: 0,
      completionPts: completionPts,
      pacePts: null, fillerPts: null, varietyPts: null, sentencePts: null,
      total: null,
      tips: []
    };

    if (durationSec > 0 && wordCount > 0) {
      out.wpm = Math.round(wordCount / (durationSec / 60));
    }
    if (wordCount === 0) {
      out.tips.push(durationSec > 0
        ? "No transcript was captured, so only completion could be scored. Type what you said in the box and score again to see words, pace and fillers."
        : "Nothing was recorded yet. Press record, speak, then stop.");
      if (durationSec < targetSec) out.tips.push("You used " + out.durationSec + "s of " + targetSec + "s. Aim to keep speaking until the timer finishes.");
      return out;
    }

    var f = countFillers(transcript);
    out.fillers = f.count;
    out.fillerHits = f.hits;
    var uniq = {};
    words.forEach(function (w) { uniq[w] = true; });
    out.uniqueWords = Object.keys(uniq).length;
    out.varietyRatio = out.uniqueWords / wordCount;
    out.sentences = countSentences(transcript);

    /* pace: full marks inside 110-150 wpm */
    var pace;
    if (out.wpm >= 110 && out.wpm <= 150) pace = 25;
    else if (out.wpm < 110) pace = 25 * (out.wpm / 110);
    else pace = Math.max(4, 25 - (out.wpm - 150) * 0.25);
    out.pacePts = Math.round(clamp(pace, 0, 25));

    var fillerRate = wordCount > 0 ? f.count / wordCount : 0;
    out.fillerPts = Math.round(clamp(20 - fillerRate * 180, 0, 20));

    out.varietyPts = Math.round(clamp(Math.min(15, out.varietyRatio * 22), 0, 15));

    var expectedSentences = Math.max(2, Math.round(targetSec / 20));
    out.sentencePts = Math.round(clamp(Math.min(10, (out.sentences / expectedSentences) * 10), 0, 10));

    out.total = out.completionPts + out.pacePts + out.fillerPts + out.varietyPts + out.sentencePts;
    out.total = clamp(out.total, 0, 100);

    if (out.wpm > 0 && out.wpm < 90) out.tips.push("Your pace was " + out.wpm + " words per minute — quite slow. Try short, simple sentences and keep going; pausing briefly between sentences is fine.");
    else if (out.wpm > 165) out.tips.push("Your pace was " + out.wpm + " words per minute — very fast. Slow down a little so each sentence is clear.");
    else if (out.wpm >= 110 && out.wpm <= 150) out.tips.push("Good pace at " + out.wpm + " words per minute — right in the comfortable speaking band.");
    if (f.count >= 5 || fillerRate > 0.06) out.tips.push("You used " + f.count + " filler" + (f.count === 1 ? "" : "s") + " (" + f.hits.slice(0, 4).join(", ") + "). Try a silent pause instead — a short pause sounds confident.");
    else if (f.count === 0) out.tips.push("No filler words spotted — nice and clean.");
    if (out.sentences < expectedSentences) out.tips.push("Only " + out.sentences + " sentence" + (out.sentences === 1 ? "" : "s") + " found. Try this shape: one full sentence for your idea, one for the reason, one example — about " + expectedSentences + " sentences for " + targetSec + "s.");
    if (out.varietyRatio < 0.45 && wordCount >= 20) out.tips.push("You repeated many of the same words. Borrow a few useful words from the prompt card above and use each one once.");
    if (completionFrac < 0.8) out.tips.push("You stopped at " + out.durationSec + "s of " + targetSec + "s. Next try, keep going to the full time — finishing matters more than perfection.");
    if (out.tips.length === 0) out.tips.push("Solid attempt. Try the same prompt again and beat your own score.");
    return out;
  }

  /* Streak: consecutive days with >=1 attempt, ending today (or yesterday
     if today has no attempt yet, so the streak is still alive in the morning). */
  function computeStreak(attempts, today) {
    var set = {};
    (attempts || []).forEach(function (a) { if (a && a.date) set[a.date] = true; });
    function key(d) {
      var m = d.getMonth() + 1, day = d.getDate();
      return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    }
    var cur = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    if (!set[key(cur)]) cur.setDate(cur.getDate() - 1);
    var streak = 0;
    while (set[key(cur)]) { streak++; cur.setDate(cur.getDate() - 1); }
    return streak;
  }

  var api = {
    tokenize: tokenize, countFillers: countFillers, countSentences: countSentences,
    scoreAttempt: scoreAttempt, computeStreak: computeStreak,
    FILLER_PHRASES: FILLER_PHRASES, FILLER_WORDS: FILLER_WORDS
  };
  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.SpeakScoring = api;
})(typeof window !== "undefined" ? window : this);
