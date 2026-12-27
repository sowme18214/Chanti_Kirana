/* ==========================================================================
   Page logic: home, shop, product, wholesale, support, about, policies, brand
   ========================================================================== */
(() => {
  'use strict';
  const L = window.LSK;
  const { $, $$, t, tx, other, money, esc, icon, byId, catById, subById, CATS, PRODUCTS, cart } = L;
  const S = L.store;
  const page = document.body.dataset.page;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const params = new URLSearchParams(location.search);
  const onLang = (fn) => window.addEventListener('lang:change', fn);

  function renderCards(container, list, instant) {
    if (!container) return;
    container.innerHTML = list.map((p, i) => L.cardHTML(p, i)).join('');
    if (instant) $$('.reveal', container).forEach((el) => el.classList.add('is-in'));
    L.fx.observe(container);
  }
  function langOnly() { $$('[data-only]').forEach((el) => { el.hidden = el.dataset.only !== L.lang; }); }
  langOnly(); onLang(langOnly);
  function istToday() {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }

  /* Big category card (home + shop) */
  function catCard(c, i, href) {
    const chips = c.subs.slice(0, 5).map((s) => `<span class="tag">${esc(tx(s.short))}</span>`).join('');
    return `<a class="cat-card reveal" style="--d:${(i * 0.05).toFixed(2)}s" href="${href || `shop.html?cat=${c.id}`}" data-cat-link="${c.id}">
      <img src="${L.imgUrl(c.img, i > 0)}" alt="" loading="lazy" decoding="async">
      <div class="cat-top"><span class="cat-ic">${icon(c.icon)}</span><div class="cat-chips">${chips}</div></div>
      <div class="cat-info"><div><span class="cat-count">${t('mega.items', { n: c.items.length })}</span><div class="cat-name">${esc(tx(c.name))}</div><div class="cat-sub">${esc(tx(c.blurb))}</div></div><span class="cat-arrow">${icon('arrow')}</span></div>
    </a>`;
  }

  /* ======================= HOME ======================= */
  function home() {
    const hero = $('.hero');
    if (hero) {
      const slides = $$('.hero-slide', hero);
      const thumbs = $$('.hero-thumb', hero);
      const DUR = 6500;
      let i = 0; let timer = 0;
      hero.style.setProperty('--dur', DUR + 'ms');
      const rots = () => $$('.hero-rot span', hero);
      const setRot = (prev, next) => {
        rots().forEach((r, k) => {
          if (k === next) { r.style.transition = 'none'; r.classList.remove('is-out', 'is-on'); void r.offsetWidth; r.style.transition = ''; r.classList.add('is-on'); }
          else if (k === prev) { r.classList.remove('is-on'); r.classList.add('is-out'); }
          else { r.style.transition = 'none'; r.classList.remove('is-on', 'is-out'); void r.offsetWidth; r.style.transition = ''; }
        });
      };
      const schedule = () => { clearTimeout(timer); if (!reduce && !document.hidden) timer = setTimeout(() => go(i + 1), DUR); };
      const go = (n) => {
        const prev = i; i = (n + slides.length) % slides.length;
        slides.forEach((s, k) => s.classList.toggle('is-on', k === i));
        thumbs.forEach((th, k) => { th.classList.toggle('is-on', k === i); th.setAttribute('aria-pressed', String(k === i)); });
        if (prev !== i) setRot(prev, i);
        schedule();
      };
      thumbs.forEach((th, k) => th.addEventListener('click', () => go(k)));
      document.addEventListener('visibilitychange', schedule);
      onLang(() => setRot(-1, i));
      schedule();
    }
    const catGrid = $('#cat-grid');
    const featured = $('#featured-grid');
    const draw = (instant) => {
      if (catGrid) { catGrid.innerHTML = CATS.map((c, i) => catCard(c, i)).join(''); if (instant) $$('.reveal', catGrid).forEach((el) => el.classList.add('is-in')); L.fx.observe(catGrid); }
      renderCards(featured, (L.featured || []).map((id) => byId[id]).filter(Boolean), instant);
    };
    draw(false);
    onLang(() => draw(true));
    const track = $('.aud-track');
    if (track) {
      const prevB = $('[data-aud="prev"]'); const nextB = $('[data-aud="next"]');
      const step = () => { const c = track.querySelector('.aud'); return c ? c.getBoundingClientRect().width + 14 : 320; };
      const upd = () => { if (prevB) prevB.disabled = track.scrollLeft < 8; if (nextB) nextB.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
      prevB && prevB.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduce ? 'auto' : 'smooth' }));
      nextB && nextB.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduce ? 'auto' : 'smooth' }));
      track.addEventListener('scroll', upd, { passive: true }); window.addEventListener('resize', upd); upd();
    }
  }

  /* ======================= SHOP ======================= */
  function shop() {
    const PAGE = 24;
    const SORTS = ['rec', 'low', 'high', 'new', 'old', 'az', 'rating'];
    const PRICES = [['0-50', 'f.under', { n: 50 }], ['50-100', 'f.range', { a: 50, b: 100 }], ['100-200', 'f.range', { a: 100, b: 200 }], ['200-500', 'f.range', { a: 200, b: 500 }], ['500-', 'f.above', { n: 500 }]];
    const els = {
      cats: $('#shop-cats'), tabs: $('#cat-tabs'), banner: $('#cat-banner'), subs: $('#sub-chips'), grid: $('#shop-grid'), more: $('#shop-more'),
      search: $('#shop-q'), sort: $('#shop-sort'), count: $('#shop-count'), clear: $('#shop-clear'), fbtn: $('#filter-btn'), filters: $('#filters'),
      title: $('#list-title'), bar: $('.shop-bar'), main: $('#shop-main')
    };
    const st = {};
    function readURL() {
      const q = new URLSearchParams(location.search);
      st.cat = catById[q.get('cat')] ? q.get('cat') : '';
      st.sub = subById[q.get('sub')] && (!st.cat || subById[q.get('sub')].cat.id === st.cat) ? q.get('sub') : '';
      if (st.sub && !st.cat) st.cat = subById[st.sub].cat.id;
      st.q = q.get('q') || '';
      st.sort = SORTS.includes(q.get('sort')) ? q.get('sort') : 'rec';
      st.brands = new Set((q.get('brand') || '').split(',').map((s) => s.trim()).filter(Boolean));
      st.price = PRICES.some((x) => x[0] === q.get('price')) ? q.get('price') : '';
      st.min = q.get('min') || ''; st.max = q.get('max') || '';
      st.shown = PAGE;
      els.search.value = st.q;
    }
    function writeURL(push) {
      const q = new URLSearchParams();
      if (st.cat) q.set('cat', st.cat);
      if (st.sub) q.set('sub', st.sub);
      if (st.q) q.set('q', st.q);
      if (st.sort !== 'rec') q.set('sort', st.sort);
      if (st.brands.size) q.set('brand', [...st.brands].join(','));
      if (st.price) q.set('price', st.price);
      if (st.min) q.set('min', st.min);
      if (st.max) q.set('max', st.max);
      if (params.get('lang')) q.set('lang', params.get('lang'));
      const s = q.toString();
      history[push ? 'pushState' : 'replaceState'](null, '', s ? `?${s}` : location.pathname);
    }
    const priceRange = () => {
      let lo = 0, hi = Infinity;
      if (st.price) { const [a, b] = st.price.split('-'); lo = +a || 0; hi = b ? +b : Infinity; }
      if (st.min !== '' && +st.min >= 0) lo = +st.min;
      if (st.max !== '' && +st.max > 0) hi = +st.max;
      return [lo, hi];
    };
    const activeCount = () => (st.cat ? 1 : 0) + (st.sub ? 1 : 0) + st.brands.size + (st.price || st.min || st.max ? 1 : 0);
    function base(skip) {
      let arr = PRODUCTS;
      if (skip !== 'cat' && st.cat) arr = arr.filter((p) => p.cat.id === st.cat);
      if (skip !== 'cat' && skip !== 'sub' && st.sub) arr = arr.filter((p) => p.sub.id === st.sub);
      if (st.q) { const set = new Set(arr); arr = L.searchProducts(st.q).filter((p) => set.has(p)); }
      if (skip !== 'brand' && st.brands.size) arr = arr.filter((p) => p.brands.some((b) => st.brands.has(b.name)));
      if (skip !== 'price') { const [lo, hi] = priceRange(); if (lo > 0 || hi < Infinity) arr = arr.filter((p) => { const m = L.minPrice(p); return m >= lo && m <= hi; }); }
      return arr;
    }
    function sorted(arr) {
      const a = arr.slice();
      const byIdx = (x, y) => x.idx - y.idx;
      if (st.sort === 'low') a.sort((x, y) => L.minPrice(x) - L.minPrice(y) || byIdx(x, y));
      else if (st.sort === 'high') a.sort((x, y) => L.minPrice(y) - L.minPrice(x) || byIdx(x, y));
      else if (st.sort === 'new') a.sort((x, y) => y.added.localeCompare(x.added) || y.idx - x.idx);
      else if (st.sort === 'old') a.sort((x, y) => x.added.localeCompare(y.added) || byIdx(x, y));
      else if (st.sort === 'az') a.sort((x, y) => tx(x.name).localeCompare(tx(y.name), L.lang === 'te' ? 'te' : 'en'));
      else if (st.sort === 'rating') { const r = new Map(a.map((p) => [p.id, L.ratingOf(p.id)])); a.sort((x, y) => (r.get(y.id).avg - r.get(x.id).avg) || (r.get(y.id).n - r.get(x.id).n) || byIdx(x, y)); }
      else if (!st.q) a.sort(byIdx);
      return a;
    }

    /* ---- pieces ---- */
    function renderCats() {
      const showBig = !st.cat && !st.q;
      els.cats.hidden = !showBig;
      if (showBig && !els.cats.dataset.lang !== L.lang) {
        if (els.cats.dataset.lang !== L.lang) { $('.cat-grid', els.cats).innerHTML = CATS.map((c, i) => catCard(c, i)).join(''); els.cats.dataset.lang = L.lang; L.fx.observe(els.cats); }
      }
      els.tabs.hidden = showBig;
      els.tabs.innerHTML = `<button type="button" class="ctab${!st.cat ? ' on' : ''}" data-cat="">${icon('grid')}<span>${t('shop.allCats')}</span></button>` +
        CATS.map((c) => `<button type="button" class="ctab${st.cat === c.id ? ' on' : ''}" data-cat="${c.id}">${icon(c.icon)}<span>${esc(tx(c.short))}</span></button>`).join('');
      const on = $('.ctab.on', els.tabs); if (on && !showBig) requestAnimationFrame(() => { const l = on.offsetLeft - 20; if (l > els.tabs.scrollLeft + els.tabs.clientWidth - on.offsetWidth - 20 || l < els.tabs.scrollLeft) els.tabs.scrollTo({ left: l, behavior: 'auto' }); });
    }
    function renderBanner(n) {
      const c = catById[st.cat];
      els.banner.hidden = !c;
      els.subs.hidden = !c;
      if (!c) return;
      const sub = subById[st.sub];
      els.banner.innerHTML = `<img src="${L.imgUrl(sub ? L.subPhoto(sub) : c.img, false)}" alt="">
        <div class="cb-text"><span class="cb-ic">${icon(c.icon)}</span><span class="mono">${esc(tx(c.short))}${sub ? ' › ' + esc(tx(sub.short)) : ''}</span>
        <h2>${esc(tx(sub ? sub.name : c.name))}</h2><p>${esc(sub ? other(sub.name) : tx(c.blurb))} · <b>${t('shop.count', { n })}</b></p></div>`;
      const counts = {}; base('sub').forEach((p) => { counts[p.sub.id] = (counts[p.sub.id] || 0) + 1; });
      els.subs.innerHTML = `<span class="chip-ind" aria-hidden="true"></span><button type="button" class="schip${!st.sub ? ' on' : ''}" data-sub=""><span class="schip-ic">${icon('grid')}</span>${t('shop.all')}<small>${Object.values(counts).reduce((a, b) => a + b, 0)}</small></button>` +
        c.subs.map((s) => `<button type="button" class="schip${st.sub === s.id ? ' on' : ''}" data-sub="${s.id}"><img src="${L.imgUrl(L.subPhoto(s), true)}" alt="">${esc(tx(s.short))}<small>${counts[s.id] || 0}</small></button>`).join('');
      requestAnimationFrame(() => {
        const onB = $('.schip.on', els.subs); const ind = $('.chip-ind', els.subs);
        if (onB && ind) { ind.style.width = onB.offsetWidth + 'px'; ind.style.transform = `translateX(${onB.offsetLeft}px)`; }
        if (onB && (onB.offsetLeft < els.subs.scrollLeft || onB.offsetLeft + onB.offsetWidth > els.subs.scrollLeft + els.subs.clientWidth)) els.subs.scrollTo({ left: onB.offsetLeft - 16, behavior: reduce ? 'auto' : 'smooth' });
      });
    }
    let brandsOpen = false;
    function renderFilters(total) {
      const cats = {}; base('cat').forEach((p) => { cats[p.cat.id] = (cats[p.cat.id] || 0) + 1; });
      const subsC = {}; if (st.cat) base('sub').forEach((p) => { subsC[p.sub.id] = (subsC[p.sub.id] || 0) + 1; });
      const bc = {}; base('brand').forEach((p) => p.brands.forEach((b) => { bc[b.name] = (bc[b.name] || 0) + 1; }));
      st.brands.forEach((b) => { if (!(b in bc)) bc[b] = 0; });
      const brands = Object.entries(bc).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
      const showB = brandsOpen ? brands : brands.slice(0, 8);
      const radio = (name, val, on, label, n) => `<label class="fopt"><input type="radio" name="${name}" value="${esc(val)}"${on ? ' checked' : ''}><span class="fo-box"></span><span class="fo-t">${label}</span>${n != null ? `<small>${n}</small>` : ''}</label>`;
      els.filters.innerHTML = `<div class="fs-panel">
        <div class="fs-head"><h3>${icon('filter')}${t('shop.filters')}</h3><button type="button" class="search-close" data-fclose aria-label="${t('nav.close')}">${icon('x')}</button></div>
        <div class="fs-body">
          <fieldset class="fgroup"><legend>${t('f.category')}</legend>
            ${radio('fcat', '', !st.cat, t('f.allCats'))}
            ${CATS.map((c) => radio('fcat', c.id, st.cat === c.id, `${icon(c.icon)}${esc(tx(c.short))}`, cats[c.id] || 0)).join('')}
          </fieldset>
          ${st.cat ? `<fieldset class="fgroup"><legend>${t('f.sub')}</legend>
            ${radio('fsub', '', !st.sub, t('f.allSubs'))}
            ${catById[st.cat].subs.map((s) => radio('fsub', s.id, st.sub === s.id, esc(tx(s.short)), subsC[s.id] || 0)).join('')}
          </fieldset>` : ''}
          <fieldset class="fgroup"><legend>${t('f.brand')}</legend>
            ${showB.map(([b, n]) => `<label class="fopt"><input type="checkbox" name="fbrand" value="${esc(b)}"${st.brands.has(b) ? ' checked' : ''}><span class="fo-box fo-check">${icon('check')}</span><span class="fo-t">${esc(L.brandName(b))}</span><small>${n}</small></label>`).join('')}
            ${brands.length > 8 ? `<button type="button" class="fmore link-u" data-fmore>${brandsOpen ? t('f.lessBrands') : t('f.moreBrands', { n: brands.length })}</button>` : ''}
          </fieldset>
          <fieldset class="fgroup"><legend>${t('f.price')} <small>${t('f.priceNote')}</small></legend>
            ${radio('fprice', '', !st.price && !st.min && !st.max, t('f.any'))}
            ${PRICES.map(([k, key, v]) => radio('fprice', k, st.price === k, t(key, v))).join('')}
            <div class="frange"><label><span>${t('f.min')}</span><input class="input" type="number" inputmode="numeric" min="0" name="fmin" value="${esc(st.min)}"></label><label><span>${t('f.max')}</span><input class="input" type="number" inputmode="numeric" min="0" name="fmax" value="${esc(st.max)}"></label></div>
          </fieldset>
        </div>
        <div class="fs-foot"><button type="button" class="btn btn-soft btn-lg" data-fclear>${t('f.clear')}</button><button type="button" class="btn btn-dark btn-lg" data-fclose>${total === 1 ? t('f.show1') : t('f.show', { n: total })}</button></div>
      </div>`;
    }
    function bannerHTML() {
      return `<a class="pgrid-banner reveal" href="wholesale.html">
        <img src="${L.imgUrl('story/wholesale', true)}" alt="" loading="lazy">
        <span class="mono" style="color:rgba(255,248,231,.7)">${t('nav.wholesale')}</span>
        <h3>${t('shop.bulkBanner')}</h3><p>${t('shop.bulkBannerText')}</p>
        <span class="btn btn-turmeric" style="align-self:flex-start">${t('shop.bulkCta')} <span class="btn-arrow">${icon('arrow')}</span></span>
      </a>`;
    }
    function emptyHTML() {
      return `<div class="empty-state">${L.kolamSVG()}<h3>${t('shop.empty')}</h3><p>${t('shop.emptySub')}</p>
        <div class="empty-actions"><button type="button" class="btn btn-dark btn-lg" data-fclear>${t('f.clear')}</button>
        <a class="btn btn-turmeric btn-lg" href="support.html${st.q ? `?item=${encodeURIComponent(st.q)}` : ''}#request">${icon('plus')}${t('shop.requestBtn')}</a></div></div>`;
    }
    function render(o) {
      const opt = o || {};
      const list = sorted(base());
      const n = list.length;
      renderCats();
      renderBanner(n);
      renderFilters(n);
      // toolbar
      els.sort.innerHTML = SORTS.map((s) => `<option value="${s}"${s === st.sort ? ' selected' : ''}>${t('sort.' + s)}</option>`).join('');
      els.sort.setAttribute('aria-label', t('shop.sortBy'));
      els.search.placeholder = t('shop.searchPh'); els.search.setAttribute('aria-label', t('shop.searchPh'));
      const ac = activeCount();
      els.fbtn.innerHTML = `${icon('filter')}<span>${t('shop.filter')}</span>${ac ? `<b class="fcount">${ac}</b>` : ''}`;
      els.count.textContent = n === 1 ? t('shop.count1') : t('shop.count', { n: n.toLocaleString('en-IN') });
      els.clear.hidden = !(ac || st.q);
      els.clear.innerHTML = `${icon('x')}${t('f.clear')}`;
      els.title.innerHTML = st.q ? esc(t('f.searchFor', { q: st.q })) : st.cat ? esc(tx(st.sub ? subById[st.sub].name : catById[st.cat].name)) : esc(t('shop.allItems'));
      // grid
      const update = () => {
        if (!n) { els.grid.innerHTML = emptyHTML(); els.more.innerHTML = ''; return; }
        const shown = list.slice(0, st.shown);
        const cards = shown.map((p, i) => L.cardHTML(p, i));
        if (!st.q && !st.brands.size && (st.cat === 'grains' || st.cat === 'spices') && !st.sub && cards.length > 8) cards.splice(8, 0, bannerHTML());
        els.grid.innerHTML = cards.join('');
        if (opt.instant) $$('.reveal', els.grid).forEach((el) => el.classList.add('is-in'));
        L.fx.observe(els.grid);
        els.more.innerHTML = n > st.shown ? `<p class="mono">${t('shop.showing', { a: Math.min(st.shown, n), n })}</p><button type="button" class="btn btn-dark btn-lg" data-more>${t('shop.more')} <span class="btn-arrow">${icon('chev')}</span></button>` : (n > PAGE ? `<p class="mono">${t('shop.showing', { a: n, n })}</p>` : '');
      };
      if (opt.vt && document.startViewTransition && !reduce) { els.grid.classList.add('vt-cards'); const vt = L.quietVT(document.startViewTransition(update)); vt.finished.catch(() => {}).finally(() => els.grid.classList.remove('vt-cards')); }
      else update();
    }
    function change(fn, push, scroll) {
      fn(); st.shown = PAGE; writeURL(push); render({ instant: true });
      if (scroll) { const y = els.main.getBoundingClientRect().top + scrollY - 70; if (scrollY > y + 10 || scrollY < y - 400) window.scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' }); }
    }
    const isSheet = () => matchMedia('(max-width: 980px)').matches;
    function openSheet(open) {
      els.filters.classList.toggle('is-open', open);
      document.documentElement.classList.toggle('is-locked', open && isSheet());
      $('[data-scrim]').classList.toggle('is-on', open && isSheet());
      if (open && isSheet()) setTimeout(() => { const f = $('[data-fclose]', els.filters); if (f) f.focus(); }, 80);
    }
    window.addEventListener('overlays:close', () => { if (els.filters.classList.contains('is-open')) openSheet(false); });
    // events
    els.main.addEventListener('click', (e) => {
      const tab = e.target.closest('[data-cat]'); if (tab) { change(() => { st.cat = tab.dataset.cat; st.sub = ''; st.brands.clear(); }, true, true); return; }
      const sc = e.target.closest('[data-sub]'); if (sc) { change(() => { st.sub = sc.dataset.sub; }, true, false); return; }
      if (e.target.closest('[data-more]')) { st.shown += PAGE; render({ instant: false }); return; }
      if (e.target.closest('#filter-btn')) { openSheet(true); return; }
      if (e.target.closest('[data-fclose]')) { openSheet(false); return; }
      if (e.target.closest('[data-fclear], #shop-clear')) { change(() => { st.cat = ''; st.sub = ''; st.brands.clear(); st.price = ''; st.min = ''; st.max = ''; st.q = ''; els.search.value = ''; }, true, false); return; }
      if (e.target.closest('[data-fmore]')) { brandsOpen = !brandsOpen; renderFilters(base().length); }
    });
    $('#shop-cats').addEventListener('click', (e) => {
      const a = e.target.closest('[data-cat-link]'); if (!a || e.metaKey || e.ctrlKey) return;
      e.preventDefault(); change(() => { st.cat = a.dataset.catLink; st.sub = ''; }, true, true);
    });
    els.filters.addEventListener('change', (e) => {
      const x = e.target;
      if (x.name === 'fcat') change(() => { st.cat = x.value; st.sub = ''; }, true, false);
      else if (x.name === 'fsub') change(() => { st.sub = x.value; }, true, false);
      else if (x.name === 'fbrand') change(() => { if (x.checked) st.brands.add(x.value); else st.brands.delete(x.value); }, false, false);
      else if (x.name === 'fprice') change(() => { st.price = x.value; st.min = ''; st.max = ''; }, false, false);
      else if (x.name === 'fmin' || x.name === 'fmax') change(() => { st[x.name === 'fmin' ? 'min' : 'max'] = x.value.trim(); st.price = ''; }, false, false);
      const keep = els.filters.querySelector(`[name="${x.name}"][value="${CSS.escape(x.value)}"]`) || els.filters.querySelector(`[name="${x.name}"]`);
      if (keep && isSheet()) keep.focus({ preventScroll: true });
    });
    let qt = 0;
    els.search.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(() => change(() => { st.q = els.search.value.trim(); }, false, false), 160); });
    els.search.closest('form') && els.search.closest('form').addEventListener('submit', (e) => { e.preventDefault(); els.search.blur(); });
    els.sort.addEventListener('change', () => { st.sort = els.sort.value; st.shown = Math.max(st.shown, PAGE); writeURL(false); render({ vt: true, instant: true }); });
    window.addEventListener('popstate', () => { readURL(); render({ instant: true }); });
    window.addEventListener('reviews:change', () => { if (st.sort === 'rating') render({ instant: true }); });
    if (els.bar && 'IntersectionObserver' in window) {
      const sentinel = document.createElement('div'); sentinel.style.cssText = 'height:1px;margin-top:-1px'; els.bar.before(sentinel);
      new IntersectionObserver(([en]) => els.bar.classList.toggle('is-stuck', !en.isIntersecting), { rootMargin: '-73px 0px 0px 0px' }).observe(sentinel);
    }
    readURL(); render({});
    onLang(() => { els.cats.dataset.lang = ''; render({ instant: true }); });
  }

  /* ======================= PRODUCT ======================= */
  function product() {
    const wrap = $('#pdp');
    const p = byId[params.get('p') || ''];
    if (!p) {
      const nf = () => { $('#pdp-wrap').innerHTML = `<div class="nf" style="min-height:70vh"><div><div class="kolam">${L.kolamSVG()}</div><h1 class="d-m">${t('p.notFound')}</h1><p></p><a class="btn btn-dark btn-lg" href="shop.html">${t('p.back')} <span class="btn-arrow">${icon('arrow')}</span></a></div></div>`; $$('.pdp-extra').forEach((s) => { s.hidden = true; }); };
      nf(); onLang(nf); return;
    }
    let bb = null;
    let curBrand = p.brands[0].name;
    const gallery = document.createElement('div'); gallery.className = 'pdp-gallery';
    const info = document.createElement('div'); info.className = 'pdp-info';
    wrap.append(gallery, info);
    const imgs = () => {
      const list = [L.photoBase(p, curBrand)];
      const own = L.photoBase(p); if (!list.includes(own)) list.push(own);
      const sp = L.subPhoto(p.sub); if (!list.includes(sp)) list.push(sp);
      return list;
    };
    let imgIdx = 0;
    function tagHTML() {
      const b = L.brandOf(p, curBrand);
      const lo = b.sizes ? Math.min(...b.sizes.map((x) => x.price)) : b.price;
      return `<span class="ptag-hole"></span><span class="ptag-b">${esc(L.brandName(b.name))}</span><span class="ptag-p">${b.sizes && b.sizes.length > 1 ? `<small>${t('card.from')}</small> ` : ''}${money(lo)}${L.perUnit(p)}</span>`;
    }
    function renderGallery() {
      const list = imgs();
      if (imgIdx >= list.length) imgIdx = 0;
      gallery.innerHTML = `<div class="pdp-main" data-zoom>
          ${list.map((im, k) => L.photoTag(im, { cls: k === imgIdx ? 'on' : '', eager: k === 0, sizes: '(max-width: 980px) 100vw, 50vw', alt: k === 0 ? tx(p.name) : '' })).join('')}
          <div class="pcard-tags">${p.bulk ? `<span class="tag tag-green">${t('card.bulk')}</span>` : ''}${p.isNew ? `<span class="tag tag-turmeric">${t('card.new')}</span>` : ''}</div>
          <div class="ptag" aria-live="polite">${tagHTML()}</div>
        </div>
        ${list.length > 1 ? `<div class="pdp-thumbs">${list.map((im, k) => `<button type="button" class="${k === imgIdx ? 'on' : ''}" data-thumb="${k}" aria-label="${k + 1} / ${list.length}"><img src="${L.imgUrl(im, true)}" alt=""></button>`).join('')}</div>` : ''}
        <p class="pdp-photo-note">${t('p.photoNote')}</p>`;
    }
    function onBrand(st) {
      curBrand = st.b;
      const tag = $('.ptag', gallery);
      if (tag && !reduce) { tag.classList.remove('flip'); void tag.offsetWidth; tag.classList.add('flip'); setTimeout(() => { tag.innerHTML = tagHTML(); }, 160); }
      else if (tag) tag.innerHTML = tagHTML();
      const want = L.photoBase(p, curBrand);
      const main = $('.pdp-main img.on', gallery);
      if (main && !main.src.includes(want + '-sm.webp') && !main.src.includes(want + '.webp')) { imgIdx = 0; renderGallery(); }
    }
    function renderInfo() {
      const r = L.ratingOf(p.id);
      document.title = `${tx(p.name)} — ${tx(S.short)} Kirana`;
      info.innerHTML = `
        <nav class="crumbs mono" aria-label="Breadcrumb"><a href="shop.html">${t('nav.shop')}</a><span class="sep">/</span><a href="shop.html?cat=${p.cat.id}">${esc(tx(p.cat.short))}</a><span class="sep">/</span><a href="shop.html?cat=${p.cat.id}&amp;sub=${p.sub.id}">${esc(tx(p.sub.short))}</a></nav>
        <div class="pdp-cat">${L.crumbHTML(p, 'pdp-crumb')}</div>
        <h1>${esc(tx(p.name))}</h1>
        <p class="pdp-alt">${esc(other(p.name))}</p>
        <a class="pdp-rate" href="#reviews">${r.n ? `${L.starsHTML(r.avg)}<b>${r.avg.toFixed(1)}</b><span>${r.n === 1 ? t('r.count1') : t('r.count', { n: r.n })}</span>` : `${L.starsHTML(0)}<span>${t('r.none')} · ${t('r.write')}</span>`}</a>
        <div class="pdp-bb"></div>
        <ul class="perks">
          <li class="perk"><span class="ic">${icon('bike')}</span>${t('p.delivery')}</li>
          <li class="perk"><span class="ic">${icon('returns')}</span>${t('p.returns')}</li>
          <li class="perk"><span class="ic">${icon('card')}</span>${t('p.pay')}</li>
        </ul>
        ${p.bulk ? `<div class="bulk-callout"><div><strong>${t('p.bulkTitle')}</strong><span>${t('p.bulkText')}</span></div><a class="btn btn-turmeric" href="wholesale.html">${t('p.bulkCta')} <span class="btn-arrow">${icon('arrow')}</span></a></div>` : ''}`;
      bb = L.BuyBox($('.pdp-bb', info), p, {
        whatsapp: true,
        flyFrom: () => $('.pdp-main img.on', gallery),
        onBrand,
        onChange: (st) => { curBrand = st.b; updateBar(st); }
      });
      watchBuy();
    }
    function updateBar(st) {
      const bar = $('#buy-bar'); if (!bar) return;
      const total = L.lineTotal(p, st.b, st.s, st.q);
      bar.innerHTML = `<div class="t"><strong>${esc(tx(p.name))}</strong><span>${esc(L.brandName(st.b))} · ${L.calcText(p, st.b, st.s, st.q)} = <b>${money(total)}</b></span></div><button type="button" class="btn btn-turmeric" data-bar-add>${icon('cart')}${t('card.add')}</button>`;
    }
    let buyIO = null;
    function watchBuy() {
      const bar = $('#buy-bar'); const main = $('[data-bb-add]', info);
      if (!bar || !main || !('IntersectionObserver' in window)) return;
      if (buyIO) buyIO.disconnect();
      buyIO = new IntersectionObserver(([en]) => {
        const show = !en.isIntersecting && en.boundingClientRect.top < 0;
        bar.classList.toggle('is-on', show);
        document.documentElement.classList.toggle('mbar-hide', show);
      });
      buyIO.observe(main);
    }
    document.addEventListener('click', (e) => { if (e.target.closest('[data-bar-add]')) { const b = $('[data-bb-add]', info); if (b) b.click(); } });

    /* Quality */
    function renderQuality() {
      const box = $('#quality-cards'); if (!box) return;
      const q = Object.assign({}, (L.quality && L.quality.subs && L.quality.subs[p.sub.id]) || {}, (L.quality && L.quality.items && L.quality.items[p.id]) || {});
      const pick = (k) => (q[k] ? (L.lang === 'te' ? q[k][1] || q[k][0] : q[k][0]) : '');
      const rows = [['good', 'shield', 'p.good'], ['life', 'calendar', 'p.life'], ['store', 'box', 'p.store']].filter(([k]) => pick(k));
      $('#quality').hidden = !rows.length;
      box.innerHTML = rows.map(([k, ic, key], i) => `<div class="qcard reveal" style="--d:${i * 0.08}s"><span class="qc-ic">${icon(ic)}</span><h3>${t(key)}</h3><p>${esc(pick(k))}</p></div>`).join('');
      L.fx.observe(box);
    }

    /* Reviews */
    let myStars = 0; let justPosted = null;
    function renderReviews() {
      const box = $('#reviews-box'); if (!box) return;
      const rs = L.reviewsFor(p.id); const r = L.ratingOf(p.id);
      const dist = [5, 4, 3, 2, 1].map((s) => [s, rs.filter((x) => Math.round(x.stars) === s).length]);
      const fmtDate = (d) => { try { return new Date(d + 'T00:00:00').toLocaleDateString(L.lang === 'te' ? 'te-IN' : 'en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return d; } };
      box.innerHTML = `<div class="rv-grid">
        <div class="rv-summary">
          <div class="rv-big"><b>${r.n ? r.avg.toFixed(1) : '–'}</b><span>${t('r.outOf')}</span></div>
          ${L.starsHTML(r.avg, 'stars-lg')}
          <p class="rv-n">${r.n ? (r.n === 1 ? t('r.count1') : t('r.count', { n: r.n })) : t('r.none')}</p>
          <div class="rv-bars">${dist.map(([s, n]) => `<div class="rv-bar"><span>${s} ${icon('star')}</span><i><em style="width:${r.n ? Math.round((n / r.n) * 100) : 0}%"></em></i><small>${n}</small></div>`).join('')}</div>
          <p class="rv-local">${t('r.local')}</p>
        </div>
        <div class="rv-main">
          <form class="rv-form" id="rv-form" novalidate>
            <h3>${icon('pen')}${t('r.write')}</h3>
            <div class="rv-stars" role="radiogroup" aria-label="${esc(t('r.stars'))}">
              ${[1, 2, 3, 4, 5].map((s) => `<button type="button" role="radio" aria-checked="${myStars === s}" class="rv-star${myStars >= s ? ' on' : ''}" data-star="${s}" aria-label="${s} — ${esc(t('r.s' + s))}">${icon('star')}</button>`).join('')}
              <span class="rv-star-lbl">${myStars ? esc(t('r.s' + myStars)) : esc(t('r.stars'))}</span>
            </div>
            <div class="field"><label for="rv-name">${t('r.name')}</label><input class="input" id="rv-name" name="name" maxlength="40" autocomplete="name" placeholder="${esc(t('r.namePh'))}"></div>
            <div class="field"><label for="rv-text">${t('r.text')}</label><textarea class="textarea" id="rv-text" name="text" rows="3" maxlength="300" placeholder="${esc(t('r.textPh'))}"></textarea></div>
            <div class="field-error" id="rv-err" aria-live="polite"></div>
            <button type="submit" class="btn btn-dark btn-lg">${icon('check')}${t('r.submit')}</button>
          </form>
          ${justPosted ? `<div class="rv-thanks" role="status">${icon('namaste')}<div><strong>${t('r.thanks')}</strong><span>${t('r.sendShopSub')}</span></div><a class="btn btn-green" target="_blank" rel="noopener" href="${L.waOrderURL(`${t('r.wa', { p: L.nameFor(p) })}\n\n${'★'.repeat(justPosted.stars)}${'☆'.repeat(5 - justPosted.stars)} (${justPosted.stars}/5)\n"${justPosted.text}"\n— ${justPosted.name}`)}">${icon('whatsapp')}${t('r.sendShop')}</a></div>` : ''}
          <div class="rv-list">${rs.length ? rs.map((x) => `<article class="rv-item${x.mine ? ' is-mine' : ''}">
              <div class="rv-top">${L.starsHTML(x.stars)}<b>${esc(t('r.s' + Math.round(x.stars)))}</b>${x.mine ? `<span class="tag tag-turmeric">${t('r.mine')}</span>` : ''}</div>
              <p>${esc(x.text)}</p>
              <div class="rv-by"><span class="rv-av">${esc(String(x.name || '?').trim().charAt(0).toUpperCase())}</span><span>${esc(x.name)}</span>${x.date ? `<time>${esc(fmtDate(x.date))}</time>` : ''}${x.mine && x.ts ? `<button type="button" class="rv-del" data-rv-del="${x.ts}">${icon('trash')}${t('r.delete')}</button>` : ''}</div>
            </article>`).join('') : `<div class="rv-empty">${icon('star')}<strong>${t('r.none')}</strong><span>${t('r.beFirst')}</span></div>`}</div>
        </div>
      </div>`;
    }
    document.addEventListener('click', (e) => {
      const s = e.target.closest('[data-star]');
      if (s) {
        myStars = +s.dataset.star;
        $$('.rv-star').forEach((b) => { const v = +b.dataset.star; b.classList.toggle('on', v <= myStars); b.setAttribute('aria-checked', String(v === myStars)); });
        const lbl = $('.rv-star-lbl'); if (lbl) lbl.textContent = t('r.s' + myStars);
        const er = $('#rv-err'); if (er) er.textContent = '';
        s.classList.remove('pop'); void s.offsetWidth; s.classList.add('pop');
        return;
      }
      const del = e.target.closest('[data-rv-del]');
      if (del) { L.removeReview(p.id, +del.dataset.rvDel); justPosted = null; }
      const th = e.target.closest('[data-thumb]');
      if (th && gallery.contains(th)) {
        imgIdx = +th.dataset.thumb;
        $$('.pdp-main img', gallery).forEach((im, k) => im.classList.toggle('on', k === imgIdx));
        $$('[data-thumb]', gallery).forEach((b, k) => b.classList.toggle('on', k === imgIdx));
      }
    });
    document.addEventListener('submit', (e) => {
      if (e.target.id !== 'rv-form') return;
      e.preventDefault();
      const f = e.target; const er = $('#rv-err');
      const name = f.elements.name.value.trim(); const text = f.elements.text.value.trim();
      $$('.is-invalid', f).forEach((x) => x.classList.remove('is-invalid'));
      if (!myStars) { er.textContent = t('r.needStars'); $('.rv-star', f).focus(); return; }
      if (!name) { er.textContent = t('r.needName'); f.elements.name.classList.add('is-invalid'); f.elements.name.focus(); return; }
      if (text.length < 2) { er.textContent = t('r.needText'); f.elements.text.classList.add('is-invalid'); f.elements.text.focus(); return; }
      justPosted = { name, stars: myStars, text, date: istToday(), ts: Date.now() };
      L.addReview(p.id, justPosted);
      myStars = 0;
      setTimeout(() => { const tk = $('.rv-thanks'); if (tk) tk.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' }); }, 60);
    });
    window.addEventListener('reviews:change', () => { renderReviews(); const rate = $('.pdp-rate', info); if (rate) { const r = L.ratingOf(p.id); rate.innerHTML = r.n ? `${L.starsHTML(r.avg)}<b>${r.avg.toFixed(1)}</b><span>${r.n === 1 ? t('r.count1') : t('r.count', { n: r.n })}</span>` : `${L.starsHTML(0)}<span>${t('r.none')} · ${t('r.write')}</span>`; } });
    if (fine && !reduce) {
      gallery.addEventListener('pointermove', (e) => {
        const m = e.target.closest('[data-zoom]'); if (!m || e.target.closest('.ptag')) return;
        const rr = m.getBoundingClientRect(); const img = $('img.on', m); if (!img) return;
        img.style.transformOrigin = `${(((e.clientX - rr.left) / rr.width) * 100).toFixed(1)}% ${(((e.clientY - rr.top) / rr.height) * 100).toFixed(1)}%`;
        m.classList.add('is-zoom');
      });
      gallery.addEventListener('pointerleave', () => { const m = $('[data-zoom]', gallery); if (m) m.classList.remove('is-zoom'); });
    }
    function related() {
      const same = p.sub.items.filter((x) => x.id !== p.id);
      const more = p.cat.items.filter((x) => x.sub !== p.sub);
      return same.concat(more).slice(0, 8);
    }
    function all(instant) { renderGallery(); renderInfo(); renderQuality(); renderReviews(); renderCards($('#related-grid'), related(), instant); }
    all(false);
    onLang(() => { const st = bb && bb.state; all(true); void st; });
  }

  /* ======================= WHOLESALE ======================= */
  function wholesale() {
    const rowsEl = $('#wb-rows'); const bubble = $('#wb-bubble'); const errEl = $('#wb-error');
    const items = PRODUCTS.filter((p) => p.bulk && p.sell !== 'pc');
    if (!items.length || !rowsEl) return;
    const itemById = Object.fromEntries(items.map((x) => [x.id, x]));
    let rows = [{ item: itemById['sona-masoori-rice'] ? 'sona-masoori-rice' : items[0].id, qty: 25 }];
    let biz = 'shop'; let when = 'week';
    const STEP = 5, MIN = 10, MAX = 5000;
    const unit = (it) => t(it.sell === 'L' ? 'unit.litre' : 'unit.kg');
    const bizKey = { shop: 'wb.shop', hotel: 'wb.hotel', hall: 'wb.hall', event: 'wb.event' };
    const whenKey = { week: 'wb.whenToday', soon: 'wb.whenSoon', later: 'wb.whenLater' };
    function rowHTML(r, i) {
      const it = itemById[r.item];
      return `<div class="wb-row" data-row="${i}">
        <img src="${L.imgUrl(L.photoBase(it), true)}" alt="">
        <select class="select" data-wb-item aria-label="${esc(t('wb.item'))}">${CATS.map((c) => { const opts = items.filter((x) => x.cat === c); return opts.length ? `<optgroup label="${esc(tx(c.short))}">${opts.map((x) => `<option value="${x.id}"${x.id === r.item ? ' selected' : ''}>${esc(tx(x.name))}</option>`).join('')}</optgroup>` : ''; }).join('')}</select>
        <div class="stepper stepper-soft" role="group" aria-label="${esc(t('wb.qty'))}"><button type="button" data-wb-step="-1" aria-label="−">${icon('minus')}</button><output>${r.qty} ${unit(it)}</output><button type="button" data-wb-step="1" aria-label="+">${icon('plus')}</button></div>
        <button type="button" class="wb-del" data-wb-del aria-label="${t('wb.remove')}"${rows.length < 2 ? ' disabled style="opacity:.3"' : ''}>${icon('trash')}</button>
      </div>`;
    }
    function renderRows() { rowsEl.innerHTML = rows.map(rowHTML).join(''); }
    function segs() {
      $$('[data-biz]').forEach((b) => { b.setAttribute('aria-checked', String(b.dataset.biz === biz)); b.textContent = t(bizKey[b.dataset.biz]); });
      $$('[data-when]').forEach((b) => { b.setAttribute('aria-checked', String(b.dataset.when === when)); b.textContent = t(whenKey[b.dataset.when]); });
    }
    function message() {
      const name = ($('#wb-name') || {}).value || '';
      const place = ($('#wb-place') || {}).value || '';
      let m = `${t('wb.greeting')}\n\n`;
      rows.forEach((r, i) => { const it = itemById[r.item]; m += `${i + 1}. ${L.nameFor(it)} — ${r.qty} ${unit(it)}\n`; });
      m += `\n${t('wb.type')}: ${t(bizKey[biz])}`;
      if (place.trim()) m += `\n${t('wb.place')}: ${place.trim()}`;
      m += `\n${t('wb.when')} ${t(whenKey[when])}`;
      if (name.trim()) m += `\n${t('wb.name')}: ${name.trim()}`;
      m += `\n\n— ${t('wb.footer')}`;
      return m;
    }
    function preview() { const now = new Date(); bubble.innerHTML = `${esc(message())}<time>${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}</time>`; }
    function all() { renderRows(); segs(); preview(); }
    document.addEventListener('click', (e) => {
      const stp = e.target.closest('[data-wb-step]');
      if (stp) {
        const i = +stp.closest('[data-row]').dataset.row;
        rows[i].qty = Math.max(MIN, Math.min(MAX, rows[i].qty + STEP * +stp.dataset.wbStep));
        const out = stp.parentElement.querySelector('output'); out.textContent = `${rows[i].qty} ${unit(itemById[rows[i].item])}`;
        out.classList.remove('bump'); void out.offsetWidth; out.classList.add('bump');
        preview(); return;
      }
      if (e.target.closest('[data-wb-del]')) { const i = +e.target.closest('[data-row]').dataset.row; if (rows.length > 1) { rows.splice(i, 1); renderRows(); preview(); } return; }
      if (e.target.closest('[data-wb-add]')) { const used = rows.map((r) => r.item); const next = items.find((x) => !used.includes(x.id)) || items[0]; rows.push({ item: next.id, qty: 10 }); renderRows(); preview(); errEl.textContent = ''; return; }
      const bz = e.target.closest('[data-biz]'); if (bz) { biz = bz.dataset.biz; segs(); preview(); return; }
      const wh = e.target.closest('[data-when]'); if (wh) { when = wh.dataset.when; segs(); preview(); return; }
      if (e.target.closest('[data-wb-send]')) { if (!rows.length) { errEl.textContent = t('wb.empty'); return; } window.open(L.waOrderURL(message()), '_blank', 'noopener'); return; }
      if (e.target.closest('[data-wb-mail]')) location.href = `mailto:${S.email}?subject=${encodeURIComponent(L.lang === 'te' ? 'హోల్‌సేల్ ధరల కోసం' : 'Wholesale enquiry')}&body=${encodeURIComponent(message())}`;
    });
    document.addEventListener('change', (e) => {
      if (e.target.matches('[data-wb-item]')) {
        const row = e.target.closest('[data-row]'); const i = +row.dataset.row; rows[i].item = e.target.value;
        row.querySelector('img').src = L.imgUrl(L.photoBase(itemById[rows[i].item]), true);
        row.querySelector('output').textContent = `${rows[i].qty} ${unit(itemById[rows[i].item])}`;
        preview();
      }
    });
    document.addEventListener('input', (e) => { if (e.target.matches('#wb-name, #wb-place')) preview(); });
    all(); onLang(all);
  }

  /* ======================= SUPPORT ======================= */
  function support() {
    const list = $('#hours-list');
    const days = { en: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], te: ['సోమవారం', 'మంగళవారం', 'బుధవారం', 'గురువారం', 'శుక్రవారం', 'శనివారం', 'ఆదివారం'] };
    function hours() {
      if (!list) return;
      let today = 0;
      try { const wd = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', weekday: 'long' }).format(new Date()); today = days.en.indexOf(wd); } catch (e) { today = (new Date().getDay() + 6) % 7; }
      const hrs = L.lang === 'te' ? 'ఉదయం 7 – రాత్రి 10' : '7 AM – 10 PM';
      list.innerHTML = days[L.lang].map((d, i) => `<li class="${i === today ? 'today' : ''}"><span>${d}</span><span>${hrs}</span></li>`).join('');
    }
    function team() {
      const box = $('#team'); if (!box) return;
      box.innerHTML = (S.team || []).map((m, i) => {
        const nm = tx(m.name); const initials = m.name.en.split(' ').filter(Boolean).slice(-2).map((w) => w[0]).join('');
        return `<div class="tcard reveal role-${m.role}" style="--d:${(i * 0.05).toFixed(2)}s"><span class="t-av">${esc(initials)}</span><div><span class="t-role">${t('team.' + m.role)}</span><strong>${esc(nm)}${m.nick ? ` <em>(${esc(tx(m.nick))})</em>` : ''}</strong>${L.lang === 'te' ? `<small>${esc(m.name.en)}</small>` : ''}</div></div>`;
      }).join('');
      L.fx.observe(box);
    }
    hours(); team(); onLang(() => { hours(); team(); fillCats(); });

    /* Request a New Item */
    const form = $('#request-form'); if (!form) return;
    const done = $('#request-done'); const err = $('#rq-error');
    const el = (n) => form.querySelector(`[name="${n}"]`); // (form.elements.item is a built-in method, so look fields up by name)
    function fillCats() {
      const sel = el('cat'); const v = sel.value;
      sel.innerHTML = `<option value="">${esc(t('rq.choose'))}</option>` + CATS.map((c) => `<option value="${c.id}"${c.id === v ? ' selected' : ''}>${esc(tx(c.name))}</option>`).join('');
    }
    fillCats();
    const today = istToday();
    el('date').min = today;
    const cust = L.read('lsk.customer', {});
    if (cust.name && !el('name').value) el('name').value = cust.name;
    if (params.get('item')) el('item').value = params.get('item').slice(0, 80);
    const checks = [
      ['item', (v) => v.trim().length >= 2, 'rq.needItem'],
      ['cat', (v) => !!v, 'rq.needCat'],
      ['qty', (v) => v.trim().length >= 1, 'rq.needQty'],
      ['date', (v) => !!v, 'rq.needDate'],
      ['date', (v) => !v || v >= today, 'rq.pastDate'],
      ['name', (v) => v.trim().length >= 2, 'rq.needName'],
      ['phone', (v) => /^(\+?91[\s-]?)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')), 'rq.needPhone']
    ];
    function validate() {
      $$('.is-invalid', form).forEach((x) => x.classList.remove('is-invalid'));
      $$('.f-msg', form).forEach((x) => { x.textContent = ''; });
      let first = null;
      checks.forEach(([n, ok, key]) => {
        const f = el(n);
        if (f.classList.contains('is-invalid')) return;
        if (!ok(f.value)) { f.classList.add('is-invalid'); const m = f.closest('.field').querySelector('.f-msg'); if (m) m.textContent = t(key); if (!first) first = f; }
      });
      err.textContent = first ? t('rq.fix') : '';
      if (first) first.focus();
      return !first;
    }
    form.addEventListener('input', (e) => { const f = e.target; if (f.classList.contains('is-invalid')) { f.classList.remove('is-invalid'); const m = f.closest('.field') && f.closest('.field').querySelector('.f-msg'); if (m) m.textContent = ''; } });
    function compose(ref) {
      const c = catById[el('cat').value];
      const d = el('date').value;
      let dateTxt = d; try { dateTxt = new Date(d + 'T00:00:00').toLocaleDateString(L.lang === 'te' ? 'te-IN' : 'en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { /* keep */ }
      let m = `${t('rq.wa')}\n\n`;
      m += `${t('rq.ref')}: ${ref}\n`;
      m += `${t('rq.item')}: ${el('item').value.trim()}\n`;
      m += `${t('rq.cat')}: ${c ? (L.lang === 'te' ? `${c.name.te} (${c.name.en})` : c.name.en) : ''}\n`;
      m += `${t('rq.qty')}: ${el('qty').value.trim()}\n`;
      m += `${t('rq.date')}: ${dateTxt}\n`;
      m += `${t('rq.name')}: ${el('name').value.trim()}\n`;
      m += `${t('rq.phone')}: ${el('phone').value.trim()}\n`;
      if (el('note') && el('note').value.trim()) m += `${t('rq.note')}: ${el('note').value.trim()}\n`;
      m += `\n— ${t('rq.footer')}`;
      return m;
    }
    let last = null;
    function send(via) {
      if (!validate()) return;
      const ref = 'R' + istToday().slice(2).replace(/-/g, '') + '-' + String(Date.now()).slice(-4);
      const msg = compose(ref);
      last = { via, msg, ref, name: el('name').value.trim(), item: el('item').value.trim(), phone: el('phone').value.trim() };
      try { const c = L.read('lsk.customer', {}); c.name = last.name; L.write('lsk.customer', c); } catch (e) { /* ignore */ }
      if (via === 'wa') window.open(L.waOrderURL(msg), '_blank', 'noopener');
      else location.href = `mailto:${S.email}?subject=${encodeURIComponent(`${t('rq.subject')} ${ref}: ${last.item}`)}&body=${encodeURIComponent(msg)}`;
      showDone();
    }
    function showDone() {
      if (!last) return;
      form.hidden = true; done.hidden = false;
      done.innerHTML = `<div class="rq-done">
        <div class="rq-tick">${icon('check')}</div>
        <span class="mono">${t('rq.ref')} ${esc(last.ref)}</span>
        <h3>${t('rq.received')}</h3>
        <p>${esc(t('rq.receivedText', { name: last.name, item: last.item, phone: last.phone }))}</p>
        <p class="rq-via">${esc(t('rq.sentVia', { via: last.via === 'wa' ? 'WhatsApp' : (L.lang === 'te' ? 'ఈమెయిల్' : 'email') }))}</p>
        <div class="rq-actions">
          <a class="btn btn-green btn-lg" href="${L.waOrderURL(last.msg)}" target="_blank" rel="noopener">${icon('whatsapp')}${t('rq.again')}: WhatsApp</a>
          <a class="btn btn-soft btn-lg" href="mailto:${S.email}?subject=${encodeURIComponent(`${t('rq.subject')} ${last.ref}: ${last.item}`)}&body=${encodeURIComponent(last.msg)}">${icon('mail')}${t('rq.again')}: Email</a>
          <button type="button" class="btn btn-dark btn-lg" data-rq-new>${icon('plus')}${t('rq.another')}</button>
        </div>
      </div>`;
      done.scrollIntoView({ block: 'center', behavior: reduce ? 'auto' : 'smooth' });
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); send('wa'); });
    $('[data-rq-mail]', form).addEventListener('click', () => send('mail'));
    done.addEventListener('click', (e) => { if (e.target.closest('[data-rq-new]')) { last = null; done.hidden = true; form.hidden = false; ['item', 'qty', 'date', 'note'].forEach((n) => { if (el(n)) el(n).value = ''; }); el('cat').value = ''; el('item').focus(); } });
    onLang(() => { if (last) showDone(); });
    if (location.hash === '#request') setTimeout(() => { const s = $('#request'); if (s) s.scrollIntoView({ block: 'start' }); if (params.get('item')) el('cat').focus({ preventScroll: true }); }, 300);
  }

  /* ======================= ABOUT ======================= */
  function about() {
    const box = $('#credits'); if (!box) return;
    fetch('assets/img/credits-all.json').then((r) => r.json()).then((list) => {
      const uns = list.filter((c) => /unsplash/i.test(c.license));
      const cc = list.filter((c) => !/unsplash/i.test(c.license));
      const seen = new Set();
      const unsHTML = uns.filter((c) => { if (seen.has(c.author)) return false; seen.add(c.author); return true; })
        .map((c) => `<a href="${esc(c.source_url)}" target="_blank" rel="noopener">${esc(c.author)}</a>`).join('');
      const ccHTML = cc.map((c) => `<li><a href="${esc(c.source_url)}" target="_blank" rel="noopener">${esc((c.title || c.file).replace(/\.(jpe?g|png|webp|tiff?)$/i, '').replace(/_/g, ' '))}</a> — ${esc(c.author || 'Unknown author')}, ${c.license_url ? `<a href="${esc(c.license_url)}" target="_blank" rel="noopener">${esc(c.license)}</a>` : esc(c.license)}</li>`).join('');
      box.innerHTML = `<p class="cr-note">Unsplash (Unsplash License):</p><div class="credits-names">${unsHTML}</div>` +
        (cc.length ? `<p class="cr-note">Wikimedia Commons (cropped and resized):</p><ul class="credits-cc">${ccHTML}</ul>` : '');
    }).catch(() => { box.innerHTML = '<span>Unsplash, Wikimedia Commons</span>'; });
  }

  /* ======================= POLICIES ======================= */
  function policy() {
    const links = $$('.toc a'); if (!links.length || !('IntersectionObserver' in window)) return;
    const map = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const io = new IntersectionObserver((ens) => {
      ens.forEach((en) => { if (!en.isIntersecting) return; links.forEach((a) => a.classList.remove('on')); const a = map.get(en.target.id); if (a) a.classList.add('on'); });
    }, { rootMargin: '-15% 0px -75% 0px' });
    $$('.prose h2[id]').forEach((h) => io.observe(h));
  }

  /* ======================= BRAND / LOGO ======================= */
  function brand() {
    const tiles = $('#brand-tiles'); if (!tiles) return;
    const name = 'Lakshmi Sowjanya';
    const sub = 'KIRANA & GENERAL STORES';
    const tag = 'Quality is our speciality';
    const markData = (theme) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(L.markSVG(theme).replace('<svg xmlns="http://www.w3.org/2000/svg" ', '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" '));
    const loadImg = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
    const fontsReady = () => (document.fonts ? Promise.all([document.fonts.load('600 80px Poppins'), document.fonts.load('500 30px Poppins'), document.fonts.load('italic 400 40px Fraunces')]) : Promise.resolve());
    const specs = {
      'logo-horizontal-cream': { w: 2400, h: 800, bg: '#FFF8E7', theme: 'light', ink: '#3E2723', layout: 'h' },
      'logo-horizontal-dark': { w: 2400, h: 800, bg: '#231511', theme: 'dark', ink: '#FFF8E7', layout: 'h' },
      'logo-stacked-cream': { w: 1600, h: 1600, bg: '#FFF8E7', theme: 'light', ink: '#3E2723', layout: 'v' },
      'logo-mark-transparent': { w: 1024, h: 1024, bg: null, theme: 'light', ink: '#3E2723', layout: 'm' },
      'whatsapp-profile-photo': { w: 1024, h: 1024, bg: '#2E7D32', theme: 'green', ink: '#FFF8E7', layout: 'm', circle: true }
    };
    async function makePNG(key) {
      const s = specs[key];
      await fontsReady();
      const cv = document.createElement('canvas'); cv.width = s.w; cv.height = s.h;
      const c = cv.getContext('2d');
      if (s.bg) { c.fillStyle = s.bg; c.fillRect(0, 0, s.w, s.h); }
      const mark = await loadImg(markData(s.theme));
      c.fillStyle = s.ink; c.textBaseline = 'alphabetic';
      if (s.layout === 'h') {
        const m = s.h * 0.62; const x0 = s.w * 0.08; const y0 = (s.h - m) / 2;
        c.drawImage(mark, x0, y0, m, m);
        c.font = `600 ${s.h * 0.2}px Poppins`; c.fillText(name, x0 + m + s.h * 0.08, s.h * 0.5);
        c.font = `500 ${s.h * 0.065}px Poppins`; if ('letterSpacing' in c) c.letterSpacing = `${s.h * 0.016}px`;
        c.globalAlpha = 0.75; c.fillText(sub, x0 + m + s.h * 0.085, s.h * 0.64); c.globalAlpha = 1;
      } else if (s.layout === 'v') {
        const m = s.w * 0.42; c.drawImage(mark, (s.w - m) / 2, s.h * 0.12, m, m);
        c.textAlign = 'center';
        c.font = `600 ${s.w * 0.085}px Poppins`; c.fillText(name, s.w / 2, s.h * 0.68);
        c.font = `500 ${s.w * 0.03}px Poppins`; if ('letterSpacing' in c) c.letterSpacing = `${s.w * 0.008}px`;
        c.globalAlpha = 0.75; c.fillText(sub, s.w / 2, s.h * 0.75); c.globalAlpha = 1;
        if ('letterSpacing' in c) c.letterSpacing = '0px';
        c.font = `italic 400 ${s.w * 0.04}px Fraunces`; c.fillStyle = '#2E7D32'; c.fillText(tag, s.w / 2, s.h * 0.85);
      } else {
        if (s.circle) { c.clearRect(0, 0, s.w, s.h); c.fillStyle = s.bg; c.beginPath(); c.arc(s.w / 2, s.h / 2, s.w / 2, 0, Math.PI * 2); c.fill(); }
        const m = s.w * (s.circle ? 0.66 : 0.9); c.drawImage(mark, (s.w - m) / 2, (s.h - m) / 2 + (s.circle ? s.h * 0.02 : 0), m, m);
      }
      const blob = await new Promise((r) => cv.toBlob(r, 'image/png'));
      const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = key + '.png';
      document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    }
    tiles.addEventListener('click', (e) => { const b = e.target.closest('[data-png]'); if (b) makePNG(b.dataset.png); });
  }

  const routes = { home, shop, product, wholesale, support, about, policy, brand };
  if (routes[page]) routes[page]();
})();
