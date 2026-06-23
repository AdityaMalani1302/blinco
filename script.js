/* ============================================================
   BLINCO — Premium Laminates · interactions
   ============================================================ */
(function () {
  "use strict";

  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* ---------- year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- nav: scrolled state + mobile menu ---------- */
  const nav = $("#nav");
  const links = $("#navLinks");
  const toggle = $("#navToggle");

  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 40);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("open");
      toggle.classList.remove("open");
    }
  });

  /* ---------- performance features ---------- */
  const I = {
    bacteria: '<circle cx="15" cy="15" r="9"/><path d="M15 6v-3M15 27v-3M6 15H3M27 15h-3M9 9 6.5 6.5M21 9l2.5-2.5M9 21l-2.5 2.5M21 21l2.5 2.5"/><circle cx="13" cy="14" r="1.4"/><circle cx="17" cy="16" r="1.4"/>',
    abrasion: '<circle cx="15" cy="15" r="10"/><path d="M9 18c2-4 4-6 6-6s4 2 6 6"/><path d="M11 11l2 2M18 10l2 2"/>',
    weather:  '<circle cx="13" cy="12" r="5"/><path d="M8 22h14a4 4 0 0 0 0-8 6 6 0 0 0-11.5-2"/>',
    scratch:  '<path d="M6 24 24 6"/><path d="M10 7l1.5 1.5M7 11l1.5 1.5M19 18l1.5 1.5M16 22l1.5 1.5"/><rect x="5" y="5" width="20" height="20" rx="3" opacity=".0"/>',
    heat:     '<path d="M15 4c3 4 5 7 5 11a5 5 0 1 1-10 0c0-2 1-4 2-6 1 2 2 3 3 3 0-3 0-6 0-8Z"/>',
    light:    '<circle cx="15" cy="13" r="6"/><path d="M15 22v4M11 24l-1 2M19 24l1 2"/><path d="M12 19h6"/>',
    clean:    '<path d="M10 6l3 3-7 7-3-3z"/><path d="M13 9l6-3 3 3-6 3"/><path d="M6 16l-2 8h7l1-5"/>',
    stain:    '<path d="M15 4c4 6 7 9 7 13a7 7 0 1 1-14 0c0-4 3-7 7-13Z"/><path d="M18 17a3 3 0 0 1-3 3"/>',
    corrosion:'<path d="M8 7h14l-2 16H10z"/><path d="M11 7V5h8v2"/><path d="M13 12v6M17 12v6"/>',
    impact:   '<path d="M15 4l3 7 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z"/>'
  };
  const FEATURES = [
    ["Anti Bacterial", I.bacteria],
    ["Abrasion Resistant", I.abrasion],
    ["All Weather Resistant", I.weather],
    ["Scratch Resistant", I.scratch],
    ["Heat Resistant", I.heat],
    ["Light Resistant", I.light],
    ["Easy Clean", I.clean],
    ["Stain Resistant", I.stain],
    ["Corrosion Resistant", I.corrosion],
    ["Impact Resistant", I.impact]
  ];
  $("#features").innerHTML = FEATURES.map(([label, svg]) => `
    <div class="feature">
      <div class="feature__icon">
        <svg viewBox="0 0 30 30" stroke-linecap="round" stroke-linejoin="round">${svg}</svg>
      </div>
      <div class="feature__label">${label}</div>
    </div>`).join("");

  /* ---------- finishes ---------- */
  const FINISHES = [
    "Flute", "Shimmer", "Titanium HG (Pastel)", "Leather", "Sparkle", "Glitters (HG)",
    "Solid Colors", "Talcom Matt", "Titanium High Gloss", "Titanium HG (Marble)",
    "Digital", "Cement Stone", "Glaze", "Ripped Wood", "Zero Ash Wood", "Platinum Oak",
    "Bark Wood", "Crystal Ash Vertical", "Crystal Ash Horizontal", "Quarter Cut",
    "Slate", "Triff", "Suede Finish"
  ];
  $("#finishes").innerHTML = FINISHES.map(f => `<div class="finish">${f}</div>`).join("");

  /* ---------- index table (representative subset of 283 designs) ---------- */
  const INDEX = [
    [1,"4060","ALLU GREY","THG",23],[2,"4061","MOON GREY","THG",24],
    [3,"4062","SILK GREY","THG",23],[4,"4063","SIM GREY","THG",24],
    [5,"4064","ROSY PINK","THG",25],[6,"4065","CRUNCH","THG",26],
    [7,"4066","COFFEE","THG",26],[8,"4067","MAROON","THG",26],
    [9,"4068","ROYAL BLUE","THG",25],[10,"4069","ASH GREY","THG",24],
    [11,"4070","BLOOD RED","THG",25],[12,"4071","SOFT WHITE","THG",24],
    [13,"4071","SOFT WHITE","TMT",31],[14,"4072","CLAY CREAM","TMT",31],
    [15,"4072","CLAY CREAM","THG",31],[16,"4072","CLAY CREAM","TMT",73],
    [17,"4073","SAMBRE","THG",25],[18,"4074","MUD GREEN","THG",24],
    [19,"4074","MUD GREEN","TMT",32],[20,"4075","SEA GREEN","THG",32],
    [21,"4075","SEA GREEN","TMT",32],[22,"4075","SEA GREEN","TMT",74],
    [23,"4076","SOFT BLUE","THG",25],[24,"4076","SOFT BLUE","TMT",32],
    [25,"4076","SOFT BLUE","TMT",74],[26,"4077","GREY","THG",23],
    [27,"4078","BABY BLUE","THG",26],[28,"4078","BABY BLUE","TMT",74],
    [29,"4078","BABY BLUE","TMT",74],[30,"4079","SEA BLUE","THG",25],
    [31,"4079","SEA BLUE","TMT",74],[32,"4079","SEA BLUE","TMT",74],
    [33,"4080","DEEP BLUE","THG",26],[34,"4080","DEEP BLUE","TMT",32],
    [35,"4080","DEEP BLUE","TMT",77],[36,"4081","PASTEL BRICK","THG",24],
    [37,"4081","PASTEL BRICK","TMT",31],[38,"4081","PASTEL BRICK","TMT",73],
    [39,"4082","CLAY BROWN","THG",26],[40,"4082","CLAY BROWN","TMT",31],
    [41,"4082","CLAY BROWN","TMT",73],[42,"4083","EGG WHITE","FLU",7],
    [43,"4083","EGG WHITE","SHM",12],[44,"4083","EGG WHITE","THG",23]
  ];
  const indexBody = $("#indexBody");
  if (indexBody) {
    indexBody.innerHTML = INDEX.map(
      ([sr, no, name, fin, pg]) =>
        `<tr><td>${sr}</td><td>${no}</td><td>${name}</td><td>${fin}</td><td>${pg}</td></tr>`
    ).join("");
  }

  /* ---------- catalogue gallery ----------
     Product finish spreads only (Blinco-images-5 .. 63).
     Front matter (cover/intro/about/experience/collection) and the
     technical-specs/index page are intentionally excluded. */
  const FIRST = 5, LAST = 63;
  const pages = [];   // medium-res, used by the lightbox
  const thumbs = [];  // small, used by the grid
  for (let i = FIRST; i <= LAST; i++) {
    pages.push(`images/medium/${i}.jpg`);
    thumbs.push(`images/thumbs/${i}.jpg`);
  }
  const TOTAL = pages.length;
  const gallery = $("#gallery");

  gallery.innerHTML = thumbs.map((src, i) => `
    <figure class="card" data-index="${i}" data-reveal data-delay="${i % 3}">
      <img src="${src}" alt="Blinco catalogue finish spread ${i + 1}" loading="lazy" decoding="async" width="720" height="435" />
      <div class="card__view"><span>View</span></div>
    </figure>`).join("");

  /* ---------- lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lbImg");
  const lbCounter = $("#lbCounter");
  let current = 0;

  function show(i) {
    current = (i + TOTAL) % TOTAL;
    lbImg.src = pages[current];
    lbCounter.textContent = `${current + 1} / ${TOTAL}`;
    // preload neighbours so prev/next feels instant
    [current + 1, current - 1].forEach((n) => {
      const img = new Image();
      img.src = pages[(n + TOTAL) % TOTAL];
    });
  }
  function openLb(i) {
    lb.classList.remove("single");
    show(i);
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function openSingle(src) {
    lb.classList.add("single");
    lbImg.src = src;
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }
  function closeLb() {
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  gallery.addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openLb(+card.dataset.index);
  });

  // "view full index" -> open the full index page image
  const indexFull = $("#indexFull");
  if (indexFull) indexFull.addEventListener("click", () => openSingle("images/specs/index-full.jpg"));

  $("#lbClose").addEventListener("click", closeLb);
  $("#lbPrev").addEventListener("click", () => show(current - 1));
  $("#lbNext").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") return closeLb();
    if (lb.classList.contains("single")) return;   // no paging for standalone image
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  /* ---------- scroll reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });

  // observe existing + dynamically inserted reveal elements
  const observeReveals = () => $$("[data-reveal]:not(.in)").forEach((el) => io.observe(el));
  observeReveals();

  /* ---------- count-up stats ---------- */
  function animateCount(el) {
    const target = +el.dataset.count;
    const dur = 1600;
    const start = performance.now();
    const suffix = el.querySelector(".plus");
    const suffixHTML = suffix ? suffix.outerHTML : "";
    function step(now) {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased).toLocaleString("en-IN");
      el.innerHTML = val + suffixHTML;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { animateCount(en.target); countIO.unobserve(en.target); }
    });
  }, { threshold: 0.6 });
  $$(".stat__num[data-count]").forEach((el) => countIO.observe(el));

  /* ---------- subtle parallax on hero plate ---------- */
  const plate = $(".hero__plate");
  if (plate && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (y < window.innerHeight) plate.style.transform = `translateY(${y * 0.12}px)`;
        ticking = false;
      });
    }, { passive: true });
  }
})();
