(function () {
  "use strict";
  function start(D) {
  var CATS = [["code", "Code"], ["research", "Research"], ["video", "Video"], ["language", "Language"], ["photo", "Photo"]];
  var COLORS = { code: "#ffb347", research: "#5ec8ff", video: "#ff6b6b", language: "#7ee08a", photo: "#c59bff" };
  var active = {};
  CATS.forEach(function (c) { active[c[0]] = true; });
  var $ = function (id) { return document.getElementById(id); };
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  var fmt = function (n) { return n.toLocaleString("en-US"); };

  // Stats header
  var s = D.stats;
  [[s.git.commits_2026, "commits"], [s.haoyu.lessons, "reading lessons"], [s.haoyu.vocabulary_words, "vocabulary words"],
   [s.thesis.pdf_pages, "thesis pages"], [s.photos.files_in_backup_folder, "files in photo backup"]].forEach(function (x) {
    var li = el("li", "stat");
    li.appendChild(el("b", null, fmt(x[0])));
    li.appendChild(el("span", null, x[1]));
    $("stats").appendChild(li);
  });
  $("note").textContent = D.note;

  // Cooling curve (commits per month)
  (function () {
    var W = 720, H = 200, L = 36, R = 12, T = 24, B = 28;
    var vals = D.months.map(function (m) { return s.git.commits_by_month[m.month] || 0; });
    var max = Math.max.apply(null, vals);
    var X = function (i) { return L + i * (W - L - R) / 11; };
    var Y = function (v) { return T + (H - T - B) * (1 - v / max); };
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("role", "img");
    svg.setAttribute("aria-label", "Commits per month: " + D.months.map(function (m, i) { return m.name + " " + vals[i]; }).join(", "));
    function add(tag, attrs, text) {
      var e = document.createElementNS(ns, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (text != null) e.textContent = text;
      svg.appendChild(e);
      return e;
    }
    var defs = add("defs", {});
    var g = document.createElementNS(ns, "linearGradient");
    g.setAttribute("id", "heat"); g.setAttribute("x1", "0"); g.setAttribute("x2", "1");
    [["0", "#7a2a10"], ["0.6", "#ff7a2f"], ["1", "#ffd27a"]].forEach(function (st) {
      var o = document.createElementNS(ns, "stop"); o.setAttribute("offset", st[0]); o.setAttribute("stop-color", st[1]); g.appendChild(o);
    });
    defs.appendChild(g);
    add("line", { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: "#4a3b32" });
    add("text", { x: 4, y: Y(max) + 4 }, String(max));
    add("text", { x: 4, y: Y(0) + 4 }, "0");
    var pts = vals.map(function (v, i) { return X(i) + "," + Y(v); }).join(" ");
    add("polyline", { points: pts, fill: "none", stroke: "url(#heat)", "stroke-width": 4, "stroke-linejoin": "round" });
    vals.forEach(function (v, i) {
      add("circle", { cx: X(i), cy: Y(v), r: 5, fill: v ? "#ff7a2f" : "#6b5b50" });
      if (v) add("text", { x: X(i), y: Y(v) - 9, "text-anchor": "middle" }, String(v));
      add("text", { x: X(i), y: H - 8, "text-anchor": "middle" }, D.months[i].name.slice(0, 3));
    });
    $("curve").appendChild(svg);
  })();

  // Filters
  CATS.forEach(function (c) {
    var b = el("button", "chip");
    b.type = "button";
    b.style.setProperty("--c", COLORS[c[0]]);
    b.setAttribute("aria-pressed", "true");
    b.appendChild(el("span", "dot"));
    b.appendChild(document.createTextNode(c[1]));
    b.addEventListener("click", function () {
      active[c[0]] = !active[c[0]];
      b.setAttribute("aria-pressed", String(active[c[0]]));
      render();
    });
    $("filters").appendChild(b);
  });

  // Timeline
  function render() {
    var tl = $("timeline"), shown = 0, total = 0;
    tl.textContent = "";
    D.months.forEach(function (m) {
      var li = el("li", "month");
      var evs = m.events.filter(function (e) { return active[e.category]; });
      total += m.events.length; shown += evs.length;
      var h = el("h3", null, m.name + " ");
      var commits = s.git.commits_by_month[m.month];
      h.appendChild(el("small", null, commits ? commits + " commits" : "no commits found"));
      li.appendChild(h);
      if (!m.events.length) {
        li.className += " quiet";
        li.appendChild(el("p", "quietnote", "Quiet month. No verified event."));
      } else if (!evs.length) {
        li.appendChild(el("p", "quietnote", "No events in the selected categories."));
      }
      evs.forEach(function (e, i) {
        var id = "d-" + m.month + "-" + i;
        var b = el("button", "ev");
        b.type = "button";
        b.style.setProperty("--c", COLORS[e.category]);
        b.setAttribute("aria-expanded", "false");
        b.setAttribute("aria-controls", id);
        b.appendChild(el("time", null, e.date.slice(5)));
        b.appendChild(el("span", null, e.title));
        var d = el("div", "detail");
        d.id = id; d.hidden = true;
        d.style.setProperty("--c", COLORS[e.category]);
        d.appendChild(el("span", "tag", e.category));
        d.appendChild(el("h4", null, e.title + " (" + e.date + ")"));
        d.appendChild(el("p", null, e.text));
        d.appendChild(el("p", "src", "Source: " + e.source));
        b.addEventListener("click", function () {
          var open = b.getAttribute("aria-expanded") === "true";
          b.setAttribute("aria-expanded", String(!open));
          d.hidden = open;
        });
        li.appendChild(b); li.appendChild(d);
      });
      tl.appendChild(li);
    });
    $("count").textContent = "Showing " + shown + " of " + total + " events.";
  }
  render();

  // Ask my 2026
  var key = $("key");
  try { key.value = sessionStorage.getItem("gk") || ""; } catch (e) { /* storage blocked */ }
  key.addEventListener("change", function () {
    try { sessionStorage.setItem("gk", key.value.trim()); } catch (e) { /* ignore */ }
  });

  function summary() {
    var busy = D.months.slice().sort(function (a, b) { return (s.git.commits_by_month[b.month] || 0) - (s.git.commits_by_month[a.month] || 0); })[0];
    var quiet = D.months.filter(function (m) { return !m.events.length; }).map(function (m) { return m.name; });
    var n = 0; D.months.forEach(function (m) { n += m.events.length; });
    return "Summary (pre-written from the data, no AI):\n" +
      "2026 holds " + n + " verified events and " + s.git.commits_2026 + " commits in " + s.git.repos_counted + " repositories on " + s.git.active_commit_days_2026 + " active days.\n" +
      "The busiest month was " + busy.name + " with " + s.git.commits_by_month[busy.month] + " commits. November and December together hold " + (s.git.commits_by_month["2026-11"] + s.git.commits_by_month["2026-12"]) + " of them.\n" +
      "Quiet months with no verified event: " + quiet.join(", ") + ".\n" +
      "The HaoYu Chinese reading app reached " + s.haoyu.lessons + " lessons, " + fmt(s.haoyu.vocabulary_words) + " words and " + s.haoyu.grammar_patterns + " grammar patterns. The thesis PDF has " + s.thesis.pdf_pages + " pages. The photo backup holds " + fmt(s.photos.files_in_backup_folder) + " files.";
  }
  $("answer").textContent = summary();

  // Endpoint and model from the official Gemini API docs (Interactions API, checked 2026-12-31).
  var URL = "https://generativelanguage.googleapis.com/v1beta/interactions";
  var MODEL = "gemini-helium";

  function pickText(r) {
    if (r && typeof r.output_text === "string") return r.output_text;
    var out = [];
    ((r && r.steps) || []).forEach(function (st) {
      if (st.type === "model_output") (st.content || []).forEach(function (c) { if (c.type === "text") out.push(c.text); });
    });
    return out.join("");
  }

  $("go").addEventListener("click", function () {
    var k = key.value.trim(), q = $("q").value.trim(), a = $("answer"), btn = $("go");
    if (!q) { a.textContent = "Type a question first."; return; }
    if (!k) { a.className = "answer"; a.textContent = "No API key, so no AI answer.\n\n" + summary(); return; }
    try { sessionStorage.setItem("gk", k); } catch (e) { /* ignore */ }
    btn.disabled = true; a.className = "answer"; a.textContent = "Asking Gemini...";
    var prompt = "You answer questions about one person's 2026 archive. Use ONLY the JSON below. If the answer is not in it, say so. Do not invent events or numbers. Keep answers short.\n\nARCHIVE JSON:\n" +
      JSON.stringify(D) + "\n\nQUESTION: " + q;
    fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": k, "Api-Revision": "2026-05-20" },
      body: JSON.stringify({ model: MODEL, input: prompt, store: false })
    }).then(function (r) {
      return r.json().then(function (j) { return { ok: r.ok, j: j }; });
    }).then(function (x) {
      if (!x.ok) throw new Error((x.j && x.j.error && x.j.error.message) || "Request failed");
      var t = pickText(x.j);
      a.textContent = t || "Gemini returned no text.";
    }).catch(function (e) {
      a.className = "answer err";
      a.textContent = "Could not reach Gemini: " + e.message + "\n\n" + summary();
    }).then(function () { btn.disabled = false; });
  });
  }

  var st = document.getElementById("loadstate");
  function fail(msg) {
    if (st) { st.hidden = false; st.className = "note err"; st.textContent = msg; }
  }
  function go(D) {
    try { start(D); if (st) st.hidden = true; } catch (e) { fail("The archive could not be drawn: " + e.message + ". Reload the page."); }
  }
  if (window.ARCHIVE) { go(window.ARCHIVE); }
  else {
    fetch("data.json", { cache: "no-cache" }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(go).catch(function (e) { fail("The archive data failed to load (" + e.message + "). Check your connection and reload."); });
  }
})();