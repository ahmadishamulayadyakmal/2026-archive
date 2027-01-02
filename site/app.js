(function () {
  "use strict";
  document.documentElement.classList.add("js");

  function start(D) {
    var NS = "http://www.w3.org/2000/svg";
    var COLORS = { code: "#c83f0a", research: "#0a7d7d", video: "#d63364", language: "#4b3fe0", photo: "#8a6600" };
    var TINT = { code: "#ffe4d6", research: "#d6f0ef", video: "#fbd9e3", language: "#e3e0ff", photo: "#fbefc4" };
    var KIND = { code: "Code", research: "Research", language: "Language", photo: "Photo", video: "Video" };
    var CATS = [["code", "Code"], ["research", "Research"], ["language", "Language"], ["photo", "Photo"], ["video", "Video"]];
    // real images (from my own projects) by event index; everything else gets a drawn illustration
    var IMG = {
      6: "Carbon field from a diffusion-only macrosegregation run", 7: "Carbon field from a macrosegregation run with flow",
      9: "Chart: random versus grouped cross-validation", 10: "Chart: honest versus inflated benchmark scores",
      11: "Alloy Alchemist app, quench view", 13: "Chart: corrosion model, leave-one-study-out",
      14: "Chart: headline metrics of the microstructure classifier", 15: "Chart: Indonesian nickel from mine to product",
      18: "Alloy Alchemist app screenshot", 19: "Chart: Dice score per defect class", 21: "Chart: CathodeScreen model accuracy",
      23: "HaoYu reading screen with pinyin", 24: "HaoYu home screen", 25: "Frame from the quenching video", 26: "Frame from the Fe-C phase diagram video"
    };
    var CONTAIN = { 9: "#fff", 10: "#fff", 14: "#fff", 19: "#fff", 25: "#16163a" };
    // drawn illustrations: motif by event index
    var MOTIF = { 0: "browser", 1: "browser", 2: "loop", 3: "layers", 4: "list", 5: "strand", 8: "collide", 12: "book", 16: "nodes", 17: "bars", 20: "pages", 22: "shelf", 27: "frames" };

    var $ = function (id) { return document.getElementById(id); };
    function el(tag, cls, text) {
      var e = document.createElement(tag);
      if (cls) e.className = cls;
      if (text != null) e.textContent = text;
      return e;
    }
    function svgEl(parent, tag, attrs) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    }
    var fmt = function (n) { return n.toLocaleString("en-US"); };
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    var s = D.stats;
    $("note").textContent = D.note;

    // ---------- drawn illustrations (own SVG, no outside art) ----------
    function illo(ix, cat) {
      var A = COLORS[cat], I = "#131313", T = TINT[cat], m = MOTIF[ix] || "browser", g = "";
      var st = 'fill="#fff" stroke="' + I + '" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"';
      var ln = 'fill="none" stroke="' + I + '" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"';
      if (m === "browser") g = '<rect x="64" y="58" width="272" height="184" rx="18" ' + st + '/><path d="M64 98h272" ' + ln + '/><circle cx="90" cy="78" r="5" fill="' + A + '"/><circle cx="110" cy="78" r="5" fill="' + I + '"/><rect x="88" y="120" width="104" height="96" rx="10" fill="' + A + '"/><path d="M212 126h96M212 152h74M212 178h96M212 204h50" ' + ln + '/>' + (ix === 1 ? '<path d="M140 140l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z" fill="#fff"/>' : "");
      else if (m === "loop") g = '<path d="M128 150a72 72 0 0 1 122-52" ' + ln + '/><path d="M272 150a72 72 0 0 1-122 52" ' + ln + '/><path d="M236 70l22 30-38 4z M164 230l-22-30 38-4z" fill="' + I + '"/><circle cx="200" cy="150" r="38" fill="' + A + '"/><path d="M182 150l14 14 26-30" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>';
      else if (m === "layers") g = '<path d="M200 70l120 54-120 54-120-54z" ' + st + '/><path d="M80 160l120 54 120-54" ' + ln + '/><path d="M80 196l120 54 120-54" ' + ln + '/><path d="M200 96l70 28-70 28-70-28z" fill="' + A + '"/>';
      else if (m === "list") g = [78, 128, 178].map(function (y, k) { return '<rect x="70" y="' + y + '" width="260" height="38" rx="19" ' + st + '/><circle cx="94" cy="' + (y + 19) + '" r="9" fill="' + (k === 1 ? A : I) + '"/><path d="M118 ' + (y + 19) + 'h' + (150 - k * 30) + '" ' + ln + '/>'; }).join("") + '<rect x="70" y="228" width="120" height="30" rx="15" fill="' + A + '"/>';
      else if (m === "strand") g = '<path d="M120 50c-20 40 20 60 0 100M200 50c-20 40 20 60 0 100M280 50c-20 40 20 60 0 100" ' + ln + '/><path d="M120 150l60 50M200 150v50M280 150l-60 50" ' + ln + '/><rect x="150" y="200" width="100" height="56" rx="10" fill="' + A + '" stroke="' + I + '" stroke-width="6"/>';
      else if (m === "collide") g = '<circle cx="152" cy="150" r="72" fill="' + A + '" stroke="' + I + '" stroke-width="6"/><circle cx="252" cy="150" r="58" fill="#ffd22e" stroke="' + I + '" stroke-width="6" fill-opacity=".9"/><path d="M200 96v108" ' + ln + '/>';
      else if (m === "book") g = '<path d="M200 80c-30-20-70-24-120-14v156c50-10 90-6 120 14z" ' + st + '/><path d="M200 80c30-20 70-24 120-14v156c-50-10-90-6-120 14z" fill="' + A + '" stroke="' + I + '" stroke-width="6" stroke-linejoin="round"/><path d="M104 108c20-4 40-2 60 6M104 138c20-4 40-2 60 6M236 108c20-6 40-8 60-4" ' + ln + '/>';
      else if (m === "nodes") g = '<path d="M200 150L96 90M200 150l110-60M200 150L90 214M200 150l116 66M200 150v-92" ' + ln + '/><circle cx="200" cy="150" r="34" fill="' + A + '" stroke="' + I + '" stroke-width="6"/>' + [[96, 90], [310, 90], [90, 214], [316, 216], [200, 58]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="17" ' + st + '/>'; }).join("");
      else if (m === "bars") g = '<path d="M64 248h272" ' + ln + '/>' + [[84, 90], [140, 140], [196, 60], [252, 110]].map(function (b, k) { return '<rect x="' + b[0] + '" y="' + (248 - (b[1] + 40)) + '" width="40" height="' + (b[1] + 40) + '" rx="8" fill="' + (k === 2 ? A : "#fff") + '" stroke="' + I + '" stroke-width="6"/>'; }).join("") + '<path d="M84 90l76-30 70 24 80-40" ' + ln + '/>';
      else if (m === "pages") g = '<rect x="96" y="70" width="170" height="200" rx="12" transform="rotate(-8 180 170)" ' + st + '/><rect x="126" y="60" width="170" height="200" rx="12" transform="rotate(5 210 160)" ' + st + '/><path d="M156 112h100M156 142h100M156 172h70" ' + ln + '/><rect x="156" y="198" width="60" height="30" rx="8" fill="' + A + '"/>';
      else if (m === "shelf") g = '<path d="M60 246h280M60 154h280" ' + ln + '/>' + [[78, 66, 90, 0], [108, 50, 106, 1], [136, 70, 84, 0], [176, 54, 100, 1], [208, 62, 92, 0], [244, 56, 98, 0]].map(function (b) { return '<rect x="' + b[0] + '" y="' + (154 - b[2]) + '" width="' + (b[1] * .5) + '" height="' + b[2] + '" rx="5" fill="' + (b[3] ? A : "#fff") + '" stroke="' + I + '" stroke-width="5"/>'; }).join("") + [[80, 50, 70, 1], [114, 44, 86, 0], [150, 56, 78, 0], [194, 42, 96, 1], [232, 60, 74, 0]].map(function (b) { return '<rect x="' + b[0] + '" y="' + (246 - b[2]) + '" width="' + (b[1] * .5) + '" height="' + b[2] + '" rx="5" fill="' + (b[3] ? A : "#fff") + '" stroke="' + I + '" stroke-width="5"/>'; }).join("");
      else if (m === "frames") { for (var r = 0; r < 3; r++) for (var c = 0; c < 4; c++) g += '<rect x="' + (74 + c * 68) + '" y="' + (70 + r * 62) + '" width="54" height="48" rx="9" fill="' + ((r * 4 + c) % 5 === 0 ? A : "#fff") + '" stroke="' + I + '" stroke-width="5"/>'; }
      // hand-drawn marks (deterministic from the event number)
      var rr = (ix * 37 + 11) % 100, mk = '<g fill="none" stroke-linecap="round" stroke-width="7"><path class="mk-plus" d="M' + (30 + rr % 40) + ' 40v26M' + (17 + rr % 40) + ' 53h26" stroke="#7b61ff"/><path class="mk-squig" d="M340 ' + (230 + rr % 30) + 'c14-12 30 6 14 14s-24-10-6-18" stroke="#f07a2a"/><path d="M40 262c30-6 60-10 90-8" stroke="#ffd22e" stroke-width="9"/></g>';
      return '<svg class="illo" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="300" fill="' + T + '"/>' + mk + g + "</svg>";
    }
    var CAPT = { shot: "Screenshot of the app", fig: "Figure from the project", frame: "Frame from the video", illo: "Illustration" };
    function capOf(ix) { return IMG[ix] ? ({ 11: "shot", 18: "shot", 23: "shot", 24: "shot", 25: "frame", 26: "frame" }[ix] || "fig") : "illo"; }
    function mediaHTML(ix, cat, eager, cap) {
      var h = mediaCore(ix, cat, eager);
      return cap ? h + '<span class="cap">' + CAPT[capOf(ix)] + "</span>" : h;
    }
    function mediaCore(ix, cat, eager) {
      if (IMG[ix]) {
        var pad = CONTAIN[ix] ? ' style="object-fit:contain;background:' + CONTAIN[ix] + '"' : "";
        return '<img src="img/e' + (ix < 10 ? "0" : "") + ix + '.webp" alt="' + IMG[ix] + '"' + pad + (eager ? "" : ' loading="lazy"') + ' decoding="async" width="720" height="540">';
      }
      return illo(ix, cat);
    }

    // ---------- hero: floating cards from real images ----------
    var heroEl = $("top");
    var all = [];
    D.months.forEach(function (m) { m.events.forEach(function (e) { all.push({ e: e, m: m }); }); });
    (function () {
      var pick = [23, 6, 26, 11, 19, 25, 14, 15, 18];
      // [left %, top %, tilt deg, scroll depth, width px, bob seconds]
      var POS = [[2, 17, -5, .12, 140, 7], [16, 44, 4, .2, 150, 8.5], [3, 67, -3, .08, 136, 6.5], [76, 14, 5, .16, 144, 9], [87, 30, -4, .1, 140, 7.5],
        [78, 50, 6, .22, 146, 8], [18, 72, -5, .12, 138, 6.8], [58, 13, 3, .1, 136, 9.2], [26, 13, -3, .18, 134, 7.2]];
      var box = $("floaters");
      pick.forEach(function (ix, n) {
        var e = all[ix].e, p = POS[n];
        var c = el("div", "fc" + ([1, 2, 3, 5, 6, 7, 8].indexOf(n) >= 0 ? " hm" : ""));
        c.style.cssText = "--x:" + p[0] + "%;--y:" + p[1] + "%;--r:" + p[2] + "deg;--d:" + p[3] + ";--w:" + p[4] + "px;--t:" + p[5] + "s;--dl:-" + (n * 1.3).toFixed(1) + "s;--n:" + n + ";--c:" + COLORS[e.category];
        var inner = el("div");
        inner.innerHTML = '<div class="fm">' + mediaHTML(ix, e.category, true) + "</div>";
        inner.appendChild(el("b", null, e.date.slice(5).replace("-", "/") + " " + KIND[e.category]));
        c.appendChild(inner);
        box.appendChild(c);
      });
    })();

    // words slide up from a mask
    var rvs = [].slice.call(document.querySelectorAll(".rv")).concat([].slice.call(heroEl.querySelectorAll(".small,.tag")));
    rvs.forEach(function (n) {
      n.classList.add("rv");
      var words = n.textContent.trim().split(/\s+/);
      n.textContent = "";
      words.forEach(function (w, i) {
        var o = el("span", "w"), inn = el("span", null, w + (i < words.length - 1 ? "\u00a0" : ""));
        o.style.setProperty("--i", i);
        o.appendChild(inn); n.appendChild(o);
      });
    });
    var rvIO = null;
    if ("IntersectionObserver" in window) {
      rvIO = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); rvIO.unobserve(e.target); } }); }, { rootMargin: "0px 0px -10% 0px" });
      rvs.forEach(function (n) { rvIO.observe(n); });
    } else rvs.forEach(function (n) { n.classList.add("in"); });
    requestAnimationFrame(function () { heroEl.classList.add("ready", "draw"); });

    // smooth cursor-reactive hero parallax (desktop hover only, self-stopping rAF)
    if (!reduce.matches && window.matchMedia("(hover: hover)").matches) {
      var pxT = 0, pyT = 0, pxC = 0, pyC = 0, pRaf = 0;
      function pStep() {
        pxC += (pxT - pxC) * 0.08;
        pyC += (pyT - pyC) * 0.08;
        heroEl.style.setProperty("--mx", pxC.toFixed(4));
        heroEl.style.setProperty("--my", pyC.toFixed(4));
        if (Math.abs(pxT - pxC) > 0.002 || Math.abs(pyT - pyC) > 0.002) {
          pRaf = requestAnimationFrame(pStep);
        } else { pRaf = 0; }
      }
      heroEl.addEventListener("pointermove", function (e) {
        var r = heroEl.getBoundingClientRect();
        pxT = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
        pyT = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
        if (!pRaf) pRaf = requestAnimationFrame(pStep);
      });
      heroEl.addEventListener("pointerleave", function () {
        pxT = 0; pyT = 0;
        if (!pRaf) pRaf = requestAnimationFrame(pStep);
      });
    }

    // kinetic editorial marquee (populated from verified stats, duplicated for seamless loop)
    (function () {
      var tr = $("ticker-track");
      if (!tr) return;
      var quietN = D.months.filter(function (m) { return !m.events.length; }).length;
      var evN = 0; D.months.forEach(function (m) { evN += m.events.length; });
      var seq = [
        [COLORS.code, fmt(s.git.commits_2026), "commits"],
        [COLORS.research, String(s.git.repos_counted), "repositories"],
        [COLORS.language, String(evN), "verified events"],
        [COLORS.language, String(s.haoyu.lessons), "HaoYu lessons"],
        [COLORS.video, fmt(s.haoyu.vocabulary_words), "HSK words"],
        [COLORS.research, String(s.thesis.pdf_pages), "thesis pages"],
        [COLORS.photo, String(quietN), "honest quiet months"]
      ];
      for (var rep = 0; rep < 2; rep++) {
        seq.forEach(function (it) {
          var sp = el("span");
          var dot = el("i"); dot.style.setProperty("--c", it[0]);
          sp.appendChild(dot);
          sp.appendChild(el("b", null, it[1]));
          sp.appendChild(document.createTextNode(it[2]));
          tr.appendChild(sp);
        });
      }
    })();

    // ---------- months: progress blocks with event cards ----------
    var mo = $("months"), evs = [], mons = [];
    var maxC = 1;
    D.months.forEach(function (m) { maxC = Math.max(maxC, s.git.commits_by_month[m.month] || 0); });
    var gi = 0;
    D.months.forEach(function (m, mi) {
      var c = s.git.commits_by_month[m.month] || 0;
      var sec = el("section", "month" + (m.events.length ? "" : " quiet"));
      sec.id = "m-" + m.month;
      sec.setAttribute("aria-labelledby", "mh-" + m.month);
      var head = el("div", "mhead");
      var h = el("h3", "mname", m.name); h.id = "mh-" + m.month;
      head.appendChild(h);
      var meta = el("div", "mmeta mono");
      var num = el("span", "mc", reduce.matches ? String(c) : "0");
      meta.appendChild(num); meta.appendChild(el("span", null, " commits"));
      meta.appendChild(el("span", "dot", " \u00b7 "));
      meta.appendChild(el("span", null, m.events.length + (m.events.length === 1 ? " event" : " events")));
      head.appendChild(meta);
      sec.appendChild(head);
      var bar = el("div", "mbar"); bar.setAttribute("aria-hidden", "true");
      var fill = el("i"); fill.style.setProperty("--f", (c / maxC).toFixed(3));
      bar.appendChild(fill); sec.appendChild(bar);
      if (m.intro) sec.appendChild(el("p", "mintro", m.intro));
      var emptyMsg = null;
      if (!m.events.length) {
        sec.appendChild(el("p", "qtext", c ? c + " commits, but no verified event." : "Quiet month. No verified event, no commits found."));
      } else {
        var grid = el("div", "egrid");
        m.events.forEach(function (e, k) {
          var ix = gi++;
          var b = el("button", "ev");
          b.type = "button";
          b.style.setProperty("--c", COLORS[e.category]);
          b.style.setProperty("--n", k % 3);
          b.setAttribute("aria-label", e.date + ": " + e.title + ". " + KIND[e.category] + ".");
          b.setAttribute("aria-haspopup", "dialog"); b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "card");
          b.innerHTML = '<span class="em">' + mediaHTML(ix, e.category, false, true) + '</span><span class="eb"><span class="ek mono">' + e.date.slice(5).replace("-", "/") + " \u00b7 " + KIND[e.category] + '</span><span class="et"></span></span>';
          b.querySelector(".et").textContent = e.title;
          b.addEventListener("click", function () { openCard(ix, true); });
          var hay = (e.date + " " + e.title + " " + e.category + " " + KIND[e.category] + " " + m.name + " " + e.text + " " + e.source + " " +
            (e.chips || []).map(function (ch) { return ch[0] + " " + ch[1]; }).join(" ") + " " +
            (e.story || []).map(function (st) { return st.h + " " + st.p; }).join(" ")).toLowerCase();
          evs.push({ i: ix, e: e, m: m, mi: mi, btn: b, cat: e.category, hay: hay });
          grid.appendChild(b);
        });
        sec.appendChild(grid);
        emptyMsg = el("p", "mempty mono", "No matching events in this month.");
        emptyMsg.hidden = true;
        sec.appendChild(emptyMsg);
      }
      mo.appendChild(sec);
      mons.push({ m: m, sec: sec, mi: mi, c: c, num: num, emptyMsg: emptyMsg, top: 0, h: 0 });
    });
    // reveal on view
    if (!reduce.matches && window.matchMedia("(hover: hover)").matches) {
      var tiltCur = null;
      mo.addEventListener("pointermove", function (e) {
        var btn = e.target.closest && e.target.closest(".ev");
        if (!btn) { if (tiltCur) { tiltCur.classList.remove("tilting"); tiltCur = null; } return; }
        if (tiltCur && tiltCur !== btn) tiltCur.classList.remove("tilting");
        tiltCur = btn;
        var r = btn.getBoundingClientRect();
        var nx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(1, r.width)));
        var ny = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(1, r.height)));
        btn.style.setProperty("--px", (nx * 100).toFixed(1) + "%");
        btn.style.setProperty("--py", (ny * 100).toFixed(1) + "%");
        btn.style.setProperty("--rx", ((0.5 - ny) * 7).toFixed(2) + "deg");
        btn.style.setProperty("--ry", ((nx - 0.5) * 7).toFixed(2) + "deg");
        btn.classList.add("tilting");
      });
      mo.addEventListener("pointerleave", function () {
        if (tiltCur) { tiltCur.classList.remove("tilting"); tiltCur = null; }
      });
    }
    if ("IntersectionObserver" in window) {
      var mio = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add("in"); mio.unobserve(e.target);
          var mm = mons.filter(function (x) { return x.sec === e.target; })[0];
          if (mm && mm.c && !reduce.matches) countUp(mm.num, mm.c, 1400);
          else if (mm) mm.num.textContent = String(mm.c);
        });
      }, { rootMargin: "0px 0px -12% 0px" });
      mons.forEach(function (x) { mio.observe(x.sec); });
      mo.addEventListener("focusin", function (e) { var sec = e.target.closest && e.target.closest(".month"); if (sec && !sec.classList.contains("in")) { sec.classList.add("in"); var mm2 = mons.filter(function (x) { return x.sec === sec; })[0]; if (mm2) { if (mm2.c && !reduce.matches) countUp(mm2.num, mm2.c, 1400); else mm2.num.textContent = String(mm2.c); } } });
    } else mons.forEach(function (x) { x.sec.classList.add("in"); x.num.textContent = String(x.c); });

    function countUp(b, to, dur) {
      var t0 = null;
      function f(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        b.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(f);
      }
      b.textContent = "0";
      requestAnimationFrame(f);
    }

    // ---------- filters & search ----------
    var active = {}, catCounts = {}, chipBtns = {};
    evs.forEach(function (st) { catCounts[st.cat] = (catCounts[st.cat] || 0) + 1; });
    CATS.forEach(function (c) {
      active[c[0]] = true;
      var b = el("button", "chip");
      b.type = "button";
      b.style.setProperty("--c", COLORS[c[0]]);
      b.setAttribute("aria-pressed", "true");
      b.appendChild(el("i", "cd"));
      b.appendChild(document.createTextNode(c[1]));
      b.appendChild(el("span", "cc mono", String(catCounts[c[0]] || 0)));
      b.addEventListener("click", function () {
        active[c[0]] = !active[c[0]];
        b.setAttribute("aria-pressed", String(active[c[0]]));
        applyFilter();
      });
      chipBtns[c[0]] = b;
      $("filters").appendChild(b);
    });
    var searchEl = $("search"), resetBtn = $("f-reset");
    if (searchEl) searchEl.addEventListener("input", applyFilter);
    if (resetBtn) resetBtn.addEventListener("click", function () {
      CATS.forEach(function (c) { active[c[0]] = true; chipBtns[c[0]].setAttribute("aria-pressed", "true"); });
      if (searchEl) searchEl.value = "";
      applyFilter();
    });
    function soloCategory(cat) {
      CATS.forEach(function (c) {
        active[c[0]] = (c[0] === cat);
        chipBtns[c[0]].setAttribute("aria-pressed", String(active[c[0]]));
      });
      if (searchEl) searchEl.value = "";
      applyFilter();
      $("year").scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    }
    function applyFilter() {
      var qRaw = searchEl ? searchEl.value.trim() : "";
      var q = qRaw.toLowerCase();
      var n = 0, perMonth = {};
      evs.forEach(function (st) {
        var on = active[st.cat] && (!q || st.hay.indexOf(q) >= 0);
        st.btn.classList.toggle("off", !on);
        st.btn.tabIndex = on ? 0 : -1;
        if (on) { n++; perMonth[st.mi] = (perMonth[st.mi] || 0) + 1; }
      });
      mons.forEach(function (mm) {
        if (mm.emptyMsg) mm.emptyMsg.hidden = (perMonth[mm.mi] || 0) > 0;
      });
      var allActive = CATS.every(function (c) { return active[c[0]]; });
      if (resetBtn) resetBtn.hidden = allActive && !q;
      $("count").textContent = "Showing " + n + " of " + evs.length + " events" + (qRaw ? ' for "' + qRaw + '"' : "") + ".";
      measure();
    }

    // ---------- detail card & image lightbox ----------
    var card = $("card"), scrim = $("scrim"), cPrev = $("c-prev"), cNext = $("c-next"), cPos = $("c-pos"), cCopy = $("c-copy"), sel = -1;
    var lightbox = $("lightbox"), lbStage = $("lb-stage"), lbCap = $("lb-cap"), lbClose = $("lb-close");
    function openLightbox(ix) {
      if (!lightbox || !IMG[ix]) return;
      var pad = CONTAIN[ix] ? ' style="background:' + CONTAIN[ix] + '"' : "";
      lbStage.innerHTML = '<img src="img/e' + (ix < 10 ? "0" : "") + ix + '.webp" alt="' + IMG[ix] + '"' + pad + '>';
      lbCap.textContent = CAPT[capOf(ix)] + " \u2014 " + IMG[ix];
      lightbox.hidden = false;
      lbClose.focus({ preventScroll: true });
    }
    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      lbStage.textContent = "";
      var z = $("c-zoom");
      if (z) z.focus({ preventScroll: true });
      else $("c-title").focus({ preventScroll: true });
    }
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
    function visibleIndices() {
      var out = [];
      evs.forEach(function (st, idx) { if (!st.btn.classList.contains("off")) out.push(idx); });
      return out.length ? out : evs.map(function (_, idx) { return idx; });
    }
    function updateCardNav(i) {
      var vis = visibleIndices(), pos = vis.indexOf(i);
      if (cPos) cPos.textContent = pos >= 0 ? (pos + 1) + " / " + vis.length : (i + 1) + " / " + evs.length;
      if (cPrev) cPrev.disabled = pos <= 0;
      if (cNext) cNext.disabled = pos < 0 || pos >= vis.length - 1;
      if (cCopy) cCopy.textContent = "Copy link";
    }
    function stepCard(dir) {
      if (sel < 0 || card.hidden) return;
      var vis = visibleIndices(), pos = vis.indexOf(sel);
      if (pos < 0) return;
      var nextPos = pos + dir;
      if (nextPos >= 0 && nextPos < vis.length) openCard(vis[nextPos], true);
    }
    function openCard(i, focus, skipHash) {
      var st = evs[i], e = st.e;
      if (sel >= 0) evs[sel].btn.setAttribute("aria-expanded", "false");
      sel = i;
      st.btn.setAttribute("aria-expanded", "true");
      card.style.setProperty("--c", COLORS[e.category]);
      $("c-media").innerHTML = mediaHTML(i, e.category, true, true);
      var im = $("c-media").querySelector("img");
      if (im) {
        im.setAttribute("alt", "");
        if (IMG[i]) {
          im.addEventListener("click", function () { openLightbox(i); });
          var zb = el("button", "zbtn", "Zoom \u2197");
          zb.type = "button"; zb.id = "c-zoom"; zb.setAttribute("aria-label", "Enlarge image");
          zb.addEventListener("click", function () { openLightbox(i); });
          $("c-media").appendChild(zb);
        }
      }
      $("c-kind").textContent = KIND[e.category] + ", " + st.m.name;
      $("c-title").textContent = e.title;
      $("c-date").textContent = e.date;
      $("c-text").textContent = e.text;
      var chips = $("c-chips"); chips.textContent = "";
      (e.chips || []).forEach(function (c) { var li = el("li"); li.appendChild(el("b", null, c[1])); li.appendChild(el("span", null, c[0])); chips.appendChild(li); });
      chips.hidden = !(e.chips && e.chips.length);
      var story = $("c-story"); story.textContent = "";
      (e.story || []).forEach(function (s) { story.appendChild(el("h4", null, s.h)); story.appendChild(el("p", null, s.p)); });
      $("c-src").textContent = "Source: " + e.source;
      updateCardNav(i);
      if (scrim) scrim.hidden = false;
      card.hidden = false;
      card.scrollTop = 0; $("c-body").scrollTop = 0;
      if (!skipHash) { try { history.replaceState(null, "", "#event-" + (i + 1)); } catch (err) { /* ignore */ } }
      if (focus) $("c-title").focus({ preventScroll: true });
    }
    function closeCard() {
      if (scrim) scrim.hidden = true;
      card.hidden = true;
      try { if (/^#event-\d+$/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search); } catch (err) { /* ignore */ }
      if (sel >= 0) { var b = evs[sel].btn; b.setAttribute("aria-expanded", "false"); b.focus({ preventScroll: true }); }
      sel = -1;
    }
    $("c-close").addEventListener("click", closeCard);
    if (scrim) scrim.addEventListener("click", closeCard);
    if (cPrev) cPrev.addEventListener("click", function () { stepCard(-1); });
    if (cNext) cNext.addEventListener("click", function () { stepCard(1); });
    if (cCopy) cCopy.addEventListener("click", function () {
      if (sel < 0) return;
      var hash = "#event-" + (sel + 1);
      var link = (location.origin && location.origin !== "null") ? location.origin + location.pathname + hash : hash;
      function done() { cCopy.textContent = "Copied!"; setTimeout(function () { if (sel >= 0) cCopy.textContent = "Copy link"; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(done).catch(function () { cCopy.textContent = hash; });
      } else { cCopy.textContent = hash; }
    });
    document.addEventListener("keydown", function (e) {
      if (lightbox && !lightbox.hidden) {
        if (e.key === "Escape") { e.preventDefault(); closeLightbox(); }
        else if (e.key === "Tab") { e.preventDefault(); lbClose.focus(); }
        return;
      }
      if (card.hidden) return;
      if (e.key === "Escape") { closeCard(); return; }
      if (e.key === "Tab") {
        var fList = [].slice.call(card.querySelectorAll('button:not([disabled]):not([hidden]),a[href],[tabindex]:not([tabindex="-1"])')).filter(function (node) {
          return node.id !== "c-title" && node.offsetParent !== null;
        });
        if (fList.length) {
          var first = fList[0], last = fList[fList.length - 1], act = document.activeElement;
          if (act === $("c-title")) {
            e.preventDefault();
            (e.shiftKey ? last : first).focus();
          } else if (e.shiftKey && act === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && act === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (e.key === "ArrowLeft") stepCard(-1);
      else if (e.key === "ArrowRight") stepCard(1);
    });

    // ---------- progress: top line, month bar, big month names ----------
    var segs = $("segs"), hud = $("hudtxt"), segEls = [];
    D.months.forEach(function (m, mi) {
      var seg = el("button", "seg" + (m.events.length ? " act" : ""));
      seg.type = "button";
      var lbl = m.name + (m.events.length ? " (" + m.events.length + (m.events.length === 1 ? " event)" : " events)") : " (quiet)");
      seg.setAttribute("aria-label", "Jump to " + lbl);
      seg.title = lbl;
      seg.addEventListener("click", function () {
        mons[mi].sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
      });
      segs.appendChild(seg);
      segEls.push(seg);
    });
    var yearEl = $("year"), yTop = 0, yH = 1, vh = innerHeight, cur = -1, ticking = false;
    function measure() {
      vh = innerHeight;
      var sy = window.pageYOffset;
      yTop = yearEl.getBoundingClientRect().top + sy;
      yH = yearEl.offsetHeight;
      mons.forEach(function (x) { var r = x.sec.getBoundingClientRect(); x.top = r.top + sy; x.h = r.height; });
      frame();
    }
    function label(idx) {
      if (idx === -2) return "Start of 2026";
      if (idx === 99) return "Year complete";
      var x = mons[idx]; return x.m.name + " \u00b7 " + (x.m.events.length ? x.m.events.length + (x.m.events.length === 1 ? " event" : " events") : "quiet");
    }
    function frame() {
      ticking = false;
      var sy = window.pageYOffset;
      var p = (sy - yTop + vh * 0.35) / Math.max(1, yH);
      p = Math.max(0, Math.min(1, p));
      $("topfill").style.transform = "scaleX(" + p.toFixed(4) + ")";
      var idx = -2;
      if (sy + 200 >= yTop) {
        idx = 0;
        for (var k = 0; k < mons.length; k++) { if (mons[k].top <= sy + 200) idx = k; }
        if (sy + 200 > yTop + yH) idx = 99;
      }
      if (idx !== cur) {
        cur = idx;
        var t = label(idx);
        if (hud.textContent !== t) hud.textContent = t;
        $("hud").classList.toggle("live", idx >= 0 && idx < mons.length && mons[idx].m.events.length > 0);
        segEls.forEach(function (e, j) { e.classList.toggle("on", idx === 99 || (idx >= 0 && j <= idx)); });
      }
      if (!reduce.matches) {
        for (var q = 0; q < mons.length; q++) {
          var x = mons[q];
          if (x.top > sy + vh * 1.2 || x.top + x.h < sy - vh * 0.2) continue;
          var d = (x.top + x.h * 0.3 - sy - vh * 0.5) / vh;
          x.sec.style.setProperty("--tx", (innerWidth < 700 ? 0 : Math.max(-1, Math.min(1, d)) * -48).toFixed(1) + "px");
        }
        if (sy < vh * 1.2) heroEl.style.setProperty("--sy", (-sy).toFixed(0) + "px");
      }
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    window.addEventListener("resize", measure);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
    function goMonth(dir) {
      var to;
      if (cur === -2) to = dir > 0 ? 0 : -1;
      else if (cur === 99) to = dir > 0 ? -1 : mons.length - 1;
      else to = cur + dir;
      if (to < 0 || to >= mons.length) { window.scrollTo({ top: dir > 0 ? document.getElementById("numbers").getBoundingClientRect().top + window.pageYOffset - 90 : 0, behavior: reduce.matches ? "auto" : "smooth" }); return; }
      mons[to].sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" });
    }
    $("next").addEventListener("click", function () { goMonth(1); });
    $("prev").addEventListener("click", function () { goMonth(-1); });
    applyFilter();

    // ---------- numbers ----------
    var INV_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2l2.2 6.3L21 9l-5 4.2L17.5 20 12 16.6 6.5 20 8 13.2 3 9l6.8-.7z"/></svg>';
    var items = [
      [s.git.commits_2026, "commits"], [s.git.repos_counted, "repositories"], [s.git.active_commit_days_2026, "active commit days"],
      [s.haoyu.lessons, "reading lessons"], [s.haoyu.vocabulary_words, "vocabulary words"], [s.haoyu.grammar_patterns, "grammar patterns"],
      [s.videos.rendered_mp4_files, "rendered videos"], [s.thesis.pdf_pages, "thesis pages"], [s.thesis.reference_pdfs_in_folder, "reference PDFs"],
      [s.photos.files_in_backup_folder, "files in photo backup"]
    ];
    var nums = [];
    items.forEach(function (x, idx) {
      var li = el("li");
      li.style.setProperty("--i", String(idx));
      li.innerHTML = INV_ICON;
      var b = el("b", null, (reduce.matches || !("IntersectionObserver" in window)) ? fmt(x[0]) : "0");
      li.appendChild(b); li.appendChild(el("span", null, x[1]));
      $("stats").appendChild(li);
      nums.push([b, x[0]]);
    });
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          io2.unobserve(e.target);
          if (e.target.id === "curve") { e.target.classList.add("drawn"); return; }
          if (e.target.id === "catwrap") { e.target.classList.add("in"); return; }
          e.target.classList.add("in");
          if (!reduce.matches) nums.forEach(function (n) { countUp(n[0], n[1], 1500); });
        });
      }, { threshold: 0.2 });
      io2.observe($("stats")); io2.observe($("curve"));
      if ($("catwrap")) io2.observe($("catwrap"));
    } else { $("curve").classList.add("drawn"); $("stats").classList.add("in"); if ($("catwrap")) $("catwrap").classList.add("in"); }

    // ---------- category breakdown bar ----------
    (function () {
      var bar = $("catbar"), leg = $("catleg");
      if (!bar || !leg) return;
      var sorted = CATS.slice().sort(function (a, b) { return (catCounts[b[0]] || 0) - (catCounts[a[0]] || 0); });
      sorted.forEach(function (c) {
        var count = catCounts[c[0]] || 0;
        var seg = el("button", "catseg");
        seg.type = "button";
        seg.style.setProperty("--c", COLORS[c[0]]);
        seg.style.setProperty("--w", String(count));
        seg.setAttribute("aria-label", "Filter by " + c[1] + ": " + count + (count === 1 ? " event" : " events"));
        seg.title = c[1] + ": " + count;
        seg.addEventListener("click", function () { soloCategory(c[0]); });
        bar.appendChild(seg);
        var lb = el("button", "catbtn");
        lb.type = "button";
        var dot = el("i"); dot.style.setProperty("--c", COLORS[c[0]]);
        lb.appendChild(dot);
        lb.appendChild(document.createTextNode(c[1] + " "));
        lb.appendChild(el("span", "mono", String(count)));
        lb.addEventListener("click", function () { soloCategory(c[0]); });
        leg.appendChild(lb);
      });
    })();

    // commits per month chart (clickable points jump to month)
    (function () {
      var W = 720, Hh = 250, L = 44, R = 14, T = 36, B = 38;
      var vals = D.months.map(function (m) { return s.git.commits_by_month[m.month] || 0; });
      var max = Math.max.apply(null, vals), mid = Math.round(max / 2);
      var step = (W - L - R) / 11;
      var X = function (i) { return L + i * step; };
      var Y = function (v) { return T + (Hh - T - B) * (1 - v / max); };
      var svg = svgEl(null, "svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": "Commits per month: " + D.months.map(function (m, i) { return m.name + " " + vals[i]; }).join(", ") });
      var defs = svgEl(svg, "defs", {});
      var g = svgEl(defs, "linearGradient", { id: "heat", x1: "0", x2: "1" });
      [["0", "#175ecc"], ["0.55", "#7b61ff"], ["1", "#f07a2a"]].forEach(function (st) { svgEl(g, "stop", { offset: st[0], "stop-color": st[1] }); });
      var g2 = svgEl(defs, "linearGradient", { id: "fillg", x1: "0", x2: "0", y1: "0", y2: "1" });
      svgEl(g2, "stop", { offset: "0", "stop-color": "#ffd22e", "stop-opacity": ".55" });
      svgEl(g2, "stop", { offset: "1", "stop-color": "#ffd22e", "stop-opacity": "0" });
      svgEl(svg, "line", { x1: L, x2: W - R, y1: Y(mid), y2: Y(mid), stroke: "#e8e8e2", "stroke-dasharray": "4 6" });
      svgEl(svg, "line", { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: "#cfcfc8" });
      var pts = vals.map(function (v, i) { return X(i) + "," + Y(v); });
      svgEl(svg, "polygon", { points: X(0) + "," + Y(0) + " " + pts.join(" ") + " " + X(11) + "," + Y(0), fill: "url(#fillg)", class: "area" });
      svgEl(svg, "polyline", { points: pts.join(" "), pathLength: 1, fill: "none", stroke: "url(#heat)", "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round", class: "ln" });
      vals.forEach(function (v, i) {
        var pt = svgEl(svg, "g", { class: "pt", role: "button", tabindex: "0", "aria-label": D.months[i].name + ": " + v + " commits. Jump to month." });
        svgEl(pt, "rect", { x: X(i) - step / 2, y: 0, width: step, height: Hh, fill: "transparent" });
        if (v === max && v > 0) svgEl(pt, "circle", { cx: X(i), cy: Y(v), r: 6, class: "peak-ring" });
        svgEl(pt, "circle", { cx: X(i), cy: Y(v), r: 5, fill: v ? "#131313" : "#cfcfc8" });
        if (v) svgEl(pt, "text", { x: X(i), y: Y(v) - 10, "text-anchor": "middle" }).textContent = String(v);
        svgEl(pt, "text", { x: X(i), y: Hh - 10, "text-anchor": "middle" }).textContent = D.months[i].name.slice(0, 3);
        function jump() { mons[i].sec.scrollIntoView({ behavior: reduce.matches ? "auto" : "smooth", block: "start" }); }
        pt.addEventListener("click", jump);
        pt.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); jump(); } });
      });
      svgEl(svg, "text", { x: 4, y: Y(max) + 4 }).textContent = String(max);
      svgEl(svg, "text", { x: 4, y: Y(mid) + 4 }).textContent = String(mid);
      svgEl(svg, "text", { x: 4, y: Y(0) + 4 }).textContent = "0";
      $("curve").setAttribute("tabindex", "0"); $("curve").setAttribute("role", "region"); $("curve").setAttribute("aria-label", "Commits per month chart, scrollable");
      $("curve").appendChild(svg);
    })();

    // ---------- Ask my 2026 (Gemini) ----------
    var key = $("key"), clearKeyBtn = $("clear-key"), ansLinks = $("ans-links"), qEl = $("q");
    try { key.value = sessionStorage.getItem("gk") || ""; } catch (e) { /* storage blocked */ }
    function syncClearKey() { if (clearKeyBtn) clearKeyBtn.hidden = !key.value.trim(); }
    syncClearKey();
    key.addEventListener("input", syncClearKey);
    key.addEventListener("change", function () {
      syncClearKey();
      try { sessionStorage.setItem("gk", key.value.trim()); } catch (e) { /* ignore */ }
    });
    if (clearKeyBtn) clearKeyBtn.addEventListener("click", function () {
      key.value = "";
      try { sessionStorage.removeItem("gk"); } catch (e) { /* ignore */ }
      syncClearKey();
      key.focus();
    });
    var SAMPLES = [
      "Which month was the busiest, and what happened in it?",
      "What did you build with HaoYu?",
      "Summarize the thesis and metallurgy research",
      "What mistakes or lessons came up in 2026?"
    ];
    var qchips = $("qchips");
    if (qchips) SAMPLES.forEach(function (text) {
      var qb = el("button", "qchip", text);
      qb.type = "button";
      qb.addEventListener("click", function () {
        qEl.value = text;
        if (!key.value.trim()) {
          var res = localAnswer(text);
          $("answer").className = "answer";
          $("answer").textContent = res.text;
          renderAnsLinks(res.matches);
        } else qEl.focus();
      });
      qchips.appendChild(qb);
    });
    qEl.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") { e.preventDefault(); $("go").click(); }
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
    var STOP = { the: 1, and: 1, for: 1, what: 1, was: 1, were: 1, how: 1, did: 1, you: 1, your: 1, about: 1, with: 1, this: 1, that: 1, from: 1, have: 1, has: 1, into: 1, month: 1, 2026: 1, tell: 1, show: 1, give: 1, many: 1, which: 1, when: 1, where: 1, who: 1, are: 1, any: 1, happened: 1, came: 1, build: 1, built: 1, make: 1, made: 1, work: 1, summarize: 1 };
    function localAnswer(question) {
      var tokens = (question.toLowerCase().match(/[a-z0-9]{3,}/g) || []).filter(function (t) { return !STOP[t]; });
      if (!tokens.length) return { text: "No API key, so no AI answer.\n\n" + summary(), matches: [] };
      var scored = evs.map(function (st) {
        var title = (st.e.title + " " + st.e.category + " " + KIND[st.e.category] + " " + st.m.name).toLowerCase();
        var score = 0;
        tokens.forEach(function (t) {
          if (title.indexOf(t) >= 0) score += 5;
          else if (st.hay.indexOf(t) >= 0) score += 1;
        });
        return { st: st, score: score };
      }).filter(function (x) { return x.score > 0; }).sort(function (a, b) { return b.score - a.score; }).slice(0, 3);
      if (!scored.length) return { text: "No API key, so no AI answer.\n\n" + summary(), matches: [] };
      var lines = scored.map(function (x) { return "- " + x.st.e.date + " (" + x.st.m.name + "): " + x.st.e.title + "\n  " + x.st.e.text; });
      return {
        text: "No API key, so no AI answer. Closest verified events in the archive:\n\n" + lines.join("\n\n"),
        matches: scored.map(function (x) { return x.st; })
      };
    }
    function renderAnsLinks(matches) {
      if (!ansLinks) return;
      ansLinks.textContent = "";
      if (!matches || !matches.length) { ansLinks.hidden = true; return; }
      matches.forEach(function (st) {
        var b = el("button", "ans-link", "Open: " + st.e.title);
        b.type = "button";
        b.addEventListener("click", function () { openCard(st.i, true); });
        ansLinks.appendChild(b);
      });
      ansLinks.hidden = false;
    }
    $("answer").textContent = summary();

    // Plain documented REST call: models/<model>:generateContent, headers Content-Type + x-goog-api-key only
    // (any extra header makes Google's CORS preflight fail).
    var MODEL = "gemini-3.5-flash-lite";
    var URL = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";
    function pickText(r) {
      var out = [];
      ((r && r.candidates && r.candidates[0] && r.candidates[0].content && r.candidates[0].content.parts) || []).forEach(function (p) { if (typeof p.text === "string" && !p.thought) out.push(p.text); });
      return out.join("");
    }
    $("go").addEventListener("click", function () {
      var k = key.value.trim(), q = qEl.value.trim(), a = $("answer"), btn = $("go");
      if (!q) { a.textContent = "Type a question first."; renderAnsLinks([]); return; }
      if (!k) { var loc = localAnswer(q); a.className = "answer"; a.textContent = loc.text; renderAnsLinks(loc.matches); return; }
      try { sessionStorage.setItem("gk", k); } catch (e) { /* ignore */ }
      syncClearKey();
      renderAnsLinks([]);
      btn.disabled = true; a.className = "answer"; a.textContent = "Asking Gemini...";
      var guideEl = document.querySelector(".guide"); if (guideEl) guideEl.classList.add("thinking");
      var prompt = "You answer questions about one person's 2026 archive. Use ONLY the JSON below. Each month has an intro, and each event has a short text, key numbers (chips) and a longer story with the details (what, why, how, result, lessons). If the answer is not in it, say so. Do not invent events or numbers. Keep answers short.\n\nARCHIVE JSON:\n" +
        JSON.stringify(D) + "\n\nQUESTION: " + q;
      fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": k },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }).then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; });
      }).then(function (x) {
        if (!x.ok) {
          var m = (x.j && x.j.error && x.j.error.message) || "";
          if (x.status === 400 || x.status === 401 || x.status === 403) m = "The API key was not accepted. Check the key and try again." + (m ? " (" + m.slice(0, 120) + ")" : "");
          else if (x.status === 429) m = "Too many requests or quota used up. Wait a bit and try again.";
          else m = m || "Request failed (HTTP " + x.status + ").";
          throw new Error(m);
        }
        var t = pickText(x.j);
        a.textContent = t || "Gemini returned no text.";
      }).catch(function (e) {
        a.className = "answer err";
        a.textContent = "Gemini did not answer: " + e.message + "\n\n" + summary();
      }).then(function () { btn.disabled = false; if (guideEl) guideEl.classList.remove("thinking"); });
    });

    measure();
    var hm = /^#event-(\d+)$/.exec(location.hash);
    if (hm) {
      var hIdx = parseInt(hm[1], 10) - 1;
      if (hIdx >= 0 && hIdx < evs.length) {
        mons[evs[hIdx].mi].sec.scrollIntoView({ behavior: "auto", block: "start" });
        openCard(hIdx, false, true);
      }
    }
    window.addEventListener("load", measure);
  }

  var st = document.getElementById("loadstate");
  function fail(msg) {
    if (st) { st.hidden = false; st.className = "note err statebar"; st.textContent = msg; }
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
