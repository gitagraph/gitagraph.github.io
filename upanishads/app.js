// Site shell: the one navigation every page shares.
//   Phone tab bar (four places):  Home · Explore · Paths · Library
//   Desktop header:               Explore · Paths · Library · Graph · Saved   (the brand is Home)
// Explore is the questions page (search, the questions, ideas and people, the way into the Graph). Library is its own
// page: the three texts, what the reader saved and read last, and the settings. On phones Saved lives inside it.
// The Graph has no phone tab: on a small screen it is reached from the pages where it answers something (the home
// page, "See connections" on a passage, the end of a question or a path). The desktop header has room for it.
// Static pages (home, the map, the documents) include this file and it mounts itself:
//   <script src="<root>shared/shell.js" data-active="home" defer></script>
// The readers inline it into app.js at build time (so it works offline) and call GGShell.nav()/tabs() themselves.
(function () {
  const script = document.currentScript;
  const IC = {
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/></svg>',
    paths: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="5" r="2.2"/><path d="M8.200 19H15a3.500 3.500 0 000-7H9a3.500 3.500 0 010-7h6.800"/></svg>',
    questions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 115 0c0 1.5-2.5 2-2.5 4"/><path d="M12 17v.5"/></svg>',
    library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5.5c2.8-1 5.8-1 9 1v13c-3.2-2-6.2-2-9-1z"/><path d="M21 5.5c-2.8-1-5.8-1-9 1v13c3.2-2 6.2-2 9-1z"/></svg>',
    map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="2.6"/><circle cx="4.5" cy="6" r="1.8"/><circle cx="19.5" cy="6" r="1.8"/><circle cx="5" cy="18.5" r="1.8"/><circle cx="19" cy="18.5" r="1.8"/><path d="M6 7l4 3.500M18 7l-4 3.500M6.5 17.500l3.5-3.500M17.5 17.500L14 14"/></svg>',
    saved: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.500h11v17l-5.5-4-5.5 4z"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/></svg>'
  };
  const ITEMS = [
    ["home", "", "Home", "होम"],
    ["questions", "gita/questions/", "Explore", "एक्सप्लोर"],
    ["paths", "paths/", "Paths", "पथ"],
    ["library", "library/", "Library", "ग्रंथालय"],
    ["map", "explore/", "Graph", "ग्राफ़"],
    ["saved", "saved/", "Saved", "सहेजे"]
  ];
  const MARK = '<svg class="mark" viewBox="0 0 120 120" aria-hidden="true" focusable="false"><rect class="bk" x="6" y="6" width="108" height="108" rx="26"/><path class="ct" d="M87.49 38.1H74.86L75.07 98H73.99L65.47 92.5L65.9 38.1H45.82L46.04 75.87Q46.04 78.57 43.56 78.57Q41.83 78.57 39.08 76.84Q36.32 75.12 33.63 72.47Q30.93 69.83 29.09 66.97Q27.26 64.11 27.26 61.95Q27.26 60.98 27.9 60.22Q28.55 59.47 29.96 59.47H36.86L36.97 38.1H22.18L18.51 31.08V30H83.82L87.49 37.02Z"/><circle class="nd" cx="88.5" cy="33.6" r="11.5"/></svg>';   // the Ga mark: written by tools/make_mark.py, kept here for the readers

  // lang given ("en"/"hi"): one label. No lang: both, and the page's own .l-en/.l-hi rule shows the right one.
  const label = (it, lang) => lang ? (lang === "hi" ? it[3] : it[2]) : `<span class="l-en">${it[2]}</span><span class="l-hi">${it[3]}</span>`;
  const href = (it, root) => (root + it[1]) || "./";
  const cur = (it, active) => (it[0] === active ? ' aria-current="page"' : "");

  const GGShell = {
    // links for the desktop header, then the site-wide search
    nav(o) {
      const tt = o.active === "library" && GGShell.trailTab ? GGShell.trailTab() : null, act = tt || o.active;
      return ITEMS.filter(it => it[0] !== "home").map(it =>
        `<a href="${href(it, o.root)}" data-g="${it[0]}"${cur(it, act)}>${label(it, o.lang)}</a>`).join("") + GGShell.search(o);
    },
    // Search lives on Explore now, so the bars carry no search link. Cmd/Ctrl+K still opens /search/ from any page.
    search(o) {
      GGShell.root = o.root; return "";
      const sr = ["search", "search/", "Search verses, ideas, people", "श्लोक, विचार, पात्र खोजें"], lb = o.lang ? (o.lang === "hi" ? "खोजें" : "Search") : "Search";
      return `<a class="gsearch${o.icon ? " gs-m" : ""}" href="${o.root}search/" data-g="search" aria-label="${lb}"${cur(sr, o.active)}>${IC.search}<span>${label(sr, o.lang)}</span></a>`;
    },
    // the four phone tabs (the Graph is reached from Explore, Saved from the Library)
    tabs(o) {
      // a passage opened along a path or from a question keeps that tab lit, not the Library's
      const tt = o.active === "library" && GGShell.trailTab ? GGShell.trailTab() : null;
      const act = tt || (o.active === "saved" ? "library" : o.active);
      return ITEMS.filter(it => it[0] !== "map" && it[0] !== "saved").map(it =>
        `<a href="${href(it, o.root)}" data-g="${it[0]}"${cur(it, act)}><span class="gi">${IC[it[0] === "questions" ? "search" : it[0]]}</span>${label(it, o.lang)}</a>`).join("");
    },
    // the brand lockup for the readers' desktop bar
    brand(root, lang) {
      return `<a class="brand" href="${root || "./"}" aria-label="Gitagraph">${MARK}<span class="nm">${lang === "hi" ? "गीताग्राफ़" : "Gitagraph"}</span></a>`;
    }
  };
  window.GGShell = GGShell;

  // The browser's toolbar tint follows the page's own theme (light by default, dark when chosen), not the device's.
  (function () {
    const html = document.documentElement;
    const tint = () => { const dark = html.getAttribute("data-theme") === "dark";
      document.querySelectorAll('meta[name="theme-color"]').forEach((m, i) => { if (i) m.remove(); else { m.removeAttribute("media"); m.content = dark ? "#111020" : "#faf8f4"; } }); };
    tint(); addEventListener("DOMContentLoaded", tint);
    new MutationObserver(tint).observe(html, { attributes: true, attributeFilter: ["data-theme"] });
  })();

  // Reading trail. A question page lists its passages in order. Opening one from that page starts a trail, and each
  // passage page then offers the next passage and the way back to the question. A reader who reaches the same verse
  // by ordinary reading sees none of this: only pages opened along the trail are marked. Kept for this tab only.
  //   trail = {slug, en, hi, next: {slug, en, hi} | null, items: [{k: "gita/chapter/2/verse/14/", en, hi, wen?, whi?}], seen: [k]}
  // The list is a question page by default (gita/questions/<slug>/). A reading path gives its own address as `home`
  // (and `kind: "path"` on its `next`), so the same trail serves both.
  const TK = "gg-trail";
  const tget = () => { try { return JSON.parse(sessionStorage.getItem(TK) || "null"); } catch (e) { return null; } };
  const tput = t => { try { sessionStorage.setItem(TK, JSON.stringify(t)); } catch (e) {} };
  const thome = x => x.home || ("gita/questions/" + x.slug + "/");
  const tesc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  GGShell.trailSet = function (t) { const old = tget(); t.seen = old && old.slug === t.slug && Array.isArray(old.seen) ? old.seen : []; tput(t); };
  GGShell.trailSeen = function (k) { const t = tget(); if (t && t.items.some(i => i.k === k) && !t.seen.includes(k)) { t.seen.push(k); tput(t); } };
  // where the page with this key sits on the trail: null when it was not opened along one
  GGShell.trailAt = function (key) {
    const t = tget(); if (!t || !Array.isArray(t.items)) return null;
    const i = t.items.findIndex(x => x.k === key); if (i < 0 || !(t.seen || []).includes(key)) return null;
    return { t, i, n: t.items.length, prev: t.items[i - 1] || null, next: t.items[i + 1] || null };
  };
  // one step along the trail from this page (dir 1 = on, -1 = back): {href, k} for a passage, {href} for the next
  // question after the last passage, {} when there is nothing that way, null when the page is not on a trail
  GGShell.trailStep = function (key, dir, root) {
    const a = GGShell.trailAt(key); if (!a) return null;
    const it = dir > 0 ? a.next : a.prev;
    if (it) return { href: root + it.k, k: it.k, en: it.en, hi: it.hi };
    if (dir > 0 && a.t.next) return { href: root + thome(a.t.next), en: a.t.next.en, hi: a.t.next.hi, question: true };
    return {};
  };
  // The line that says why this passage comes next on its path, for the top of the passage's own page. On the path
  // page that line sits above the passage and is easy to pass over; without it the passage arrives with no context.
  GGShell.trailNote = function (key, lang) {
    const a = GGShell.trailAt(key); if (!a) return "";
    const it = a.t.items[a.i], hi = lang === "hi", w = hi ? it.whi : it.wen; if (!w) return "";
    const pos = hi ? `${a.n} में से ${a.i + 1}` : `${a.i + 1} of ${a.n}`;
    return `<aside class="gtnote" lang="${hi ? "hi" : "en"}"><small>${tesc(hi ? a.t.hi : a.t.en)} · ${pos}</small><span class="gt-pd" aria-hidden="true">${a.t.items.map((x, n) => `<i${n <= a.i ? ' class="on"' : ""}></i>`).join("")}</span><p>${tesc(w)}</p></aside>`;
  };
  // What a passage page shows when it was opened from a question: where the reader is in that question's list, the
  // passage before and the passage after in the same order as the list, and after the last one the next question.
  // "" when the page was not opened along a trail. Moving along it replaces the page in the browser's history
  // (data-replace), so one Back always returns to the question.
  GGShell.trailBar = function (key, lang, root) {
    const a = GGShell.trailAt(key); if (!a) return "";
    const t = a.t, hi = lang === "hi", L = x => tesc(hi ? x.hi : x.en);
    const nl = t.next && t.next.kind === "path" ? (hi ? "अगला पथ" : "Next path") : (hi ? "अगला प्रश्न" : "Next question");
    const pos = hi ? `${a.n} में से ${a.i + 1}` : `${a.i + 1} of ${a.n}`;
    const prev = a.prev ? `<a class="gt-pv" href="${root + a.prev.k}" data-trail="${tesc(a.prev.k)}" data-replace><small>← ${hi ? "पिछला" : "Previous"}</small><b>${L(a.prev)}</b></a>` : "<span></span>";
    const next = a.next ? `<a class="gt-nx" href="${root + a.next.k}" data-trail="${tesc(a.next.k)}" data-replace><small>${hi ? "अगला" : "Next"} →</small><b>${L(a.next)}</b></a>`
      : t.next ? `<a class="gt-nx" href="${root + thome(t.next)}" data-replace><small>${nl} →</small><b>${L(t.next)}</b></a>` : "<span></span>";
    // the way on sits right under the passage now (trailNext); the foot keeps the way back and the stop before
    return `<nav class="gtrail" lang="${hi ? "hi" : "en"}" aria-label="${L(t)}"><p class="gt-k"><a href="${root + thome(t)}" data-back>← <b>${L(t)}</b></a> · ${pos}</p>${a.prev ? `<div class="gt-row">${prev}</div>` : ""}</nav>`;
  };
  // Which tab a page belongs to when it was opened along a trail: "paths" for a reading path, "questions" (Explore)
  // for a question's list, null when the page was reached by ordinary reading.
  GGShell.trailTab = function () {
    const t = tget(); if (!t || !Array.isArray(t.items)) return null;
    let p = location.pathname; try { p = decodeURIComponent(p); } catch (e) {}
    p = p.replace(/index\.html$/, "");
    const it = t.items.find(x => p.endsWith("/" + x.k));
    if (!it || !(t.seen || []).includes(it.k)) return null;
    return /^paths\//.test(thome(t)) ? "paths" : "questions";
  };
  // The way on, right under the passage: one wide button to the next stop with a line of progress under it, and
  // after the last stop a card that says the list is done and offers the next path (or question). A first-time
  // reader is always handed the next thing and never has to find a tab to keep going. "" off a trail.
  GGShell.trailNext = function (key, lang, root) {
    const a = GGShell.trailAt(key); if (!a) return "";
    const t = a.t, hi = lang === "hi", L = x => tesc(hi ? x.hi : x.en), path = /^paths\//.test(thome(t));
    const pos = i => hi ? `${a.n} में से ${i}` : `${i} of ${a.n}`;
    const pd = `<span class="gt-pd" aria-hidden="true">${t.items.map((x, n) => `<i${n <= a.i ? ' class="on"' : ""}></i>`).join("")}</span>`;
    if (a.next) {
      const story = /story\//.test(a.next.k), lab = story ? (hi ? "अगली कथा" : "Next story") : (hi ? "अगला श्लोक" : "Next verse");
      return `<nav class="gtgo" lang="${hi ? "hi" : "en"}" aria-label="${L(t)}"><a class="gt-big" href="${root + a.next.k}" data-trail="${tesc(a.next.k)}" data-replace><span><small>${pos(a.i + 2)} · ${L(a.next)}</small><b>${lab}</b></span><em aria-hidden="true">→</em></a>${pd}</nav>`;
    }
    const nx = t.next, meta = nx && nx.n ? (hi ? `${nx.n} अंश · लगभग ${nx.min || 5} मिनट` : `${nx.n} passages · about ${nx.min || 5} minutes`) : "";
    const done = path ? (hi ? "यह पथ पूरा हुआ" : "You finished this path") : (hi ? "इस प्रश्न के सभी अंश पूरे हुए" : "You have read every passage here");
    const nl = nx && nx.kind === "path" ? (hi ? "अगला पथ" : "Next path") : (hi ? "अगला प्रश्न" : "Next question");
    const go = nx && nx.kind === "path" ? (hi ? "यह पथ शुरू करें" : "Start this path") : (hi ? "यह प्रश्न खोलें" : "Open this question");
    const all = path ? `<a href="${root}paths/">${hi ? "सभी पथ" : "All paths"}</a>` : `<a href="${root}gita/questions/">${hi ? "एक्सप्लोर" : "Explore"}</a>`;
    return `<section class="gtdone" lang="${hi ? "hi" : "en"}"><span class="gt-tick" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.500L19 7.500"/></svg></span>
      <h3>${done}</h3><p class="gt-dk">${L(t)} · ${pos(a.n)}</p>
      ${nx ? `<div class="gt-np"><small>${nl}</small><b>${L(nx)}</b>${meta ? `<i>${meta}</i>` : ""}<a class="gt-big" href="${root + thome(nx)}${nx.kind === "path" ? "?start=1" : ""}" data-replace><span><b>${go}</b></span><em aria-hidden="true">→</em></a></div>` : ""}
      <p class="gt-links">${all}<a href="${root || "./"}">${hi ? "होम" : "Home"}</a></p></section>`;
  };
  // "Before you begin": the panel that rises over the first passage of a path when the path was started in one step
  // (the app's welcome, "Start this path" after another path, the home page's Start card). The reader sees the page
  // they have landed on behind it, the path's name and length, and what to do next. The three steps are shown the
  // first time only; later paths get the path's own one-line introduction instead. The flag is set by the path page
  // ("1") or by the app's welcome ("first") just before the jump, and is used once.
  GGShell.trailIntro = function () {
    let f = null; try { f = sessionStorage.getItem("gg-intro"); sessionStorage.removeItem("gg-intro"); } catch (e) {}
    const t = tget(); if (!f || !t || !Array.isArray(t.items) || !t.items.length || document.getElementById("gintro")) return;
    let p = location.pathname; try { p = decodeURIComponent(p); } catch (e) {}
    if (!p.replace(/index\.html$/, "").endsWith("/" + t.items[0].k)) return;
    let seen = false; try { seen = !!localStorage.getItem("gg-intro-seen"); localStorage.setItem("gg-intro-seen", "1"); } catch (e) {}
    const hi = document.documentElement.lang === "hi", n = t.items.length, m = t.min || 5;
    // what the path is made of: 0 verses, 1 stories, 2 both (its stops are then called passages)
    const ns = t.items.filter(x => /story\//.test(x.k)).length, kd = ns === n ? 1 : ns ? 2 : 0;
    const meta = hi ? `${n} ${["श्लोक", "कथाएँ", "अंश"][kd]} · लगभग ${m} मिनट` : `${n} ${["verses", "stories", "passages"][kd]} · about ${m} minutes`;
    const steps = hi ? [["एक बार में एक श्लोक पढ़ें", "रोज़ के जीवन में उसका अर्थ देखें", "आगे के लिए <b>अगला श्लोक</b> दबाएँ"],
                        ["एक बार में एक कथा पढ़ें", "रोज़ के जीवन के लिए उसकी सीख देखें", "आगे के लिए <b>अगली कथा</b> दबाएँ"],
                        ["एक बार में एक अंश पढ़ें", "रोज़ के जीवन में उसका अर्थ देखें", "आगे के लिए <b>अगला</b> वाला बटन दबाएँ"]][kd]
                     : [["Read one verse at a time", "See what it means in daily life", "Tap <b>Next verse</b> to go on"],
                        ["Read one story at a time", "See what it teaches for daily life", "Tap <b>Next story</b> to go on"],
                        ["Read one passage at a time", "See what it means in daily life", "Tap the <b>Next</b> button to go on"]][kd];
    const frame = hi ? t.fhi : t.fen;
    const d = document.createElement("div"); d.id = "gintro"; d.className = "gi-scrim"; d.lang = hi ? "hi" : "en";
    d.innerHTML = `<div class="gi-sheet" role="dialog" aria-modal="true" aria-label="${tesc(hi ? t.hi : t.en)}"><span class="gi-grab" aria-hidden="true"></span>
      <p class="gi-k">${f === "first" ? (hi ? "आपका पहला पथ" : "Your first path") : (hi ? "पठन-पथ" : "Reading path")}</p>
      <h2>${tesc(hi ? t.hi : t.en)}</h2><p class="gi-m">${meta}</p>
      ${seen && frame ? `<p class="gi-f">${tesc(frame)}</p>` : steps.map((x, i) => `<p class="gi-st"><i>${i + 1}</i><span>${x}</span></p>`).join("")}
      <button type="button" class="gi-go">${hi ? "शुरू करें" : "Begin"}</button></div>`;
    const close = () => { d.classList.remove("on"); document.removeEventListener("keydown", onKey); setTimeout(() => d.remove(), 320); };
    const onKey = e => { if (e.key === "Escape") close(); };
    d.addEventListener("click", e => { if (e.target === d || e.target.closest(".gi-go")) close(); });
    document.addEventListener("keydown", onKey); document.body.appendChild(d);
    requestAnimationFrame(() => requestAnimationFrame(() => { d.classList.add("on"); const sh = d.firstElementChild; sh.tabIndex = -1; sh.focus({ preventScroll: true }); }));
  };
  if (document.readyState === "complete") setTimeout(GGShell.trailIntro, 350); else addEventListener("load", () => setTimeout(GGShell.trailIntro, 350));
  // Last place. Every reading page (a verse, a story, a question, a path) records itself here, and the home page's
  // "Continue reading" returns to whichever was most recent. A passage opened along a trail keeps that trail with it,
  // so continuing lands back in the same question or path, in the same order. Kept on this device (localStorage).
  //   last = {k: "gita/chapter/2/verse/47/", en, hi, sen?, shi?, trail?: <the trail above>, at}
  GGShell.lastSet = function (o) {
    try { const t = tget(), on = !!(t && Array.isArray(t.items) && t.items.some(i => i.k === o.k) && (t.seen || []).includes(o.k));
      localStorage.setItem("gg-last", JSON.stringify({ k: o.k, en: o.en, hi: o.hi, sen: on ? t.en : "", shi: on ? t.hi : "",
        i: on ? t.items.findIndex(i => i.k === o.k) + 1 : 0, n: on ? t.items.length : 0, trail: on ? t : null, at: Date.now() })); } catch (e) {}
  };
  // Swipe that follows the finger. On a verse or a story a sideways drag moves the page with it; let go past a short
  // distance and the page slides away and the next one slides in from the other side, otherwise it settles back.
  // step(dir) is the reader's own rule for what lies that way (dir 1 = on, -1 = back): it returns a function that
  // makes the move, or null when there is nothing there, in which case the page only gives a little and returns.
  // Vertical scrolling is untouched, and with reduced motion the move happens without any sliding.
  GGShell.swipe = function (el, step) {
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches, EASE = "cubic-bezier(.2,.7,.2,1)";
    try { const [d, at] = (sessionStorage.getItem("gg-enter") || "").split("|").map(Number); sessionStorage.removeItem("gg-enter");
      if (d && !still && Date.now() - at < 1500) {          // arriving from a swipe: come in from the side it went towards
        el.style.transition = "none"; el.style.transform = `translateX(${d * 36}px)`; el.style.opacity = "0";
        requestAnimationFrame(() => requestAnimationFrame(() => { el.style.transition = `transform .24s ${EASE}, opacity .24s ease`; el.style.transform = ""; el.style.opacity = ""; }));
        setTimeout(() => { el.style.transition = ""; }, 320);
      } } catch (e) {}
    el.style.touchAction = "pan-y";
    // The page slides sideways as it leaves and arrives. Without this the part that sticks out makes the whole
    // document wider for a moment, a phone zooms out a little to fit it, and everything pinned to the screen (the
    // tab bar above all) bobs down and back. Clipping at the parent keeps the slide inside the page's own width.
    if (el.parentElement) el.parentElement.style.overflowX = "clip";
    let sx = 0, sy = 0, st = 0, lock = 0, dx = 0, w = 320, moves = {};
    const move = dir => (dir in moves ? moves[dir] : (moves[dir] = step(dir) || null));
    const settle = () => { el.style.transition = `transform .2s ${EASE}, opacity .2s ease`; el.style.transform = ""; el.style.opacity = ""; setTimeout(() => { el.style.transition = ""; }, 220); };
    // a drag that starts inside something that scrolls sideways by itself belongs to that thing
    const own = t => { for (let n = t; n && n !== el; n = n.parentElement) if (n.scrollWidth > n.clientWidth + 4 && /auto|scroll/.test(getComputedStyle(n).overflowX)) return true; return false; };
    el.addEventListener("touchstart", e => { lock = e.touches.length === 1 && !own(e.target) ? 0 : -1; const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); dx = 0; moves = {}; w = el.offsetWidth || 320; }, { passive: true });
    el.addEventListener("touchmove", e => {
      if (lock < 0) return; const t = e.touches[0]; dx = t.clientX - sx; const dy = t.clientY - sy;
      if (!lock) { if (Math.abs(dx) > 10 && Math.abs(dx) > 1.4 * Math.abs(dy)) { lock = 1; document.documentElement.classList.add("gg-swiping"); } else if (Math.abs(dy) > 10) lock = -1; }
      if (lock !== 1 || still) return;
      const x = move(dx < 0 ? 1 : -1) ? dx : dx * .25;
      el.style.transition = "none"; el.style.transform = `translateX(${x}px)`; el.style.opacity = String(1 - Math.min(.5, Math.abs(x) / w * .9));
    }, { passive: true });
    // While a sideways swipe is on, the little the page drifts up or down must not hide or show the bars (gg-swiping,
    // read by the reading mode below). When the swipe turns the page, the bars are simply there on the new page: they
    // are put back without their slide (gg-snap), so the tab bar does not bob as the verse changes.
    const root = document.documentElement, calm = ms => setTimeout(() => root.classList.remove("gg-swiping", "gg-snap"), ms);
    el.addEventListener("touchend", () => {
      if (lock !== 1) return; lock = 0;
      const dir = dx < 0 ? 1 : -1, fn = move(dir), dt = Date.now() - st;
      if (!(fn && (Math.abs(dx) > 70 || (Math.abs(dx) > 35 && dt < 250)))) { if (!still) settle(); calm(250); return; }
      if (still) { fn(); calm(250); return; }
      el.style.transition = "transform .14s ease-in, opacity .14s ease-in"; el.style.transform = `translateX(${-dir * w * .35}px)`; el.style.opacity = "0";
      setTimeout(() => { try { sessionStorage.setItem("gg-enter", dir + "|" + Date.now()); } catch (e) {}
        window.__ggSwipe = Date.now(); root.classList.add("gg-snap"); root.classList.remove("gg-imm"); fn(); calm(450);
        setTimeout(() => { if (el.isConnected) settle(); }, 60); }, 140);      // if the move turned out to go nowhere, the page comes back
    }, { passive: true });
    el.addEventListener("touchcancel", () => { if (lock === 1 && !still) settle(); lock = 0; calm(250); }, { passive: true });
  };

  // Reading mode, on phones, on a verse or a story only: the bars step aside while the reader scrolls down and come
  // back on the way up or at the end of the page, and the screen stays on while they read (it is let go after ten
  // minutes without a touch, when the page is left, or when the app goes to the background).
  if (!window.__ggR) { window.__ggR = 1;
    const root = document.documentElement, reading = () => !!(document.getElementById("verse") || document.querySelector("article.story"));
    let y0 = window.scrollY, touched = Date.now(), lockObj = null, awake = false;
    const native = () => window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.KeepAwake;
    const keep = on => { if (on === awake) return; awake = on;
      const k = native();
      if (k) { (on ? k.keepAwake() : k.allowSleep()).catch(() => {}); return; }
      if (!navigator.wakeLock) return;
      if (on) navigator.wakeLock.request("screen").then(l => { lockObj = l; if (!awake) { l.release().catch(() => {}); lockObj = null; } }).catch(() => { awake = false; });
      else if (lockObj) { lockObj.release().catch(() => {}); lockObj = null; } };
    const sync = () => keep(reading() && !document.hidden && Date.now() - touched < 6e5);
    window.addEventListener("scroll", () => {
      const y = window.scrollY, d = y - y0; touched = Date.now();
      if (root.classList.contains("gg-swiping")) { y0 = y; return; }      // a sideways swipe is in progress: leave the bars alone
      if (!reading() || y < 120 || y + innerHeight > document.documentElement.scrollHeight - 96) root.classList.remove("gg-imm");
      else if (d > 8) root.classList.add("gg-imm"); else if (d < -8) root.classList.remove("gg-imm");
      if (Math.abs(d) > 8) y0 = y; sync();
    }, { passive: true });
    window.addEventListener("touchstart", () => { touched = Date.now(); sync(); }, { passive: true });
    document.addEventListener("visibilitychange", () => { awake = awake && !document.hidden && !!native(); sync(); });   // the browser drops its own lock when hidden
    setInterval(() => { if (!reading()) root.classList.remove("gg-imm"); sync(); }, 4000); setTimeout(sync, 600);
  }

  if (!window.__ggT) { window.__ggT = 1; document.addEventListener("click", e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest("a[data-trail], a[data-replace], a[data-back]"); if (!a) return;
    if (a.dataset.trail) GGShell.trailSeen(a.dataset.trail);
    // back to the list the reader came from: the page before this one in the history is that list
    if (a.dataset.back !== undefined && history.length > 1) { e.preventDefault(); e.stopPropagation(); history.back(); return; }
    // a step to a passage in another text is a new page load: replace this page instead of adding to the history
    if (a.dataset.replace !== undefined) { const u = new URL(a.getAttribute("href"), location.href);
      if (u.origin === location.origin && u.pathname.split("/")[1] !== location.pathname.split("/")[1]) { e.preventDefault(); e.stopPropagation(); location.replace(u.href); } }
  }, true); }

  // static pages: mount into the page's own header and add the tab bar
  if (script && script.dataset.active !== undefined) {
    const root = new URL("../", script.src).pathname;
    const active = script.dataset.active;
    const mount = () => {
      const top = document.querySelector("header.top");
      const brand = top && top.querySelector(".brand");
      if (brand && !top.querySelector(".gnav")) {
        const n = document.createElement("nav");
        n.className = "gnav"; n.setAttribute("aria-label", "Site");
        n.innerHTML = GGShell.nav({ root, active });
        brand.after(n);
        n.insertAdjacentHTML("afterend", GGShell.search({ root, active, icon: true }));
      }
      // Pages that carry only the language switch (reading paths, Saved, Search, the documents, the Hindi pages) get a
      // Display button beside it, with the same choices as the readers: language, Sanskrit on or off, text size, theme.
      // Theme is one preference for the whole site ("gg-theme"). Text size and Sanskrit are kept site-wide here
      // ("gg-size", "gg-sa") and written into each reader's own settings too, so a choice made on a path page holds
      // when a passage is opened; the readers write the same two keys when the choice is changed there.
      const lg = top && top.querySelector("#lang");
      if (lg && !document.getElementById("themebtn")) {
        const html = document.documentElement, SIZES = [0.9, 1, 1.12, 1.25];
        const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
        const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
        const obj = k => { try { return JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { return {}; } };
        const gp = obj("gita-prefs");
        let size = +(get("gg-size") || gp.size || 1); if (!SIZES.includes(size)) size = 1;
        let sa = get("gg-sa") != null ? get("gg-sa") === "1" : gp.sa !== false;
        let theme = get("gg-theme") === "dark" ? "dark" : "light";      // light unless the reader chose dark; the device's setting is not followed
        const apply = () => { html.style.setProperty("--scale", size); if (sa) html.removeAttribute("data-sa"); else html.setAttribute("data-sa", "off");
          html.setAttribute("data-theme", theme); };
        const save = () => { put("gg-size", String(size)); put("gg-sa", sa ? "1" : "0"); put("gg-theme", theme);
          ["gita-prefs", "avg-prefs", "upa-prefs2"].forEach(k => { const o = obj(k); o.size = size; o.sa = sa; o.theme = theme; put(k, JSON.stringify(o)); }); };
        html.style.setProperty("--scale", size); if (!sa) html.setAttribute("data-sa", "off");
        const T = { en: { t: "Display", lang: "Language", sa: "Sanskrit", size: "Text size", theme: "Theme", system: "System", light: "Light", dark: "Dark", done: "Done" },
          hi: { t: "प्रदर्शन", lang: "भाषा", sa: "संस्कृत", size: "अक्षर का आकार", theme: "थीम", system: "सिस्टम", light: "हल्की", dark: "गहरी", done: "ठीक है" } };
        const cur = () => (html.lang === "hi" ? "hi" : "en");
        const tb = document.createElement("button"); tb.type = "button"; tb.id = "themebtn"; tb.className = "langpill themebtn";
        tb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>';
        const label = () => { tb.setAttribute("aria-label", T[cur()].t); tb.title = T[cur()].t; };
        label(); new MutationObserver(label).observe(html, { attributes: true, attributeFilter: ["lang"] });
        function open() {
          const t = T[cur()], seg = (name, opts, val) => `<div class="gs-seg" role="group">${opts.map(([v, l]) => `<button type="button" data-${name}="${v}" aria-pressed="${String(v) === String(val)}">${l}</button>`).join("")}</div>`;
          const d = document.createElement("div"); d.className = "gs-scrim"; d.lang = cur();
          d.innerHTML = `<div class="gs-sheet" role="dialog" aria-modal="true" aria-label="${t.t}"><h2>${t.t}</h2>
            <div class="gs-row"><span class="gs-lbl">${t.lang}</span><div class="gs-seg" role="group"><button type="button" data-lg="en" aria-pressed="${cur() === "en"}">English</button><button type="button" data-lg="hi" lang="hi" aria-pressed="${cur() === "hi"}">हिन्दी</button></div></div>
            <div class="gs-row"><span class="gs-lbl">${t.sa}</span><button type="button" class="gs-switch" role="switch" aria-checked="${sa}" aria-label="${t.sa}"></button></div>
            <div class="gs-row"><span class="gs-lbl">${t.size}</span>${seg("size", [[0.9, "A−"], [1, "A"], [1.12, "A+"], [1.25, "A++"]], size)}</div>
            <div class="gs-row"><span class="gs-lbl">${t.theme}</span>${seg("theme", [["light", t.light], ["dark", t.dark]], theme)}</div>
            <div class="gs-row"><span></span><button type="button" class="gs-done" data-close>${t.done}</button></div></div>`;
          const close = () => { d.remove(); document.removeEventListener("keydown", onKey); tb.focus(); };
          const onKey = e => { if (e.key === "Escape") close(); };
          const press = (sel, b) => d.querySelectorAll(sel).forEach(x => x.setAttribute("aria-pressed", x === b));
          d.addEventListener("click", e => {
            const b = e.target.closest("button");
            if (e.target === d || (b && b.dataset.close !== undefined)) { close(); return; }
            if (!b) return;
            if (b.dataset.size) { size = +b.dataset.size; press("[data-size]", b); }
            else if (b.dataset.theme) { theme = b.dataset.theme; press("[data-theme]", b); }
            else if (b.classList.contains("gs-switch")) { sa = !sa; b.setAttribute("aria-checked", sa); }
            else if (b.dataset.lg) { if (b.dataset.lg !== cur()) { close(); const l = document.getElementById("lang"); if (l) l.click(); if (cur() === b.dataset.lg) open(); } return; }
            apply(); save();
          });
          document.addEventListener("keydown", onKey); document.body.appendChild(d); d.querySelector("[data-close]").focus();
        }
        tb.onclick = open; lg.after(tb);   // always Language, then Display, at the right end
      }
      const pre = document.querySelector(".gtabs[data-pre]");     // written by the library build, there at first paint
      if (pre) pre.innerHTML = GGShell.tabs({ root, active });
      else if (!document.querySelector(".gtabs")) {
        const t = document.createElement("nav");
        t.className = "gtabs"; t.setAttribute("aria-label", "Site");
        t.innerHTML = GGShell.tabs({ root, active });
        document.body.appendChild(t);
        document.body.classList.add("gg-tabs");
      }
    };
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount); else mount();
  }
  // Cmd/Ctrl+K opens the site-wide search from any page
  if (!window.__ggK) { window.__ggK = 1; document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && !e.altKey && !e.shiftKey && (e.key === "k" || e.key === "K") && GGShell.root != null) { e.preventDefault(); location.href = GGShell.root + "search/"; }
  }); }
})();

// ===================== icons =====================
const IC = {
  texts:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4.5h4v15H5zM9 4.5h4v15H9zM14.2 6.3l3.8-1 3.4 13.4-3.8 1z"/></svg>',
  read:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5.5c2.8-1 5.8-1 9 1v13c-3.2-2-6.2-2-9-1z"/><path d="M21 5.5c-2.8-1-5.8-1-9 1v13c3.2-2 6.2-2 9-1z"/></svg>',
  themes:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5 12 3.5l8 4-8 4z"/><path d="M4 12l8 4 8-4"/><path d="M4 16.5l8 4 8-4"/></svg>',
  index:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8.5" cy="8" r="3.2"/><path d="M2.8 19.5c.8-3.3 3-5 5.7-5s4.9 1.7 5.7 5"/><path d="M15.5 6.5h6M15.5 10.5h6M17.5 14.5h4"/></svg>',
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/></svg>',
  saved:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/></svg>',
  set:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2.2"/><circle cx="8" cy="17" r="2.2"/></svg>',
  fwd:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  share:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M5 13v5.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V13"/></svg>'
};

// ===================== interface text =====================
const UI = {
  en:{ app:"Upanishads", stories:"Stories", themes:"Themes", index:"People & ideas", indexShort:"Index", search:"Search", saved:"Saved", settings:"Display",
    sotd:"Story of the day", startHere:"Start here", startHereT:"New to the Upanishads? Five short stories, in an order that builds one idea at a time.", deeper:"Go deeper", deeperT:"Denser teachings and debates, for when the stories above feel familiar.", insight:"The insight", readStory:"Read the story", share:"Share", linkCopied:"Link copied", copyFail:"Copying is blocked here. Select the text instead.",
    browseTheme:"Browse by theme", allStories:"All stories", browseMore:"Other ways in", byUp:"By Upanishad", byUpT:"The nine texts these stories come from",
    byPerson:"By person", byPersonT:"Nachiketa, Maitreyi, Gargi, Yajnavalkya…", byIdea:"By idea", byIdeaT:"The self, truth, breath, Om…",
    min:n=>`${n} min read`, nStories:n=>n===1?"1 story":`${n} stories`, story:"Story", teaching:"Teaching",
    forWho:"Who this is for", legendOff:"To see which passages follow the Sanskrit closely, turn on \"Mark passages close to the text\" in Display.", legend:"Passages marked on the left follow the Sanskrit closely; the rest is connective narration.",
    sources:"The source verses", sourcesT:"The Sanskrit this story rests on, with fresh English and Hindi translations.",
    learning:"The learning", moreT:"More: source verses, where this comes from, echoes in other texts", toSrc:"Read the Sanskrit verses", carry:"Carry this with you", readings:"Readings differ",
    whereFrom:"Where this comes from", upanishad:"Upanishad", veda:"Veda", section:"Section", period:"Period", people:"People", ideas:"Ideas",
    edition:"Sanskrit text", checked:"Checked against", themesH:"Themes", related:"Related stories", sameIdea:"Echoes in other texts", sameNote:"Editorial links: our editors read these verses as expressing related ideas. Their philosophical contexts may differ.",
    gita:"Bhagavad Gita", ashtavakra:"Ashtavakra Gita", prev:"Previous story", next:"Next story", save:"Save", savedL:"Saved",
    searchPh:"Search Nachiketa, truth, salt, Om…", none:"No matches. Try a name, an idea, an image from a story, or a Sanskrit word.",
    savedEmpty:"Stories you save appear here. Tap Save on any story to keep it.", recent:"Recently read", noRecent:"Stories you open will be listed here.",
    back:"Back", done:"Done", sanskrit:"Sanskrit", iast:"Transliteration", second:"Second translation", marks:"Mark passages close to the text",
    size:"Text size", theme:"Theme", language:"Language", system:"System", light:"Light", dark:"Dark", proto:"Beta",
    texts:"The Upanishads", textsT:"The stories here come from nine of the principal Upanishads. Each is listed with the Veda it belongs to.",
    type:{person:"Person",idea:"Idea"}, theme1:"Theme", storiesIn:"Stories", allIn:n=>`All ${n} stories`,
    aboutPage:"About this project", about:"About this text",
    aboutT:"The Sanskrit comes from Sanskrit Wikisource (CC BY-SA 4.0), checked passage by passage against the GRETIL e-texts (Göttingen), which were used only for checking. The transliteration is generated from that Devanagari. The stories, translations and notes were written fresh for this project from the Sanskrit with AI assistance and reviewed for faithfulness; they are not taken from any published translation or retelling.",
    tagT:"Upanishads for all", tagLede:"For curious minds — read, explore, reflect. Short stories from India's oldest philosophy, retold from the Sanskrit.",
    tagHook:"A boy argues with Death. A woman turns down a fortune to ask what does not die. A proud son is asked one question he cannot answer. Each story says where it comes from, what it teaches and who it might help.",
    note:"The retellings are new and written to be easy to read. Suggestions and corrections are welcome.", aboutLink:"About this project →",
    suggest:'Spotted a mistake or have a better translation? <a href="https://github.com/gitagraph/gitagraph.github.io/issues" target="_blank" rel="noopener">Tell us on GitHub</a>.',
    howT:"How to use", whyT:"Why stories?",
    why:["<b>The Upanishads teach through people.</b> A student who is sent away, a king who is corrected, a wife who asks the hardest question. These scenes are the best way in.",
      "<b>Every story says where it comes from.</b> The Upanishad, its Veda, the exact section, and the Sanskrit it rests on, with fresh translations.",
      "<b>Every story says who it is for.</b> Facing a loss, doubting yourself, too proud to listen: pick the story that fits the day."],
    how:[["Read",["Open any story from the home page or a theme. The story comes first, then what it teaches. The source verses are under More, at the end.",
        "Passages with a line on the left follow the Sanskrit closely; tap the reference to see the verse. Unmarked passages are connective narration.",
        "Tap <b>हि / EN</b> at the top to switch language. <b>Display</b> sets text size, theme and what is shown."]],
      ["Find",["<b>Themes</b> groups the stories by what they are about: facing death, truth, the teacher and the seeker…",
        "<b>Index</b> lists every person and idea. <b>Search</b> finds a name, an image or a word in any story.",
        "Tap <b>Save</b> to keep a story; it appears under <b>Saved</b>."]]]},
  hi:{ app:"उपनिषद्", stories:"कथाएँ", themes:"विषय", index:"पात्र और विचार", indexShort:"सूची", search:"खोजें", saved:"सहेजे", settings:"प्रदर्शन",
    sotd:"आज की कथा", startHere:"यहाँ से शुरू करें", startHereT:"उपनिषदों में नए हैं? पाँच छोटी कथाएँ, ऐसे क्रम में जो एक-एक कदम एक विचार बनाती हैं।", deeper:"और गहराई में", deeperT:"गहरे उपदेश और शास्त्रार्थ, जब ऊपर की कथाएँ परिचित लगने लगें।", insight:"मूल बात", readStory:"कथा पढ़ें", share:"साझा करें", linkCopied:"लिंक कॉपी हो गया", copyFail:"यहाँ कॉपी नहीं हो सकता। पाठ चुनकर कॉपी करें।",
    browseTheme:"विषय के अनुसार देखें", allStories:"सभी कथाएँ", browseMore:"और तरीके", byUp:"उपनिषद् के अनुसार", byUpT:"वे नौ ग्रंथ जिनसे ये कथाएँ आती हैं",
    byPerson:"पात्र के अनुसार", byPersonT:"नचिकेता, मैत्रेयी, गार्गी, याज्ञवल्क्य…", byIdea:"विचार के अनुसार", byIdeaT:"आत्मा, सत्य, प्राण, ॐ…",
    min:n=>`${n} मिनट`, nStories:n=>`${n} कथाएँ`, story:"कथा", teaching:"उपदेश",
    forWho:"यह किसके लिए है", legendOff:"कौन-से अंश संस्कृत के करीब हैं, यह देखने के लिए प्रदर्शन में \"मूल के करीब वाले अंश चिह्नित करें\" चालू करें।", legend:"बाईं ओर रेखा वाले अंश संस्कृत के करीब हैं; बाकी जोड़ने वाला वर्णन है।",
    sources:"मूल मंत्र", sourcesT:"वह संस्कृत जिस पर यह कथा टिकी है, नए हिंदी और अंग्रेज़ी अनुवाद के साथ।",
    learning:"सीख", moreT:"और: मूल मंत्र, यह कहाँ से है, अन्य ग्रंथों में समान विचार", toSrc:"संस्कृत मंत्र पढ़ें", carry:"इसे साथ रखें", readings:"अलग-अलग व्याख्याएँ",
    whereFrom:"यह कहाँ से है", upanishad:"उपनिषद्", veda:"वेद", section:"खंड", period:"समय", people:"पात्र", ideas:"विचार",
    edition:"संस्कृत पाठ", checked:"मिलान", themesH:"विषय", related:"संबंधित कथाएँ", sameIdea:"अन्य ग्रंथों में समान विचार", sameNote:"संपादकीय संबंध: हमारे संपादकों की समझ में इन श्लोकों के विचार मिलते-जुलते हैं। इनके दार्शनिक संदर्भ अलग हो सकते हैं।",
    gita:"भगवद्गीता", ashtavakra:"अष्टावक्र गीता", prev:"पिछली कथा", next:"अगली कथा", save:"सहेजें", savedL:"सहेजा गया",
    searchPh:"खोजें: नचिकेता, सत्य, नमक, ॐ…", none:"कुछ नहीं मिला। कोई नाम, विचार, कथा का कोई दृश्य या संस्कृत शब्द आज़माएँ।",
    savedEmpty:"आप जो कथाएँ सहेजेंगे, वे यहाँ दिखेंगी। किसी भी कथा पर 'सहेजें' दबाएँ।", recent:"हाल में पढ़ी", noRecent:"आप जो कथाएँ खोलेंगे, वे यहाँ दिखेंगी।",
    back:"वापस", done:"ठीक है", sanskrit:"संस्कृत", iast:"लिप्यंतरण", second:"दूसरा अनुवाद", marks:"मूल के करीब वाले अंश चिह्नित करें",
    size:"अक्षर का आकार", theme:"थीम", language:"भाषा", system:"सिस्टम", light:"हल्की", dark:"गहरी", proto:"बीटा",
    texts:"उपनिषद्", textsT:"ये कथाएँ नौ प्रमुख उपनिषदों से हैं। हर उपनिषद् उस वेद के साथ दिया गया है जिससे वह जुड़ा है।",
    type:{person:"पात्र",idea:"विचार"}, theme1:"विषय", storiesIn:"कथाएँ", allIn:n=>`सभी ${n} कथाएँ`,
    aboutPage:"इस परियोजना के बारे में", about:"इस पाठ के बारे में",
    aboutT:"संस्कृत पाठ संस्कृत विकिस्रोत (CC BY-SA 4.0) से है, गॉटिंगेन के GRETIL पाठों से अंश-दर-अंश मिलाया गया (GRETIL का उपयोग केवल मिलान के लिए हुआ)। लिप्यंतरण इसी देवनागरी से बनाया गया है। कथाएँ, अनुवाद और टिप्पणियाँ इस परियोजना के लिए AI की सहायता से संस्कृत से नई लिखी गईं और सटीकता के लिए जाँची गईं; ये किसी प्रकाशित अनुवाद या पुनर्कथन से नहीं ली गईं।",
    tagT:"सबके लिए उपनिषद्", tagLede:"जिज्ञासु मन के लिए — पढ़ें, खोजें, मनन करें। भारत के सबसे पुराने दर्शन की छोटी कथाएँ, संस्कृत से नए सिरे से कही गईं।",
    tagHook:"एक बालक मृत्यु से बहस करता है। एक स्त्री धन ठुकराकर पूछती है कि क्या नहीं मरता। एक घमंडी बेटे से एक ऐसा प्रश्न पूछा जाता है जिसका उत्तर उसके पास नहीं। हर कथा बताती है कि वह कहाँ से है, क्या सिखाती है और किसके काम आ सकती है।",
    note:"पुनर्कथन नए हैं और सरल भाषा में लिखे गए हैं। सुझाव और सुधार का स्वागत है।", aboutLink:"इस परियोजना के बारे में →",
    suggest:'कोई त्रुटि दिखी या बेहतर अनुवाद सुझाना है? <a href="https://github.com/gitagraph/gitagraph.github.io/issues" target="_blank" rel="noopener">GitHub पर बताएँ</a>।',
    howT:"कैसे उपयोग करें", whyT:"कथाएँ ही क्यों?",
    why:["<b>उपनिषद् लोगों के माध्यम से सिखाते हैं।</b> एक शिष्य जिसे लौटा दिया जाता है, एक राजा जिसे टोका जाता है, एक पत्नी जो सबसे कठिन प्रश्न पूछती है। ये दृश्य सबसे अच्छा प्रवेश-द्वार हैं।",
      "<b>हर कथा बताती है कि वह कहाँ से है।</b> उपनिषद्, उसका वेद, ठीक-ठीक खंड, और वह संस्कृत जिस पर कथा टिकी है, नए अनुवाद के साथ।",
      "<b>हर कथा बताती है कि वह किसके लिए है।</b> कोई हानि, खुद पर संदेह, सुनने में घमंड: उस दिन के लिए उपयुक्त कथा चुनें।"],
    how:[["पढ़ें",["होम पेज या किसी विषय से कोई भी कथा खोलें। पहले कथा, फिर उसकी सीख। मूल मंत्र अंत में 'और' के भीतर हैं।",
        "बाईं ओर रेखा वाले अंश संस्कृत के करीब हैं; मंत्र देखने के लिए संदर्भ पर टैप करें। बिना रेखा वाले अंश जोड़ने वाला वर्णन हैं।",
        "ऊपर <b>हि / EN</b> से भाषा बदलें। <b>प्रदर्शन</b> में अक्षर का आकार, थीम और क्या दिखे, चुनें।"]],
      ["खोजें",["<b>विषय</b> में कथाएँ उनके विषय के अनुसार हैं: मृत्यु का सामना, सत्य, गुरु और जिज्ञासु…",
        "<b>सूची</b> में हर पात्र और विचार है। <b>खोजें</b> से किसी भी कथा में नाम, दृश्य या शब्द ढूँढें।",
        "<b>सहेजें</b> से कथा सहेजें; वह <b>सहेजे</b> में मिलेगी।"]]]}
};
const SITE = window.APP_SITE || "https://gitagraph.com/upanishads/";
const LIBROOT = SITE.replace(/upanishads\/$/, "");

// ===================== storage (best effort) =====================
const store = {
  get(k,d){ try{ const v = localStorage.getItem("upa-"+k); return v==null ? d : JSON.parse(v); }catch(e){ return d; } },
  set(k,v){ try{ localStorage.setItem("upa-"+k, JSON.stringify(v)); }catch(e){} }
};
let lang = store.get("lang", null);
// the language is one preference for the whole site ("gg-lang"); an older per-text choice seeds it once
try{ const g = localStorage.getItem("gg-lang"); if(g==="en" || g==="hi") lang = g; else if(lang==="en" || lang==="hi") localStorage.setItem("gg-lang", lang); }catch(e){}
if(lang!=="en" && lang!=="hi"){ try{ lang = localStorage.getItem("gita-lang") ? JSON.parse(localStorage.getItem("gita-lang")) : "en"; }catch(e){ lang = "en"; } if(lang!=="hi") lang = "en"; }
const prefs = Object.assign({sa:true, iast:true, other:false, marks:false, size:1, theme:"light"}, store.get("prefs2",{}));
// the theme is one preference for the whole site ("gg-theme"); an older per-text choice moves into it once
try{ const g = localStorage.getItem("gg-theme"); if(g) prefs.theme = g; else if(prefs.theme && prefs.theme !== "system") localStorage.setItem("gg-theme", prefs.theme); }catch(e){}
if(prefs.theme !== "dark") prefs.theme = "light";      // light unless the reader chose dark; the device's setting is not followed
const savedSet = new Set(store.get("saved",[]));
const readSet = new Set(store.get("read",[]));
let recent = store.get("recent",[]);

// ===================== data =====================
let START = [], S = [], SB = new Map(), TH = [], THB = new Map(), HB = new Map(), UP = [], UPB = new Map(), XG = {}, XA = {};
const u = () => UI[lang];
const isHi = () => lang==="hi";
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const L = (o, k) => o ? (isHi() ? (o[k+"_hi"] ?? o[k+"_en"]) : o[k+"_en"]) : "";
const hname = h => h ? (isHi() ? (h.label_hi || h.label) : h.label) : "";
const hdesc = h => h ? (isHi() ? h.desc_hi : h.desc_en) : "";
const words = s => (s.story_en||[]).reduce((n,p) => n + p.t.split(/\s+/).length, 0);

function prepare(d){
  UP = d.upanishads; UP.forEach(x => { x.ss = []; UPB.set(x.id, x); });
  TH = d.themes; TH.forEach(t => { t.ss = []; THB.set(t.id, t); });
  [...d.people, ...d.ideas].forEach(h => { h.ss = []; HB.set(h.id, h); });
  XG = d.gita || {}; XA = d.ashtavakra || {}; START = (d.start_here || []).filter(id => d.stories.some(s => s.id===id));
  S = d.stories;
  S.forEach((s,i) => {
    s.i = i; SB.set(s.id, s); s.mins = Math.max(2, Math.round(words(s)/200));
    UPB.get(s.up).ss.push(s);
    s.themes.forEach(t => THB.has(t) && THB.get(t).ss.push(s));
    [...s.people, ...s.ideas].forEach(t => HB.has(t) && HB.get(t).ss.push(s));
    s.s_txt = norm([s.title_en, s.title_hi, s.insight_en, s.insight_hi, s.hook_en, s.hook_hi, s.for_en, s.for_hi, ...s.story_en.map(p=>p.t), ...s.story_hi.map(p=>p.t),
      ...s.verses.map(v=>v.sa+" "+(v.iast||"")+" "+v.en+" "+v.hi)].join(" "));
  });
  HB.forEach(h => { h.s = norm([h.label, h.label_hi, h.skt, h.desc_en].join(" ")); });
}
function norm(s){
  return String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase()
    .replace(/sh/g,"s").replace(/ri/g,"r").replace(/aa/g,"a").replace(/ee/g,"i").replace(/oo/g,"u").replace(/w/g,"v").replace(/[^a-z0-9ऀ-ॿ ]/g," ");
}
const saLines = v => v.sa.split("\n").map(s=>s.trim()).filter(Boolean);
const trLines = v => (v.iast||"").split("\n").map(s=>s.trim()).filter(Boolean);

// ===================== shell =====================
const NAV = [["home","stories",IC.read],["themes","themes",IC.themes],["index","index",IC.index],["search","search",IC.search]];
function section(r){ return r.name==="themes"||r.name==="theme" ? "themes" : r.name==="texts"||r.name==="up" ? "texts" : r.name==="index"||r.name==="topic" ? "index" : r.name==="search" ? "search" : r.name==="saved" ? "saved" : "home"; }
function drawShell(route){
  const sec = section(route);
  const tab = ([t,k,ic]) => `<a href="#${t}" ${sec===t?'aria-current="page"':""}><span class="ico">${ic}</span>${esc(k==="index"?u().indexShort:u()[k])}</a>`;
  document.getElementById("rail").innerHTML = (BASE ? `<a class="brand" href="${BASE.replace(/[^/]+\/$/, "")}" aria-label="Gitagraph" title="Gitagraph" style="text-decoration:none;color:inherit">उ</a>` : `<div class="brand" aria-hidden="true">उ</div>`) + NAV.map(tab).join("") +
    `<div class="spacer"></div><button type="button" id="railset"><span class="ico">${IC.set}</span>${esc(u().settings)}</button>`;
  document.getElementById("tabs").innerHTML = NAV.map(tab).join("");
  // site shell: the same five places as every other page; this text's own sections sit in a row under the title
  if(window.GGShell){
    const R = BASE ? BASE.replace(/[^/]+\/$/, "") : "";
    document.getElementById("gbar").innerHTML = GGShell.brand(R, lang) + `<nav class="gnav" aria-label="Site">${GGShell.nav({root:R, lang, active:"library"})}</nav>`;
    document.getElementById("tabs").innerHTML = GGShell.tabs({root:R, lang, active:"library"});
    document.getElementById("gsm").innerHTML = GGShell.search({root:R, lang, icon:true});
    const tn = document.getElementById("tnav");
    tn.hidden = !["home","explore","index","search","saved","themes","texts"].includes(route.name);
    // the row under the title also offers the nine Upanishads themselves, right after Stories
    const TN = [NAV[0], ["texts","texts",IC.texts], ...NAV.slice(1)];
    tn.innerHTML = TN.map(([t,k,ic]) => `<a href="#${t}" ${sec===t?'aria-current="page"':""}>${ic}${esc(k==="index"?u().indexShort:k==="texts"&&lang!=="hi"?"Upanishads":u()[k])}</a>`).join("");
  }
  const cur = route.name==="story" ? route.s.id : "";
  document.getElementById("side").innerHTML = UP.filter(x=>x.ss.length).map(x => `<h2>${esc(L(x,"name"))}</h2><ol>` + x.ss.map(s =>
    `<li><a href="#s-${s.id}" ${cur===s.id?'aria-current="true"':""}><span class="n">${readSet.has(s.id)?"•":""}</span><span>${esc(L(s,"title"))}</span><span class="c"></span></a></li>`).join("") + `</ol>`).join("");
  document.getElementById("railset").onclick = openSettings;
  const back = document.getElementById("back");
  // on this text's own home the arrow leads to the Gitagraph home (the library), which the built site always has
  const atHome = route.name==="home" && !!BASE;
  back.hidden = atHome ? false : ["home","themes","index","search","saved"].includes(route.name);
  back.dataset.home = atHome ? "1" : "";
  back.innerHTML = IC.back; back.setAttribute("aria-label", atHome ? (isHi() ? "गीताग्राफ़ होम" : "Gitagraph home") : u().back);
  const fwd = document.getElementById("fwd");
  const nxt = route.name==="story" ? S[route.s.i+1] : null;
  fwd.hidden = true; fwd.innerHTML = IC.fwd;
  if(nxt){ fwd.href = link("s-"+nxt.id); fwd.setAttribute("aria-label", `${u().next}: ${L(nxt,"title")}`); fwd.title = `${u().next}: ${L(nxt,"title")}`; }
  document.getElementById("setbtn").innerHTML = IC.set;
  { const cb = document.getElementById("chbtn"), lb = u().stories; cb.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>' + `<span>${esc(lb)}</span>`; cb.setAttribute("aria-label", lb); toggleSide(false);
  }
  const st = document.getElementById("sharetop"); st.hidden = !["story","theme","up","topic"].includes(route.name); st.innerHTML = IC.share;
  st.setAttribute("aria-label", u().share); st.title = u().share; st.onclick = () => route.name==="story" ? share(route.s) : sharePage();
  const hb = document.getElementById("helpbtn"); hb.setAttribute("aria-label", u().howT); hb.title = u().howT;
  const lb = document.getElementById("langbtn"); lb.textContent = isHi() ? "EN" : "हि"; lb.setAttribute("aria-label", isHi() ? "Switch to English" : "हिन्दी में देखें");
}
document.getElementById("back").onclick = e => { if(e.currentTarget.dataset.home){ location.href = BASE.replace(/[^/]+\/$/, ""); return; }
  // Back goes up to the page this one was opened from (a question, a theme, the list). A page opened directly goes to the stories.
  if(pushed > 0 || fromSite) history.back(); else go("home"); };
document.getElementById("langbtn").onclick = () => setLang(isHi() ? "en" : "hi");
document.getElementById("setbtn").onclick = openSettings;
// the chapter list is a drawer: opened from the title bar, closed by choosing a chapter, the backdrop or Escape
function toggleSide(open){ const sd = document.getElementById("side"), cb = document.getElementById("chbtn"), was = sd.classList.contains("open");
  sd.classList.toggle("open", open); document.getElementById("sidescrim").hidden = !open; cb.setAttribute("aria-expanded", String(open));
  if(open){ const c = sd.querySelector("[aria-current=true]") || sd.querySelector("a"); if(c){ c.scrollIntoView({block:"center"}); c.focus({preventScroll:true}); } }
  else if(was && sd.contains(document.activeElement)) cb.focus(); }
document.getElementById("chbtn").onclick = () => toggleSide(!document.getElementById("side").classList.contains("open"));
document.getElementById("sidescrim").onclick = () => toggleSide(false);
document.getElementById("side").addEventListener("click", e => { if(e.target.closest("a")) toggleSide(false); });
document.addEventListener("keydown", e => { if(e.key === "Escape" && document.getElementById("side").classList.contains("open")){ toggleSide(false); document.getElementById("chbtn").focus(); } });
document.getElementById("helpbtn").onclick = () => sheet(`<h2>${esc(u().whyT)}</h2><div class="howbody"><ul>${u().why.map(i=>`<li>${i}</li>`).join("")}</ul></div><h2 style="margin-top:18px">${esc(u().howT)}</h2>${howBody()}<div class="row"><span></span><button class="btn primary" data-close>${esc(u().done)}</button></div>`);
window.addEventListener("scroll", () => document.getElementById("top").classList.toggle("scrolled", window.scrollY > 4), {passive:true});
const howBody = () => `<div class="howbody">${u().how.map(([h,items]) => `<h3>${esc(h)}</h3><ul>${items.map(i=>`<li>${i}</li>`).join("")}</ul>`).join("")}</div>`;

function setLang(l){ lang = l; store.set("lang", l); try{ localStorage.setItem("gg-lang", l); }catch(e){} document.documentElement.lang = l; render(true); }
function applyPrefs(boot){
  document.documentElement.style.setProperty("--scale", prefs.size);
  document.documentElement.setAttribute("data-theme", prefs.theme);
  try{ localStorage.setItem("gg-theme", prefs.theme); }catch(e){}
  // a text size or Sanskrit choice made here is also kept site-wide, for the pages outside the readers (reading paths and the like)
  if(!boot) try{ localStorage.setItem("gg-size", String(prefs.size)); localStorage.setItem("gg-sa", prefs.sa ? "1" : "0"); }catch(e){}
  store.set("prefs2", prefs);
}

// ===================== router =====================
// Tokens: home, themes, index, texts, search, saved, about, s-<story>, th-<theme>, u-<upanishad>, t-<person or idea>
function parse(h){
  h = (h||"").replace(/^#/,"") || "home";
  let m;
  if((m = /^s-([a-z0-9-]+)$/.exec(h)) && SB.has(m[1])) return {name:"story", s:SB.get(m[1])};
  if((m = /^th-([a-z0-9-]+)$/.exec(h)) && THB.has(m[1])) return {name:"theme", t:THB.get(m[1])};
  if((m = /^u-([a-z0-9-]+)$/.exec(h)) && UPB.has(m[1])) return {name:"up", x:UPB.get(m[1])};
  if((m = /^t-([a-z0-9-]+)$/.exec(h)) && HB.has(m[1])) return {name:"topic", h:HB.get(m[1])};
  if(["themes","index","texts","search","saved","about"].includes(h)) return {name:h};
  return {name:"home"};
}
const BASE = window.APP_BASE || "";
const VER = window.APP_VER ? "?v=" + window.APP_VER : "";
const PATHS = {home:"", themes:"themes/", index:"people-and-ideas/", texts:"texts/", search:"search/", saved:"saved/", about:"about/"};
function pathOf(t){
  let m;
  if(t in PATHS) return BASE + PATHS[t];
  if((m = /^s-(.+)$/.exec(t))) return `${BASE}story/${m[1]}/`;
  if((m = /^th-(.+)$/.exec(t))) return `${BASE}theme/${m[1]}/`;
  if((m = /^u-(.+)$/.exec(t))) return `${BASE}upanishad/${m[1]}/`;
  if((m = /^t-(.+)$/.exec(t))) return `${BASE}topic/${m[1]}/`;
  return BASE;
}
function tokenOf(path){
  let p = path.startsWith(BASE) ? path.slice(BASE.length) : "", m;
  p = p.replace(/index\.html$/,"").replace(/\/+$/,"");
  if((m = /^story\/([a-z0-9-]+)$/.exec(p))) return `s-${m[1]}`;
  if((m = /^theme\/([a-z0-9-]+)$/.exec(p))) return `th-${m[1]}`;
  if((m = /^upanishad\/([a-z0-9-]+)$/.exec(p))) return `u-${m[1]}`;
  if((m = /^topic\/([a-z0-9-]+)$/.exec(p))) return `t-${m[1]}`;
  const hit = Object.entries(PATHS).find(([k,v]) => v && v.replace(/\/$/,"")===p);
  return hit ? hit[0] : "home";
}
const link = t => BASE ? pathOf(t) : "#" + t;
const curToken = () => BASE ? tokenOf(location.pathname) : (location.hash.slice(1).split("~")[0] || "home");
let current = null;
function go(t, rep){
  if(curToken()===t){ render(); return; }
  if(BASE){ saveScroll();
    // stepping from one passage to another replaces the page in the history, so one Back returns to the list it was opened from
    const step = rep || (isItem(curToken()) && isItem(t));
    if(step) history.replaceState(null, "", pathOf(t)); else { history.pushState(null, "", pathOf(t)); pushed++; }
    render(); } else location.hash = t;
}
const isItem = t => /^s-/.test(t);
let pushed = 0;
const fromSite = (() => { try{ return !!document.referrer && new URL(document.referrer).origin === location.origin; }catch(e){ return false; } })();
// Back and Forward return to where the reader was on that page, not to its top. The position of each page is kept for
// this tab (sessionStorage), saved on leaving it, and put back after the page is drawn again.
let restoreY = null;
function scrollMap(){ try{ return JSON.parse(sessionStorage.getItem("gg-scroll") || "{}"); }catch(e){ return {}; } }
function saveScroll(){ try{ const m = scrollMap(); delete m[location.pathname]; m[location.pathname] = Math.round(window.scrollY);
  const ks = Object.keys(m); if(ks.length > 80) delete m[ks[0]]; sessionStorage.setItem("gg-scroll", JSON.stringify(m)); }catch(e){} }
try{ history.scrollRestoration = "manual"; }catch(e){}
addEventListener("pagehide", saveScroll);
try{ const nv = performance.getEntriesByType("navigation")[0]; if(nv && nv.type === "back_forward"){ const y = scrollMap()[location.pathname]; if(y) restoreY = y; } }catch(e){}
if(BASE){
  window.addEventListener("popstate", () => { restoreY = scrollMap()[location.pathname] || 0; render(); });
  const fix = n => { const f = a => { const h = a.getAttribute("href").slice(1); if(!h.startsWith("v-")) a.setAttribute("href", pathOf(h)); };
    if(n.matches && n.matches('a[href^="#"]')) f(n); if(n.querySelectorAll) n.querySelectorAll('a[href^="#"]').forEach(f); };
  new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if(n.nodeType===1) fix(n); }))).observe(document.body, {childList:true, subtree:true});
  fix(document.body);
  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a[href]");
    if(!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    const url = new URL(a.getAttribute("href"), location.href);
    if(url.origin !== location.origin || !url.pathname.startsWith(BASE) || /\.[a-z]+$/.test(url.pathname) || url.hash) return;
    e.preventDefault(); go(tokenOf(url.pathname), a.dataset.replace !== undefined);
  });
} else window.addEventListener("hashchange", () => { if(!location.hash.startsWith("#v-")) render(); });
// in-page jumps to a source verse ("#v-<ref>") never change the route
document.addEventListener("click", e => {
  const a = e.target.closest && e.target.closest('a[href^="#v-"]');
  if(!a) return; e.preventDefault();
  const el = document.getElementById(a.getAttribute("href").slice(1));
  const d = el && el.closest("details"); if(d) d.open = true;    // the source verses sit inside "More", closed by default
  if(el){ el.scrollIntoView({behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block:"start"}); el.classList.add("hit"); el.focus({preventScroll:true}); }
});

function render(keepScroll){
  if(!S.length) return;
  const route = parse(curToken()), key = curToken();
  const same = current && current.key===key, firstRender = !current;
  const run = () => {
    current = route; route.key = key; drawShell(route);
    const view = document.getElementById("view"), ttl = document.getElementById("ttl");
    let t = u().app;
    if(route.name==="home"){ view.innerHTML = page(homeView(), ""); }
    else if(route.name==="story"){ t = L(route.s,"title"); view.innerHTML = page(storyView(route.s), ""); markRead(route.s); wireStory(route.s); }
    else if(route.name==="theme"){ t = L(route.t,"label"); view.innerHTML = page(themeView(route.t), themesCtx()); }
    else if(route.name==="themes"){ t = u().themes; view.innerHTML = page(themesView(), aboutCtx()); }
    else if(route.name==="up"){ t = L(route.x,"name"); view.innerHTML = page(upView(route.x), textsCtx()); }
    else if(route.name==="texts"){ t = u().texts; view.innerHTML = page(textsView(), aboutCtx()); }
    else if(route.name==="topic"){ t = hname(route.h); view.innerHTML = page(topicView(route.h), aboutCtx()); }
    else if(route.name==="index"){ t = u().index; view.innerHTML = page(indexView(), aboutCtx()); }
    else if(route.name==="search"){ t = u().search; view.innerHTML = page(searchView(), aboutCtx()); wireSearch(); }
    else if(route.name==="saved"){ t = u().saved; view.innerHTML = page(savedView(), aboutCtx()); }
    else if(route.name==="about"){ t = u().aboutPage; view.innerHTML = page(aboutView(), aboutCtx()); }
    ttl.textContent = t;
    wireCommon();
    if(!(BASE && firstRender)) document.title = route.name==="home" ? (isHi() ? "उपनिषद् की कथाएँ · गीताग्राफ़" : "Upanishad stories · Gitagraph") : `${t} · ${isHi() ? "उपनिषद्" : "Upanishads"}`;
    if(restoreY != null){ const y = restoreY; restoreY = null; window.scrollTo(0, y); requestAnimationFrame(() => window.scrollTo(0, y)); setTimeout(() => { if(Math.abs(window.scrollY - y) > 4) window.scrollTo(0, y); }, 250); }
    else if(!(keepScroll || same)) window.scrollTo(0,0);
  };
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const swiped = window.__ggSwipe && Date.now() - window.__ggSwipe < 500;   // a swipe brings its own slide (shared/shell.js): no cross-fade on top of it
  if(document.startViewTransition && !reduce && !same && current && !swiped) document.startViewTransition(run); else run();
}
const page = (main, ctx) => `<div class="page"><div class="content">${main}</div><aside class="ctx">${ctx}</aside></div>`;

// ===================== components =====================
const kindTag = s => `<span class="kind">${esc(s.kind==="teaching" ? u().teaching : u().story)}</span>`;
function storyCard(s, opts={}){
  const x = UPB.get(s.up);
  return `<li><a class="scard" href="#s-${s.id}"><span class="lab">${esc(L(x,"name"))} · ${esc(s.ref)}${savedSet.has(s.id)?`<span class="mk">${IC.saved}</span>`:""}</span>
    <span class="nm">${opts.n ? `<span class="stepn">${opts.n}</span>` : ""}${esc(L(s,"title"))}</span>${opts.plain ? "" : `<p class="hk" lang="${lang}">${esc(opts.insight ? L(s,"insight") : L(s,"hook"))}</p>`}
    ${opts.noFor ? "" : `<span class="for" lang="${lang}">${esc(L(s,"for"))}</span>`}</a></li>`;
}
const storyGrid = (list, opts={}) => `<ul class="sgrid${opts.cls?" "+opts.cls:""}">${list.map((s,i) => storyCard(s, Object.assign({}, opts, opts.numbered ? {n:i+1} : {}))).join("")}</ul>`;
const chip = (href, label, k, cls) => `<a class="chip" href="${href}">${cls?`<i class="dot ${cls}"></i>`:""}${esc(label)}${k!=null?`<span class="k">${k}</span>`:""}</a>`;
const themeChips = list => `<div class="chips themechips">${list.map(t => chip(`#th-${t.id}`, L(t,"label"), t.ss.length, "d-theme")).join("")}</div>`;
function aboutCtx(){
  return `<h3>${esc(u().about)}</h3><p class="about">${esc(u().aboutT)}</p>`;
}
function themesCtx(){ return `<h3>${esc(u().themes)}</h3><div class="box">${TH.map(t => `<a class="crow" href="#th-${t.id}"><i class="dot d-theme"></i><span class="nm">${esc(L(t,"label"))}</span><span class="ct">${t.ss.length}</span></a>`).join("")}</div>${aboutCtx()}`; }
function textsCtx(){ return `<h3>${esc(u().byUp)}</h3><div class="box">${UP.map(x => `<a class="crow" href="#u-${x.id}"><i class="dot d-up"></i><span class="nm">${esc(L(x,"name"))}</span><span class="ct">${x.ss.length}</span><span class="mt">${esc(L(x,"veda"))}</span></a>`).join("")}</div>${aboutCtx()}`; }

// ===================== home =====================
// Story of the day: the same story for everyone on a given date in India (IST), stepping through
// the list in a fixed scrambled order so consecutive days come from different Upanishads.
function sotd(){
  const gcd = (a,b) => b ? gcd(b, a % b) : a;
  const step = [7,11,13,17,19,23].find(k => gcd(k, S.length)===1);
  const day = Math.floor((Date.now() + 5.5*3600e3) / 864e5);
  return S[(day * step) % S.length];
}
const storyUrl = s => BASE ? location.origin + pathOf("s-"+s.id) : `${SITE}story/${s.id}/`;
// "About this text" on the text's home, before the chapters: the same three parts as its card in the Library tray
const ABOUT3 = {"en": {"sum": "About this text", "rows": "<div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.5c2.8-1 5.4-1 8 .8v13c-2.6-1.8-5.2-1.8-8-.8z\"/><path d=\"M20 5.5c-2.8-1-5.4-1-8 .8v13c2.6-1.8 5.2-1.8 8-.8z\"/><\/svg><\/i><div><b>What it is<\/b><p>Teachings given as dialogues and stories. The name means “sitting near a teacher”.<\/p><\/div><\/div><div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9\"/><\/svg><\/i><div><b>When<\/b><p>The oldest of the three: late Vedic, taking shape from roughly 800 BCE.<\/p><\/div><\/div><div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/><\/svg><\/i><div><b>Why read it<\/b><p>This is where the questions behind later Indian thought first appear: what the self is, what lasts, what death is. The Gita and the Ashtavakra Gita both draw on them.<\/p><\/div><\/div>", "more": "How the three fit"}, "hi": {"sum": "इस ग्रंथ के बारे में", "rows": "<div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 5.5c2.8-1 5.4-1 8 .8v13c-2.6-1.8-5.2-1.8-8-.8z\"/><path d=\"M20 5.5c-2.8-1-5.4-1-8 .8v13c2.6-1.8 5.2-1.8 8-.8z\"/><\/svg><\/i><div><b>यह क्या है<\/b><p>संवादों और कथाओं के रूप में दी गई शिक्षाएँ। ‘उपनिषद्’ का अर्थ है ‘गुरु के पास बैठना’।<\/p><\/div><\/div><div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 3h10M7 21h10M8 3c0 5 8 5 8 9s-8 4-8 9M16 3c0 5-8 5-8 9s8 4 8 9\"/><\/svg><\/i><div><b>कब का<\/b><p>तीनों में सबसे पुराने: वैदिक काल के उत्तरार्ध के, लगभग ई.पू. 800 से आकार लेते हुए।<\/p><\/div><\/div><div class=\"a3\"><i><svg viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"8.5\"/><path d=\"m15.5 8.5-2 5-5 2 2-5z\"/><\/svg><\/i><div><b>क्यों पढ़ें<\/b><p>बाद की भारतीय सोच के मूल प्रश्न यहीं से उठते हैं: आत्मा क्या है, क्या टिकता है, मृत्यु क्या है। गीता और अष्टावक्र गीता दोनों इन पर टिकी हैं।<\/p><\/div><\/div>", "more": "तीनों ग्रंथ कैसे जुड़ते हैं"}};
function aboutBlock(open){
  const A = ABOUT3[isHi() ? "hi" : "en"], lib = (typeof BASE === "string" && BASE ? BASE.replace(/[^/]+\/$/, "") : "/") + "library/#three";
  return `<details class="about3"${open ? " open" : ""} lang="${lang}"><summary>${A.sum}</summary>${A.rows}<p class="a3more"><a href="${lib}">${A.more} →</a></p></details>`;
}
function homeView(){
  const core = S.filter(s=>s.tier!=="deeper"), deep = S.filter(s=>s.tier==="deeper");
  return `<header class="thead"><h1>${isHi() ? "उपनिषदों की कथाएँ" : "Stories from the Upanishads"}</h1><p class="desc" lang="${lang}">${esc(u().tagLede)}</p></header>
  ${aboutBlock(true)}
  <p class="xl" lang="${lang}"><a href="${(typeof BASE === "string" && BASE ? BASE.replace(/[^/]+\/$/, "") : "/")}samvad/">${isHi() ? "महाकाव्यों से और संवाद: संवाद →" : "More dialogues from the epics: Samvad →"}</a></p>
  ${START.length ? `<h2 class="sec">${esc(u().startHere)}</h2>${storyGrid(START.map(id=>SB.get(id)), {numbered:true, insight:true, noFor:true, cls:"path"})}` : ""}
  <h2 class="sec">${esc(u().themes)}</h2>${themeChips(TH.filter(t=>t.ss.length))}
  <h2 class="sec">${esc(u().allStories)}</h2>${storyGrid(core, {plain:true})}
  ${deep.length ? `<h2 class="sec">${esc(u().deeper)}</h2>${storyGrid(deep, {plain:true})}` : ""}`;
}
function homeCtx(){
  const ppl = [...HB.values()].filter(h=>h.type==="person"&&h.ss.length).sort((a,b)=>b.ss.length-a.ss.length).slice(0,7);
  return `<h3>${esc(u().themes)}</h3><div class="box">${TH.slice(0,8).map(t => `<a class="crow" href="#th-${t.id}"><i class="dot d-theme"></i><span class="nm">${esc(L(t,"label"))}</span><span class="ct">${t.ss.length}</span></a>`).join("")}</div>
    <h3>${esc(u().people)}</h3><div class="box">${ppl.map(h => `<a class="crow" href="#t-${h.id}"><i class="dot d-person"></i><span class="nm">${esc(hname(h))}</span><span class="ct">${h.ss.length}</span></a>`).join("")}</div>${aboutCtx()}`;
}
// Shared from Hindi, a link goes through its /hi/ page, whose preview card (WhatsApp and the like) is in Hindi; that page
// then opens the same address here in Hindi. Only addresses that have such a page are changed.
const hiShare = u => isHi() && /\/(?:(?:gita|ashtavakra)\/(?:chapter\/\d+\/verse\/\d+\/)?|upanishads\/(?:story\/[^\/]+\/)?)$/.test(u) ? u.replace(/^(https?:\/\/[^\/]+)\//, "$1/hi/") : u;
function share(s){
  const url = hiShare(storyUrl(s)), title = `${L(s,"title")} · ${isHi() ? "उपनिषद्" : "Upanishads"}`, text = `${L(s,"title")}: ${L(s,"hook")}`;
  const copy = () => { try{ navigator.clipboard.writeText(`${text}\n${url}`).then(()=>toast(u().linkCopied), ()=>toast(u().copyFail)); }catch(e){ toast(u().copyFail); } };
  if(navigator.share) navigator.share({title, text, url}).catch(err => { if(err && err.name !== "AbortError") copy(); }); else copy();
}
// themes, Upanishads, people and ideas: share this page, with its own description as the text
function sharePage(){
  const h1 = document.querySelector("#view h1"), d = document.querySelector("#view .thead .desc");
  const name = h1 ? h1.textContent.trim() : document.title;
  const url = hiShare(BASE ? location.origin + location.pathname : SITE), title = `${name} · ${isHi() ? "उपनिषद्" : "Upanishads"}`;
  const text = d ? `${name}: ${d.textContent.trim()}` : title;
  const copy = () => { try{ navigator.clipboard.writeText(`${text}\n${url}`).then(()=>toast(u().linkCopied), ()=>toast(u().copyFail)); }catch(e){ toast(u().copyFail); } };
  if(navigator.share) navigator.share({title, text, url}).catch(err => { if(err && err.name !== "AbortError") copy(); }); else copy();
}
function wireShare(){ document.querySelectorAll("[data-share],#sharebtn").forEach(b => b.onclick = () => share(SB.get(b.dataset.id))); }

// ===================== story =====================
const vid = ref => "v-" + ref.replace(/[^0-9a-z]+/gi, "-");
// On a page opened from a question, the next passage of that question and the way back (see shell.js).
const TROOT = BASE ? BASE.replace(/[^/]+\/$/, "") : "";
const trailBar = key => window.GGShell && BASE ? GGShell.trailBar(key, lang, TROOT) : "";
const trailNote = key => window.GGShell && BASE && GGShell.trailNote ? GGShell.trailNote(key, lang) : "";
const trailNext = key => window.GGShell && BASE && GGShell.trailNext ? GGShell.trailNext(key, lang, TROOT) : "";
// one step along the list this story was opened from (see shell.js); null when it was not opened from a question or a path
const trailStep = (st, dir) => window.GGShell && BASE ? GGShell.trailStep("upanishads/story/" + st.id + "/", dir, TROOT) : null;
function trailGo(ts){ if(!ts.href) return; if(ts.k) GGShell.trailSeen(ts.k);
  const path = new URL(ts.href, location.href).pathname; if(path.startsWith(BASE)) go(tokenOf(path), true); else location.replace(ts.href); }
function storyView(s){
  const x = UPB.get(s.up), refs = new Set(s.verses.map(v=>v.ref));
  // Reading aids, so the story is not one long run of prose:
  //  - the Sanskrit sits where the story uses it: each source verse opens under the first paragraph that retells it
  //    (a paragraph's ref is often a range, "1.1.20–22", and the verse one number inside it);
  //  - s.beats = [{before, en, hi}] puts a quiet sub-heading before a paragraph;
  //  - s.quote = {after, en, hi} sets the story's turning line apart after a paragraph;
  //  - a paragraph split for easier reading has "cont" on every piece but the last, which alone shows the reference.
  // The full list of source verses stays at the foot of the page.
  const list = isHi() ? s.story_hi : s.story_en;
  const key = r => String(r).split(".").map(n => parseFloat(n) || 0);
  const cmp = (a, b) => { for(let i = 0; i < Math.max(a.length, b.length); i++){ const d = (a[i]||0) - (b[i]||0); if(d) return d; } return 0; };
  const span = r => { const [a, b] = String(r).split(/[–-]/), A = key(a); if(!b) return [A, A];
    const bb = b.split("."); return [A, bb.length >= A.length ? key(b) : A.slice(0, A.length - bb.length).concat(key(b))]; };
  const at = {};       // paragraph index -> the verses that open under it
  s.verses.forEach(v => { const k = span(v.ref)[0];
    const i = list.findIndex(p => { if(p.src !== "text" || !p.ref) return false; const [A, B] = span(p.ref);
      return cmp(k, A) >= 0 && (cmp(k, B) <= 0 || B.every((n, j) => k[j] === n)); });
    if(i >= 0){ let j = i; while(list[j] && list[j].cont && list[j + 1]) j++;     // a split paragraph: after its last piece
      (at[j] = at[j] || []).push(v); } });
  const inSa = v => `<details class="insa"><summary><span>${isHi() ? "संस्कृत" : "Sanskrit"} · ${esc(L(x,"name"))} ${esc(v.ref)}</span></summary>
      <p class="vsa" lang="sa">${saLines(v).map(l=>`<span class="ln">${esc(l)}</span>`).join("")}</p>
      <p class="vtr ${isHi()?"hi":""}" lang="${lang}">${esc(isHi()?v.hi:v.en)}</p></details>`;
  const beats = {}; (s.beats || []).forEach(b => { beats[b.before] = b; });
  //  - s.scenes = [{after, alt_en, alt_hi, svg}] places a drawing after a paragraph (-1: before the first one)
  const sc = {}; (s.scenes || []).forEach(x => { (sc[x.after] = sc[x.after] || []).push(x); });
  const fig = i => (sc[i] || []).map(x => `<figure class="scene" role="img" aria-label="${esc(isHi() ? x.alt_hi : x.alt_en)}">${x.svg.replace("<svg ", '<svg aria-hidden="true" focusable="false" ')}</figure>`).join("");
  const paras = fig(-1) + list.map((p, i) => {
    // a paragraph whose Sanskrit opens right under it needs no reference link as well
    const r = p.src==="text" && p.ref && !p.cont && !(at[i] || []).length ? (refs.has(p.ref) ? `<a class="srcref" href="#${vid(p.ref)}">${esc(p.ref)}</a>` : `<span class="srcref">${esc(p.ref)}</span>`) : "";
    return (beats[i] ? `<h3 class="beat" lang="${lang}">${esc(isHi() ? beats[i].hi : beats[i].en)}</h3>` : "")
      + `<p class="${p.src==="text"?"text":"narr"}" lang="${lang}">${esc(p.t)}${r}</p>`
      + (at[i] || []).map(inSa).join("")
      + (s.quote && s.quote.after === i ? `<blockquote class="pull" lang="${lang}">${esc(isHi() ? s.quote.hi : s.quote.en)}</blockquote>` : "")
      + fig(i);
  }).join("");
  const next = S[s.i+1], tb = trailBar("upanishads/story/" + s.id + "/"), tn = trailNext("upanishads/story/" + s.id + "/");
  const hub = id => HB.get(id);
  const ppl = s.people.map(hub).filter(Boolean), ide = s.ideas.map(hub).filter(Boolean), ths = s.themes.map(t=>THB.get(t)).filter(Boolean);
  const take = isHi() ? s.takeaways_hi : s.takeaways_en;
  const xref = (list, src, name, path) => list.filter(r => src[r]).map(r => { const [c,v] = r.split(".");
    return `<a href="${LIBROOT}${path}/chapter/${c}/verse/${v}/"><span class="w">${esc(name)} ${esc(r)}</span><span class="t" lang="${lang}">${esc(isHi() ? src[r].hi : src[r].en)}</span></a>`; }).join("");
  const xr = xref(s.gita||[], XG, u().gita, "gita") + xref(s.ashtavakra||[], XA, u().ashtavakra, "ashtavakra");
  return `<article class="story">${trailNote("upanishads/story/" + s.id + "/")}
  <h1>${esc(L(s,"title"))}</h1>
  <p class="forline" lang="${lang}">${esc(L(s,"for"))}</p>
  ${L(s,"insight") ? `<p class="insight1" lang="${lang}">${esc(L(s,"insight"))}</p>` : ""}
  <div class="tale ${prefs.marks?"":"nomarks"}">${paras}</div>

  <h2 class="big">${esc(u().learning)}</h2>
  <div class="learn" lang="${lang}">${String(L(s,"learning")).split(/\n+/).map(p=>`<p>${esc(p)}</p>`).join("")}</div>
  ${take && take.length ? `<div class="carry"><p class="eyebrow">${esc(u().carry)}</p><ul lang="${lang}">${take.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>` : ""}
  ${tn}
  <div class="vactions"><button class="btn ${savedSet.has(s.id)?"on":""}" type="button" id="savebtn" aria-pressed="${savedSet.has(s.id)}">${IC.saved}<span>${esc(savedSet.has(s.id)?u().savedL:u().save)}</span></button>
    <button class="btn" type="button" id="shareend">${IC.share}<span>${esc(u().share)}</span></button></div>

  <details class="more" id="more"><summary>${esc(u().moreT)}</summary>
  <h2 class="sec" id="sources">${esc(u().sources)}</h2>
  <p class="srcnote" lang="${lang}">${esc(u().sourcesT)}</p>
  ${s.verses.map(v => `<section class="sv" id="${vid(v.ref)}" tabindex="-1"><div class="rf"><b>${esc(L(x,"name"))} ${esc(v.ref)}</b>${v.speaker && HB.has(v.speaker) ? `<span>${esc(hname(HB.get(v.speaker)))}</span>` : ""}</div>
    ${prefs.sa ? `<p class="vsa" lang="sa">${saLines(v).map(l=>`<span class="ln">${esc(l)}</span>`).join("")}</p>` : ""}
    ${prefs.iast && v.iast ? `<p class="viast" lang="sa-Latn">${trLines(v).map(l=>`<span class="ln">${esc(l)}</span>`).join("")}</p>` : ""}
    <p class="vtr ${isHi()?"hi":""}" lang="${lang}">${esc(isHi()?v.hi:v.en)}</p>
    ${prefs.other ? `<p class="vtr2 ${isHi()?"":"hi"}" lang="${isHi()?"en":"hi"}"><b>${isHi()?"EN":"हिन्दी"}</b>${esc(isHi()?v.en:v.hi)}</p>` : ""}</section>`).join("")}
  <h2 class="sec">${esc(u().whereFrom)}</h2>
  <dl class="prov">
    <dt>${esc(u().upanishad)}</dt><dd><a href="#u-${x.id}">${esc(L(x,"name"))}</a> <span class="skt muted">${esc(x.native)}</span></dd>
    <dt>${esc(u().veda)}</dt><dd>${esc(L(x,"veda"))}</dd>
    <dt>${esc(u().section)}</dt><dd>${esc(L(s,"section"))}</dd>
    <dt>${esc(u().period)}</dt><dd>${esc(L(x,"period"))}</dd>
    ${ppl.length ? `<dt>${esc(u().people)}</dt><dd>${ppl.map(h=>`<a href="#t-${h.id}">${esc(hname(h))}</a>`).join(", ")}</dd>` : ""}
    ${ide.length ? `<dt>${esc(u().ideas)}</dt><dd>${ide.map(h=>`<a href="#t-${h.id}">${esc(hname(h))}</a>`).join(", ")}</dd>` : ""}
    ${ths.length ? `<dt>${esc(u().themesH)}</dt><dd>${ths.map(t=>`<a href="#th-${t.id}">${esc(L(t,"label"))}</a>`).join(", ")}</dd>` : ""}
    <dt>${esc(u().edition)}</dt><dd><a href="${esc(s.source_url)}" target="_blank" rel="noopener">${isHi()?"संस्कृत विकिस्रोत":"Sanskrit Wikisource"}: ${esc(s.source_title)}</a> (CC BY-SA 4.0)</dd>
  </dl>
  ${s.readings && s.readings.length ? `<h2 class="sec">${esc(u().readings)}</h2><div class="readings" lang="${lang}">${s.readings.map(r=>`<p>${esc(isHi()?r.hi:r.en)}</p>`).join("")}</div>` : ""}
  ${xr ? `<h2 class="sec">${esc(u().sameIdea)}</h2><p class="srcnote" lang="${lang}">${esc(u().sameNote)}</p><div class="xref">${xr}</div>${BASE ? `<p><a class="tosrc" href="${BASE.replace(/[^/]+\/$/, "")}explore/?v=sutra#/u/story/${encodeURIComponent(s.id)}">${isHi() ? "सूत्र देखें" : "See connections"} →</a></p>` : ""}` : ""}
  <p class="legend2"><i></i>${esc(prefs.marks ? u().legend : u().legendOff)}</p>
  <p class="credits">${u().suggest}</p>
  </details>
  ${tb}${tb ? (next && !tn.includes(`upanishads/story/${next.id}/" data-trail`) ? `<p class="gt-seq"><a href="#s-${next.id}">${isHi() ? "या अगली कथा पढ़ें" : "Or read the next story"}: ${esc(L(next,"title"))} →</a></p>` : "")
    : (next ? `<nav class="snav one"><a class="nx" href="#s-${next.id}"><small>${esc(u().next)} →</small><b>${esc(L(next,"title"))}</b></a></nav>` : "")}
</article>`;
}
function storyCtx(s){
  const ths = s.themes.map(t=>THB.get(t)).filter(Boolean);
  const more = [...new Set(ths.flatMap(t=>t.ss))].filter(x=>x!==s).slice(0,6);
  return `<h3>${esc(u().themesH)}</h3><div class="box">${ths.map(t => `<a class="crow" href="#th-${t.id}"><i class="dot d-theme"></i><span class="nm">${esc(L(t,"label"))}</span><span class="ct">${t.ss.length}</span><span class="mt">${esc(L(t,"desc"))}</span></a>`).join("")}</div>
    ${more.length ? `<h3>${isHi()?"इन विषयों पर और":"More on these themes"}</h3><div class="box">${more.map(x => `<a class="crow" href="#s-${x.id}"><i class="dot d-story"></i><span class="nm">${esc(L(x,"title"))}</span><span class="mt">${esc(L(x,"for"))}</span></a>`).join("")}</div>` : ""}`;
}
function markRead(s){
  readSet.add(s.id); store.set("read",[...readSet]);
  recent = [s.id, ...recent.filter(r=>r!==s.id)].slice(0,30); store.set("recent",recent);
  if(window.GGShell && BASE && GGShell.lastSet) GGShell.lastSet({k:"upanishads/story/" + s.id + "/", en:s.title_en, hi:s.title_hi});   // the home page continues from here
}
function wireStory(s){
  const sb = document.getElementById("savebtn"), se = document.getElementById("shareend");
  if(se) se.onclick = () => share(s);
  if(sb) sb.onclick = () => {
    if(savedSet.has(s.id)) savedSet.delete(s.id); else savedSet.add(s.id);
    store.set("saved", [...savedSet]);
    const on = savedSet.has(s.id);
    sb.classList.toggle("on", on); sb.setAttribute("aria-pressed", on); sb.querySelector("span").textContent = on ? u().savedL : u().save;
    toast(on ? u().savedL : u().save);
  };
  // the source verses sit inside "More", closed by default; a jump to one opens it (the click handler above)
  // opened from a question or a path, a sideways swipe moves along that list, the page following the finger (shared/shell.js).
  // Read on its own, a story does not swipe: it is long, and a stray sideways drag should not turn the page.
  if(window.GGShell && GGShell.swipe) GGShell.swipe(document.querySelector("article.story"), dir => { const ts = trailStep(s, dir); return ts && ts.href ? () => trailGo(ts) : null; });
}

// ===================== themes, texts, topics =====================
function themesView(){
  return `<header class="thead"><h1>${esc(u().themes)}</h1><p class="desc" lang="${lang}">${isHi() ? "हर कथा किसी न किसी के काम आ सकती है। विषय चुनें, और उससे जुड़ी कथाएँ पढ़ें।" : "Every story can be relevant to someone. Pick what you are carrying, and read the stories about it."}</p></header>
  <ul class="ilist">${TH.map(t => `<li><a class="irow" href="#th-${t.id}"><i class="dot d-theme"></i><span class="nm">${esc(L(t,"label"))}</span><span class="ct"><b>${t.ss.length}</b></span><span class="mt" lang="${lang}">${esc(L(t,"desc"))}</span></a></li>`).join("")}</ul>`;
}
function themeView(t){
  return `<header class="thead"><span class="pill"><i class="dot d-theme"></i>${esc(u().theme1)}</span><h1>${esc(L(t,"label"))}</h1>
    <p class="desc" lang="${lang}">${esc(L(t,"desc"))}</p><p class="meta">${esc(u().nStories(t.ss.length))}</p></header>${storyGrid(t.ss)}`;
}
function textsView(){
  return `<header class="thead"><h1>${esc(u().texts)}</h1><p class="desc" lang="${lang}">${esc(u().textsT)}</p></header>
  <ul class="ilist">${UP.map(x => `<li><a class="uprow" href="#u-${x.id}"><span class="nm">${esc(L(x,"name"))}<span class="skt">${esc(x.native)}</span></span>
    <span class="ct"><b>${x.ss.length}</b>${esc(isHi()?"कथाएँ":"stories")}</span><span class="mt" lang="${lang}">${esc(L(x,"veda"))} · ${esc(L(x,"desc"))}</span></a></li>`).join("")}</ul>`;
}
const VEDA_PAGE = {isha:"yajurveda", brihadaranyaka:"yajurveda", katha:"yajurveda", taittiriya:"yajurveda", kena:"samaveda", chandogya:"samaveda", prashna:"atharvaveda", mundaka:"atharvaveda", mandukya:"atharvaveda"};   // each Upanishad's Veda page under /vedas/
function upView(x){
  return `<header class="thead"><span class="pill"><i class="dot d-up"></i>${esc(u().upanishad)}</span><h1>${esc(L(x,"name"))}</h1><p class="sk">${esc(x.native)}</p>
    <p class="meta">${VEDA_PAGE[x.id] ? `<a href="${(typeof BASE === "string" && BASE ? BASE.replace(/[^/]+\/$/, "") : "/")}${isHi() ? "hi/" : ""}vedas/${VEDA_PAGE[x.id]}/">${esc(L(x,"veda"))} →</a>` : esc(L(x,"veda"))}</p><p class="desc" lang="${lang}">${esc(L(x,"desc"))}</p><p class="desc muted" lang="${lang}" style="font-size:15px">${esc(L(x,"period"))}</p></header>
    <h2 class="sec">${esc(u().nStories(x.ss.length))}</h2>${storyGrid(x.ss)}`;
}
function topicView(h){
  return `<header class="thead"><span class="pill"><i class="dot d-${h.type}"></i>${esc(u().type[h.type])}</span><h1>${esc(hname(h))}</h1><p class="sk">${esc(h.skt||"")}</p>
    <p class="desc" lang="${lang}">${esc(hdesc(h))}</p><p class="meta">${esc(u().nStories(h.ss.length))}</p></header>${storyGrid(h.ss)}`;
}
function indexView(){
  const row = h => `<li><a class="irow" href="#t-${h.id}"><i class="dot d-${h.type}"></i><span class="nm">${esc(hname(h))}${h.skt?`<span class="skt">${esc(h.skt)}</span>`:""}</span><span class="ct"><b>${h.ss.length}</b></span><span class="mt" lang="${lang}">${esc(hdesc(h))}</span></a></li>`;
  const all = [...HB.values()].filter(h=>h.ss.length);
  const by = t => all.filter(h=>h.type===t).sort((a,b)=>b.ss.length-a.ss.length || hname(a).localeCompare(hname(b)));
  return `<h1 style="font-family:var(--f-read);font-weight:600">${esc(u().index)}</h1>
    <p class="muted"><a href="#texts" style="color:var(--accent);text-decoration:underline">${esc(u().byUp)} →</a></p>
    <h2 class="sec">${esc(u().people)}</h2><ul class="ilist">${by("person").map(row).join("")}</ul>
    <h2 class="sec">${esc(u().ideas)}</h2><ul class="ilist">${by("idea").map(row).join("")}</ul>`;
}

// ===================== search, saved, about =====================
let lastQ = "";
function searchView(){
  return `<h1 class="sr" style="position:absolute;left:-9999px">${esc(u().search)}</h1>
    <div class="sbox">${IC.search}<input id="q" type="search" placeholder="${esc(u().searchPh)}" value="${esc(lastQ)}" autocomplete="off" aria-label="${esc(u().search)}"></div><div id="res"></div>`;
}
function wireSearch(){
  const q = document.getElementById("q"), res = document.getElementById("res");
  const run = () => {
    lastQ = q.value; const n = norm(q.value).trim();
    if(n.length < 2){ res.innerHTML = ""; return; }
    const hs = [...HB.values()].filter(h => h.ss.length && h.s.includes(n)).slice(0,12);
    const ts = TH.filter(t => norm(t.label_en+" "+t.label_hi).includes(n));
    const ss = S.filter(s => s.s_txt.includes(n));
    res.innerHTML = (!hs.length && !ts.length && !ss.length) ? `<p class="empty">${esc(u().none)}</p>` :
      ((hs.length || ts.length) ? `<div class="chips" style="margin-top:14px">${ts.map(t=>chip(`#th-${t.id}`, L(t,"label"), t.ss.length, "d-theme")).join("")}${hs.map(h=>chip(`#t-${h.id}`, hname(h), h.ss.length, "d-"+h.type)).join("")}</div>` : "") +
      (ss.length ? `<h2 class="sec">${esc(u().stories)} · ${ss.length}</h2>${storyGrid(ss)}` : "");
  };
  q.oninput = run; run();
  if(matchMedia("(hover:hover)").matches) q.focus();
}
function savedView(){
  const sv = S.filter(s => savedSet.has(s.id)), rc = recent.map(id=>SB.get(id)).filter(Boolean).slice(0,8);
  return `<h1 style="font-family:var(--f-read);font-weight:600">${esc(u().saved)}</h1>
    ${sv.length ? storyGrid(sv) : `<p class="empty">${esc(u().savedEmpty)}</p>`}
    <h2 class="sec">${esc(u().recent)}</h2>${rc.length ? storyGrid(rc, {noFor:true}) : `<p class="empty">${esc(u().noRecent)}</p>`}`;
}
function aboutView(){
  return `<header class="thead"><h1>${esc(u().aboutPage)}</h1></header>
  <p class="desc" lang="${lang}" style="font-family:var(--f-read);line-height:1.7;max-width:62ch">${esc(u().tagLede)}</p>
  <h2 class="sec">${esc(u().about)}</h2><p style="line-height:1.7;max-width:62ch" lang="${lang}">${esc(u().aboutT)}</p>
  <p style="line-height:1.7;max-width:62ch" lang="${lang}">${isHi()
    ? "हर कथा में बाईं ओर रेखा वाले अंश संस्कृत के करीब हैं और उनके साथ मंत्र-संदर्भ दिया गया है; बाकी अंश केवल जोड़ने वाला वर्णन है, जो दृश्य या पात्रों का परिचय देता है। जहाँ अद्वैत, विशिष्टाद्वैत, द्वैत या आधुनिक विद्वान किसी अंश को अलग पढ़ते हैं, वहाँ यह बताया गया है। तिथियाँ अनुमानित हैं; विद्वानों में इन पर मतभेद है।"
    : "In every story, passages with a line on the left follow the Sanskrit closely and carry their reference; the rest is connective narration that sets a scene or introduces someone. Where Advaita, Vishishtadvaita, Dvaita or modern scholars read a passage differently, the story says so. Dates are approximate and scholars disagree about them."}</p>
  <p style="line-height:1.7;max-width:62ch"><i>${esc(u().note)}</i> ${u().suggest}</p>
  <p style="line-height:1.7"><a href="${LIBROOT}how-its-made/" style="color:var(--accent);text-decoration:underline">${isHi()?"यह साइट कैसे बनी →":"How this site is made →"}</a></p>`;
}

// ===================== sheets, toast, settings =====================
function wireCommon(){}
let toastT = 0;
function toast(msg){
  let t = document.querySelector(".toast"); if(!t){ t = document.createElement("div"); t.className = "toast"; t.setAttribute("role","status"); document.body.appendChild(t); }
  t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(()=>{ t.hidden = true; }, 1600);
}
function sheet(html){
  const layer = document.getElementById("layer");
  layer.innerHTML = `<div class="scrim" id="scrim"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`;
  const close = () => { layer.innerHTML = ""; document.removeEventListener("keydown", onKey); };
  const onKey = e => { if(e.key==="Escape") close(); };
  document.addEventListener("keydown", onKey);
  document.getElementById("scrim").onclick = e => { if(e.target.id==="scrim" || e.target.closest("a") || e.target.closest("[data-close]")) close(); };
  const first = layer.querySelector("button, a"); if(first) first.focus({preventScroll:true});
  return layer;
}
function openSettings(){
  const sw = (k,l) => `<div class="row"><span class="lbl">${esc(l)}</span><button class="switch" role="switch" aria-checked="${prefs[k]}" data-sw="${k}" aria-label="${esc(l)}"></button></div>`;
  const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v,l]) => `<button data-${k}="${v}" aria-pressed="${String(prefs[k])===String(v)}">${esc(l)}</button>`).join("")}</div>`;
  const layer = sheet(`<h2>${esc(u().settings)}</h2>
    <div class="row"><span class="lbl">${esc(u().language)}</span><div class="seg" role="group"><button data-lg="en" aria-pressed="${!isHi()}">English</button><button data-lg="hi" aria-pressed="${isHi()}" lang="hi">हिन्दी</button></div></div>
    ${sw("sa", u().sanskrit)}${sw("iast", u().iast)}${sw("other", u().second)}${sw("marks", u().marks)}
    <div class="row"><span class="lbl">${esc(u().size)}</span>${seg("size", [[0.9,"A−"],[1,"A"],[1.12,"A+"],[1.25,"A++"]])}</div>
    <div class="row"><span class="lbl">${esc(u().theme)}</span>${seg("theme", [["light",u().light],["dark",u().dark]])}</div>
    <div class="row"><button class="btn helprow" type="button" onclick="document.getElementById('helpbtn').click()">${esc(u().howT)}</button><span></span><button class="btn primary" data-close>${esc(u().done)}</button></div>`);
  layer.querySelectorAll("[data-sw]").forEach(b => b.onclick = () => { const k = b.dataset.sw; prefs[k] = !prefs[k]; b.setAttribute("aria-checked", prefs[k]); applyPrefs(); render(true); });
  layer.querySelectorAll("[data-size]").forEach(b => b.onclick = () => { prefs.size = +b.dataset.size; layer.querySelectorAll("[data-size]").forEach(x=>x.setAttribute("aria-pressed", x===b)); applyPrefs(); });
  layer.querySelectorAll("[data-theme]").forEach(b => b.onclick = () => { prefs.theme = b.dataset.theme; layer.querySelectorAll("[data-theme]").forEach(x=>x.setAttribute("aria-pressed", x===b)); applyPrefs(); });
  layer.querySelectorAll("[data-lg]").forEach(b => b.onclick = () => { document.getElementById("layer").innerHTML = ""; setLang(b.dataset.lg); openSettings(); });
}
// keyboard: / search, ←/→ stories, s save
document.addEventListener("keydown", e => {
  if(e.target.closest && e.target.closest("input,textarea") || e.metaKey || e.ctrlKey || e.altKey || document.querySelector(".scrim")) return;
  if(e.key==="/"){ e.preventDefault(); go("search"); }
  else if(current && current.name==="story" && (e.key==="ArrowRight" || e.key==="ArrowLeft")){ const ts = trailStep(current.s, e.key==="ArrowRight" ? 1 : -1);
    if(ts) trailGo(ts); else { const w = S[current.s.i + (e.key==="ArrowRight"?1:-1)]; if(w) go("s-"+w.id); } }
  else if(current && current.name==="story" && e.key==="s"){ const b = document.getElementById("savebtn"); if(b) b.click(); }
});

// ===================== boot =====================
document.documentElement.lang = lang;
applyPrefs(true);
(window.UPA_DATA ? Promise.resolve(window.UPA_DATA) : fetch(BASE + "data.json" + VER).then(r => { if(!r.ok) throw 0; return r.json(); }))
  .then(d => { prepare(d); render(); })
  .catch(() => { document.getElementById("view").innerHTML = `<p class="loading">The stories did not load. Reload the page to try again.</p>`; });
