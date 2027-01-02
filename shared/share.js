// One Share button for every page that does not already have its own (2 Jan 2027).
// Loaded by shared/shell.js, shared/library.js, patrika/patrika.js and panchatantra/app.js, and by a script tag on the Puranas pages.
// Two places (2 Jan 2027, Harsh: an icon alone is not clear to everyone): a button with words at the end of the page, and one in the
// header beside the language button, which wears that header's own style and shows the word Share where there is room for it.
// Phones open their share sheet; a computer without one copies the link and says so. Search and Saved have nothing to share.
(function () {
  if (window.__ggShare) return; window.__ggShare = 1;
  var d = document, html = d.documentElement;
  var HAS = '[data-share],#pshare,#sharebtn,#shareend,#sharetop:not([hidden])';
  var hi = function () { return html.lang === 'hi'; };
  var skip = function () { return /^\/(hi\/)?((gita|ashtavakra|upanishads)\/)?(search|saved)\//.test(location.pathname); };
  var ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4M6 11.5v7.5h12v-7.5"/></svg>';

  function address() {
    var reader = d.getElementById('view'), here = location.origin + location.pathname;
    if (reader && /gitagraph\.com$/.test(location.hostname)) return here;            // the readers change pages without reloading
    var day = d.body.hasAttribute('data-front') && d.querySelector('a[data-f=href]');   // Patrika's front page changes every day: share that day's read
    if (day) return 'https://gitagraph.com' + new URL(day.href).pathname;
    var l = d.querySelector('link[rel=alternate][hreflang=' + (hi() ? 'hi' : 'en') + ']') || d.querySelector('link[rel=canonical]');
    return l ? l.href : here;
  }
  function title() {
    var h = d.querySelector('main h1, #view h1, h1'), t = (h && h.innerText || '').replace(/\s+/g, ' ').trim();
    if (!t || t.length > 90) t = d.title.split(/ [|·] /)[0];
    return t + ' · ' + (hi() ? 'गीताग्राफ़' : 'Gitagraph');
  }
  function say(b, text) {
    var s = d.createElement('div'), r = b.getBoundingClientRect(); s.setAttribute('role', 'status'); s.textContent = text;
    s.style.cssText = 'position:fixed;z-index:99;right:' + Math.max(8, innerWidth - r.right) + 'px;top:' + (r.bottom + 8) + 'px;max-width:calc(100vw - 16px);overflow-wrap:anywhere;padding:9px 14px;border-radius:10px;background:#252921;color:#fff;font:500 14px/1.4 system-ui,sans-serif;box-shadow:0 4px 16px rgba(0,0,0,.25)';
    d.body.appendChild(s); setTimeout(function () { s.remove(); }, 2400);
  }
  function share(b) {
    var t = title(), url = address(), cap = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Share;
    function copy() {
      var ok = function () { say(b, hi() ? 'लिंक कॉपी हो गया' : 'Link copied'); }, no = function () { say(b, url); };
      try { navigator.clipboard.writeText(url).then(ok, no); } catch (e) { no(); }
    }
    if (cap) cap.share({ title: t, text: t, url: url }).catch(function () {});
    else if (navigator.share) navigator.share({ title: t, text: t, url: url }).catch(function (e) { if (!e || e.name !== 'AbortError') copy(); });
    else copy();
  }
  function make(cls) {
    var b = d.createElement('button'); b.type = 'button'; b.id = 'ggshare'; b.className = cls; b.innerHTML = ICON + '<span class="ggw"></span>';
    var label = function () { var t = hi() ? 'साझा करें' : 'Share'; b.setAttribute('aria-label', t); b.title = t; b.lastChild.textContent = t; };
    label(); new MutationObserver(label).observe(html, { attributes: true, attributeFilter: ['lang'] });
    b.onclick = function () { share(b); };
    return b;
  }
  // the button at the end: what it names depends on the page
  function words() {
    var p = location.pathname.replace(/^\/hi(?=\/)/, ''), k =
      /^\/(hi\/)?(index\.html)?$/.test(p) ? ['Gitagraph', 'गीताग्राफ़'] : /^\/festivals\/$/.test(p) ? ['this calendar', 'यह कैलेंडर'] : /^\/festivals\//.test(p) ? ['this festival', 'यह त्योहार'] :
      /^\/patrika\/(?!words)/.test(p) ? ['this edition', 'यह अंक'] : /^\/puranas\/.*\/katha\/[^/]+\//.test(p) ? ['this story', 'यह कथा'] :
      /^\/puranas\/.*\/\d+\/$/.test(p) ? ['this chapter', 'यह अध्याय'] : ['this page', 'यह पन्ना'];
    return hi() ? k[1] + ' साझा करें' : 'Share ' + k[0];
  }
  function atEnd() {
    var m = d.querySelector('main'); if (!m || /^\/explore\//.test(location.pathname)) return;
    var w = d.createElement('div'), b = d.createElement('button'); w.className = 'ggend'; b.type = 'button'; b.innerHTML = ICON + '<span></span>';
    var label = function () { b.lastChild.textContent = words(); };
    label(); new MutationObserver(label).observe(html, { attributes: true, attributeFilter: ['lang'] });
    b.onclick = function () { share(b); }; w.appendChild(b);
    var from = d.querySelector('header.top button:not(#ggshare)') || d.body; b.style.fontFamily = getComputedStyle(from).fontFamily;      // the font of the page's own buttons
    var at = m.querySelector('.endnote > a');                                          // Patrika: under "you have reached the end"
    if (!at) at = [].filter.call(m.children, function (c) { return c.matches('.vd-end,nav.pager,footer,p.foot,.sm-sv-foot'); })[0];
    if (at) at.before(w); else m.appendChild(w);
  }
  function style() {
    var s = d.createElement('style');
    s.textContent = '.ggend{display:flex;justify-content:center;margin:36px 0 28px}' +
      '.ggend button{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:10px 26px;border:1.5px solid currentColor;border-radius:999px;background:transparent;color:inherit;font-weight:600;font-size:17px;line-height:1.3;cursor:pointer}' +
      '.ggend svg{width:22px;height:22px;flex:none}#ggshare .ggw{display:none}' +
      '@media(min-width:760px){#ggshare .ggw{display:inline;font-size:14.5px;line-height:1}#ggshare:not([hidden]){display:inline-flex;align-items:center;justify-content:center;gap:7px;width:auto;padding-left:14px;padding-right:14px}}' +
      '@media print{.ggend,#ggshare{display:none}}';
    d.head.appendChild(s);
  }
  function go() {
    var at, b; style();
    if ((at = d.querySelector('#top #langbtn'))) {                                    // the Gita, Ashtavakra and Upanishad readers
      b = make('ibtn'); at.before(b);
      var see = function () { var v = skip() || !!d.querySelector(HAS); if (b.hidden !== v) b.hidden = v; };
      see(); new MutationObserver(see).observe(d.getElementById('view') || d.body, { childList: true, subtree: true });
      return;
    }
    if (skip() || d.querySelector(HAS)) return;
    atEnd();
    if ((at = d.querySelector('header.top #lang.langpill'))) at.before(make('langpill themebtn'));          // the shared site header
    else if ((at = d.querySelector('.utility .tools #type'))) { b = make('type-button'); b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;min-width:32px;min-height:32px;font-family:' + getComputedStyle(d.body).fontFamily; at.before(b); }   // Patrika
    else if ((at = d.querySelector('header.top .ctrl'))) at.prepend(make(''));                              // the Puranas
    else if ((at = d.querySelector('header > .sp + #lang.btn'))) { at.before(make('btn')); }                 // the Puranas' sacred map
    else if ((at = d.querySelector('header.top .tools'))) at.prepend(make('pill icon'));                    // the Panchatantra
  }
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', go); else go();
})();
