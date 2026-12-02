/* =====================================================================
   Dokkan Account/Skill Evaluator — PAGE FLOW
   Screens: start → questions → review → results.
   Progress is saved on the player's own device only.
   ===================================================================== */

(function () {
  var Q = window.QUESTIONS, ADV = window.ADVICE, VERSION = window.EVAL_VERSION;
  var KEY = "dokkanEvaluator";
  var SITE_URL = location.href.split("#")[0].split("?")[0];
  var app = document.getElementById("app");
  var accountCount = Q.filter(function (q) { return q.part === "account"; }).length;
  var oldVersionNotice = false;

  /* ---------------- saved state ---------------- */
  function fresh() { return { v: VERSION, answers: {}, order: {}, pos: 0, screen: "start" }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === VERSION) return s;
      if (s) oldVersionNotice = true;
    } catch (e) {}
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function clearSaved() { try { localStorage.removeItem(KEY); } catch (e) {} }
  var S = load() || fresh();
  var hasProgress = Object.keys(S.answers).length > 0;

  /* ---------------- helpers ---------------- */
  function esc(t) {
    return String(t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffled(n) {
    var a = []; for (var i = 0; i < n; i++) a.push(i);
    for (var j = n - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; }
    return a;
  }
  function orderFor(q) {
    if (q.part !== "skill") return q.options.map(function (_, i) { return i; });
    if (!S.order[q.id]) { S.order[q.id] = shuffled(q.options.length); save(); }
    return S.order[q.id];
  }
  function levelName(n) {
    var L = ADV.levels[n - 1];
    return L.name + (L.subtitle ? " (" + L.subtitle + ")" : "");
  }
  function show(html) { app.innerHTML = html; window.scrollTo(0, 0); var h = app.querySelector("h1,h2"); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } }
  function go(screen, pos) { S.screen = screen; if (pos !== undefined) S.pos = pos; save(); render(); }

  /* ---------------- screens ---------------- */
  function renderStart() {
    var legend =
      '<section class="card legend">' +
        "<h2>The " + ADV.levels.length + " levels</h2>" +
        '<p class="small">You get two results on the same scale. <b>Account</b> is how built your box is. <b>Skill</b> is how well you know the game. They can be different — a smart free-to-play player can have high skill and a smaller account.</p>' +
        '<ol class="levels">' +
        ADV.levels.map(function (L, i) {
          return '<li><p class="lvname"><span class="num">' + (i + 1) + "</span> " + esc(L.name) + (L.subtitle ? ' <span class="small">(' + esc(L.subtitle) + ")</span>" : "") + "</p>" +
            '<p><b>Account:</b> ' + esc(L.account) + "</p>" +
            '<p><b>Skill:</b> ' + esc(L.skill) + "</p></li>";
        }).join("") +
        "</ol>" +
      "</section>";

    show(
      '<section class="card start">' +
        '<p class="eyebrow">Dokkan Battle · Global</p>' +
        "<h1>Account/Skill Evaluator</h1>" +
        '<p class="lead">Find out where you really stand. You get two separate results: how built your <b>account</b> is, and how well you <b>know the game</b>.</p>' +
        '<ul class="facts"><li>About 10 minutes</li><li>' + Q.length + " questions</li><li>Nothing is uploaded</li></ul>" +
        (oldVersionNotice ? '<p class="note">The questions were updated since your last visit, so your old answers were cleared.</p>' : "") +
        (hasProgress
          ? '<button class="btn primary" data-act="continue">Continue where I left off</button><button class="btn" data-act="restart">Start over</button>'
          : '<p class="scroll-hint">Read the levels below, then scroll to the bottom to start. ↓</p>') +
      "</section>" +
      legend +
      (hasProgress ? "" :
        '<section class="card start-go" id="startGo" hidden>' +
          "<h2>Ready?</h2>" +
          '<p class="small">Part 1 asks about your account — keep the game open to check numbers. Part 2 is quick know-how questions, no menus needed. Not sure about something? Every question has help and an "I can\'t find it" option.</p>' +
          '<button class="btn primary" data-act="begin">Start</button>' +
        "</section>" +
        '<div id="startSentinel" aria-hidden="true"></div>')
    );
    if (!hasProgress) revealStartAtBottom();
  }

  /* Shows the Start section only once the player has scrolled to the
     bottom of the level list. If the page is short enough to see it all
     (or the browser is old), it shows right away. */
  var startObserver = null;
  function revealStartAtBottom() {
    var box = document.getElementById("startGo");
    var sentinel = document.getElementById("startSentinel");
    if (!box || !sentinel) return;
    function reveal() {
      box.hidden = false;
      var hint = app.querySelector(".scroll-hint");
      if (hint) hint.textContent = "Start button is at the bottom. ↓";
      if (startObserver) { startObserver.disconnect(); startObserver = null; }
    }
    if (!("IntersectionObserver" in window)) return reveal();
    if (startObserver) startObserver.disconnect();
    startObserver = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) reveal();
    });
    startObserver.observe(sentinel);
  }

  function renderQuestion() {
    var i = S.pos, q = Q[i], a = S.answers[q.id] || {};
    var isSkill = q.part === "skill";
    var partLabel = isSkill ? "Part 2 · Your Know-How" : "Part 1 · Your Account";
    var num = i + 1;
    var pct = Math.round((i / Q.length) * 100);
    var opts = orderFor(q).map(function (oi) {
      var on = a.state === "answered" && a.opt === oi;
      return '<button class="opt' + (on ? " on" : "") + '" data-opt="' + oi + '" aria-pressed="' + on + '">' + esc(q.options[oi].label) + "</button>";
    }).join("");
    var firstSkill = isSkill && Q[i - 1] && Q[i - 1].part !== "skill";
    show(
      '<div class="progress" aria-hidden="true"><div style="width:' + pct + '%"></div></div>' +
      '<p class="eyebrow">' + partLabel + " · Question " + num + " of " + Q.length + "</p>" +
      (firstSkill ? '<p class="note">Part 2: no menus needed — just pick the best answer.</p>' : "") +
      '<section class="card q">' +
        "<h2>" + esc(q.text) + "</h2>" +
        (q.meaning ? '<p class="meaning">' + esc(q.meaning) + "</p>" : "") +
        '<div class="opts">' + opts + "</div>" +
        '<details class="help"><summary>' + (isSkill ? "What does this mean?" : "Where do I find this?") + "</summary>" +
          "<p>" + esc(q.glance) + "</p>" +
          '<details class="help2"><summary>Still stuck?</summary><p>' + esc(q.fallback) + "</p></details>" +
        "</details>" +
        '<div class="states">' +
          (isSkill ? "" : '<button class="state' + (a.state === "cantfind" ? " on" : "") + '" data-state="cantfind" aria-pressed="' + (a.state === "cantfind") + '">I looked but can\'t find it</button>') +
          '<button class="state' + (a.state === "dontknow" ? " on" : "") + '" data-state="dontknow" aria-pressed="' + (a.state === "dontknow") + '">' + (isSkill ? "I don't know" : "I don't know what this means") + "</button>" +
        "</div>" +
      "</section>" +
      '<nav class="nav">' +
        '<button class="btn" data-act="back">Back</button>' +
        '<button class="btn ghost" data-act="skip">Skip</button>' +
        '<button class="btn primary" data-act="next"' + (a.state ? "" : " disabled") + ">" + (i === Q.length - 1 ? "Finish" : "Next") + "</button>" +
      "</nav>"
    );
  }

  function renderReview() {
    var R = window.Scoring.compute(Q, S.answers);
    var items = Q.map(function (q, i) {
      var a = S.answers[q.id];
      if (a && a.state === "answered") return "";
      var tag = !a ? "Skipped" : a.state === "cantfind" ? "Couldn't find" : "Didn't know";
      return '<li><button class="link" data-goto="' + i + '">' + (i + 1) + ". " + esc(q.text) + '</button> <span class="tag">' + tag + "</span></li>";
    }).join("");
    show(
      '<section class="card">' +
        "<h1>Almost done</h1>" +
        "<p>You responded to <b>" + R.responses + " of " + Q.length + "</b> questions.</p>" +
        (items
          ? "<p>These weren't answered. Going back to any of them makes your result more accurate (optional):</p><ul class=\"review\">" + items + "</ul>"
          : "<p>Every question is answered. Nice.</p>") +
        '<button class="btn primary" data-act="results">See my results</button>' +
        '<button class="btn" data-act="back">Back</button>' +
      "</section>"
    );
  }

  function resultCard(kind, r) {
    var title = kind === "account" ? "Account Level" : "Skill Level";
    if (r.refused) {
      return '<section class="card result refused"><p class="eyebrow">' + title + "</p><h2>Not enough answers</h2><p>" + esc(ADV.refused) + "</p></section>";
    }
    var name = levelName(r.level);
    var rangeTxt = r.range ? (r.range < r.level ? levelName(r.range) + " to " + name : name + " to " + levelName(r.range)) : null;
    var L = ADV.levels[r.level - 1];
    return '<section class="card result">' +
      '<p class="eyebrow">' + title + "</p>" +
      '<h2 class="level lv' + r.level + '"><span class="num">' + r.level + "</span> " + esc(name) + "</h2>" +
      (rangeTxt ? '<p class="range">Could be: ' + esc(rangeTxt) + "</p>" : "") +
      '<p class="conf conf-' + r.label.toLowerCase() + '">' + r.label + " confidence · " + esc(ADV.confidence[r.label]) + "</p>" +
      "<p>" + esc(kind === "account" ? L.account : L.skill) + "</p>" +
      (kind === "skill" ? '<p class="small">Score: ' + r.percent + "%</p>" : "") +
      (r.gateNote ? '<p class="note">' + esc(ADV.gates[r.gateNote]) + "</p>" : "") +
    "</section>";
  }

  var lastResult = null;

  function renderResults() {
    var R = window.Scoring.compute(Q, S.answers);
    lastResult = R;
    var A = R.account, K = R.skill, parts = [];

    parts.push("<h1>Your results</h1>");
    parts.push(resultCard("account", A));
    parts.push(resultCard("skill", K));

    if (A.refused || K.refused) {
      parts.push('<section class="card"><h3>Answer these to get a rating</h3><ul>' +
        R.missingTop.map(function (q) { return '<li><button class="link" data-goto="' + Q.indexOf(q) + '">' + esc(q.text) + "</button></li>"; }).join("") +
        "</ul></section>");
    }

    if (!A.refused && !K.refused) {
      var gap = A.level - K.level;
      var combo = gap >= 2 ? ADV.combo.accountAhead : gap <= -2 ? ADV.combo.skillAhead : ADV.combo.balanced;
      parts.push('<section class="card"><h3>Account vs. skill</h3><p>' + esc(combo) + "</p></section>");
    }

    /* "Where to go next" advice was removed in v0.2 at the owner's request.
       The text still lives in advice.js (accountNext, skillNext, areas) if it's ever wanted back. */

    if (R.missed.length) {
      parts.push('<section class="card"><h3>Questions you got wrong</h3><ul class="missed">' +
        R.missed.map(function (q) { return "<li><b>" + esc(q.text) + "</b><br>" + esc(q.explain) + "</li>"; }).join("") +
        "</ul></section>");
    }

    if (R.flags.length) {
      parts.push('<section class="card"><h3>Double-check</h3><ul>' +
        R.flags.map(function (f) { return "<li>" + esc(ADV.flags[f]) + "</li>"; }).join("") + "</ul></section>");
    }

    parts.push('<section class="card actions">' +
      '<button class="btn primary" data-act="copy">Copy my result</button>' +
      '<button class="btn" data-act="ai">Get custom advice (copy AI prompt)</button>' +
      '<p class="small" id="copymsg" role="status"></p>' +
      '<button class="btn" data-act="edit">Edit my answers</button>' +
      '<button class="btn ghost" data-act="restart">Start over</button>' +
    "</section>");

    show(parts.join(""));
  }

  /* ---------------- copy text ---------------- */
  function resultText(R) {
    function line(label, r) {
      if (r.refused) return label + ": not enough answers";
      return label + ": " + levelName(r.level) + " (" + r.label + " confidence" + (r.range ? ", could be " + levelName(r.range) : "") + ")";
    }
    var areaName = function (k) { return ADV.accountAreas[k].name; };
    var out = [
      "Dokkan Account/Skill Evaluator (Global)",
      line("Account", R.account),
      line("Skill", R.skill)
    ];
    if (R.strongAccount.length) out.push("Strongest areas: " + R.strongAccount.map(areaName).join(", "));
    var work = R.weakAccount.map(areaName).concat(R.weakSkill.map(function (k) { return ADV.skillAreas[k].name; }));
    if (work.length) out.push("Work on: " + work.join(", "));
    out.push("Answered: " + R.responses + "/" + Q.length + " · " + new Date().toISOString().slice(0, 10) + " · v" + VERSION);
    out.push(SITE_URL);
    return out.join("\n");
  }

  function aiPrompt(R) {
    var raw = Q.map(function (q) {
      var a = S.answers[q.id];
      if (!a) return q.id + " (" + q.text + "): skipped";
      if (a.state !== "answered") return q.id + " (" + q.text + "): " + (a.state === "cantfind" ? "couldn't find" : "didn't know");
      return q.id + " (" + q.text + "): " + q.options[a.opt].label;
    }).join("\n");
    return "I used a fan-made self-check for Dragon Ball Z Dokkan Battle (GLOBAL version). Here are my results and answers:\n\n" +
      resultText(R) + "\n\nMy answers:\n" + raw + "\n\n" +
      "Please act as an experienced Dokkan Battle coach. Using durable game systems (types, ki orbs, Links, Categories, Leader Skills, Hidden Potential, Dokkan Awakening, Extreme Z-Awakening, Super Attack levels, Support Items/Memories), and checking current Global info if you can browse:\n" +
      "1. Explain in plain language what my two levels mean for me.\n" +
      "2. Give me the 3 highest-impact next steps for my account and 3 for my skill, in order.\n" +
      "3. Tell me which hard content (Ultimate Red Zone, Supreme Magnificent Battle, Extreme Z-Battles) I should try next and how to prepare.\n" +
      "4. Ask me up to 3 follow-up questions about my box if you need them.\n" +
      "Don't assume I own any specific unit unless I tell you. Keep it friendly and concise.";
  }

  function copy(text, msg) {
    var done = function () { var m = document.getElementById("copymsg"); if (m) m.textContent = msg; };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
    } else { fallbackCopy(text); done(); }
  }
  function fallbackCopy(text) {
    var t = document.createElement("textarea");
    t.value = text; t.setAttribute("readonly", ""); t.style.position = "fixed"; t.style.opacity = "0";
    document.body.appendChild(t); t.select();
    try { document.execCommand("copy"); } catch (e) {}
    document.body.removeChild(t);
  }

  /* ---------------- events ---------------- */
  var advanceTimer = null;
  function setAnswer(q, a) {
    S.answers[q.id] = a; save();
    clearTimeout(advanceTimer);
    renderQuestion();
    advanceTimer = setTimeout(function () { next(); }, 280);
  }
  function next() {
    clearTimeout(advanceTimer);
    if (S.returnToReview) { S.returnToReview = false; return go("review"); }
    if (S.pos < Q.length - 1) go("question", S.pos + 1); else go("review");
  }

  app.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b) return;
    var q = Q[S.pos];
    if (b.hasAttribute("data-opt")) return setAnswer(q, { state: "answered", opt: +b.getAttribute("data-opt") });
    if (b.hasAttribute("data-state")) return setAnswer(q, { state: b.getAttribute("data-state") });
    if (b.hasAttribute("data-goto")) { S.returnToReview = true; return go("question", +b.getAttribute("data-goto")); }
    switch (b.getAttribute("data-act")) {
      case "begin": S = fresh(); S.screen = "question"; save(); return render();
      case "continue": return go(S.screen === "start" ? "question" : S.screen === "results" ? "results" : S.screen);
      case "restart":
        /* Two taps instead of a pop-up, so it works everywhere. */
        if (!b.classList.contains("confirm")) {
          b.classList.add("confirm");
          b.textContent = "Tap again to clear all answers";
          return;
        }
        clearSaved(); S = fresh(); hasProgress = false; return render();
      case "next": return next();
      case "skip": delete S.answers[q.id]; return next();
      case "back":
        clearTimeout(advanceTimer);
        if (S.screen === "review") return go("question", Q.length - 1);
        return S.pos > 0 ? go("question", S.pos - 1) : go("start");
      case "results": return go("results");
      case "edit": return go("review");
      case "copy": return copy(resultText(lastResult), "Result copied — paste it anywhere.");
      case "ai": return copy(aiPrompt(lastResult), "Prompt copied — paste it into any AI chat.");
    }
  });

  function render() {
    if (S.screen === "question") return renderQuestion();
    if (S.screen === "review") return renderReview();
    if (S.screen === "results") return renderResults();
    return renderStart();
  }
  render();
})();
