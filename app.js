/* =====================================================================
   Dokkan Account/Skill Evaluator — PAGE FLOW
   Screens: start → questions → review → results.
   Progress is saved on the player's own device only.
   ===================================================================== */

(function () {
  var Q = window.QUESTIONS, ADV = window.ADVICE, VERSION = window.EVAL_VERSION;
  var KEY = "dokkanEvaluator";
  /* The public address comes from index.html (og:url), so shared text and
     images always point at the real site. */
  var ogUrl = document.querySelector('meta[property="og:url"]');
  var SITE_URL = (ogUrl && ogUrl.content && ogUrl.content.indexOf("USERNAME") < 0) ? ogUrl.content : location.href.split("#")[0].split("?")[0];
  var app = document.getElementById("app");
  var accountCount = Q.filter(function (q) { return q.part === "account"; }).length;
  var oldVersionNotice = false;

  /* ---------------- saved state ---------------- */
  /* Saved answers are only cleared when the questions or answer choices
     actually change — not for wording, look or sharing updates. */
  var QSIG = Q.map(function (q) {
    return q.id + ":" + q.options.map(function (o) { return o.label + "=" + (o.vote !== undefined ? o.vote : o.score); }).join(",");
  }).join("|");
  function fresh() { return { v: VERSION, sig: QSIG, answers: {}, order: {}, pos: 0, screen: "start" }; }
  function load() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (!s) return null;
      if (s.sig === QSIG) { s.v = VERSION; return s; }
      oldVersionNotice = true;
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
          '<p class="small">Part 1 asks about your account — keep the game open to check numbers. Part 2 is know-how questions that go from basics to expert situations, no menus needed. Not sure about something? Every question has help and an "I can\'t find it" option.</p>' +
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
    var TIER = { basic: "Basics", core: "Core", advanced: "Advanced", expert: "Expert" };
    var partLabel = isSkill ? "Part 2 · Know-How · " + TIER[q.tier] : "Part 1 · Your Account";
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
      (firstSkill ? '<p class="note">Part 2: no menus needed. Questions get harder as you go, from basics to expert. Pick the best answer.</p>' : "") +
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
      (kind === "skill" ? '<p class="small">' + esc(tierLine(r)) + "</p>" : "") +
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

    parts.push(breakdown(R));

    if (R.flags.length) {
      parts.push('<section class="card"><h3>Double-check</h3><ul>' +
        R.flags.map(function (f) { return "<li>" + esc(ADV.flags[f]) + "</li>"; }).join("") + "</ul></section>");
    }

    parts.push('<section class="card actions">' +
      '<h3>Share with friends</h3>' +
      '<button class="btn primary" data-act="image">Share as image</button>' +
      '<p class="small" id="imgmsg" role="status"></p>' +
      '<div id="imgholder" class="imgholder"></div>' +
      '<button class="btn" data-act="copy">Copy my results (text)</button>' +
      '<button class="btn" data-act="copyfull">Copy full results + all my answers</button>' +
      '<p class="small" id="copymsg" role="status"></p>' +
      '<button class="btn" data-act="edit">Edit my answers</button>' +
      '<button class="btn ghost" data-act="restart">Start over</button>' +
    "</section>");

    show(parts.join(""));
  }

  /* "Basics 4/4 · Core 3/4 · Advanced 2/5 · Expert 1/6" */
  function tierLine(K) {
    var t = K.tiers, names = [["basic", "Basics"], ["core", "Core"], ["advanced", "Advanced"], ["expert", "Expert"]];
    return names.map(function (n) { return n[1] + " " + t[n[0]].right + "/" + t[n[0]].n; }).join(" · ");
  }

  /* ---------------- answer breakdown ----------------
     Shows every question, what the player picked, and how it fed the math.
     Mirrors the rules in scoring.js. */
  function voteName(v) {
    if (v === Math.floor(v)) return levelName(v);
    return "between " + ADV.levels[Math.floor(v) - 1].name + " and " + ADV.levels[Math.ceil(v) - 1].name;
  }
  function pts(n) { return (Math.round(n * 100) / 100).toString(); }
  function ptsOf(n) { return pts(n) + (n === 1 ? " point" : " points"); }

  function breakdown(R) {
    var A = R.account;
    var accRows = [], skRows = [], right = 0, wrongN = 0, skTotal = 0;

    Q.forEach(function (q, i) {
      var a = S.answers[q.id];
      var st = a ? a.state : "skipped";
      var picked = st === "answered" ? q.options[a.opt].label
        : st === "cantfind" ? "I looked but can't find it"
        : st === "dontknow" ? (q.part === "skill" ? "I don't know" : "I don't know what this means")
        : "Skipped";
      var effect = [], cls = "neutral", extra = "";

      if (q.part === "account") {
        if (st === "answered") {
          var v = q.options[a.opt].vote;
          effect.push("Counts as " + voteName(v) + " · weight ×" + q.weight);
          if (!A.refused) {
            var d = (v - 1) - A.index;
            if (d > 0.5) { effect.push("Pulled your account level up"); cls = "up"; }
            else if (d < -0.5) { effect.push("Pulled your account level down"); cls = "down"; }
            else effect.push("In line with your account level");
          }
        } else {
          effect.push("Not counted — treated as unknown, so your confidence drops a little");
          cls = "skip";
        }
        accRows.push(row(i, q, picked, effect, cls, extra));
      } else {
        var w = q.weight;
        var correct = q.options.filter(function (o) { return o.score === 1; })[0];
        skTotal++;
        if (st === "answered") {
          var sc = q.options[a.opt].score;
          if (sc === 1) { right++; cls = "good"; effect.push("Correct · +" + pts(w) + " of " + ptsOf(w)); }
          else if (sc > 0) { cls = "half"; wrongN++; effect.push("Half credit · +" + pts(sc * w) + " of " + ptsOf(w)); }
          else { cls = "bad"; wrongN++; effect.push("Wrong · 0 of " + ptsOf(w)); }
        } else if (st === "dontknow" || st === "cantfind") {
          cls = "bad"; wrongN++;
          effect.push("Counted as a miss · 0 of " + ptsOf(w));
        } else {
          cls = "skip";
          effect.push("Skipped · counted as 0");
        }
        if (cls !== "good") {
          extra = '<p class="fix"><b>Right answer:</b> ' + esc(correct.label) + "</p><p class=\"why\">" + esc(q.explain) + "</p>";
        }
        effect.unshift({ basic: "Basics", core: "Core", advanced: "Advanced", expert: "Expert" }[q.tier] + " tier");
        skRows.push(row(i, q, picked, effect, cls, extra));
      }
    });

    function row(i, q, picked, effect, cls, extra) {
      return '<li class="bd ' + cls + '">' +
        '<p class="bdq"><span class="qn">Q' + (i + 1) + "</span> " + esc(q.text) + "</p>" +
        '<p class="bda"><b>You said:</b> ' + esc(picked) + "</p>" +
        '<p class="bde">' + effect.map(esc).join("<br>") + "</p>" + extra +
      "</li>";
    }

    var accHead = A.refused
      ? "Not enough answers to rate your account."
      : "Your answers averaged out to " + levelName(A.level) + ". Bigger weights count more.";
    var skHead = "You got " + right + " of " + skTotal + " right. " + tierLine(R.skill) + ". Higher skill levels need the harder tiers.";

    return '<section class="card"><h3>Your answers</h3>' +
      '<p class="small">Every question, what you picked, and how it changed your result.</p>' +
      '<details class="bdpart" open><summary>Part 1 · Your Account</summary><p class="small">' + esc(accHead) + '</p><ul class="bdlist">' + accRows.join("") + "</ul></details>" +
      '<details class="bdpart" open><summary>Part 2 · Your Know-How</summary><p class="small">' + esc(skHead) + '</p><ul class="bdlist">' + skRows.join("") + "</ul></details>" +
    "</section>";
  }

  /* ---------------- copy text (for sharing with friends) ---------------- */
  function localDate() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function skillTally() {
    var right = 0, total = 0;
    Q.forEach(function (q) {
      if (q.part !== "skill") return;
      total++;
      var a = S.answers[q.id];
      if (a && a.state === "answered" && q.options[a.opt].score === 1) right++;
    });
    return right + "/" + total;
  }

  /* Short version: the results at a glance. */
  function resultText(R) {
    function line(label, r) {
      if (r.refused) return label + ": not enough answers";
      return label + ": " + r.level + "/" + ADV.levels.length + " " + levelName(r.level) +
        " (" + r.label + " confidence" + (r.range ? ", could be " + levelName(r.range) : "") + ")";
    }
    var areaName = function (k) { return ADV.accountAreas[k].name; };
    var out = [
      "My Dokkan Account/Skill Evaluator results (Global)",
      "",
      line("Account Level", R.account),
      line("Skill Level", R.skill),
      "Know-how: " + skillTally() + " right · " + tierLine(R.skill)
    ];
    if (R.strongAccount.length) out.push("Strongest account areas: " + R.strongAccount.map(areaName).join(", "));
    if (R.weakAccount.length) out.push("Weakest account areas: " + R.weakAccount.map(areaName).join(", "));
    if (R.weakSkill.length) out.push("Know-how to brush up on: " + R.weakSkill.map(function (k) { return ADV.skillAreas[k].name; }).join(", "));
    out.push("");
    out.push("Answered " + R.responses + "/" + Q.length + " · " + localDate() + " · v" + VERSION);
    out.push("Take it yourself: " + SITE_URL);
    return out.join("\n");
  }

  /* ---------------- result image ----------------
     Draws a 1080×1350 share card on a canvas, entirely in the browser. */
  var CARD = { w: 1080, h: 1350, bg: "#15171e", card: "#1f222c", line: "#2f3340", text: "#eef0f5", muted: "#a3a9b8", accent: "#ff8a1f", good: "#3ecf8e", mid: "#f2c14e", low: "#ff6b6b" };
  var FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';

  function wrapText(ctx, text, x, y, maxW, lineH, maxLines) {
    var words = text.split(" "), line = "", lines = [];
    words.forEach(function (w) {
      var test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test;
    });
    if (line) lines.push(line);
    lines = lines.slice(0, maxLines || 99);
    lines.forEach(function (l, i) { ctx.fillText(l, x, y + i * lineH); });
    return y + lines.length * lineH;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
  }

  function drawLevelBlock(ctx, y, title, r) {
    var x = 70, w = CARD.w - 140, h = 300, n = ADV.levels.length;
    ctx.fillStyle = CARD.card; roundRect(ctx, x, y, w, h, 28); ctx.fill();
    ctx.strokeStyle = CARD.line; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = CARD.muted; ctx.font = "600 30px " + FONT;
    ctx.fillText(title.toUpperCase(), x + 40, y + 62);
    if (r.refused) {
      ctx.fillStyle = CARD.mid; ctx.font = "700 52px " + FONT;
      ctx.fillText("Not enough answers", x + 40, y + 150);
      return;
    }
    /* number badge */
    ctx.fillStyle = CARD.accent; ctx.beginPath(); ctx.arc(x + 95, y + 145, 55, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#1a1206"; ctx.font = "800 60px " + FONT; ctx.textAlign = "center";
    ctx.fillText(String(r.level), x + 95, y + 167); ctx.textAlign = "left";
    /* name + confidence */
    var L = ADV.levels[r.level - 1];
    ctx.fillStyle = CARD.text; ctx.font = "800 64px " + FONT;
    ctx.fillText(L.name, x + 180, y + 150);
    var confColor = r.label === "High" ? CARD.good : r.label === "Medium" ? CARD.mid : CARD.low;
    ctx.fillStyle = confColor; ctx.font = "600 30px " + FONT;
    var sub = r.label + " confidence" + (r.range ? " · could be " + ADV.levels[r.range - 1].name : "");
    if (L.subtitle) sub = L.subtitle + " · " + sub;
    ctx.fillText(sub, x + 180, y + 195);
    /* 9-step scale */
    var sx = x + 40, sw = w - 80, gap = 8, seg = (sw - gap * (n - 1)) / n, sy = y + 240;
    for (var i = 0; i < n; i++) {
      ctx.fillStyle = i < r.level ? CARD.accent : CARD.line;
      roundRect(ctx, sx + i * (seg + gap), sy, seg, 18, 9); ctx.fill();
    }
  }

  function drawCard(R) {
    var c = document.createElement("canvas");
    c.width = CARD.w; c.height = CARD.h;
    var ctx = c.getContext("2d");
    ctx.fillStyle = CARD.bg; ctx.fillRect(0, 0, CARD.w, CARD.h);

    /* header: five type-colour dots + title */
    ["#3b8eea", "#3ecf8e", "#a970ff", "#ff5b5b", "#ff9f1c"].forEach(function (col, i) {
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(95 + i * 52, 95, 18, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = CARD.muted; ctx.font = "600 28px " + FONT;
    ctx.fillText("DOKKAN BATTLE · GLOBAL", 70, 175);
    ctx.fillStyle = CARD.text; ctx.font = "800 64px " + FONT;
    ctx.fillText("Account/Skill", 70, 248);
    ctx.fillStyle = CARD.accent;
    ctx.fillText("Evaluator", 70 + ctx.measureText("Account/Skill ").width, 248);

    drawLevelBlock(ctx, 300, "Account Level", R.account);
    drawLevelBlock(ctx, 630, "Skill Level", R.skill);

    /* details */
    var y = 1010, x = 70, maxW = CARD.w - 140;
    ctx.font = "700 34px " + FONT; ctx.fillStyle = CARD.text;
    ctx.fillText("Know-how: " + skillTally() + " right", x, y);
    y += 46;
    ctx.font = "500 28px " + FONT; ctx.fillStyle = CARD.muted;
    ctx.fillText(tierLine(R.skill), x, y);
    y += 54;
    var areaName = function (k) { return ADV.accountAreas[k].name; };
    var rows = [];
    if (R.strongAccount.length) rows.push(["Strongest", R.strongAccount.map(areaName).join(", "), CARD.good]);
    if (R.weakAccount.length) rows.push(["Work on", R.weakAccount.map(areaName).join(", "), CARD.low]);
    if (R.weakSkill.length) rows.push(["Brush up", R.weakSkill.map(function (k) { return ADV.skillAreas[k].name; }).join(", "), CARD.mid]);
    rows.forEach(function (rw) {
      ctx.font = "700 30px " + FONT; ctx.fillStyle = rw[2];
      ctx.fillText(rw[0], x, y);
      ctx.font = "500 30px " + FONT; ctx.fillStyle = CARD.text;
      y = wrapText(ctx, rw[1], x + 190, y, maxW - 190, 40, 2) + 14;
    });

    /* footer */
    ctx.fillStyle = CARD.accent; ctx.fillRect(0, CARD.h - 110, CARD.w, 110);
    ctx.fillStyle = "#1a1206"; ctx.font = "700 32px " + FONT;
    ctx.fillText("Take it yourself:", 70, CARD.h - 62);
    ctx.font = "600 28px " + FONT;
    ctx.fillText(SITE_URL.replace(/^https?:\/\//, ""), 70, CARD.h - 24);
    ctx.textAlign = "right"; ctx.font = "600 26px " + FONT;
    ctx.fillText(localDate(), CARD.w - 70, CARD.h - 62);
    ctx.textAlign = "left";
    return c;
  }

  function makeImage() {
    var msg = document.getElementById("imgmsg");
    var holder = document.getElementById("imgholder");
    var canvas = drawCard(lastResult);
    var url = canvas.toDataURL("image/png");
    holder.innerHTML = '<img src="' + url + '" alt="Your Dokkan evaluator result card">' +
      '<p class="small">Long-press (phone) or right-click (PC) the image to save or copy it.</p>';
    canvas.toBlob(function (blob) {
      if (!blob) return;
      var file = new File([blob], "dokkan-results.png", { type: "image/png" });
      /* Phones: open the share menu (Discord, WhatsApp, Messages, Photos...) */
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: "My Dokkan results" })
          .then(function () { if (msg) msg.textContent = "Shared!"; })
          .catch(function () { if (msg) msg.textContent = "Image ready below."; });
        return;
      }
      /* PC: download the PNG */
      try {
        var a = document.createElement("a");
        a.href = URL.createObjectURL(blob); a.download = "dokkan-results.png";
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        if (msg) msg.textContent = "Image downloaded — drag it into Discord or any chat.";
      } catch (e) { if (msg) msg.textContent = "Image ready below."; }
    }, "image/png");
  }

  /* Full version: the results plus every answer, kept under Discord's
     2,000-character limit (non-Nitro). Uses each question's short label. */
  var SHARE_LIMIT = 1990;

  function fullText(R) {
    function build(detail) {
      var lines = [resultText(R), "", "ACCOUNT"];
      Q.forEach(function (q, i) {
        if (q.part === "skill" && Q[i - 1] && Q[i - 1].part !== "skill") lines.push("", "KNOW-HOW (✓ right · ✗ wrong · ½ half · ? didn't know · – skipped)");
        var a = S.answers[q.id], label = "Q" + (i + 1) + " " + (q.short || q.text);
        if (q.part === "account") {
          var ans = !a ? "skipped" : a.state === "cantfind" ? "couldn't find" : a.state === "dontknow" ? "didn't know" : q.options[a.opt].label;
          lines.push(label + ": " + ans);
        } else {
          var mark = "–", pick = "";
          if (a && a.state === "answered") {
            var sc = q.options[a.opt].score;
            mark = sc === 1 ? "✓" : sc > 0 ? "½" : "✗";
            if (sc < 1 && detail) {
              var t = q.options[a.opt].label;
              pick = " (" + (t.length > 34 ? t.slice(0, 33) + "…" : t) + ")";
            }
          } else if (a) mark = "?";
          lines.push(label + " " + mark + pick);
        }
      });
      return lines.join("\n");
    }
    var out = build(true);
    if (out.length > SHARE_LIMIT) out = build(false);         // drop wrong-answer picks
    if (out.length > SHARE_LIMIT) out = out.slice(0, SHARE_LIMIT - 1) + "…"; // last-resort safety
    return out;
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
      case "copy": return copy(resultText(lastResult), "Results copied — paste them in Discord, a text, anywhere.");
      case "image": return makeImage();
      case "copyfull": return copy(fullText(lastResult), "Full results copied — paste them anywhere.");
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
