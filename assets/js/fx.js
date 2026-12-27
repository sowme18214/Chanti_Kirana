/* ==========================================================================
   Motion & effects: reveals, statement highlight, drift, magnetic buttons,
   counters, thoranam (mango-leaf garland), dotted footer word, kolam drawing
   ========================================================================== */
(() => {
  'use strict';
  const L = window.LSK;
  const { $, $$ } = L;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ---------- Reveal on scroll ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      el.classList.add('is-in');
      if (el.hasAttribute('data-count')) countUp(el);
      io.unobserve(el);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }) : null;

  function observe(scope) {
    const els = $$('.reveal, .reveal-fade, .lines, .kolam-draw, [data-count]', scope || document);
    els.forEach((el) => {
      if (el.classList.contains('is-in') || el._obs) return;
      el._obs = true;
      if (el.classList.contains('kolam-draw')) prepKolam(el);
      if (!io || reduce) { el.classList.add('is-in'); if (el.hasAttribute('data-count')) countUp(el, true); return; }
      io.observe(el);
    });
    // stagger children of [data-stagger]
    $$('[data-stagger]', scope || document).forEach((wrap) => {
      Array.from(wrap.children).forEach((c, i) => { if (!c.style.getPropertyValue('--d')) c.style.setProperty('--d', (i * (+wrap.dataset.stagger || 0.07)).toFixed(2) + 's'); });
    });
  }

  function prepKolam(svg) {
    $$('path, circle.ring', svg).forEach((p) => {
      try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) { /* ignore */ }
    });
  }

  /* ---------- Counters ---------- */
  function countUp(el, instant) {
    const to = parseFloat(el.dataset.count);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    const sup = el.dataset.sup ? `<sup>${el.dataset.sup}</sup>` : '';
    if (instant || reduce) { el.innerHTML = pre + to + suf + sup; return; }
    const dur = 1600; const t0 = performance.now();
    const step = (now) => {
      const k = clamp((now - t0) / dur, 0, 1);
      const e = 1 - Math.pow(2, -10 * k);
      el.innerHTML = pre + Math.round(to * e) + suf + sup;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ---------- Statement: words light up as you scroll ---------- */
  function splitStatement(el) {
    if (!el) return;
    const walk = (node, key) => {
      Array.from(node.childNodes).forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); return; }
            const s = document.createElement('span'); s.className = 'w' + (key ? ' key' : ''); s.textContent = part; frag.append(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && !n.classList.contains('w')) {
          walk(n, key || n.classList.contains('key'));
        }
      });
    };
    walk(el, false);
    el._words = $$('.w', el);
  }
  const statements = [];
  function initStatements() {
    statements.length = 0;
    $$('[data-statement]').forEach((el) => { splitStatement(el); statements.push(el); });
    updateStatements();
  }
  function updateStatements() {
    const vh = window.innerHeight;
    statements.forEach((el) => {
      const words = el._words || [];
      if (reduce) { words.forEach((w) => w.classList.add('on')); return; }
      const r = el.getBoundingClientRect();
      const p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3), 0, 1);
      const on = Math.floor(p * words.length * 1.08);
      words.forEach((w, i) => w.classList.toggle('on', i < on));
    });
  }

  /* ---------- Drift: floating photos (scroll + pointer parallax) ---------- */
  const drifts = [];
  function initDrift() {
    drifts.length = 0;
    $$('[data-drift]').forEach((sec) => {
      const cards = $$('.drift-card', sec).map((c) => ({ el: c, depth: parseFloat(c.dataset.depth || '0.5') }));
      const d = { sec, cards, mx: 0, my: 0, tx: 0, ty: 0 };
      if (fine && !reduce) {
        sec.addEventListener('pointermove', (e) => {
          const r = sec.getBoundingClientRect();
          d.tx = (e.clientX - r.left) / r.width - 0.5;
          d.ty = (e.clientY - r.top) / r.height - 0.5;
        });
        sec.addEventListener('pointerleave', () => { d.tx = 0; d.ty = 0; });
      }
      drifts.push(d);
    });
  }
  function updateDrift() {
    if (reduce) return;
    const vh = window.innerHeight;
    drifts.forEach((d) => {
      const r = d.sec.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      const prog = (r.top + r.height / 2 - vh / 2) / vh;
      d.mx += (d.tx - d.mx) * 0.08; d.my += (d.ty - d.my) * 0.08;
      d.cards.forEach(({ el, depth }) => {
        el.style.setProperty('--sy', (-prog * depth * 280).toFixed(1) + 'px');
        el.style.setProperty('--mx', (-d.mx * depth * 60).toFixed(1) + 'px');
        el.style.setProperty('--my', (-d.my * depth * 40).toFixed(1) + 'px');
      });
    });
  }

  /* ---------- Magnetic buttons ---------- */
  let magEl = null;
  if (fine && !reduce) {
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('.magnetic');
      if (magEl && magEl !== el) { magEl.style.transform = ''; magEl = null; }
      if (!el) return;
      magEl = el;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.22;
      const y = (e.clientY - r.top - r.height / 2) * 0.32;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    }, { passive: true });
    document.addEventListener('pointerleave', () => { if (magEl) { magEl.style.transform = ''; magEl = null; } });
  }

  /* ---------- Thoranam: mango leaves and marigolds ---------- */
  function buildThoranam(el) {
    const W = Math.max(320, Math.round(el.getBoundingClientRect().width));
    const H = 96, sag = 12;
    const yAt = (x) => 8 + 4 * sag * (x / W) * (1 - x / W);
    const gap = W < 640 ? 30 : 40;
    const n = Math.max(8, Math.floor(W / gap));
    const greens = ['#2E7D32', '#3D9142', '#246B29', '#358A3A'];
    let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">`;
    s += `<path d="M0 8Q${W / 2} ${8 + 2 * sag} ${W} 8" stroke="#6B4423" stroke-width="2.6" fill="none"/>`;
    s += `<path d="M0 9.5Q${W / 2} ${9.5 + 2 * sag} ${W} 9.5" stroke="#A0703F" stroke-width="1" stroke-dasharray="3 4" fill="none"/>`;
    for (let i = 0; i < n; i++) {
      const x = (i + 0.5) * (W / n);
      const y = yAt(x);
      const dl = (-((i * 0.53) % 4)).toFixed(2);
      const sd = (3.2 + (i % 5) * 0.35).toFixed(2);
      if (i % 3 === 1) {
        let petals = '';
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * Math.PI * 2;
          petals += `<circle cx="${(6.2 * Math.cos(a)).toFixed(1)}" cy="${(20 + 6.2 * Math.sin(a)).toFixed(1)}" r="3.6" fill="${k % 2 ? '#E2560B' : '#F07A12'}"/>`;
        }
        s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="leaf" style="--dl:${dl}s;--sd:${sd}s"><path d="M0 0v12" stroke="#6B4423" stroke-width="1.3"/>${petals}<circle cy="20" r="5" fill="#F99A1C"/><circle cy="20" r="2.1" fill="#9C3A05"/></g></g>`;
      } else {
        const len = 44 + (i % 4) * 5;
        const c = greens[i % greens.length];
        s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><g class="leaf" style="--dl:${dl}s;--sd:${sd}s">` +
          `<path d="M0 0C8.5 ${(len * 0.16).toFixed(1)} 10 ${(len * 0.58).toFixed(1)} 0 ${len}C-10 ${(len * 0.58).toFixed(1)} -8.5 ${(len * 0.16).toFixed(1)} 0 0Z" fill="${c}"/>` +
          `<path d="M0 4V${len - 7}" stroke="rgba(255,255,255,.3)" stroke-width="1.1" fill="none"/>` +
          `<path d="M-3.5 2.5 0 0 3.5 2.5" stroke="#1E5A22" stroke-width="1.4" fill="none"/></g></g>`;
      }
    }
    el.innerHTML = s + '</svg>';
  }
  function initThoranam() { $$('.thoranam').forEach(buildThoranam); }

  /* ---------- Dotted footer word ---------- */
  let dotsState = null;
  function initDots() {
    const wrap = $('.f-dots'); if (!wrap) return;
    if (dotsState && dotsState.wrap === wrap) return;
    const canvas = document.createElement('canvas');
    wrap.prepend(canvas);
    const ctx = canvas.getContext('2d');
    const word = 'ధన్యవాదాలు';
    const st = { wrap, canvas, ctx, dots: [], W: 0, H: 0, dpr: 1, mx: -9999, my: -9999, vis: false, raf: 0, t: 0 };
    dotsState = st;
    function build() {
      const r = wrap.getBoundingClientRect();
      st.W = Math.round(r.width); st.H = Math.round(r.height);
      if (!st.W || !st.H) return;
      st.dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = st.W * st.dpr; canvas.height = st.H * st.dpr;
      const off = document.createElement('canvas'); off.width = st.W; off.height = st.H;
      const o = off.getContext('2d');
      let fs = st.H * 0.92;
      o.font = `700 ${fs}px "Baloo Tammudu 2", "Nirmala UI", "Noto Sans Telugu", sans-serif`;
      const w = o.measureText(word).width;
      if (w > st.W * 0.94) { fs *= (st.W * 0.94) / w; o.font = `700 ${fs}px "Baloo Tammudu 2", "Nirmala UI", "Noto Sans Telugu", sans-serif`; }
      o.textAlign = 'center'; o.textBaseline = 'middle'; o.fillStyle = '#000';
      o.fillText(word, st.W / 2, st.H * 0.54);
      const data = o.getImageData(0, 0, st.W, st.H).data;
      const step = st.W < 700 ? 6 : 9;
      st.step = step;
      st.dots = [];
      for (let y = step / 2; y < st.H; y += step) {
        for (let x = step / 2; x < st.W; x += step) {
          const a = data[((y | 0) * st.W + (x | 0)) * 4 + 3];
          if (a > 110) st.dots.push({ x, y, r: 0 });
        }
      }
      draw(true);
    }
    function draw(force) {
      const { ctx: c, dots, dpr } = st;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      c.clearRect(0, 0, st.W, st.H);
      const R = st.W < 700 ? 80 : 140;
      const base = st.step * 0.26;
      let active = false;
      for (const d of dots) {
        const dx = d.x - st.mx, dy = d.y - st.my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const k = dist < R ? 1 - dist / R : 0;
        const target = base + k * st.step * 0.34;
        d.r += (target - d.r) * (force ? 1 : 0.18);
        if (Math.abs(target - d.r) > 0.02) active = true;
        const hot = k > 0.02;
        c.fillStyle = hot ? `rgba(249,168,37,${(0.35 + k * 0.65).toFixed(3)})` : 'rgba(255,248,231,.17)';
        c.beginPath();
        c.arc(d.x + (hot ? dx * k * 0.08 : 0), d.y + (hot ? dy * k * 0.08 : 0), Math.max(0.6, d.r), 0, 6.2832);
        c.fill();
      }
      return active;
    }
    function loop() {
      st.raf = 0;
      if (!st.vis) return;
      if (draw(false)) st.raf = requestAnimationFrame(loop);
    }
    const kick = () => { if (!st.raf) st.raf = requestAnimationFrame(loop); };
    if (fine && !reduce) {
      wrap.parentElement.addEventListener('pointermove', (e) => {
        const r = canvas.getBoundingClientRect();
        st.mx = e.clientX - r.left; st.my = e.clientY - r.top; kick();
      });
      wrap.parentElement.addEventListener('pointerleave', () => { st.mx = -9999; st.my = -9999; kick(); });
    }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((en) => { st.vis = en[0].isIntersecting; if (st.vis) kick(); }).observe(wrap);
    } else st.vis = true;
    const fontReady = document.fonts && document.fonts.load ? document.fonts.load('700 100px "Baloo Tammudu 2"', word).catch(() => null) : Promise.resolve();
    fontReady.then(build);
    st.rebuild = build;
  }

  /* ---------- Frame loop for scroll-linked effects ---------- */
  let ticking = false;
  function frame() {
    ticking = false;
    updateStatements();
    updateDrift();
    if (drifts.length && !reduce) { ticking = true; requestAnimationFrame(frame); }
  }
  function kickFrame() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  window.addEventListener('scroll', kickFrame, { passive: true });

  let rz = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rz);
    rz = setTimeout(() => { initThoranam(); if (dotsState && dotsState.rebuild) dotsState.rebuild(); updateStatements(); }, 180);
  });

  /* ---------- Boot + re-init after language change ---------- */
  function boot() {
    observe();
    initStatements();
    initDrift();
    initThoranam();
    initDots();
    kickFrame();
  }
  window.addEventListener('layout:mount', () => {
    observe($('[data-footer]'));
    initThoranam();
    dotsState = null; initDots();
  });
  window.addEventListener('lang:change', () => {
    initStatements();
    observe();
  });

  L.fx = { observe, buildThoranam, kickFrame, updateStatements };
  boot();
})();
