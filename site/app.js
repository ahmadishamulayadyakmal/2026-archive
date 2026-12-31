(function () {
  "use strict";
  document.documentElement.classList.add("js");

  function start(D) {
    var NS = "http://www.w3.org/2000/svg";
    var COLORS = { code: "#f07a2a", research: "#175ecc", video: "#ee4b6a", language: "#7b61ff", photo: "#d9a400" };
    // category -> landmark type
    var KIND = { code: "Camp", research: "Forge", language: "Scroll", photo: "Lookout", video: "Film reel" };
    var CATS = [["code", "Camp (code)"], ["research", "Forge (research)"], ["language", "Scroll (language)"], ["photo", "Lookout (photo)"], ["video", "Film reel (video)"]];
    var ICON = {
      code: '<path d="M4 40 24 8l20 32z"/><path d="M24 40c-7-4-6-10-1-15 1 4 7 6 6 11 0 2-2 4-5 4z" class="flame" style="fill:#fff"/>',
      research: '<path d="M6 18h30c0 6-5 8-9 9v4h6v7H11v-7h6v-4c-5 0-9-3-11-9z"/><circle class="sp" cx="32" cy="12" r="2.5" style="fill:#ffd22e"/><circle class="sp sp2" cx="38" cy="16" r="2" style="fill:#ffd22e"/>',
      language: '<g class="sc2"><rect x="12" y="10" width="24" height="30" rx="3"/><rect x="8" y="6" width="32" height="7" rx="3.5" style="fill:#131313"/><rect x="8" y="37" width="32" height="7" rx="3.5" style="fill:#131313"/><path d="M17 20h14M17 26h14M17 32h9" style="stroke:#fff;stroke-width:2.5;stroke-linecap:round;fill:none"/></g>',
      photo: '<path d="M4 16h10l3-5h14l3 5h10v26H4z"/><circle cx="24" cy="29" r="9" style="fill:#fff;stroke:#131313;stroke-width:2"/><circle class="fl" cx="39" cy="21" r="2.4" style="fill:#fff"/>',
      video: '<g class="reel"><circle cx="24" cy="24" r="19"/><g style="fill:#fff"><circle cx="24" cy="12" r="4.5"/><circle cx="36" cy="24" r="4.5"/><circle cx="24" cy="36" r="4.5"/><circle cx="12" cy="24" r="4.5"/><circle cx="24" cy="24" r="3"/></g></g>'
    };
    function icon(cat) { return '<svg class="ic" viewBox="0 0 48 48" aria-hidden="true" focusable="false">' + ICON[cat] + "</svg>"; }
    var INV_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2l2.2 6.3L21 9l-5 4.2L17.5 20 12 16.6 6.5 20 8 13.2 3 9l6.8-.7z"/></svg>';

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

    // ---------- hero: floating cards from real events, word reveal ----------
    var heroEl = $("top");
    (function () {
      var all = [];
      D.months.forEach(function (m) { m.events.forEach(function (e) { all.push(e); }); });
      var pick = [0, 3, 6, 9, 12, 15, 19, 23, 27];
      // [left %, top %, tilt deg, scroll depth, width px, bob seconds]
      var POS = [[3, 24, -6, .12, 150, 7], [19, 15, 4, .2, 160, 8.5], [41, 13, -3, .08, 150, 6.5], [62, 14, 5, .18, 164, 9], [80, 23, -4, .1, 150, 7.5],
        [82, 53, 6, .22, 150, 8], [64, 76, -5, .14, 164, 6.8], [40, 79, 4, .1, 156, 9.2], [3, 54, -4, .2, 146, 7.2]];
      var box = $("floaters");
      pick.forEach(function (ix, n) {
        var e = all[Math.min(ix, all.length - 1)], p = POS[n];
        var c = el("div", "fc" + ([1, 3, 5, 6, 7, 8].indexOf(n) >= 0 ? " hm" : ""));
        c.style.cssText = "--x:" + p[0] + "%;--y:" + p[1] + "%;--r:" + p[2] + "deg;--d:" + p[3] + ";--w:" + p[4] + "px;--t:" + p[5] + "s;--dl:-" + (n * 1.3).toFixed(1) + "s;--n:" + n + ";--c:" + COLORS[e.category];
        var inner = el("div");
        inner.appendChild(el("b", null, e.date.slice(5).replace("-", "/") + " " + KIND[e.category]));
        inner.appendChild(el("span", null, e.title));
        c.appendChild(inner);
        box.appendChild(c);
      });
    })();
    // words slide up from a mask
    var rvs = [].slice.call(document.querySelectorAll(".rv")).concat([].slice.call(heroEl.querySelectorAll(".small,.tag")));
    rvs.forEach(function (n) {
      if (n.classList.contains("rv") === false) n.classList.add("rv");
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
    $("note").textContent = D.note;

    // ---------- layout: one stop per sign, event or fog patch ----------
    var VW = 1000;
    var stops = [], evs = [], y = 90;
    stops.push({ k: "start", y: y }); y += 150;
    D.months.forEach(function (m) {
      stops.push({ k: "sign", m: m, y: y }); y += 150;
      if (!m.events.length) { stops.push({ k: "fog", m: m, y: y + 10 }); y += 170; }
      else {
        m.events.forEach(function (e) {
          var st = { k: "ev", m: m, e: e, y: y, i: evs.length };
          stops.push(st); evs.push(st); y += 165;
        });
      }
    });
    stops.push({ k: "end", y: y }); y += 170;
    var H = y;
    function xAt(yy) {
      var amp = 240 * Math.min(1, yy / 320, (H - yy) / 320);
      return 500 + amp * Math.sin(yy / 250);
    }
    stops.forEach(function (st) { st.x = xAt(st.y); });

    // ---------- map svg: terrain + trail ----------
    var map = $("map"), msvg = $("mapsvg");
    map.style.aspectRatio = VW + " / " + H;
    msvg.setAttribute("viewBox", "0 0 " + VW + " " + H);
    msvg.setAttribute("preserveAspectRatio", "xMidYMin meet");
    var d = "M" + xAt(0).toFixed(1) + ",0";
    for (var yy = 20; yy <= H; yy += 20) d += " L" + xAt(Math.min(yy, H)).toFixed(1) + "," + Math.min(yy, H);
    // paper-style trail: soft grey band, dotted ink line
    svgEl(msvg, "path", { d: d, fill: "none", stroke: "#131313", "stroke-opacity": ".05", "stroke-width": 58, "stroke-linecap": "round", "stroke-linejoin": "round" });
    svgEl(msvg, "path", { d: d, fill: "none", stroke: "#131313", "stroke-opacity": ".75", "stroke-width": 4, "stroke-dasharray": "1 13", "stroke-linecap": "round", "stroke-linejoin": "round" });
    // hand-drawn marks (asterisks, loops, strokes) scattered off the trail, deterministic
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var deco = svgEl(msvg, "g", { "aria-hidden": "true", fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" });
    var PAL = ["#175ecc", "#ffd22e", "#f07a2a", "#7b61ff"];
    for (var n = 0; n < 110; n++) {
      var dy = rnd() * H, dx = 30 + rnd() * 940;
      if (Math.abs(dx - xAt(dy)) < 120) continue;
      var sz = 14 + rnd() * 22, t0 = rnd(), col = PAL[Math.floor(rnd() * PAL.length)], rt = rnd() * 360;
      var g = svgEl(deco, "g", { transform: "translate(" + dx.toFixed(1) + " " + dy.toFixed(1) + ") rotate(" + rt.toFixed(0) + ")", stroke: col, "stroke-width": 5, opacity: ".8" });
      if (t0 < .4) {
        svgEl(g, "path", { d: "M0 " + (-sz) + "V" + sz + "M" + (-sz) + " 0H" + sz + "M" + (-sz * .7) + " " + (-sz * .7) + "L" + sz * .7 + " " + sz * .7 + "M" + sz * .7 + " " + (-sz * .7) + "L" + (-sz * .7) + " " + sz * .7 });
      } else if (t0 < .7) {
        svgEl(g, "path", { d: "M" + (-sz * 1.6) + " 0q" + sz * .8 + " " + (-sz) + " " + sz * 1.6 + " 0t" + sz * 1.6 + " 0" });
      } else if (t0 < .88) {
        svgEl(g, "path", { d: "M" + (-sz * 1.5) + " 0H" + sz * 1.5, "stroke-width": 7 });
      } else {
        svgEl(g, "path", { d: "M0 0c" + sz * .9 + " " + (-sz * .9) + " " + sz * 1.4 + " " + sz * .5 + " 0 " + sz * .9 + "c" + (-sz * 1.4) + " " + (-sz * .3) + " " + (-sz * .4) + " " + (-sz * 1.6) + " " + sz * 1.2 + " " + (-sz * .6) });
      }
    }
    // walked copy of the trail, revealed by clip-path as the traveller advances: yellow highlighter + ink line
    var wsvg = svgEl(null, "svg", { viewBox: "0 0 " + VW + " " + H, preserveAspectRatio: "xMidYMin meet" });
    svgEl(wsvg, "path", { d: d, fill: "none", stroke: "#ffd22e", "stroke-width": 30, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-opacity": ".9" });
    svgEl(wsvg, "path", { d: d, fill: "none", stroke: "#f07a2a", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" });
    var walked = $("walkedwrap");
    walked.appendChild(wsvg);

    // ---------- stops (DOM order = trail order = Tab order) ----------
    var list = $("stops"), btns = [], lis = [];
    function place(li, st) {
      li.style.left = (st.x / VW * 100).toFixed(3) + "%";
      li.style.top = (st.y / H * 100).toFixed(3) + "%";
    }
    stops.forEach(function (st) {
      var li = el("li", "stop");
      var pin;
      place(li, st);
      if (st.k === "ev") {
        li.className += " " + (st.x < 500 ? "sl" : "sr");
        pin = el("button", "ev pin");
        pin.type = "button";
        pin.style.setProperty("--c", COLORS[st.e.category]);
        pin.innerHTML = icon(st.e.category);
        pin.setAttribute("aria-label", st.e.date + ": " + st.e.title + ". " + KIND[st.e.category] + " landmark.");
        pin.setAttribute("aria-haspopup", "dialog");
        pin.setAttribute("aria-expanded", "false");
        pin.setAttribute("aria-controls", "card");
        var lb = el("span", "lbl");
        var b = el("b", null, st.e.date.slice(5) + " " + KIND[st.e.category]);
        lb.appendChild(b); lb.appendChild(document.createTextNode(st.e.title));
        lb.style.setProperty("--c", COLORS[st.e.category]);
        pin.appendChild(lb);
        pin.addEventListener("click", function () { openCard(st.i, true); });
        st.btn = pin; btns.push(pin);
        li.className += " lm";
      } else if (st.k === "fog") {
        li.className += " fog";
        li.style.left = "50%"; // keep the fog label inside the screen, not on the winding trail
        li.style.height = (170 / H * 100).toFixed(3) + "%";
        pin = el("div", "pin");
        pin.appendChild(el("i")); pin.appendChild(el("i")); pin.appendChild(el("i"));
        var c = s.git.commits_by_month[st.m.month];
        pin.appendChild(el("p", null, "Fog. " + (c ? c + " commits, no verified event." : "No verified event, no commits found.")));
      } else {
        li.className += " sign " + (st.k === "sign" ? "reg" : st.k);
        pin = el("div", "pin");
        var h = el("h3", null, st.k === "start" ? "Trailhead" : st.k === "end" ? "Journey's end" : st.m.name);
        pin.appendChild(h);
        var cm = st.k === "sign" ? s.git.commits_by_month[st.m.month] : null;
        pin.appendChild(el("small", null, st.k === "start" ? "1 Jan 2026" : st.k === "end" ? "31 Dec 2026" : (cm ? cm + " commits" : "no commits found")));
      }
      li.appendChild(pin);
      list.appendChild(li);
      lis.push(li);
    });

    // reveal on view
    var io = null;
    if ("IntersectionObserver" in window) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      lis.forEach(function (li) { io.observe(li); });
      list.addEventListener("focusin", function (e) { var li = e.target.closest && e.target.closest(".stop"); if (li) li.classList.add("in"); });
    } else lis.forEach(function (li) { li.classList.add("in"); });

    // ---------- filters (legend) ----------
    var active = {};
    CATS.forEach(function (c) {
      active[c[0]] = true;
      var b = el("button", "chip");
      b.type = "button";
      b.style.setProperty("--c", COLORS[c[0]]);
      b.setAttribute("aria-pressed", "true");
      b.innerHTML = icon(c[0]);
      b.appendChild(document.createTextNode(c[1]));
      b.addEventListener("click", function () {
        active[c[0]] = !active[c[0]];
        b.setAttribute("aria-pressed", String(active[c[0]]));
        applyFilter();
      });
      $("filters").appendChild(b);
    });
    function visible() { return evs.filter(function (st) { return active[st.e.category]; }); }
    function applyFilter() {
      evs.forEach(function (st) {
        var on = active[st.e.category];
        st.btn.classList.toggle("off", !on);
        st.btn.tabIndex = on ? 0 : -1;
      });
      $("count").textContent = "Showing " + visible().length + " of " + evs.length + " landmarks.";
    }
    applyFilter();

    // ---------- detail card + hud ----------
    var card = $("card"), sel = -1;
    function openCard(i, focus) {
      var st = evs[i], e = st.e;
      if (sel >= 0) evs[sel].btn.setAttribute("aria-expanded", "false");
      sel = i;
      st.btn.setAttribute("aria-expanded", "true");
      card.style.setProperty("--c", COLORS[e.category]);
      $("c-kind").textContent = KIND[e.category] + " landmark, " + st.m.name;
      $("c-title").textContent = e.title;
      $("c-date").textContent = e.date;
      $("c-text").textContent = e.text;
      $("c-src").textContent = "Source: " + e.source;
      card.hidden = false;
      if (focus) $("c-title").focus({ preventScroll: true });
      goTo(st);
      hudText();
    }
    function closeCard() {
      card.hidden = true;
      if (sel >= 0) { var b = evs[sel].btn; b.setAttribute("aria-expanded", "false"); b.focus({ preventScroll: true }); }
      sel = -1;
    }
    $("c-close").addEventListener("click", closeCard);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !card.hidden) closeCard(); });
    function step(dir) {
      var v = visible();
      if (!v.length) return;
      var from = sel >= 0 ? evs[sel].y : curY, pick = null, k;
      if (dir > 0) { for (k = 0; k < v.length; k++) if (v[k].y > from + 1) { pick = v[k]; break; } }
      else { for (k = v.length - 1; k >= 0; k--) if (v[k].y < from - 1) { pick = v[k]; break; } }
      if (pick) openCard(pick.i, false);
    }
    $("next").addEventListener("click", function () { step(1); });
    $("prev").addEventListener("click", function () { step(-1); });

    // ---------- scroll-driven traveller, walked trail, sky, parallax ----------
    var trav = $("traveller"), hud = $("hudtxt");
    var scale = 1, mapTop = 0, vh = innerHeight, curY = 0, lastIdx = -2, lastReg = "", walkTimer = 0, ticking = false, lastX = 500, jumpY = null;
    function measure() {
      scale = map.clientWidth / VW;
      mapTop = map.getBoundingClientRect().top + window.pageYOffset;
      vh = innerHeight;
      frame();
    }
    function goTo(st) {
      var frac = innerWidth < 700 ? 0.25 : 0.45;
      var top = mapTop + st.y * scale - vh * frac;
      if (reduce.matches) { jumpY = st.y; window.scrollTo(0, top); frame(); }
      else window.scrollTo({ top: top, behavior: "smooth" });
    }
    function hudText() {
      var t;
      var cur = lastIdx;
      if (sel >= 0) cur = sel;
      var region = "Trailhead";
      stops.forEach(function (st) { if ((st.k === "sign" || st.k === "end") && st.y <= curY + 60) region = st.k === "end" ? "Journey's end" : st.m.name; });
      if (cur < 0) t = region; else t = region + " \u00b7 landmark " + (cur + 1) + " of " + evs.length;
      if (hud.textContent !== t) hud.textContent = t;
    }
    // Traveller: a spring follows the scroll target (soft start and stop). Walk phase advances with distance
    // walked, so stride matches speed. Limbs are rotated from that phase; scripts below own the pose.
    var tv = {};
    ["BA", "BF", "BL", "BS", "T", "FL", "FS", "FA", "FF"].forEach(function (n) { tv[n] = $("tv" + n); });
    var tsvg = trav.firstElementChild;
    var seeded = false, targetY = 0, posY = 0, velY = 0, phase = 0, face = 1, faceTo = 1, amp = 0, lastT = 0, raf = 0, lean = 0, lastPX = 500;
    function rot(g, a, cx, cy) { g.setAttribute("transform", "rotate(" + a.toFixed(1) + " " + cx + " " + cy + ")"); }
    function pose(bob, leanDeg) {
      var s = Math.sin(phase), c = Math.cos(phase), s2 = Math.sin(phase + Math.PI), c2 = Math.cos(phase + Math.PI);
      rot(tv.FL, -30 * amp * s, 20, 36); rot(tv.FS, 52 * amp * Math.max(0, c), 20, 45);
      rot(tv.BL, -30 * amp * s2, 20, 36); rot(tv.BS, 52 * amp * Math.max(0, c2), 20, 45);
      rot(tv.FA, 25 * amp * s + 3, 20, 22); rot(tv.FF, -(8 + 16 * amp), 20, 29);
      rot(tv.BA, 25 * amp * s2 - 3, 20, 22); rot(tv.BF, -(8 + 16 * amp), 20, 29);
      tv.T.setAttribute("transform", "translate(0 " + bob.toFixed(2) + ") rotate(" + leanDeg.toFixed(1) + " 20 36)");
      tsvg.style.transform = "scaleX(" + face.toFixed(3) + ")";
    }
    function renderWorld(ty) {
      curY = ty;
      walked.style.clipPath = "inset(0 0 " + ((1 - ty / H) * 100).toFixed(2) + "% 0)";
      var idx = -1;
      for (var k = 0; k < evs.length; k++) { if (evs[k].y <= ty + 4) idx = k; else break; }
      if (idx !== lastIdx) {
        evs.forEach(function (st, j) { st.btn.classList.toggle("seen", j <= idx); });
        lastIdx = idx;
      }
      hudText();
    }
    function place2(ty) {
      var tx = xAt(ty);
      trav.style.transform = "translate3d(" + (tx * scale).toFixed(1) + "px," + (ty * scale).toFixed(1) + "px,0)";
      return tx;
    }
    function tick(now) {
      raf = 0;
      var dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
      lastT = now;
      // critically damped spring toward the scroll target (k = stiffness 5.5 per second)
      var k = 5.5, prev = posY;
      velY += (k * k * (targetY - posY) - 2 * k * velY) * dt;
      posY += velY * dt;
      posY = Math.max(0, Math.min(H, posY));
      var dy = posY - prev, speed = Math.abs(dy) / dt;           // map units per second
      var px = place2(posY);
      var dxp = px - lastPX; lastPX = px;
      if (Math.abs(dxp) > 0.02) faceTo = dxp * (dy >= 0 ? 1 : -1) >= 0 ? 1 : -1;
      face += (faceTo - face) * (1 - Math.exp(-dt * 9));
      var ampTo = 1 - Math.exp(-speed / 140);
      amp += (ampTo - amp) * (1 - Math.exp(-dt * 8));
      phase += Math.abs(dy) * 0.045;                              // about 140 map units per full stride
      var slope = Math.abs(xAt(Math.min(H, posY + 12)) - xAt(Math.max(0, posY - 12))) / 24;
      var leanTo = (4 * amp + 7 * Math.min(1, slope) * amp);
      lean += (leanTo - lean) * (1 - Math.exp(-dt * 6));
      pose(-1.5 * amp * (0.5 + 0.5 * Math.cos(2 * phase)) + 0, lean);
      renderWorld(posY);
      var moving = Math.abs(targetY - posY) > 0.4 || Math.abs(velY) > 0.8 || amp > 0.01;
      trav.classList.toggle("idle", !moving);
      if (moving) raf = requestAnimationFrame(tick); else { lastT = 0; velY = 0; posY = targetY; amp = 0; pose(0, 0); renderWorld(posY); place2(posY); }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    function frame() {
      ticking = false;
      var sy = window.pageYOffset;
      var ty;
      if (reduce.matches) ty = jumpY != null ? jumpY : 0;
      else ty = (sy + vh * 0.45 - mapTop) / scale;
      targetY = Math.max(0, Math.min(H, ty));
      if (!seeded) { seeded = true; posY = targetY; lastPX = xAt(posY); }
      if (reduce.matches) {
        posY = targetY; velY = 0; amp = 0; pose(0, 0); place2(posY); renderWorld(posY); trav.classList.remove("idle");
      } else {
        kick();
        // hero cards drift with scroll (different depths)
        if (sy < innerHeight * 1.2) heroEl.style.setProperty("--sy", (-sy).toFixed(0) + "px");
      }
    }
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
    window.addEventListener("resize", measure);
    if ("ResizeObserver" in window) new ResizeObserver(measure).observe(document.body);
    reduce.addEventListener && reduce.addEventListener("change", function () { jumpY = null; measure(); });

    // ---------- journey log (inventory) ----------
    var items = [
      [s.git.commits_2026, "commits"], [s.git.repos_counted, "repositories"], [s.git.active_commit_days_2026, "active commit days"],
      [s.haoyu.lessons, "reading lessons"], [s.haoyu.vocabulary_words, "vocabulary words"], [s.haoyu.grammar_patterns, "grammar patterns"],
      [s.videos.rendered_mp4_files, "rendered videos"], [s.thesis.pdf_pages, "thesis pages"], [s.thesis.reference_pdfs_in_folder, "reference PDFs"],
      [s.photos.files_in_backup_folder, "files in photo backup"]
    ];
    var nums = [];
    items.forEach(function (x) {
      var li = el("li");
      li.innerHTML = INV_ICON;
      var b = el("b", null, fmt(x[0]));
      li.appendChild(b); li.appendChild(el("span", null, x[1]));
      $("stats").appendChild(li);
      nums.push([b, x[0]]);
    });
    function countUp(b, to) {
      var t0 = null;
      function f(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / 1300);
        b.textContent = fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(f);
      }
      b.textContent = "0";
      requestAnimationFrame(f);
    }
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          io2.unobserve(e.target);
          if (e.target.id === "curve") { e.target.classList.add("drawn"); return; }
          if (!reduce.matches) nums.forEach(function (n) { countUp(n[0], n[1]); });
        });
      }, { threshold: 0.25 });
      io2.observe($("stats")); io2.observe($("curve"));
    } else $("curve").classList.add("drawn");

    // ---------- elevation profile (commits per month) ----------
    (function () {
      var W = 720, Hh = 210, L = 36, R = 12, T = 28, B = 28;
      var vals = D.months.map(function (m) { return s.git.commits_by_month[m.month] || 0; });
      var max = Math.max.apply(null, vals);
      var X = function (i) { return L + i * (W - L - R) / 11; };
      var Y = function (v) { return T + (Hh - T - B) * (1 - v / max); };
      var svg = svgEl(null, "svg", { viewBox: "0 0 " + W + " " + Hh, role: "img", "aria-label": "Commits per month: " + D.months.map(function (m, i) { return m.name + " " + vals[i]; }).join(", ") });
      var defs = svgEl(svg, "defs", {});
      var g = svgEl(defs, "linearGradient", { id: "heat", x1: "0", x2: "1" });
      [["0", "#175ecc"], ["0.55", "#7b61ff"], ["1", "#f07a2a"]].forEach(function (st) { svgEl(g, "stop", { offset: st[0], "stop-color": st[1] }); });
      var g2 = svgEl(defs, "linearGradient", { id: "fillg", x1: "0", x2: "0", y1: "0", y2: "1" });
      svgEl(g2, "stop", { offset: "0", "stop-color": "#ffd22e", "stop-opacity": ".55" });
      svgEl(g2, "stop", { offset: "1", "stop-color": "#ffd22e", "stop-opacity": "0" });
      svgEl(svg, "line", { x1: L, x2: W - R, y1: Y(0), y2: Y(0), stroke: "#cfcfc8" });
      var pts = vals.map(function (v, i) { return X(i) + "," + Y(v); });
      svgEl(svg, "polygon", { points: X(0) + "," + Y(0) + " " + pts.join(" ") + " " + X(11) + "," + Y(0), fill: "url(#fillg)", class: "area" });
      svgEl(svg, "polyline", { points: pts.join(" "), pathLength: 1, fill: "none", stroke: "url(#heat)", "stroke-width": 4, "stroke-linejoin": "round", "stroke-linecap": "round", class: "ln" });
      vals.forEach(function (v, i) {
        svgEl(svg, "circle", { cx: X(i), cy: Y(v), r: 5, fill: v ? "#131313" : "#cfcfc8" });
        if (v) svgEl(svg, "text", { x: X(i), y: Y(v) - 10, "text-anchor": "middle" }).textContent = String(v);
        svgEl(svg, "text", { x: X(i), y: Hh - 8, "text-anchor": "middle" }).textContent = D.months[i].name.slice(0, 3);
      });
      svgEl(svg, "text", { x: 4, y: Y(max) + 4 }).textContent = String(max);
      svgEl(svg, "text", { x: 4, y: Y(0) + 4 }).textContent = "0";
      $("curve").appendChild(svg);
    })();

    // ---------- guide: Ask my 2026 (same behaviour as before) ----------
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

    // Plain documented REST call: models/<model>:generateContent, headers Content-Type + x-goog-api-key only
    // (any extra header makes Google's CORS preflight fail).
    var MODEL = "gemini-2.5-flash";
    var URL = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent";

    function pickText(r) {
      var out = [];
      ((r && r.candidates && r.candidates[0] && r.candidates[0].content && r.candidates[0].content.parts) || []).forEach(function (p) { if (typeof p.text === "string") out.push(p.text); });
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
      }).then(function () { btn.disabled = false; });
    });

    measure();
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
