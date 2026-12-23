// Pacific Brew Haus — small enhancements. The site works without this file.
(function () {

  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  // First-visit intro: release the page when the logo animation finishes, or on click / key
  if (root.classList.contains("intro")) {
    var done = function () { root.classList.add("intro-done"); };
    setTimeout(done, 2800);
    var splash = document.querySelector(".intro-splash");
    if (splash) splash.addEventListener("click", done);
    document.addEventListener("keydown", done, { once: true });
  }

  // Page transitions for browsers without native cross-page view transitions
  if (root.classList.contains("no-vt")) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== "_self") return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
      if (url.pathname === location.pathname && url.hash) return; // same-page anchor
      e.preventDefault();
      root.classList.add("is-leaving");
      setTimeout(function () { location.href = url.href; }, 220);
    });
    window.addEventListener("pageshow", function (e) { if (e.persisted) root.classList.remove("is-leaving"); });
  }

  // Scroll-in reveal for cards and sections below the fold
  if (!reduce && "IntersectionObserver" in window) {
    var targets = document.querySelectorAll(".info-card, .fav, .split-grid > *, .cta-inner, .drink-card, .press-list li, .contact-card, .menu-section, .band-quote, .footer-grid > div");
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    var vh = window.innerHeight;
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.92) return; // already on screen: leave it alone
      var sib = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
      el.style.setProperty("--rd", Math.min(sib, 5) * 0.07 + "s");
      el.classList.add("reveal");
      ro.observe(el);
    });
  }

  // Gentle parallax on the photo band
  var band = document.querySelector(".photo-band-bg");
  if (band && !reduce) {
    var ticking = false;
    var move = function () {
      var r = band.parentElement.getBoundingClientRect();
      var p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      band.style.transform = "translateY(" + (p * -60).toFixed(1) + "px)";
      ticking = false;
    };
    window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(move); } }, { passive: true });
    move();
  }
  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // "Open now" status, computed in Pacific, MO time (Central)
  var hours = window.PBH_HOURS || [];
  var els = document.querySelectorAll("[data-open-status]");
  if (els.length && hours.length) {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago", weekday: "long", hour: "2-digit", minute: "2-digit", hourCycle: "h23",
      }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var day = get("weekday");
      var mins = parseInt(get("hour"), 10) * 60 + parseInt(get("minute"), 10);
      var toMin = function (s) { var a = s.split(":"); return +a[0] * 60 + +a[1]; };
      var fmt = function (s) { var m = toMin(s), h = Math.floor(m / 60), mm = m % 60; return ((h % 12) || 12) + (mm ? ":" + String(mm).padStart(2, "0") : "") + (h < 12 ? "am" : "pm"); };
      var today = hours.find(function (h) { return h.days.indexOf(day) > -1; });
      var msg = "", open = false;
      if (today) {
        if (mins >= toMin(today.opens) && mins < toMin(today.closes)) { open = true; msg = "Open now · until " + fmt(today.closes); }
        else if (mins < toMin(today.opens)) msg = "Opens today at " + fmt(today.opens);
        else msg = "Closed now · opens tomorrow at 11am";
      }
      els.forEach(function (el) { el.textContent = msg; el.classList.toggle("is-open", open); });
    } catch (e) { /* older browser: just show the hours table */ }
  }

  // Menu: search filter + highlight the section chip you're looking at
  var search = document.querySelector("[data-menu-search]");
  if (search) {
    var items = document.querySelectorAll(".menu-item");
    var sections = document.querySelectorAll(".menu-section");
    var none = document.querySelector("[data-no-results]");
    search.addEventListener("input", function () {
      var q = search.value.trim().toLowerCase();
      var any = false;
      items.forEach(function (li) { var hit = !q || li.dataset.search.indexOf(q) > -1; li.hidden = !hit; if (hit) any = true; });
      sections.forEach(function (s) { s.hidden = !!q && !s.querySelector(".menu-item:not([hidden])"); });
      if (none) none.hidden = any;
    });
  }
  var chips = document.querySelectorAll(".chips a[href^='#']");
  if (chips.length && "IntersectionObserver" in window) {
    var byId = {};
    chips.forEach(function (c) { byId[c.getAttribute("href").slice(1)] = c; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting && byId[e.target.id]) {
          chips.forEach(function (c) { c.classList.remove("active"); });
          var c = byId[e.target.id];
          c.classList.add("active");
          // Scroll only the button row sideways, never the page (scrollIntoView made phones jump back up)
          var bar = c.parentElement && c.parentElement.closest(".chips");
          if (bar && bar.scrollWidth > bar.clientWidth) bar.scrollLeft = c.offsetLeft - bar.clientWidth / 2 + c.offsetWidth / 2;
        }
      });
    }, { rootMargin: "-160px 0px -60% 0px" });
    document.querySelectorAll(".menu-section").forEach(function (s) { io.observe(s); });
  }

  // Hide the right-edge fade once the section buttons are scrolled to the end
  var chipBar = document.querySelector(".chips");
  if (chipBar) {
    var edge = function () { chipBar.classList.toggle("at-end", chipBar.scrollLeft + chipBar.clientWidth >= chipBar.scrollWidth - 4); };
    chipBar.addEventListener("scroll", edge, { passive: true }); window.addEventListener("resize", edge); edge();
  }

  // Contact: load the Google map only when someone taps "Show map"
  var showMap = document.querySelector("[data-show-map]");
  if (showMap) showMap.addEventListener("click", function () {
    var card = showMap.closest(".map-card");
    var f = document.createElement("iframe");
    f.className = "map"; f.title = "Map to Pacific Brew Haus"; f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade"; f.src = card.getAttribute("data-map-src");
    card.classList.add("has-map"); card.appendChild(f);
  });

  // "Replay intro" link: on the home page, just reload with #intro
  var replay = document.querySelector("[data-replay-intro]");
  if (replay) replay.addEventListener("click", function (e) {
    if (/index\.html$|\/$/.test(location.pathname) || location.pathname === "") { e.preventDefault(); location.hash = "intro"; location.reload(); }
  });

})();
