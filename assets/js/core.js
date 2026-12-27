/* ==========================================================================
   Core: language, icons, logo, catalogue model, prices, cart, reviews,
   shared layout (header, menus, search, cart panel, quick-add sheet, footer)
   ========================================================================== */
(() => {
  'use strict';
  const L = window.LSK;
  const S = L.store;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  root.classList.add('js');
  if (reduceMotion) root.classList.add('reduce');

  /* ---------------- Language ---------------- */
  const LANG_KEY = 'lsk.lang';
  let lang = 'en';
  try { lang = localStorage.getItem(LANG_KEY) === 'te' ? 'te' : 'en'; } catch (e) { /* private mode */ }
  const quietVT = (vt) => { if (!vt) return vt; ['ready', 'finished', 'updateCallbackDone'].forEach((k) => { if (vt[k] && vt[k].catch) vt[k].catch(() => {}); }); return vt; };
  const qsLang = new URLSearchParams(location.search).get('lang');
  if (qsLang === 'te' || qsLang === 'en') lang = qsLang;
  root.lang = lang;

  function t(key, vars) {
    let s = L.i18n[lang] && L.i18n[lang][key];
    if (s == null) s = L.i18n.en[key];
    if (s == null) { console.warn('[i18n] missing key:', key); s = key; }
    if (vars) s = s.replace(/\{(\w+)\}/g, (_, k) => (vars[k] != null ? vars[k] : ''));
    return s;
  }
  const tx = (o) => (o ? (o[lang] || o.en || '') : '');
  const other = (o) => (o ? (lang === 'te' ? o.en : o.te) : '');
  const money = (n) => '₹' + Math.round(Number(n)).toLocaleString('en-IN');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const round3 = (n) => Math.round(n * 1000) / 1000;

  /* ---------------- Icons ---------------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/>',
    cart: '<path d="M2.5 3.5h2.6l2.3 11.1a2 2 0 0 0 2 1.6h8.1a2 2 0 0 0 1.9-1.5L21 7.2H6"/><circle cx="10" cy="20" r="1.6"/><circle cx="17.2" cy="20" r="1.6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowUR: '<path d="M7 17 17 7M8 7h9v9"/>',
    chev: '<path d="m6 9 6 6 6-6"/>',
    chevR: '<path d="m9 6 6 6-6 6"/>',
    phone: '<path d="M5.2 3.5h3.2l1.8 4.6-2.3 1.4a11.5 11.5 0 0 0 6.6 6.6l1.4-2.3 4.6 1.8v3.2a1.7 1.7 0 0 1-1.8 1.7C10.4 20 4 13.6 3.5 5.3a1.7 1.7 0 0 1 1.7-1.8Z"/>',
    whatsapp: '<path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35m-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.37l-.36-.22-3.74.99 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89a11.82 11.82 0 0 0-3.48-8.41Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="m4 7.5 8 5.5 8-5.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/>',
    bike: '<circle cx="5.5" cy="17.5" r="2.6"/><circle cx="18.5" cy="17.5" r="2.6"/><path d="M8.1 17.5h7.8M18.5 17.5 15.2 9.5H13M15.2 9.5h2.8"/><path d="M3 13.5h7.5l2.3 4"/><rect x="3" y="8.5" width="6" height="5" rx="1"/>',
    scale: '<path d="M12 4.5V20M8 20h8M5 7.5h14"/><path d="M5 7.5 2.5 13a2.6 2.6 0 0 0 5 0L5 7.5ZM19 7.5 16.5 13a2.6 2.6 0 0 0 5 0L19 7.5Z"/><circle cx="12" cy="3.6" r="1.1"/>',
    leaf: '<path d="M5 19.5c0-8.5 5.3-14.3 15-15.5-.8 10-6.8 15.5-15 15.5Z"/><path d="M5 19.5 13.5 11"/>',
    shield: '<path d="M12 3 5 6v5.2c0 4.4 3 8.2 7 9.8 4-1.6 7-5.4 7-9.8V6l-7-3Z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.2a4.6 4.6 0 0 0 7 0M9 9.6h.01M15 9.6h.01"/>',
    rupee: '<path d="M7 4h10M7 8.2h10M10 4c3.6 0 5 1.9 5 4.2S13.6 12.4 10 12.4H7l7.5 7.6"/>',
    returns: '<path d="M4 10h11a5 5 0 0 1 0 10H9"/><path d="m8 6-4 4 4 4"/>',
    card: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3 10h18M7 15h3"/>',
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
    store: '<path d="M4.5 9h15l-1.2-4.5H5.7L4.5 9Z"/><path d="M5.5 9v11h13V9"/><path d="M4.5 9a2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0 2.5 2.5 0 0 0 5 0"/><path d="M10 20v-5h4v5"/>',
    hotel: '<path d="M4 20V7l8-3.5L20 7v13"/><path d="M9.5 20v-4h5v4M8.5 10h.01M12 10h.01M15.5 10h.01M8.5 13.2h.01M12 13.2h.01M15.5 13.2h.01M2.5 20h19"/>',
    hall: '<path d="M2.5 9.5 12 4l9.5 5.5"/><path d="M5 9.5V20M19 9.5V20M9.5 20v-5.5h5V20M2.5 20h19"/><path d="M5 11.5c2.2 1.5 4.6 2.3 7 2.3s4.8-.8 7-2.3"/>',
    family: '<circle cx="8" cy="7" r="2.6"/><circle cx="16.5" cy="8.2" r="2.1"/><path d="M3.5 20v-3.3A3.7 3.7 0 0 1 7.2 13h1.6a3.7 3.7 0 0 1 3.7 3.7V20M13.5 20v-2.6a3 3 0 0 1 3-3h0a3 3 0 0 1 3 3V20"/>',
    chat: '<path d="M4 5.5h16v10.5H9.5L4 20.5v-15Z"/><path d="M8 9.5h8M8 12.5h5"/>',
    tap: '<path d="M9 11.5V5.8a1.6 1.6 0 0 1 3.2 0V10m0-.8a1.6 1.6 0 0 1 3.2 0V11m0-.6a1.6 1.6 0 0 1 3.2 0v4A5.7 5.7 0 0 1 12.9 20h-1.1a5.6 5.6 0 0 1-4.6-2.4L4.9 14a1.6 1.6 0 0 1 2.7-1.8L9 14.4"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    sack: '<path d="M8.2 3h7.6l-1.6 3.6H9.8L8.2 3Z"/><path d="M9.8 6.6C6.4 9 4.5 12.4 4.5 15.8A5.2 5.2 0 0 0 9.7 21h4.6a5.2 5.2 0 0 0 5.2-5.2c0-3.4-1.9-6.8-5.3-9.2"/><path d="M9 14.5h6"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    wheat: '<path d="M12 21V8.5"/><path d="M12 8.5c-1.9-1-2.9-2.9-2.9-5 1.9 1 2.9 2.9 2.9 5ZM12 8.5c1.9-1 2.9-2.9 2.9-5-1.9 1-2.9 2.9-2.9 5ZM12 13.2c-2.4-.5-3.9-2.2-4.4-4.4 2.4.5 3.9 2.2 4.4 4.4ZM12 13.2c2.4-.5 3.9-2.2 4.4-4.4-2.4.5-3.9 2.2-4.4 4.4ZM12 17.9c-2.4-.5-3.9-2.2-4.4-4.4 2.4.5 3.9 2.2 4.4 4.4ZM12 17.9c2.4-.5 3.9-2.2 4.4-4.4-2.4.5-3.9 2.2-4.4 4.4Z"/>',
    chilli: '<path d="M4.6 19.4c5.8.6 11.6-3.5 13.3-10 .3-1.3-1.1-2.2-2.2-1.4-2.6 3.9-6.6 7.4-10.6 8.4-1.4.3-1.6 2.8-.5 3Z"/><path d="M17.2 8.3c.2-1.8 1.4-3 3.1-3.5M15.4 8.6c.8-.8 2.2-.9 3-.2"/>',
    carrot: '<path d="M14.8 9.2c-2-2-5-1.4-6.2.9L3.6 19.3c-.4.7.4 1.5 1.1 1.1l9.2-5c2.3-1.2 2.9-4.2.9-6.2Z"/><path d="M14.8 9.2c.4-2.6 2.2-4.5 5-4.7-.2 2.8-2.1 4.6-4.7 5M14.6 8.6c-.4-2.1.3-4 1.9-5.4M9 13l1.6 1.6M7 16.4l1.2 1.2"/>',
    cup: '<path d="M4.5 9h11v4.5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9Z"/><path d="M15.5 10.5h1.6a2.4 2.4 0 0 1 0 4.8h-1.8M8.5 3.5c-.8 1 .8 2-.1 3.2M12 3.5c-.8 1 .8 2-.1 3.2M3.5 21h13"/>',
    jar: '<path d="M7 7.5h10v11a2.5 2.5 0 0 1-2.5 2.5h-5A2.5 2.5 0 0 1 7 18.5v-11Z"/><path d="M6.5 3.5h11v4h-11zM9.5 12h5v4.5h-5z"/>',
    bucket: '<path d="M4.5 8.5h15l-1.7 11a2 2 0 0 1-2 1.7H8.2a2 2 0 0 1-2-1.7l-1.7-11Z"/><path d="M6.5 8.5a5.5 5.5 0 0 1 11 0M4 8.5h16"/>',
    care: '<path d="M9 9h6v10.5a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 19.5V9Z"/><path d="M12 9V5.5h3.5M10 5.5h2M9 13h6"/>',
    star: '<path d="M12 3.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.6 9.7l5.8-.8L12 3.6Z"/>',
    filter: '<path d="M4 7h9M18 7h2M4 17h4M13 17h7"/><circle cx="15.5" cy="7" r="2.2"/><circle cx="10.5" cy="17" r="2.2"/>',
    sort: '<path d="M7 4v16M3.5 16.5 7 20l3.5-3.5M17 20V4M13.5 7.5 17 4l3.5 3.5"/>',
    tag: '<path d="M3.5 12.2V4.5a1 1 0 0 1 1-1h7.7l8.3 8.3a1.5 1.5 0 0 1 0 2.1l-6.5 6.5a1.5 1.5 0 0 1-2.1 0l-8.4-8.2Z"/><circle cx="8" cy="8" r="1.4"/>',
    box: '<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5v-9Z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9"/>',
    headset: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13.5" width="4" height="6" rx="1.6"/><rect x="17" y="13.5" width="4" height="6" rx="1.6"/><path d="M19 19.5c0 1.2-1.8 2-4.5 2H13"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    pen: '<path d="M4 20h4L19 9l-4-4L4 16v4Z"/><path d="m13.5 6.5 4 4"/>',
    namaste: '<path d="M12 21V10.5c0-1.7-.6-3.3-1.7-4.6L8.6 4"/><path d="M12 21V10.5c0-1.7.6-3.3 1.7-4.6L15.4 4"/><path d="M8.6 4 6.4 10 4 13.6V21h8M15.4 4l2.2 6 2.4 3.6V21h-8"/>',
    download: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
    external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
    sparkle: '<path d="M12 3.5 13.8 10 20.5 12l-6.7 2L12 20.5 10.2 14 3.5 12l6.7-2L12 3.5Z"/>',
    truck: '<path d="M3 6.5h11v9H3zM14 9.5h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>'
  };
  function icon(name, cls) {
    const d = ICONS[name];
    if (!d) return '';
    const fill = name === 'whatsapp';
    return `<svg class="i${fill ? ' i-fill' : ''}${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
  }
  function hydrateIcons(rootEl) {
    const scope = rootEl || document;
    $$('[data-icon]', scope).forEach((el) => {
      if (el.dataset.iconDone) return;
      el.insertAdjacentHTML('afterbegin', icon(el.dataset.icon, el.dataset.iconClass));
      el.dataset.iconDone = '1';
    });
    $$('[data-mark]', scope).forEach((el) => { if (!el.firstElementChild) el.innerHTML = markSVG(el.dataset.mark || 'light'); });
    $$('[data-kolam]', scope).forEach((el) => { if (!el.firstElementChild) el.innerHTML = kolamSVG(el.dataset.kolam); });
  }
  // Phone, email, map and WhatsApp links all come from LSK.store
  function hydrateLinks() {
    $$('[data-tel]').forEach((a) => { a.href = `tel:+${S.phoneIntl}`; });
    $$('[data-mail]').forEach((a) => { a.href = `mailto:${S.email}`; });
    $$('[data-maps]').forEach((a) => { a.href = S.maps; a.target = '_blank'; a.rel = 'noopener'; });
    $$('[data-wa-hello]').forEach((a) => { a.href = waHello(); a.target = '_blank'; a.rel = 'noopener'; });
    $$('[data-wa-order]').forEach((a) => { a.href = waOrderURL(t('wa.greeting') + '\n'); a.target = '_blank'; a.rel = 'noopener'; });
  }

  /* ---------------- Logo (lotus of grains on a bowl) ---------------- */
  const P1 = 'M0 0C8.2-7.6 7.4-21.2 0-30.5C-7.4-21.2-8.2-7.6 0 0Z';
  const P2 = 'M0 0C6.9-6.2 6.2-17.2 0-24.6C-6.2-17.2-6.9-6.2 0 0Z';
  const P3 = 'M0 0C5.7-4.6 5.1-12.8 0-18.4C-5.1-12.8-5.7-4.6 0 0Z';
  const MARK_THEMES = {
    light: { outer: '#7DB35F', inner: '#2E7D32', center: '#F9A825', bowl: '#3E2723', gap: '#FFF8E7' },
    dark: { outer: '#8CC46C', inner: '#3E9B43', center: '#F9A825', bowl: '#FFF8E7', gap: '#231511' },
    green: { outer: '#B9DB9C', inner: '#FFF8E7', center: '#F9A825', bowl: '#FFF8E7', gap: '#2E7D32' }
  };
  function markSVG(theme, cls) {
    const c = MARK_THEMES[theme || 'light'] || theme;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="${cls || 'mark-svg'}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">` +
      `<g transform="translate(32 46.5)" stroke="${c.gap}" stroke-width="1.7" stroke-linejoin="round">` +
      `<path transform="rotate(-62)" d="${P3}" fill="${c.outer}"/><path transform="rotate(62)" d="${P3}" fill="${c.outer}"/>` +
      `<path transform="rotate(-31)" d="${P2}" fill="${c.inner}"/><path transform="rotate(31)" d="${P2}" fill="${c.inner}"/>` +
      `<path d="${P1}" fill="${c.center}"/></g>` +
      `<path d="M12.5 48H51.5C50.6 55.6 42.6 61 32 61S13.4 55.6 12.5 48Z" fill="${c.bowl}"/></svg>`;
  }
  function logoLockup(theme) {
    return `<span class="logo-lockup">${markSVG(theme)}<span class="name">${esc(tx(S.short))}<small>${lang === 'te' ? 'కిరాణా & జనరల్ స్టోర్స్' : 'Kirana &amp; General Stores'}</small></span></span>`;
  }
  function kolamSVG(cls) {
    let s = `<svg class="${cls || ''}" viewBox="-100 -100 200 200" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
    for (let i = 0; i < 8; i++) s += `<path transform="rotate(${i * 45})" d="M0-14C17-31 15-58 0-80C-15-58-17-31 0-14Z"/>`;
    for (let i = 0; i < 8; i++) s += `<path transform="rotate(${i * 45 + 22.5})" d="M0-30C9-40 9-53 0-62C-9-53-9-40 0-30Z"/>`;
    s += '<circle class="ring" r="88"/><circle r="9"/><circle r="3" fill="currentColor"/>';
    for (let i = 0; i < 24; i++) {
      const a = (i * 15 * Math.PI) / 180;
      s += `<circle cx="${(95 * Math.sin(a)).toFixed(2)}" cy="${(-95 * Math.cos(a)).toFixed(2)}" r="2.2" fill="currentColor" stroke="none"/>`;
    }
    for (let i = 0; i < 8; i++) {
      const a = ((i * 45 + 22.5) * Math.PI) / 180;
      s += `<circle cx="${(72 * Math.sin(a)).toFixed(2)}" cy="${(-72 * Math.cos(a)).toFixed(2)}" r="2.6" fill="currentColor" stroke="none"/>`;
    }
    return s + '</svg>';
  }

  /* ---------------- Catalogue model ---------------- */
  const CATS = [];
  const SUBS = [];
  const PRODUCTS = [];
  const byId = {}, catById = {}, subById = {};
  const daysAgo = (d) => (Date.now() - new Date(d + 'T00:00:00').getTime()) / 864e5;
  (L.catalogue || []).forEach((c) => {
    const cat = {
      id: c.id, icon: c.icon || 'grid', img: c.img || '', raw: c,
      name: { en: c.name, te: c.te || c.name }, short: { en: c.short || c.name, te: c.shortTe || c.te || c.name },
      blurb: { en: c.blurb || '', te: c.blurbTe || c.blurb || '' }, subs: [], items: []
    };
    CATS.push(cat); catById[cat.id] = cat;
    c.subs.forEach((s) => {
      const sub = { id: s.id, cat, name: { en: s.name, te: s.te || s.name }, short: { en: s.short || s.name, te: s.te || s.name }, items: [] };
      cat.subs.push(sub); SUBS.push(sub); subById[sub.id] = sub;
      s.items.forEach((it) => {
        const sell = it.sell || s.sell || 'pc';
        const brands = Object.keys(it.brands || {}).map((name) => {
          const v = it.brands[name];
          const sizes = v && typeof v === 'object' ? Object.keys(v).map((k) => ({ key: k, price: +v[k] })) : null;
          return { name, price: sizes ? null : +v, sizes };
        });
        if (!brands.length) return;
        const p = {
          id: it.id, cat, sub, idx: PRODUCTS.length, sell, raw: it,
          name: { en: it.name, te: it.te || it.name }, kw: it.kw || '',
          qty: (it.qty || s.qty || (sell === 'pc' ? [1, 2, 5, 10] : [0.25, 0.5, 1, 2])).slice(),
          step: it.step || (it.sell && it.sell !== s.sell ? (sell === 'pc' ? 1 : 0.25) : (s.step || (sell === 'pc' ? 1 : 0.25))),
          pack: it.pack || (it.sell && it.sell !== s.sell ? '' : s.pack) || '',
          brands, types: (it.types || []).map((x) => ({ en: x[0], te: x[1] || x[0] })),
          bulk: !!it.bulk, added: it.added || L.catalogueDate || '2026-01-01', photos: it.photos || {}
        };
        p.isNew = !!it.added && daysAgo(it.added) <= 45;
        PRODUCTS.push(p); byId[p.id] = p; sub.items.push(p); cat.items.push(p);
      });
    });
  });

  /* ---------------- Prices and amounts ---------------- */
  const brandOf = (p, name) => p.brands.find((b) => b.name === name) || p.brands[0];
  const sizeOf = (b, key) => (b.sizes ? (b.sizes.find((x) => x.key === key) || b.sizes[0]) : null);
  function unitPrice(p, bName, sKey) { const b = brandOf(p, bName); const sz = sizeOf(b, sKey); return sz ? sz.price : b.price; }
  function lineTotal(p, bName, sKey, q) { return Math.round(unitPrice(p, bName, sKey) * q); }
  function priceList(p) { const out = []; p.brands.forEach((b) => { if (b.sizes) b.sizes.forEach((s) => out.push(s.price)); else out.push(b.price); }); return out; }
  const minPrice = (p) => Math.min(...priceList(p));
  const maxPrice = (p) => Math.max(...priceList(p));
  const brandName = (b) => (lang === 'te' && L.brandTe && L.brandTe[b] ? L.brandTe[b] : b);
  const perUnit = (p) => (p.sell === 'kg' ? t('u.perkg') : p.sell === 'L' ? t('u.perL') : '');
  const fmtNum = (n) => String(round3(n)).replace(/\.0+$/, '');
  function qtyLabel(p, q) {
    if (p.sell === 'kg') return q < 1 ? `${Math.round(q * 1000)} ${t('u.g')}` : `${fmtNum(q)} ${t('u.kg')}`;
    if (p.sell === 'L') return q < 1 ? `${Math.round(q * 1000)} ${t('u.ml')}` : `${fmtNum(q)} ${t('u.L')}`;
    return String(q);
  }
  function packLabel(p, bName, sKey) { const b = brandOf(p, bName); const sz = sizeOf(b, sKey); return sz ? sz.key : p.pack; }
  // "2 kg × ₹130/kg" or "3 × ₹40"
  function calcText(p, bName, sKey, q) {
    const u = unitPrice(p, bName, sKey);
    return p.sell === 'pc' ? `${q} × ${money(u)}` : `${qtyLabel(p, q)} × ${money(u)}${perUnit(p)}`;
  }
  function defaultQty(p) { if (p.qty.includes(1)) return 1; return p.qty[Math.min(1, p.qty.length - 1)]; }
  const maxQty = (p) => (p.sell === 'pc' ? 99 : 100);
  const minQty = (p) => (p.sell === 'pc' ? 1 : p.step);

  /* ---------------- Photos ---------------- */
  const PH_ITEMS = new Set((L.photos && L.photos.items) || []);
  const PH_SUBS = new Set((L.photos && L.photos.subs) || []);
  function photoBase(p, bName) {
    if (bName && p.photos && p.photos[bName]) return `brands/${p.photos[bName]}`;
    if (PH_ITEMS.has(p.id)) return `items/${p.id}`;
    if (PH_SUBS.has(p.sub.id)) return `subs/${p.sub.id}`;
    return p.cat.img;
  }
  const hasOwnPhoto = (p) => PH_ITEMS.has(p.id);
  const subPhoto = (sub) => (PH_SUBS.has(sub.id) ? `subs/${sub.id}` : sub.cat.img);
  const imgUrl = (base, sm) => `assets/img/${base}${sm ? '-sm' : ''}.webp`;
  function photoTag(base, o) {
    const opt = o || {};
    const sizes = opt.sizes || '(max-width: 760px) 50vw, (max-width: 1180px) 33vw, 25vw';
    return `<img src="${imgUrl(base, true)}" srcset="${imgUrl(base, true)} 400w, ${imgUrl(base)} 800w" sizes="${sizes}" alt="${esc(opt.alt || '')}"${opt.cls ? ` class="${opt.cls}"` : ''} loading="${opt.eager ? 'eager' : 'lazy'}" decoding="async">`;
  }

  /* ---------------- Storage helpers ---------------- */
  const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* ignore */ } };

  /* ---------------- Reviews ---------------- */
  const REV_KEY = 'lsk.reviews.v1';
  function reviewsFor(id) {
    const shop = ((L.reviews && L.reviews[id]) || []).map((r) => Object.assign({}, r));
    const mine = ((read(REV_KEY, {})[id]) || []).map((r) => Object.assign({ mine: true }, r));
    return shop.concat(mine).filter((r) => r && r.stars >= 1 && r.stars <= 5).sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (b.ts || 0) - (a.ts || 0));
  }
  function ratingOf(id) {
    const rs = reviewsFor(id);
    if (!rs.length) return { avg: 0, n: 0 };
    return { avg: Math.round((rs.reduce((a, r) => a + +r.stars, 0) / rs.length) * 10) / 10, n: rs.length };
  }
  function addReview(id, r) {
    const all = read(REV_KEY, {});
    (all[id] = all[id] || []).push(r);
    write(REV_KEY, all);
    window.dispatchEvent(new CustomEvent('reviews:change', { detail: { id } }));
  }
  function removeReview(id, ts) {
    const all = read(REV_KEY, {});
    all[id] = (all[id] || []).filter((r) => r.ts !== ts);
    write(REV_KEY, all);
    window.dispatchEvent(new CustomEvent('reviews:change', { detail: { id } }));
  }
  function starsHTML(v, cls) {
    let s = `<span class="stars${cls ? ' ' + cls : ''}" aria-hidden="true">`;
    for (let i = 1; i <= 5; i++) s += `<span class="st${v >= i - 0.25 ? ' on' : v >= i - 0.75 ? ' half' : ''}">${icon('star')}</span>`;
    return s + '</span>';
  }

  /* ---------------- Cart ---------------- */
  const CART_KEY = 'lsk.cart.v2';
  const SHIP_KEY = 'lsk.ship';
  const CUST_KEY = 'lsk.customer';
  const keyOf = (id, b, s, ty) => [id, b, s || '', ty || ''].join('|');
  function validLine(it) {
    const p = byId[it.id]; if (!p || !(it.q > 0)) return false;
    const b = p.brands.find((x) => x.name === it.b); if (!b) return false;
    if (b.sizes && !b.sizes.some((x) => x.key === it.s)) return false;
    return true;
  }
  const cart = {
    items: read(CART_KEY, []).filter(validLine),
    save(detail) { write(CART_KEY, this.items); window.dispatchEvent(new CustomEvent('cart:change', { detail: detail || {} })); },
    find(key) { return this.items.find((it) => keyOf(it.id, it.b, it.s, it.t) === key); },
    add(id, b, s, ty, q) {
      const p = byId[id]; if (!p) return;
      const brand = brandOf(p, b); const sz = sizeOf(brand, s);
      const line = { id, b: brand.name, s: sz ? sz.key : '', t: ty || '', q: round3(q) };
      const key = keyOf(line.id, line.b, line.s, line.t);
      const it = this.find(key);
      if (it) it.q = Math.min(maxQty(p), round3(it.q + line.q)); else this.items.push(line);
      this.save({ type: 'add', key });
    },
    set(key, q) {
      const it = this.find(key); if (!it) return;
      const p = byId[it.id];
      if (q < minQty(p) - 1e-9) this.items = this.items.filter((x) => x !== it); else it.q = Math.min(maxQty(p), round3(q));
      this.save({ type: 'set', key });
    },
    step(key, dir) { const it = this.find(key); if (!it) return; this.set(key, round3(it.q + dir * byId[it.id].step)); },
    remove(key) { this.items = this.items.filter((it) => keyOf(it.id, it.b, it.s, it.t) !== key); this.save({ type: 'remove', key }); },
    clear() { this.items = []; this.save({ type: 'clear' }); },
    count() { return this.items.length; },
    has(id) { return this.items.some((it) => it.id === id); },
    lines() {
      return this.items.map((it) => {
        const p = byId[it.id];
        return { key: keyOf(it.id, it.b, it.s, it.t), p, b: it.b, s: it.s, t: it.t, q: it.q, unit: unitPrice(p, it.b, it.s), total: lineTotal(p, it.b, it.s, it.q) };
      });
    },
    subtotal() { return this.lines().reduce((a, l) => a + l.total, 0); }
  };
  window.addEventListener('storage', (e) => {
    if (e.key === CART_KEY) { cart.items = read(CART_KEY, []).filter(validLine); window.dispatchEvent(new CustomEvent('cart:change', { detail: { type: 'sync' } })); }
    if (e.key === REV_KEY) window.dispatchEvent(new CustomEvent('reviews:change', { detail: {} }));
  });
  let ship = read(SHIP_KEY, 'home') === 'pickup' ? 'pickup' : 'home';
  let customer = Object.assign({ name: '', address: '', note: '' }, read(CUST_KEY, {}));
  let orderSent = false;
  function deliveryFee(sub) { if (ship === 'pickup' || !sub) return 0; return sub >= S.freeDeliveryFrom ? 0 : S.deliveryFee; }

  /* ---------------- WhatsApp ---------------- */
  const waLink = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
  const waURL = (text) => waLink(S.phoneIntl, text);              // shop / support number
  const waOrderURL = (text) => waLink(S.orderWhatsapp, text);     // orders number
  function waHello() { return waURL((lang === 'te' ? 'నమస్తే!' : 'Namaste!') + ' '); }
  function nameFor(p) { return lang === 'te' ? `${p.name.te} (${p.name.en})` : p.name.en; }
  function typeLabel(p, ty) { const x = p.types.find((y) => y.en === ty); return x ? tx(x) : ty; }
  function lineText(l) {
    const extra = [brandName(l.b)];
    const pk = packLabel(l.p, l.b, l.s); if (l.p.sell === 'pc' && pk) extra.push(pk);
    if (l.t) extra.push(typeLabel(l.p, l.t));
    return `${nameFor(l.p)} — ${extra.join(', ')} — ${calcText(l.p, l.b, l.s, l.q)} = ${money(l.total)}`;
  }
  function orderMessage() {
    const lines = cart.lines();
    const sub = cart.subtotal(); const fee = deliveryFee(sub);
    let m = `${t('wa.greeting')}\n\n`;
    lines.forEach((l, i) => { m += `${i + 1}. ${lineText(l)}\n`; });
    m += `\n${t('wa.itemsTotal')}: ${money(sub)}\n`;
    if (ship === 'pickup') m += `${t('wa.pickup')}\n`;
    else m += fee ? `${t('wa.delivery')}: ${money(fee)}\n` : `${t('wa.deliveryFree', { n: S.freeDeliveryFrom })}\n`;
    m += `*${t('wa.total')}: ${money(sub + fee)}*\n`;
    if (customer.name) m += `\n${t('wa.name')}: ${customer.name}`;
    if (ship === 'home' && customer.address) m += `\n${t('wa.address')}: ${customer.address}`;
    if (customer.note) m += `\n${t('wa.note')}: ${customer.note}`;
    m += `\n\n— ${t('wa.footer')}`;
    return m;
  }

  /* ---------------- Shop open/closed (India time) ---------------- */
  function istMinutes() {
    try {
      const parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
      return (+parts.find((x) => x.type === 'hour').value % 24) * 60 + +parts.find((x) => x.type === 'minute').value;
    } catch (e) { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); }
  }
  function shopStatus() {
    const mins = istMinutes();
    const open = mins >= S.openMinute && mins < S.closeMinute;
    const soon = open && S.closeMinute - mins <= 45;
    return { open, text: open ? (soon ? t('status.closingSoon') : t('status.open')) : t('status.closed'), sub: open ? t('status.closesAt') : t('status.opensAt') };
  }
  function renderStatus() {
    const s = shopStatus();
    $$('[data-status]').forEach((el) => {
      el.classList.add('status'); el.classList.toggle('is-closed', !s.open);
      el.innerHTML = `<span class="dot"></span><span>${s.text} · ${s.sub}</span>`;
    });
  }

  /* ---------------- Product card ---------------- */
  function priceHTML(p) {
    const lo = minPrice(p); const many = priceList(p).length > 1;
    return `${many ? `<small class="from">${t('card.from')}</small> ` : ''}${money(lo)}${p.sell !== 'pc' ? `<small>${perUnit(p)}</small>` : ''}`;
  }
  function crumbHTML(p, cls) {
    return `<a class="${cls || 'pcard-crumb'}" href="shop.html?cat=${p.cat.id}&amp;sub=${p.sub.id}">${esc(tx(p.cat.short))} <span aria-hidden="true">›</span> ${esc(tx(p.sub.short))}</a>`;
  }
  function cardHTML(p, i) {
    const href = `product.html?p=${p.id}`;
    const r = ratingOf(p.id);
    const tags = [];
    if (p.brands.length > 1) tags.push(`<span class="tag">${t('card.brands', { n: p.brands.length })}</span>`);
    else tags.push(`<span class="tag">${esc(brandName(p.brands[0].name))}</span>`);
    if (p.isNew) tags.push(`<span class="tag tag-turmeric">${t('card.new')}</span>`);
    if (p.bulk) tags.push(`<span class="tag tag-green">${t('card.bulk')}</span>`);
    return `<article class="pcard reveal" style="--d:${((i || 0) % 4) * 0.06}s" data-pid="${p.id}">
      <a class="pcard-media" href="${href}" aria-label="${esc(tx(p.name))}">
        ${photoTag(photoBase(p), { alt: tx(p.name) })}
        <div class="pcard-tags">${tags.join('')}</div>
        <span class="pcard-incart"${cart.has(p.id) ? '' : ' hidden'}>${icon('check')}${t('card.inCart')}</span>
      </a>
      <div class="pcard-body">
        ${crumbHTML(p)}
        <h3 class="pcard-title"><a href="${href}">${esc(tx(p.name))}</a></h3>
        <p class="pcard-alt">${esc(other(p.name))}</p>
        ${r.n ? `<div class="pcard-rate">${starsHTML(r.avg)}<b>${r.avg.toFixed(1)}</b><span>(${r.n})</span></div>` : ''}
        <div class="pcard-price">${priceHTML(p)}</div>
      </div>
      <div class="pcard-foot"><button type="button" class="add-btn" data-quick="${p.id}" aria-label="${t('card.add')} — ${esc(tx(p.name))}">${icon('plus')}<span class="lbl"><span>${t('card.add')}</span></span></button></div>
    </article>`;
  }
  function refreshCards() {
    $$('.pcard[data-pid]').forEach((c) => { const b = $('.pcard-incart', c); if (b) b.hidden = !cart.has(c.dataset.pid); });
  }

  /* ---------------- Buy box: brand, pack size, type, quantity, live total ---------------- */
  let bbSeq = 0;
  function BuyBox(el, p, opts) {
    const o = opts || {};
    const st = { b: p.brands[0].name, s: '', t: p.types.length ? p.types[0].en : '', q: defaultQty(p), other: false, err: '' };
    const b0 = brandOf(p, st.b); if (b0.sizes) st.s = b0.sizes[0].key;
    const uid = 'bb' + (++bbSeq);
    const unitSeg = () => (p.sell === 'kg' ? [['kg', t('u.kg')], ['g', t('u.g')]] : p.sell === 'L' ? [['L', t('u.L')], ['ml', t('u.ml')]] : null);
    let customUnit = p.sell === 'kg' ? (st.q < 1 ? 'g' : 'kg') : p.sell === 'L' ? (st.q < 1 ? 'ml' : 'L') : '';
    function stepNum(n, label) { return `<span class="bb-n">${n}</span>${label}`; }
    function render() {
      const brand = brandOf(p, st.b);
      const total = lineTotal(p, st.b, st.s, st.q);
      let n = 0;
      const brandBtns = p.brands.map((b) => {
        const lo = b.sizes ? Math.min(...b.sizes.map((x) => x.price)) : b.price;
        const lbl = b.sizes ? `${b.sizes.length > 1 ? t('card.from') + ' ' : ''}${money(lo)}` : `${money(lo)}${perUnit(p)}`;
        return `<button type="button" class="bb-brand" role="radio" aria-checked="${b.name === st.b}" data-bb-b="${esc(b.name)}"><strong>${esc(brandName(b.name))}</strong><span>${lbl}</span></button>`;
      }).join('');
      const sizeBlock = brand.sizes && brand.sizes.length ? `<div class="bb-block"><span class="bb-label">${stepNum(++n + 1, t('bb.size'))}</span>
          <div class="bb-chips" role="radiogroup" aria-label="${esc(t('bb.size'))}">${brand.sizes.map((s) => `<button type="button" class="bb-chip" role="radio" aria-checked="${s.key === st.s}" data-bb-s="${esc(s.key)}">${esc(s.key)}<small>${money(s.price)}</small></button>`).join('')}</div></div>` : '';
      const typeBlock = p.types.length ? `<div class="bb-block"><span class="bb-label">${stepNum(++n + 1, t('bb.type'))}</span>
          <div class="bb-chips" role="radiogroup" aria-label="${esc(t('bb.type'))}">${p.types.map((x) => `<button type="button" class="bb-chip" role="radio" aria-checked="${x.en === st.t}" data-bb-t="${esc(x.en)}">${esc(tx(x))}</button>`).join('')}</div></div>` : '';
      const qn = n + 2;
      const quick = p.qty.map((q) => `<button type="button" class="bb-chip bb-q" aria-pressed="${!st.other && Math.abs(q - st.q) < 1e-9}" data-bb-q="${q}">${qtyLabel(p, q)}</button>`).join('');
      const seg = unitSeg();
      const shownVal = st.other ? (customUnit === 'g' || customUnit === 'ml' ? Math.round(st.q * 1000) : round3(st.q)) : '';
      const pk = packLabel(p, st.b, st.s);
      el.innerHTML = `<div class="bb${o.compact ? ' bb-compact' : ''}" id="${uid}">
        <div class="bb-block"><span class="bb-label">${stepNum(1, t('bb.brand'))}</span>
          <div class="bb-brands" role="radiogroup" aria-label="${esc(t('bb.brand'))}">${brandBtns}</div></div>
        ${sizeBlock}${typeBlock}
        <div class="bb-block"><span class="bb-label">${stepNum(qn, p.sell === 'pc' ? t('bb.qtyPc') : t('bb.qty'))}${p.sell === 'pc' && pk ? `<em class="bb-pack">${t('bb.pack')}: ${esc(pk)}</em>` : ''}</span>
          <div class="bb-chips bb-quick">${quick}<button type="button" class="bb-chip bb-other" aria-pressed="${st.other}" aria-expanded="${st.other}" data-bb-other>${icon('pen')}${t('bb.other')}</button></div>
          <div class="bb-qrow">
            <div class="stepper stepper-lg stepper-soft" role="group" aria-label="${esc(t('bb.qty'))}"><button type="button" data-bb-step="-1" aria-label="−">${icon('minus')}</button><output aria-live="polite">${qtyLabel(p, st.q)}</output><button type="button" data-bb-step="1" aria-label="+">${icon('plus')}</button></div>
          </div>
          <div class="bb-custom"${st.other ? '' : ' hidden'}>
            <label class="sr-only" for="${uid}-in">${t('bb.otherTitle')}</label>
            <input class="input" id="${uid}-in" type="number" inputmode="decimal" min="0" step="any" placeholder="${esc(t('bb.otherTitle'))}" value="${shownVal}" data-bb-in>
            ${seg ? `<div class="seg bb-unit" role="radiogroup">${seg.map(([k, lbl]) => `<button type="button" role="radio" aria-checked="${customUnit === k}" data-bb-u="${k}">${lbl}</button>`).join('')}</div>` : ''}
            <button type="button" class="btn btn-dark" data-bb-ok>${t('bb.ok')}</button>
          </div>
          <div class="field-error bb-err" aria-live="polite">${st.err ? st.err : ''}</div>
        </div>
        <div class="bb-total" aria-live="polite"><span class="bb-calc">${calcText(p, st.b, st.s, st.q)}</span><span class="bb-eq">= <b>${money(total)}</b></span></div>
        <button type="button" class="btn btn-turmeric btn-lg btn-block bb-add" data-bb-add>${icon('cart')}<span class="lbl"><span>${t('bb.add')} · ${money(total)}</span></span></button>
        ${o.whatsapp ? `<a class="btn btn-green btn-lg btn-block bb-wa" href="${waOrderURL(waOneText())}" target="_blank" rel="noopener">${icon('whatsapp')}<span class="lbl"><span>${t('bb.order')}</span></span></a>` : ''}
        ${cart.has(p.id) ? `<p class="bb-incart">${icon('check')} ${t('card.inCart')} · <a href="#" data-open-cart class="link-u">${t('toast.view')}</a></p>` : ''}
        <p class="bb-note">${t('bb.priceNote')}</p>
      </div>`;
      if (o.onChange) o.onChange(st);
    }
    function waOneText() {
      const l = { p, b: st.b, s: st.s, t: st.t, q: st.q, total: lineTotal(p, st.b, st.s, st.q) };
      return `${t('p.waOne')}\n\n${lineText(l)}\n\n— ${t('wa.footer')}`;
    }
    function bumpOut() { const out = $(`#${uid} .bb-qrow output`, el); if (out) { out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump'); } }
    function applyCustom() {
      const inp = $('[data-bb-in]', el); if (!inp) return;
      let v = parseFloat(String(inp.value).replace(',', '.'));
      if (!(v > 0)) { st.err = t('bb.badNum'); render(); return; }
      if (customUnit === 'g' || customUnit === 'ml') v /= 1000;
      if (p.sell === 'pc') v = Math.round(v); else v = Math.round(v * 100) / 100;
      if (v < minQty(p)) { st.err = t('bb.min', { n: qtyLabel(p, minQty(p)) }); render(); return; }
      if (v > maxQty(p)) { st.err = t('bb.max', { n: qtyLabel(p, maxQty(p)) }); render(); return; }
      st.q = v; st.err = ''; render(); bumpOut();
    }
    el.addEventListener('click', (e) => {
      const x = e.target.closest('[data-bb-b],[data-bb-s],[data-bb-t],[data-bb-q],[data-bb-other],[data-bb-step],[data-bb-u],[data-bb-ok],[data-bb-add]');
      if (!x || !el.contains(x)) return;
      const d = x.dataset;
      if (d.bbB != null) { st.b = d.bbB; const b = brandOf(p, st.b); st.s = b.sizes ? (sizeOf(b, st.s) || b.sizes[0]).key : ''; render(); if (o.onBrand) o.onBrand(st); return; }
      if (d.bbS != null) { st.s = d.bbS; render(); return; }
      if (d.bbT != null) { st.t = d.bbT; render(); return; }
      if (d.bbQ != null) { st.q = +d.bbQ; st.other = false; st.err = ''; render(); bumpOut(); return; }
      if (d.bbOther != null) { st.other = !st.other; st.err = ''; render(); if (st.other) { const i = $('[data-bb-in]', el); if (i) i.focus(); } return; }
      if (d.bbStep != null) {
        const next = round3(st.q + +d.bbStep * p.step);
        if (next < minQty(p) - 1e-9) return;
        if (next > maxQty(p) + 1e-9) { st.err = t('bb.max', { n: qtyLabel(p, maxQty(p)) }); render(); return; }
        st.q = next; st.err = ''; render(); bumpOut(); return;
      }
      if (d.bbU != null) { customUnit = d.bbU; render(); const i = $('[data-bb-in]', el); if (i) i.focus(); return; }
      if (d.bbOk != null) { applyCustom(); return; }
      if (d.bbAdd != null) {
        cart.add(p.id, st.b, st.s, st.t, st.q);
        added(p, st, o.flyFrom ? o.flyFrom() : null);
        if (o.onAdd) o.onAdd(st);
        render();
      }
    });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('[data-bb-in]')) { e.preventDefault(); applyCustom(); } });
    el.addEventListener('change', (e) => { if (e.target.matches('[data-bb-in]')) applyCustom(); });
    render();
    return { render, state: st };
  }

  /* ---------------- Layout: header, menus, overlays, footer ---------------- */
  const page = document.body.dataset.page || '';
  const cur = (k) => (page === k ? ' aria-current="page"' : '');

  function megaHTML() {
    return `<div class="mega" id="mega-shop" aria-label="${esc(t('mega.label'))}">
      <div class="mega-col">
        <span class="mono">${t('mega.label')}</span>
        <div class="mega-list">${CATS.map((c, i) => `<a href="shop.html?cat=${c.id}" data-prev="${i}"${i === 0 ? ' class="is-hot"' : ''}><span class="mega-ic">${icon(c.icon)}</span><span class="mega-t">${esc(tx(c.short))}</span><small>${c.items.length}</small></a>`).join('')}</div>
        <div class="mega-foot"><a class="link-arrow" href="shop.html">${t('mega.all')} ${icon('arrow')}</a><a class="link-arrow" href="support.html#request">${t('mega.request')} ${icon('arrow')}</a></div>
      </div>
      <div class="mega-panel">${megaSubs(0)}</div>
    </div>`;
  }
  function megaSubs(i) {
    const c = CATS[i]; if (!c) return '';
    return `<div class="mega-head"><img src="${imgUrl(c.img, true)}" alt="" loading="lazy"><div><strong>${esc(tx(c.name))}</strong><span>${esc(tx(c.blurb))}</span></div></div>
      <div class="mega-subs">${c.subs.map((s) => `<a href="shop.html?cat=${c.id}&amp;sub=${s.id}"><img src="${imgUrl(subPhoto(s), true)}" alt="" loading="lazy"><span>${esc(tx(s.short))}<small>${t('mega.items', { n: s.items.length })}</small></span></a>`).join('')}</div>
      <a class="mega-all link-arrow" href="shop.html?cat=${c.id}">${t('mega.seeAll', { n: c.items.length })} ${icon('arrow')}</a>`;
  }
  function headerHTML() {
    return `<header class="site-header" data-theme="light">
      <nav class="nav" aria-label="Main">
        <a class="pill nav-logo" href="index.html" aria-label="${esc(tx(S.name))} — ${t('nav.home')}"><span class="mark">${markSVG('light')}</span><span class="word">${esc(tx(S.short))}</span></a>
        <div class="pill nav-links">
          <span class="nav-ind" aria-hidden="true"></span>
          <a class="nav-link" href="shop.html" data-mega="shop" aria-haspopup="true" aria-expanded="false" aria-controls="mega-shop"${cur('shop')}>${t('nav.shop')}${icon('chev', 'caret')}</a>
          <a class="nav-link" href="wholesale.html"${cur('wholesale')}>${t('nav.wholesale')}</a>
          <a class="nav-link" href="about.html"${cur('about')}>${t('nav.about')}</a>
          <a class="nav-link" href="support.html"${cur('support')}>${t('nav.support')}</a>
        </div>
        <button class="pill nav-icon" type="button" data-open-search aria-label="${t('nav.search')}" title="${t('nav.search')} ( / )">${icon('search')}</button>
        <button class="pill nav-lang" type="button" data-toggle-lang aria-label="${t('lang.switch')}" title="${t('lang.switch')}"><span${lang === 'en' ? ' class="on"' : ''}>EN</span><span class="te${lang === 'te' ? ' on' : ''}">తె</span></button>
        <button class="nav-cart magnetic" type="button" data-open-cart aria-label="${t('nav.cart')}"><span class="cart-ic">${icon('cart')}</span><span class="lbl"><span>${t('nav.cart')}</span></span><span class="count cart-count">0</span></button>
        <button class="pill nav-mcart" type="button" data-open-cart aria-label="${t('nav.cart')}"><span class="cart-ic">${icon('cart')}</span><span class="count cart-count">0</span></button>
        <button class="pill nav-burger" type="button" data-toggle-menu aria-expanded="false" aria-controls="mmenu" aria-label="${t('nav.menu')}"><span class="burger"></span></button>
        ${megaHTML()}
      </nav>
    </header>`;
  }
  function mmenuHTML() {
    const links = [['index.html', 'nav.home'], ['shop.html', 'nav.shop'], ['wholesale.html', 'nav.wholesale'], ['about.html', 'nav.about'], ['support.html', 'nav.support']];
    return `<div class="mmenu" id="mmenu">
      <div class="mmenu-search"><button type="button" class="mmenu-sbtn" data-open-search>${icon('search')}<span>${t('search.placeholder')}</span></button></div>
      <div class="mmenu-cats">${CATS.map((c) => `<a href="shop.html?cat=${c.id}"><img src="${imgUrl(c.img, true)}" alt="" loading="lazy"><span class="mc-ic">${icon(c.icon)}</span><span class="mc-t">${esc(tx(c.short))}</span></a>`).join('')}<a href="shop.html" class="mc-all"><span class="mc-ic">${icon('grid')}</span><span class="mc-t">${t('mega.all')}</span></a></div>
      <nav class="mmenu-links" aria-label="Menu">${links.map(([h, k], i) => `<a href="${h}" style="transition-delay:${(0.12 + i * 0.05).toFixed(2)}s">${t(k)}<small>0${i + 1}</small></a>`).join('')}</nav>
      <div class="mmenu-actions">
        <a class="btn btn-green btn-lg" href="${waHello()}" target="_blank" rel="noopener">${icon('whatsapp')}${t('bar.whatsapp')}</a>
        <a class="btn btn-dark btn-lg" href="tel:+${S.phoneIntl}">${icon('phone')}${t('footer.call')}</a>
      </div>
      <div class="mmenu-meta"><span data-status></span>
        <div class="lang-switch" role="group" aria-label="${t('lang.label')}"><button type="button" data-set-lang="en"${lang === 'en' ? ' class="on"' : ''}>English</button><button type="button" data-set-lang="te"${lang === 'te' ? ' class="on"' : ''}>తెలుగు</button></div>
      </div>
    </div>`;
  }
  function searchHTML() {
    return `<div class="search" id="search" role="dialog" aria-modal="true" aria-label="${esc(t('search.label'))}">
      <div class="search-panel">
        <div class="search-bar">${icon('search')}<input class="search-input" type="search" placeholder="${esc(t('search.placeholder'))}" aria-label="${esc(t('search.label'))}" autocomplete="off" spellcheck="false"><button class="search-close" type="button" data-close-search aria-label="${t('nav.close')}">${icon('x')}</button></div>
        <div class="search-body"><div class="search-hints"></div><div class="sres"></div></div>
      </div>
    </div>`;
  }
  function drawerHTML() {
    return `<aside class="drawer" id="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title">
      <div class="drawer-head"><h2 id="drawer-title"><span class="dh-ic">${icon('cart')}</span>${t('cart.title')} <small class="drawer-count"></small></h2><button class="search-close" type="button" data-close-cart aria-label="${t('nav.close')}">${icon('x')}</button></div>
      <div class="drawer-body">
        <div class="cart-v-empty"></div>
        <div class="cart-v-items">
          <div class="cart-lines"></div>
          <div class="ship-opts" role="radiogroup" aria-label="${esc(t('cart.delivery'))}">
            <button type="button" class="ship-opt" role="radio" data-ship="home" aria-checked="${ship === 'home'}"><span class="so-ic">${icon('bike')}</span><strong>${t('cart.deliveryHome')}</strong><span>${t('cart.deliveryHomeSub')}</span></button>
            <button type="button" class="ship-opt" role="radio" data-ship="pickup" aria-checked="${ship === 'pickup'}"><span class="so-ic">${icon('store')}</span><strong>${t('cart.pickup')}</strong><span>${t('cart.pickupSub')}</span></button>
          </div>
          <div class="cform">
            <div class="cform-title">${t('cart.details')}</div>
            <input class="input" name="name" autocomplete="name" placeholder="${esc(t('cart.name'))}" aria-label="${esc(t('cart.name'))}" value="${esc(customer.name)}">
            <input class="input" name="address" autocomplete="street-address" placeholder="${esc(t('cart.address'))}" aria-label="${esc(t('cart.address'))}" value="${esc(customer.address)}"${ship === 'pickup' ? ' hidden' : ''}>
            <div class="field-error" data-cart-error aria-live="polite"></div>
            <textarea class="textarea" name="note" rows="2" placeholder="${esc(t('cart.note'))}" aria-label="${esc(t('cart.note'))}">${esc(customer.note)}</textarea>
          </div>
        </div>
        <div class="cart-v-sent"></div>
      </div>
      <div class="drawer-foot">
        <div class="free-bar"></div>
        <div class="totals"></div>
        <div class="drawer-send"><button type="button" class="btn btn-green btn-xl" data-send-order>${icon('whatsapp')}<span class="lbl"><span>${t('cart.send')}</span></span></button><p>${t('cart.sendSub', { n: S.orderWhatsappDisplay })}</p></div>
      </div>
    </aside>`;
  }
  function qsheetHTML() {
    return `<div class="qsheet" id="qsheet" role="dialog" aria-modal="true" aria-labelledby="qs-title">
      <div class="qs-panel">
        <div class="qs-grab" aria-hidden="true"></div>
        <div class="qs-head"></div>
        <div class="qs-body"></div>
      </div>
    </div>`;
  }
  function mbarHTML() {
    return `<div class="mbar" role="navigation" aria-label="Quick actions">
      <a href="tel:+${S.phoneIntl}">${icon('phone')}<span>${t('bar.call')}</span></a>
      <a href="${waHello()}" target="_blank" rel="noopener">${icon('whatsapp')}<span>${t('bar.whatsapp')}</span></a>
      <button type="button" class="mbar-cart" data-open-cart><span class="cart-ic">${icon('cart')}</span><span>${t('bar.cart')}</span><span class="count cart-count">0</span></button>
    </div>`;
  }
  function footerHTML(noCta) {
    const policyLinks = `<a href="privacy-policy.html">${t('footer.privacy')}</a><a href="refund-policy.html">${t('footer.refund')}</a><a href="terms.html">${t('footer.terms')}</a>`;
    const cta = noCta ? '' : `<section class="cta-band" data-nav="light">
        <div class="thoranam" aria-hidden="true"></div>
        ${kolamSVG('kolam-bg')}
        <div class="container cta-inner">
          <div><h2 class="d-l">${t('footer.ctaTitle')}</h2><p class="lead">${t('footer.ctaText')}</p></div>
          <div class="cta-actions">
            <a class="btn btn-dark btn-xl magnetic" href="${waHello()}" target="_blank" rel="noopener">${icon('whatsapp')}<span class="lbl"><span>${t('footer.whatsapp')}</span></span></a>
            <a class="btn btn-cream btn-xl magnetic" href="tel:+${S.phoneIntl}">${icon('phone')}<span class="lbl"><span>${S.phoneDisplay}</span></span></a>
          </div>
        </div>
      </section>`;
    return `${cta}
      <footer class="site-footer" data-nav="dark">
        ${noCta ? '<div class="thoranam" aria-hidden="true"></div>' : ''}
        <div class="container">
          <div class="f-grid">
            <div class="f-brand">
              <a href="index.html" aria-label="${esc(tx(S.name))}">${logoLockup('dark')}</a>
              <p>${esc(tx(S.tagline))}. ${t('footer.aka')}.</p>
              <div data-status></div>
            </div>
            <div class="f-col"><h4>${t('footer.shop')}</h4><ul>${CATS.map((c) => `<li><a href="shop.html?cat=${c.id}">${esc(tx(c.short))}</a></li>`).join('')}<li><a href="shop.html">${t('mega.all')}</a></li></ul></div>
            <div class="f-col"><h4>${t('footer.company')}</h4><ul><li><a href="about.html">${t('nav.about')}</a></li><li><a href="wholesale.html">${t('nav.wholesale')}</a></li><li><a href="support.html">${t('nav.support')}</a></li><li><a href="support.html#request">${t('footer.request')}</a></li></ul></div>
            <div class="f-col"><h4>${t('footer.policies')}</h4><ul><li><a href="privacy-policy.html">${t('footer.privacy')}</a></li><li><a href="refund-policy.html">${t('footer.refund')}</a></li><li><a href="terms.html">${t('footer.terms')}</a></li></ul></div>
            <div class="f-col f-visit"><h4>${t('footer.visit')}</h4>
              <address>${esc(tx(S.address))}<br>${t('footer.hours')}<br><a href="tel:+${S.phoneIntl}">${S.phoneDisplay}</a><br><a href="mailto:${S.email}">${S.email}</a></address>
              <p style="margin-top:12px"><a class="link-arrow" href="${S.maps}" target="_blank" rel="noopener" style="color:var(--turmeric)">${t('footer.directions')} ${icon('arrowUR')}</a></p>
            </div>
          </div>
        </div>
        <div class="f-dots" aria-hidden="true"><span class="f-dots-cap mono">${t('footer.thanks')}</span></div>
        <div class="container">
          <div class="f-bottom">
            <span>© ${new Date().getFullYear()} ${esc(tx(S.name))}. ${t('footer.rights')}</span>
            <nav aria-label="${esc(t('footer.policies'))}">${policyLinks}</nav>
            <div class="pay-chips" aria-label="${esc(t('footer.pay'))}"><span>${t('footer.cash')}</span><span>UPI</span><span>PhonePe</span><span>Google Pay</span><span>Paytm</span><span>${t('footer.cards')}</span></div>
          </div>
        </div>
      </footer>`;
  }

  function mountLayout() {
    let hdr = $('[data-header]');
    if (!hdr) { hdr = document.createElement('div'); hdr.setAttribute('data-header', ''); document.body.prepend(hdr); }
    hdr.innerHTML = headerHTML() + mmenuHTML();
    const ft = $('[data-footer]');
    if (ft) ft.innerHTML = footerHTML(ft.dataset.footer === 'no-cta');
    let ov = $('#lsk-overlays');
    if (!ov) { ov = document.createElement('div'); ov.id = 'lsk-overlays'; document.body.append(ov); }
    ov.innerHTML = `<div class="scrim" data-scrim></div>${searchHTML()}${drawerHTML()}${qsheetHTML()}<div class="toast" role="status" aria-live="polite"></div>${mbarHTML()}`;
    const skip = $('.skip-link'); if (skip) skip.textContent = t('skip');
    renderStatus();
    updateCounts(false);
    renderDrawer();
    renderSearch('');
    updateNavTheme();
    window.dispatchEvent(new CustomEvent('layout:mount'));
  }

  /* ---------------- Static page text (data-te) ---------------- */
  const ATTRS = ['placeholder', 'aria-label', 'alt', 'title', 'content'];
  function applyStatic(scope) {
    $$('[data-te]', scope || document).forEach((el) => {
      if (el._en == null) el._en = el.innerHTML;
      el.innerHTML = lang === 'te' ? el.dataset.te : el._en;
    });
    ATTRS.forEach((a) => {
      $$(`[data-te-${a}]`, scope || document).forEach((el) => {
        const k = '_en_' + a;
        if (el[k] == null) el[k] = el.getAttribute(a) || '';
        el.setAttribute(a, lang === 'te' ? el.getAttribute(`data-te-${a}`) : el[k]);
      });
    });
  }
  function setLang(next) {
    if (next === lang || (next !== 'en' && next !== 'te')) return;
    const run = () => {
      lang = next; root.lang = next;
      try { localStorage.setItem(LANG_KEY, next); } catch (e) { /* ignore */ }
      closeAll(true);
      applyStatic();
      mountLayout();
      hydrateIcons();
      hydrateLinks();
      window.dispatchEvent(new CustomEvent('lang:change', { detail: { lang } }));
    };
    if (document.startViewTransition && !reduceMotion) quietVT(document.startViewTransition(run)); else run();
  }

  /* ---------------- Nav: theme, indicator, mega ---------------- */
  let navRaf = 0;
  function updateNavTheme() {
    const header = $('.site-header'); if (!header) return;
    let theme = 'light';
    const els = document.elementsFromPoint(window.innerWidth / 2, 38);
    for (const el of els) {
      if (el.closest('.site-header, #lsk-overlays, .mmenu')) continue;
      const sec = el.closest('[data-nav]');
      if (sec) { theme = sec.dataset.nav; break; }
    }
    if (root.classList.contains('menu-open')) theme = 'light';
    if (header.dataset.theme !== theme) header.dataset.theme = theme;
  }
  window.addEventListener('scroll', () => { if (!navRaf) navRaf = requestAnimationFrame(() => { navRaf = 0; updateNavTheme(); }); }, { passive: true });
  window.addEventListener('resize', updateNavTheme);

  function moveIndicator(link) {
    const ind = $('.nav-ind'); if (!ind) return;
    $$('.nav-link.is-hot').forEach((l) => l.classList.remove('is-hot'));
    if (!link) { ind.style.opacity = '0'; return; }
    ind.style.width = link.offsetWidth + 'px';
    ind.style.transform = `translateX(${link.offsetLeft}px)`;
    ind.style.opacity = '1';
    link.classList.add('is-hot');
  }
  let megaTimer = 0; let megaI = 0;
  function openMega(open) {
    const mega = $('#mega-shop'); const trigger = $('[data-mega="shop"]');
    if (!mega || !trigger) return;
    clearTimeout(megaTimer);
    mega.classList.toggle('is-open', open);
    trigger.setAttribute('aria-expanded', String(open));
  }
  function megaPreview(i) {
    const mega = $('#mega-shop'); if (!mega || i === megaI) return;
    megaI = i;
    $$('.mega-list a', mega).forEach((a) => a.classList.toggle('is-hot', +a.dataset.prev === i));
    const panel = $('.mega-panel', mega);
    panel.innerHTML = megaSubs(i);
    panel.classList.remove('swap'); void panel.offsetWidth; panel.classList.add('swap');
  }
  document.addEventListener('mouseover', (e) => {
    const link = e.target.closest('.nav-link');
    if (link) moveIndicator(link);
    if (e.target.closest('[data-mega="shop"], #mega-shop')) openMega(true);
    const prev = e.target.closest('[data-prev]');
    if (prev) megaPreview(+prev.dataset.prev);
  });
  document.addEventListener('mouseout', (e) => {
    const from = e.target.closest('.nav-links');
    if (from && !(e.relatedTarget && from.contains(e.relatedTarget))) moveIndicator(null);
    const m = e.target.closest('[data-mega="shop"], #mega-shop');
    if (m && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-mega="shop"], #mega-shop'))) {
      clearTimeout(megaTimer); megaTimer = setTimeout(() => openMega(false), 220);
    }
  });
  document.addEventListener('focusin', (e) => {
    if (e.target.closest('[data-mega="shop"], #mega-shop')) { openMega(true); const pv = e.target.closest('[data-prev]'); if (pv) megaPreview(+pv.dataset.prev); }
    else if ($('#mega-shop.is-open')) openMega(false);
  });

  /* ---------------- Overlays ---------------- */
  let lastFocus = null;
  function lock(on) { root.classList.toggle('is-locked', on); }
  function openSearch() {
    closeAll(true);
    lastFocus = document.activeElement;
    $('#search').classList.add('is-open'); $('[data-scrim]').classList.add('is-on');
    lock(true);
    const input = $('.search-input'); input.value = ''; renderSearch('');
    setTimeout(() => input.focus(), 60);
  }
  function closeSearch() {
    const s = $('#search'); if (!s || !s.classList.contains('is-open')) return;
    s.classList.remove('is-open'); $('[data-scrim]').classList.remove('is-on'); lock(false);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openCart() {
    closeAll(true);
    lastFocus = document.activeElement;
    renderDrawer();
    $('#drawer').classList.add('is-open'); $('[data-scrim]').classList.add('is-on');
    lock(true); root.classList.add('mbar-hide');
    setTimeout(() => { const c = $('#drawer [data-close-cart]'); if (c) c.focus(); }, 80);
  }
  function closeCart() {
    const d = $('#drawer'); if (!d || !d.classList.contains('is-open')) return;
    d.classList.remove('is-open'); $('[data-scrim]').classList.remove('is-on'); lock(false); root.classList.remove('mbar-hide');
    if (orderSent) { orderSent = false; setTimeout(renderDrawer, 600); }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function openQuick(id, sourceImg) {
    const p = byId[id]; if (!p) return;
    closeAll(true);
    lastFocus = document.activeElement;
    const sh = $('#qsheet');
    $('.qs-head', sh).innerHTML = `<img src="${imgUrl(photoBase(p), true)}" alt="">
      <div><span class="qs-crumb">${esc(tx(p.cat.short))} › ${esc(tx(p.sub.short))}</span><h2 id="qs-title">${esc(tx(p.name))}</h2><span class="qs-alt">${esc(other(p.name))}</span></div>
      <button class="search-close" type="button" data-close-quick aria-label="${t('nav.close')}">${icon('x')}</button>`;
    const body = $('.qs-body', sh);
    body.innerHTML = '<div class="qs-bb"></div>' + `<a class="qs-more link-arrow" href="product.html?p=${p.id}">${t('qs.details')} ${icon('arrow')}</a>`;
    BuyBox($('.qs-bb', body), p, { compact: true, flyFrom: () => $('.qs-head img', sh), onAdd: () => setTimeout(closeQuick, 380) });
    sh.classList.add('is-open'); $('[data-scrim]').classList.add('is-on'); lock(true); root.classList.add('mbar-hide');
    setTimeout(() => { const f = $('.bb-brand[aria-checked="true"]', sh); if (f) f.focus({ preventScroll: true }); }, 120);
    void sourceImg;
  }
  function closeQuick() {
    const sh = $('#qsheet'); if (!sh || !sh.classList.contains('is-open')) return;
    sh.classList.remove('is-open'); $('[data-scrim]').classList.remove('is-on'); lock(false); root.classList.remove('mbar-hide');
    if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  function toggleMenu(force) {
    const open = force != null ? force : !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', open);
    lock(open);
    const b = $('[data-toggle-menu]');
    if (b) { b.setAttribute('aria-expanded', String(open)); b.setAttribute('aria-label', open ? t('nav.close') : t('nav.menu')); }
    updateNavTheme();
  }
  function closeAll(silent) {
    if ($('#search.is-open')) closeSearch();
    if ($('#drawer.is-open')) closeCart();
    if ($('#qsheet.is-open')) closeQuick();
    if (root.classList.contains('menu-open')) toggleMenu(false);
    openMega(false);
    window.dispatchEvent(new CustomEvent('overlays:close'));
    if (!silent) lock(false);
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAll(); return; }
    const tag = (e.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable;
    if (e.key === '/' && !typing) { e.preventDefault(); openSearch(); return; }
    if (e.key === 'Tab') {
      const dlg = $('#drawer.is-open') || $('#qsheet.is-open .qs-panel') || ($('#search.is-open') && $('#search .search-panel')) || $('.fsheet.is-open .fs-panel');
      if (!dlg) return;
      const f = $$('a[href], button:not([disabled]), input:not([hidden]), textarea, select', dlg).filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------------- Search ---------------- */
  const norm = (s) => String(s || '').toLowerCase().normalize('NFC').trim();
  const index = PRODUCTS.map((p) => ({
    p, name: norm(p.name.en + ' ' + p.name.te),
    hay: norm([p.name.en, p.name.te, p.kw, p.sub.name.en, p.sub.name.te, p.cat.name.en, p.cat.name.te, p.brands.map((b) => b.name).join(' ')].join(' '))
  }));
  function searchProducts(q) {
    const terms = norm(q).split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.map(({ p, name, hay }) => {
      let score = 0;
      for (const term of terms) {
        const at = hay.indexOf(term);
        if (at < 0) return null;
        score += at === 0 ? 6 : (hay[at - 1] === ' ' || hay[at - 1] === '(' ? 4 : 1);
        if (name.indexOf(term) === 0) score += 8; else if (name.indexOf(' ' + term) >= 0 || name.indexOf(term) >= 0) score += 4;
      }
      return { p, score: score - p.idx / 10000 };
    }).filter(Boolean).sort((a, b) => b.score - a.score).map((x) => x.p);
  }
  function renderSearch(q) {
    const hints = $('.search-hints'); const res = $('.sres');
    if (!hints || !res) return;
    const words = lang === 'te' ? ['బియ్యం', 'పప్పు', 'నూనె', 'కారం', 'సబ్బు'] : ['Rice', 'Pappu', 'Oil', 'Karam', 'Soap'];
    hints.innerHTML = `<span class="mono">${t('search.hint')}</span>` + words.map((w) => `<button type="button" class="hint" data-hint="${esc(w)}">${esc(w)}</button>`).join('');
    hints.hidden = !!q;
    const list = q ? searchProducts(q) : (L.featured || []).map((id) => byId[id]).filter(Boolean).slice(0, 6);
    if (q && !list.length) {
      res.innerHTML = `<div class="sres-empty">${t('search.empty')}<a class="btn btn-turmeric" href="support.html?item=${encodeURIComponent(q)}#request">${icon('plus')}${t('search.request')}</a></div>`;
      return;
    }
    res.innerHTML = list.slice(0, 8).map((p, i) => `<a class="sres-item${i === 0 && q ? ' is-hot' : ''}" href="product.html?p=${p.id}">
        <img src="${imgUrl(photoBase(p), true)}" alt="" loading="lazy">
        <span><span class="t">${esc(tx(p.name))}</span><br><span class="s">${esc(tx(p.cat.short))} › ${esc(tx(p.sub.short))}</span></span>
        <span class="p">${priceHTML(p)}</span></a>`).join('') +
      (q ? `<div class="sres-all"><a class="btn btn-soft" href="shop.html?q=${encodeURIComponent(q)}">${t('search.seeAll')} (${list.length}) ${icon('arrow')}</a></div>` : '');
  }
  document.addEventListener('input', (e) => {
    if (e.target.classList.contains('search-input')) renderSearch(e.target.value.trim());
    const f = e.target.closest('.cform');
    if (f && e.target.name) {
      customer[e.target.name] = e.target.value; write(CUST_KEY, customer);
      if (e.target.name === 'address') { e.target.classList.remove('is-invalid'); const er = $('[data-cart-error]'); if (er) er.textContent = ''; }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!e.target.classList || !e.target.classList.contains('search-input')) return;
    if (e.key === 'Enter') {
      const hot = $('.sres-item.is-hot') || $('.sres-item');
      if (hot) location.href = hot.getAttribute('href');
      else if (e.target.value.trim()) location.href = `shop.html?q=${encodeURIComponent(e.target.value.trim())}`;
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const items = $$('.sres-item'); if (!items.length) return;
      let i = items.findIndex((x) => x.classList.contains('is-hot'));
      items.forEach((x) => x.classList.remove('is-hot'));
      i = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
      items[i].classList.add('is-hot'); items[i].scrollIntoView({ block: 'nearest' });
    }
  });

  /* ---------------- Cart panel ---------------- */
  function lineMeta(l) {
    const bits = [`<span class="cm-b">${esc(brandName(l.b))}</span>`];
    const pk = packLabel(l.p, l.b, l.s);
    if (l.p.sell === 'pc' && pk) bits.push(`${t('bb.pack')}: ${esc(pk)}`);
    else bits.push(`${money(l.unit)}${perUnit(l.p)}`);
    if (l.t) bits.push(esc(typeLabel(l.p, l.t)));
    return bits.join(' · ');
  }
  function lineHTML(l) {
    return `<div class="citem" data-key="${esc(l.key)}">
      <a href="product.html?p=${l.p.id}" class="citem-img"><img src="${imgUrl(photoBase(l.p, l.b), true)}" alt="" loading="lazy"></a>
      <div class="citem-main">
        <div class="citem-top"><div><div class="citem-name">${esc(tx(l.p.name))}</div><div class="citem-meta">${lineMeta(l)}</div></div><div class="citem-price">${money(l.total)}</div></div>
        <div class="citem-calc">${calcText(l.p, l.b, l.s, l.q)}</div>
        <div class="citem-row">
          <div class="stepper stepper-soft"><button type="button" data-cdec="${esc(l.key)}" aria-label="−">${icon('minus')}</button><output>${qtyLabel(l.p, l.q)}</output><button type="button" data-cinc="${esc(l.key)}" aria-label="+">${icon('plus')}</button></div>
          <button type="button" class="citem-remove" data-remove="${esc(l.key)}">${icon('trash')}${t('cart.remove')}</button>
        </div>
      </div>
    </div>`;
  }
  function renderDrawer() {
    const d = $('#drawer'); if (!d) return;
    const n = cart.count();
    $('.drawer-count', d).textContent = n ? (n === 1 ? t('cart.item') : t('cart.items', { n })) : '';
    const vEmpty = $('.cart-v-empty', d), vItems = $('.cart-v-items', d), vSent = $('.cart-v-sent', d), foot = $('.drawer-foot', d);
    if (orderSent && n) {
      vEmpty.hidden = true; vItems.hidden = true; foot.hidden = true; vSent.hidden = false;
      vSent.innerHTML = `<div class="cart-sent"><div class="namaste">${icon('namaste')}</div><h3>${t('cart.sentTitle')}</h3><p>${t('cart.sentText')}</p>
        <button type="button" class="btn btn-green btn-lg btn-block" data-clear-cart>${icon('check')}${t('cart.sentClear')}</button>
        <button type="button" class="btn btn-soft btn-lg btn-block" data-keep-cart>${t('cart.keep')}</button></div>`;
      return;
    }
    vSent.hidden = true;
    if (!n) {
      vItems.hidden = true; foot.hidden = true; vEmpty.hidden = false;
      const picks = (L.featured || []).slice(0, 3).map((id) => byId[id]).filter(Boolean);
      vEmpty.innerHTML = `<div class="cart-empty">
          <svg class="basket-art" viewBox="0 0 140 140" aria-hidden="true"><circle cx="70" cy="70" r="66" fill="#FBF0D9"/><path d="M26 44h12l9 44a7 7 0 0 0 7 5.6h38a7 7 0 0 0 6.8-5.3L106 58H41" fill="none" stroke="#3E2723" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M45 60h58l-6 24H50Z" fill="#F9A825"/><circle cx="57" cy="106" r="6" fill="#3E2723"/><circle cx="92" cy="106" r="6" fill="#3E2723"/><path d="M62 50c4-9 14-12 20-6" stroke="#2E7D32" stroke-width="4" fill="none" stroke-linecap="round"/></svg>
          <h3>${t('cart.empty')}</h3><p>${t('cart.emptySub')}</p>
          <a class="btn btn-dark btn-lg" href="shop.html">${t('cart.startShopping')} <span class="btn-arrow">${icon('arrow')}</span></a>
        </div>
        <div class="cart-picks"><span class="mono">${t('cart.popular')}</span>${picks.map((p) => `<a class="sres-item" href="product.html?p=${p.id}"><img src="${imgUrl(photoBase(p), true)}" alt="" loading="lazy"><span><span class="t">${esc(tx(p.name))}</span><br><span class="s">${esc(tx(p.sub.short))}</span></span><span class="p">${priceHTML(p)}</span></a>`).join('')}</div>`;
      return;
    }
    vEmpty.hidden = true; vItems.hidden = false; foot.hidden = false;
    const wrap = $('.cart-lines', d);
    const lines = cart.lines();
    const keys = lines.map((l) => l.key);
    $$('.citem', wrap).forEach((el) => { if (!keys.includes(el.dataset.key)) el.remove(); });
    lines.forEach((l) => {
      let el = $$('.citem', wrap).find((x) => x.dataset.key === l.key);
      if (!el) { wrap.insertAdjacentHTML('beforeend', lineHTML(l)); return; }
      const out = $('output', el);
      if (out.textContent !== qtyLabel(l.p, l.q)) { out.textContent = qtyLabel(l.p, l.q); out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump'); }
      $('.citem-price', el).textContent = money(l.total);
      $('.citem-calc', el).textContent = calcText(l.p, l.b, l.s, l.q);
    });
    $$('[data-ship]', d).forEach((b) => b.setAttribute('aria-checked', String(b.dataset.ship === ship)));
    const addr = $('.cform [name="address"]', d); if (addr) addr.hidden = ship === 'pickup';
    const sub = cart.subtotal(); const fee = deliveryFee(sub);
    const fb = $('.free-bar', d);
    if (ship === 'home') {
      const left = Math.max(0, S.freeDeliveryFrom - sub);
      const pct = Math.min(100, Math.round((sub / S.freeDeliveryFrom) * 100));
      fb.hidden = false;
      fb.innerHTML = `<div class="fb-text">${left > 0 ? `${icon('bike')}${t('cart.freeLeft', { n: left.toLocaleString('en-IN') })}` : `${icon('sparkle')}<b>${t('cart.freeYes')}</b>`}</div><div class="fb-track"><span style="width:${pct}%"></span></div>`;
      fb.classList.toggle('is-free', left <= 0);
    } else fb.hidden = true;
    $('.totals', d).innerHTML = `<div><span>${t('cart.subtotal')}</span><span>${money(sub)}</span></div>
      <div><span>${t('cart.delivery')}</span><span>${fee ? money(fee) : `<b class="free">${t('cart.free')}</b>`}</span></div>
      <div class="grand"><span>${t('cart.total')}</span><span>${money(sub + fee)}</span></div>`;
  }
  function sendOrder() {
    const d = $('#drawer');
    const addr = $('.cform [name="address"]', d);
    const err = $('[data-cart-error]', d);
    if (ship === 'home' && !customer.address.trim()) {
      err.textContent = t('cart.needAddress'); addr.classList.add('is-invalid'); addr.focus();
      return;
    }
    window.open(waOrderURL(orderMessage()), '_blank', 'noopener');
    orderSent = true;
    renderDrawer();
  }

  /* ---------------- Badges, toast, fly-to-cart ---------------- */
  function updateCounts(animate) {
    const n = cart.count();
    $$('.cart-count').forEach((el) => {
      el.classList.toggle('is-zero', !n);
      if (el.textContent !== String(n)) {
        el.textContent = n;
        if (animate) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
      }
    });
    if (animate) $$('.nav-cart, .nav-mcart, .mbar-cart').forEach((b) => { b.classList.remove('wiggle'); void b.offsetWidth; b.classList.add('wiggle'); });
  }
  let toastTimer = 0;
  function toast(p, st) {
    const el = $('.toast'); if (!el) return;
    const detail = [brandName(st.b), p.sell === 'pc' ? `${packLabel(p, st.b, st.s) ? packLabel(p, st.b, st.s) + ' × ' : '× '}${st.q}` : qtyLabel(p, st.q)].join(' · ');
    el.innerHTML = `<span class="toast-ok">${icon('check')}</span><img src="${imgUrl(photoBase(p, st.b), true)}" alt=""><span class="toast-text">${t('toast.added')}<small>${esc(tx(p.name))} · ${esc(detail)}</small></span><button type="button" class="btn btn-turmeric" data-open-cart>${t('toast.view')}</button>`;
    el.classList.add('is-on');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('is-on'), 3400);
  }
  function flyFrom(sourceImg) {
    if (reduceMotion || !sourceImg) return;
    const targets = $$('.nav-cart, .nav-mcart, .mbar-cart').filter((x) => x.offsetParent !== null);
    const target = targets[0]; if (!target) return;
    const a = sourceImg.getBoundingClientRect(); const b = target.getBoundingClientRect();
    if (!a.width) return;
    const size = Math.min(a.width, 110);
    const fly = document.createElement('div'); fly.className = 'fly';
    fly.style.cssText = `left:${a.left + a.width / 2 - size / 2}px;top:${a.top + a.height / 2 - size / 2}px;width:${size}px;height:${size}px;`;
    fly.innerHTML = `<img src="${sourceImg.currentSrc || sourceImg.src}" alt="">`;
    document.body.append(fly);
    const dx = b.left + b.width / 2 - (a.left + a.width / 2);
    const dy = b.top + b.height / 2 - (a.top + a.height / 2);
    const anim = fly.animate([
      { transform: 'translate(0,0) scale(1)', borderRadius: '16px', opacity: 1 },
      { transform: `translate(${dx * 0.45}px, ${dy * 0.25 - 80}px) scale(.62)`, borderRadius: '40%', opacity: 1, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12)`, borderRadius: '50%', opacity: 0.4 }
    ], { duration: 820, easing: 'cubic-bezier(.5,0,.3,1)' });
    anim.onfinish = () => fly.remove();
  }
  function added(p, st, img) { flyFrom(img); toast(p, st); }

  /* ---------------- Click handling (one listener for the whole site) ---------------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-quick],[data-cinc],[data-cdec],[data-remove],[data-open-cart],[data-close-cart],[data-close-quick],[data-open-search],[data-close-search],[data-scrim],[data-toggle-menu],[data-toggle-lang],[data-set-lang],[data-ship],[data-send-order],[data-clear-cart],[data-keep-cart],[data-hint]');
    if (!el) return;
    const d = el.dataset;
    if (d.quick != null) { openQuick(d.quick, el.closest('.pcard') && $('.pcard-media img', el.closest('.pcard'))); return; }
    if (d.cinc != null) { cart.step(d.cinc, 1); return; }
    if (d.cdec != null) { cart.step(d.cdec, -1); return; }
    if (d.remove != null) { const row = el.closest('.citem'); if (row && !reduceMotion) { row.classList.add('is-leaving'); setTimeout(() => cart.remove(d.remove), 260); } else cart.remove(d.remove); return; }
    if (d.openCart != null) { e.preventDefault(); const tt = $('.toast'); if (tt) tt.classList.remove('is-on'); openCart(); return; }
    if (d.closeCart != null) { closeCart(); return; }
    if (d.closeQuick != null) { closeQuick(); return; }
    if (d.openSearch != null) { openSearch(); return; }
    if (d.closeSearch != null) { closeSearch(); return; }
    if (d.scrim != null) { closeAll(); return; }
    if (d.toggleMenu != null) { toggleMenu(); return; }
    if (d.toggleLang != null) { setLang(lang === 'en' ? 'te' : 'en'); return; }
    if (d.setLang != null) { setLang(d.setLang); return; }
    if (d.ship != null) { ship = d.ship; write(SHIP_KEY, ship); renderDrawer(); return; }
    if (d.sendOrder != null) { sendOrder(); return; }
    if (d.clearCart != null) { orderSent = false; cart.clear(); return; }
    if (d.keepCart != null) { orderSent = false; renderDrawer(); return; }
    if (d.hint != null) { const inp = $('.search-input'); inp.value = d.hint; renderSearch(d.hint); inp.focus(); }
  });

  window.addEventListener('cart:change', (e) => {
    updateCounts(e.detail && e.detail.type === 'add');
    refreshCards();
    renderDrawer();
  });

  // Swipe the quick-add sheet down to close it (phones)
  (() => {
    let y0 = null; let panel = null;
    document.addEventListener('touchstart', (e) => { const g = e.target.closest('.qs-grab, .qs-head'); if (!g) return; panel = g.closest('.qs-panel'); y0 = e.touches[0].clientY; }, { passive: true });
    document.addEventListener('touchmove', (e) => { if (y0 == null || !panel) return; const dy = Math.max(0, e.touches[0].clientY - y0); panel.style.transform = `translateY(${dy}px)`; }, { passive: true });
    document.addEventListener('touchend', (e) => { if (y0 == null || !panel) return; const dy = e.changedTouches[0].clientY - y0; panel.style.transform = ''; if (dy > 90) closeQuick(); y0 = null; panel = null; });
  })();

  // Hide broken images gracefully
  document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') e.target.style.opacity = '0'; }, true);

  /* ---------------- Public API for other scripts ---------------- */
  Object.assign(L, {
    $, $$, t, tx, other, money, esc, icon, hydrateIcons, markSVG, logoLockup, kolamSVG, quietVT, read, write,
    CATS, SUBS, PRODUCTS, byId, catById, subById, brandOf, sizeOf, unitPrice, lineTotal, minPrice, maxPrice, priceList, brandName,
    qtyLabel, calcText, packLabel, perUnit, photoBase, hasOwnPhoto, subPhoto, imgUrl, photoTag, cardHTML, crumbHTML, priceHTML,
    cart, BuyBox, waURL, waOrderURL, waHello, nameFor, reviewsFor, ratingOf, addReview, removeReview, starsHTML,
    shopStatus, renderStatus, openCart, openQuick, openSearch, closeAll, setLang, toast, flyFrom, searchProducts, lock,
    get lang() { return lang; }
  });

  /* ---------------- Boot ---------------- */
  applyStatic();
  mountLayout();
  hydrateIcons();
  hydrateLinks();
  setInterval(renderStatus, 60000);
})();
