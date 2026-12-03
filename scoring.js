/* =====================================================================
   Dokkan Account/Skill Evaluator — SCORING
   You normally don't need to edit this file. Cutoffs are at the top
   if you want to make levels easier or harder to reach.
   ===================================================================== */

window.Scoring = (function () {

  /* 9 levels. Account index (0–8) needed for levels 2..9 */
  var ACCOUNT_CUTS = [0.75, 1.75, 2.75, 3.75, 4.75, 5.75, 6.75, 7.5];
  /* Skill ladder (share of each tier right). Each level also needs the one before it.
       2 Early Game:  Basics  >= 50%
       3 Mid-Game:    Basics  >= 75% and Core >= 50%
       4 Established: Core    >= 75%
       5 Advanced:    Advanced >= 40%
       6 Veteran:     Advanced >= 80%
       7 Elite:       Expert  >= 50%
       8 Master:      Expert  >= 80%
       9 Complete:    every question right                         */
  var SKILL_LADDER = [0.5, 0.5, 0.75, 0.4, 0.8, 0.5, 0.8];
  var TOP = 9;

  var MIN_TOTAL_SHARE = 2 / 3;      // share of all questions responded to
  var MIN_ACCOUNT_COVERAGE = 0.6; // share of account weight answered

  function levelFrom(x, cuts) {
    var lvl = 1;
    for (var i = 0; i < cuts.length; i++) if (x >= cuts[i]) lvl = i + 2;
    return lvl;
  }

  /* Band edges for a level, used to decide which neighbour a range leans to. */
  function band(level, cuts, top) {
    var lo = level === 1 ? 0 : cuts[level - 2];
    var hi = level === TOP ? top : cuts[level - 1];
    return [lo, hi];
  }

  function confLabel(c) { return c >= 80 ? "High" : c >= 60 ? "Medium" : "Low"; }

  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }

  function compute(QS, answers) {
    var byId = {};
    QS.forEach(function (q) { byId[q.id] = q; });
    var acc = QS.filter(function (q) { return q.part === "account"; });
    var sk = QS.filter(function (q) { return q.part === "skill"; });

    function state(id) { return answers[id] ? answers[id].state : "skipped"; }
    function opt(id) {
      var a = answers[id];
      if (!a || a.state !== "answered") return null;
      return byId[id].options[a.opt] || null;
    }
    function vote(id) { var o = opt(id); return o ? o.vote : null; }

    var totalResponses = QS.filter(function (q) { return state(q.id) !== "skipped"; }).length;

    /* ---------------- Account ---------------- */
    var totalW = 0, ansW = 0, sumPW = 0, votes = [];
    acc.forEach(function (q) {
      totalW += q.weight;
      var v = vote(q.id);
      if (v !== null) { ansW += q.weight; sumPW += (v - 1) * q.weight; votes.push(v); }
    });
    var A = { refused: false, gateNote: null };
    A.coverage = totalW ? ansW / totalW : 0;
    A.index = ansW ? sumPW / ansW : null;
    if (A.index === null || totalResponses < Math.ceil(QS.length * MIN_TOTAL_SHARE) || A.coverage < MIN_ACCOUNT_COVERAGE) {
      A.refused = true;
    } else {
      A.level = levelFrom(A.index, ACCOUNT_CUTS);
      /* Elite and up need nearly all boss-rush stages cleared (A16). */
      if (A.level >= 7) {
        var v16g = vote("A16");
        if (v16g === null || v16g < 7) { A.level = 6; A.gateNote = "endgame"; }
      }
      /* Complete needs 91+ LRs and 51+ rainbow LRs. */
      if (A.level === TOP) {
        var a3 = vote("A3"), a4 = vote("A4");
        if ((a3 !== null && a3 < 7) || (a4 !== null && a4 < 7)) { A.level = TOP - 1; A.gateNote = "complete"; }
      }
      var mean = votes.reduce(function (s, v) { return s + v; }, 0) / votes.length;
      var sd = Math.sqrt(votes.reduce(function (s, v) { return s + (v - mean) * (v - mean); }, 0) / votes.length);
      A.spread = sd > 2.0 ? 1 : 0;
    }

    /* ---------------- Skill (tier-based) ----------------
       Each tier's score = points earned / points possible in that tier.
       "I don't know" and skipped questions earn 0. Levels climb the
       ladder below: each step needs the one before it.             */
    var tiers = { basic: { got: 0, max: 0, n: 0, right: 0 }, core: { got: 0, max: 0, n: 0, right: 0 },
                  advanced: { got: 0, max: 0, n: 0, right: 0 }, expert: { got: 0, max: 0, n: 0, right: 0 } };
    var earned = 0, possible = 0, skResp = 0, missed = [], basicWrong = 0;
    sk.forEach(function (q) {
      var s = state(q.id), t = tiers[q.tier];
      t.max += 1; t.n++; possible += q.weight;
      if (s === "answered") {
        var sc = opt(q.id).score;
        t.got += sc; earned += sc * q.weight; skResp++;
        if (sc === 1) t.right++;
        else { missed.push(q); if (q.tier === "basic") basicWrong++; }
      } else if (s !== "skipped") {
        skResp++; missed.push(q);
        if (q.tier === "basic") basicWrong++;
      }
    });
    Object.keys(tiers).forEach(function (k) { var t = tiers[k]; t.score = t.max ? t.got / t.max : 0; });
    var K = { refused: false, tiers: tiers };
    K.coverage = skResp / sk.length;
    K.percent = possible ? Math.round(earned / possible * 100) : 0;
    if (skResp < Math.ceil(sk.length * MIN_TOTAL_SHARE)) {
      K.refused = true;
    } else {
      var b = tiers.basic.score, c = tiers.core.score, ad = tiers.advanced.score, e = tiers.expert.score;
      var lvl = 1;
      if (b >= SKILL_LADDER[0]) lvl = 2;
      if (lvl === 2 && b >= 0.75 && c >= SKILL_LADDER[1]) lvl = 3;
      if (lvl === 3 && c >= SKILL_LADDER[2]) lvl = 4;
      if (lvl === 4 && ad >= SKILL_LADDER[3]) lvl = 5;
      if (lvl === 5 && ad >= SKILL_LADDER[4]) lvl = 6;
      if (lvl === 6 && e >= SKILL_LADDER[5]) lvl = 7;
      if (lvl === 7 && e >= SKILL_LADDER[6]) lvl = 8;
      if (lvl === 8 && K.percent === 100) lvl = 9;
      K.level = lvl;
    }

    /* ---------------- Consistency flags ---------------- */
    var flags = [];
    var o3 = opt("A3"), o4 = opt("A4"), o5 = opt("A5");
    if (o3 && o4 && o4.min > o3.max) flags.push("rainbowOverLR");
    if (o4 && o5 && o4.min > o5.max) flags.push("rainbowOverAll");
    if (!A.refused && A.level >= 7 && basicWrong >= 2) flags.push("bigBoxBasics");
    var v3 = vote("A3"), v4 = vote("A4"), v16 = vote("A16");
    if (v16 !== null && v16 >= 7 && v4 !== null && v4 <= 2 && v3 !== null && v3 <= 3) flags.push("clearsNoBuilds");
    var v1 = vote("A1"), v2 = vote("A2");
    if (v1 === 1 && ((v2 !== null && v2 >= 5) || (v3 !== null && v3 >= 5))) flags.push("newButBig");
    var v10 = vote("A10");
    if (v10 !== null && v10 >= 5 && v3 === 1 && v2 === 1) flags.push("linksNoRoster");

    /* ---------------- Confidence & ranges ---------------- */
    if (!A.refused) {
      A.confidence = Math.round(100 * A.coverage - 12 * flags.length - 10 * A.spread);
      A.label = confLabel(A.confidence);
      if (A.label !== "High") {
        var b = band(A.level, ACCOUNT_CUTS, 8);
        var up = A.gateNote ? false : A.index >= (b[0] + b[1]) / 2;
        A.range = clamp(A.level + (up ? 1 : -1), 1, TOP);
        if (A.range === A.level) A.range = null;
      }
    }
    if (!K.refused) {
      var kFlags = flags.indexOf("bigBoxBasics") >= 0 ? 1 : 0;
      K.confidence = Math.round(100 * K.coverage - 12 * kFlags);
      K.label = confLabel(K.confidence);
      /* Unanswered know-how questions count as 0, so the true level can only be higher. */
      if (K.label !== "High" && K.level < TOP) K.range = K.level + 1;
    }

    /* ---------------- Areas ---------------- */
    var aAreas = {};
    acc.forEach(function (q) {
      var r = aAreas[q.area] || (aAreas[q.area] = { key: q.area, sum: 0, n: 0, w: 0, unknown: 0 });
      r.w += q.weight;
      var v = vote(q.id);
      if (v !== null) { r.sum += v - 1; r.n++; }
      else if (state(q.id) === "dontknow") r.unknown++;
    });
    var aList = Object.keys(aAreas).map(function (k) {
      var r = aAreas[k];
      r.score = r.n ? r.sum / r.n - 0.5 * r.unknown : null;
      return r;
    }).filter(function (r) { return r.score !== null && r.key !== "experience"; });
    var weakAccount = [], strongAccount = [];
    if (!A.refused) {
      weakAccount = aList.filter(function (r) { return r.score < A.index; })
        .sort(function (x, y) { return x.score - y.score || y.w - x.w; })
        .slice(0, 2).map(function (r) { return r.key; });
      strongAccount = aList.filter(function (r) { return r.score >= A.index && weakAccount.indexOf(r.key) < 0; })
        .sort(function (x, y) { return y.score - x.score || y.w - x.w; })
        .slice(0, 2).map(function (r) { return r.key; });
    }

    var kAreas = {};
    sk.forEach(function (q) {
      var r = kAreas[q.area] || (kAreas[q.area] = { key: q.area, got: 0, max: 0, w: 0 });
      r.w += q.weight;
      var s = state(q.id);
      if (s === "answered") { r.got += opt(q.id).score * q.weight; r.max += q.weight; }
      else if (s !== "skipped") { r.max += q.weight; }
    });
    var weakSkill = Object.keys(kAreas).map(function (k) { var r = kAreas[k]; r.score = r.max ? r.got / r.max : null; return r; })
      .filter(function (r) { return r.score !== null && r.score < 1; })
      .sort(function (x, y) { return x.score - y.score || y.w - x.w; })
      .slice(0, 2).map(function (r) { return r.key; });

    /* Most useful missing questions (for refusals / low confidence) */
    var missingTop = QS.filter(function (q) {
      return q.part === "account" ? vote(q.id) === null : state(q.id) === "skipped";
    }).sort(function (x, y) { return y.weight - x.weight; }).slice(0, 3);

    return {
      account: A, skill: K, flags: flags,
      weakAccount: weakAccount, strongAccount: strongAccount, weakSkill: weakSkill,
      missed: missed, missingTop: missingTop, responses: totalResponses
    };
  }

  return { compute: compute };
})();
