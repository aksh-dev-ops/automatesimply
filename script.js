// AutomateSimply landing page interactions
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- nav ---------- */
  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $("#burger");
  const links = $("#navLinks");
  const toggleMenu = (open) => {
    burger.classList.toggle("is-open", open);
    links.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
  };
  burger.addEventListener("click", () => toggleMenu(!links.classList.contains("is-open")));
  $$("a", links).forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------- icons (original line icons) ---------- */
  const S = 'fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    spark: `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 1.5c.6 5.4 4.3 9.6 10.5 10.5-6.2.9-9.9 5.1-10.5 10.5C11.4 17.1 7.7 12.9 1.5 12 7.7 11.1 11.4 6.9 12 1.5z"/></svg>`,
    burst: `<svg viewBox="0 0 24 24" ${S} style="color:#ff6a3d"><path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1M7 2.7l10 18.6M17 2.7 7 21.3M2.7 7l18.6 10M2.7 17 21.3 7"/></svg>`,
    mic: `<svg viewBox="0 0 24 24" ${S}><rect x="7" y="4" width="7" height="11" rx="3.5"/><path d="M4.5 11.5a6 6 0 0 0 12 0M10.5 17.5V21"/><path d="M19 2.5v4M17 4.5h4"/></svg>`,
    chat: `<svg viewBox="0 0 24 24" ${S}><path d="M13 3.5H8a5 5 0 0 0-5 5v4a5 5 0 0 0 5 5h1l3 3v-3h1a5 5 0 0 0 5-5v-1.5"/><path d="M8 9.5h4M8 13h6"/><path d="M19 2v5M16.5 4.5h5"/></svg>`,
    knot: `<svg viewBox="0 0 24 24" ${S}><ellipse cx="12" cy="12" rx="9.5" ry="4"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="4" transform="rotate(120 12 12)"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" ${S}><path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/></svg>`,
    cube: `<svg viewBox="0 0 24 24" ${S}><path d="m12 2 9 5v10l-9 5-9-5V7l9-5z"/><path d="m3 7 9 5 9-5M12 12v10"/></svg>`,
  };
  const ROWS = [
    ["burst", "knot", "spark", "mic", "chat", "knot", "spark", "bolt", "cube"],
    ["knot", "mic", "chat", "spark", "cube", "spark", "burst", "bolt", "knot"],
    ["spark", "knot", "chat", "bolt", "mic", "burst", "spark", "cube", "chat"],
  ];
  const fill = (track, list, reps = 2) => {
    const html = list.map((k) => `<span>${ICONS[k]}</span>`).join("");
    track.innerHTML = html.repeat(reps); // doubled for seamless loop
  };
  $$(".icon-track").forEach((t) => fill(t, ROWS[+t.dataset.row], 4));
  const MINI = { a: ROWS[0], b: ROWS[1], c: ROWS[2], d: [...ROWS[0]].reverse() };
  $$(".mini-track").forEach((t) => fill(t, MINI[t.dataset.icons], 4));

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  $$(".reveal").forEach((el, i) => {
    el.style.transitionDelay = `${(i % 4) * 70}ms`;
    io.observe(el);
  });

  /* ---------- counters ---------- */
  const countIO = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    const el = e.target, end = +el.dataset.count, suf = el.dataset.suffix || "";
    const t0 = performance.now(), dur = 1600;
    const tick = (t) => {
      const p = Math.min((t - t0) / dur, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = v + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((el) => countIO.observe(el));

  /* ---------- projects ---------- */
  const PROJECTS = [
    { title: "AI Zilla", client: "◆ NOVA Group", stat: "$84M+", lbl: "Funds raised", bg: "radial-gradient(90% 90% at 70% 30%, #ff5a2a, #c3260f 45%, #5a0b06 85%)" },
    { title: "Agentine", client: "∿ flowly", stat: "3.2x", lbl: "More meetings booked", bg: "radial-gradient(90% 90% at 30% 30%, #ff8a3a, #b3200c 45%, #2a0505 85%)" },
    { title: "Super.ai", client: "⬡ Vertex Academy", stat: "12 yrs", lbl: "Of docs searchable", bg: "radial-gradient(90% 90% at 60% 70%, #ff4a17, #7a1608 50%, #140405 90%)" },
    { title: "Virtualy", client: "ORBIT°", stat: "-76%", lbl: "Onboarding time", bg: "radial-gradient(90% 90% at 80% 20%, #ffb347, #e0430f 40%, #4a0a14 85%)" },
  ];
  const card = $("#projCard");
  if (card) {
  const setProject = (i) => {
    const p = PROJECTS[i];
    $$(".ptab").forEach((b, j) => { b.classList.toggle("is-active", j === i); b.setAttribute("aria-selected", j === i); });
    $("#projArt").style.background = p.bg;
    card.classList.toggle("swap", i % 2 === 1);
    [["#projTitle", p.title], ["#projClient", p.client], ["#projStat", p.stat], ["#projStatLbl", p.lbl]].forEach(([s, v]) => {
      const el = $(s); el.textContent = v; el.classList.remove("fade"); void el.offsetWidth; el.classList.add("fade");
    });
  };
  let current = 0, timer;
  const auto = () => { clearInterval(timer); timer = setInterval(() => setProject((current = (current + 1) % PROJECTS.length)), 6000); };
  $$(".ptab").forEach((b) => b.addEventListener("click", () => { current = +b.dataset.i; setProject(current); auto(); }));
  auto();
  }

  /* ---------- legal pages: highlight current section in TOC ---------- */
  const tocLinks = $$(".toc a");
  if (tocLinks.length) {
    const map = new Map(tocLinks.map((a) => [a.getAttribute("href").slice(1), a]));
    const tocIO = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) {
        tocLinks.forEach((a) => a.classList.remove("is-active"));
        const a = map.get(e.target.id); if (a) a.classList.add("is-active");
      }
    }), { rootMargin: "-20% 0px -70% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) tocIO.observe(s); });
  }

  /* ---------- faq: one open at a time ---------- */
  $$(".qa").forEach((d) => d.addEventListener("toggle", () => {
    if (d.open) $$(".qa").forEach((o) => o !== d && (o.open = false));
  }));

  /* ---------- newsletter ---------- */
  const form = $("#newsForm");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#email");
    $("#newsMsg").textContent = `Thanks! ${input.value} is subscribed.`;
    input.value = "";
  });

  const yr = $("#yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
