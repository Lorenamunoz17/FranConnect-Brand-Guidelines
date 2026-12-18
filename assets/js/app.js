/* =========================================================================
   FranConnect Brand Guidelines — App: routing, navigation, motion, interactions
   Works from file:// — no server, no build, no dependencies.
   ========================================================================= */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const { esc, logo, svg, I, contrast } = FC.ui;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const store = {
    get(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } },
    lget(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    lset(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  /* ---------------- Routes (flat, ordered) ---------------- */
  const routes = [
    { path: '', kind: 'cover', title: 'Cover', crumb: [] },
    { path: 'contents', kind: 'contents', title: 'Contents', crumb: ['Contents'] }
  ];
  FC.chapters.forEach((c) => {
    routes.push({ path: c.id, kind: 'chapter', chapter: c, title: `${c.num} ${c.title}`, crumb: [`${c.num} ${c.title}`] });
    c.sections.forEach((s) => routes.push({ path: `${c.id}/${s.id}`, kind: 'section', chapter: c, section: s, title: `${s.num} ${s.title}`, crumb: [`${c.num} ${c.title}`, `${s.num} ${s.title}`] }));
  });
  const idxOf = (p) => routes.findIndex((r) => r.path === p);
  const parseHash = () => decodeURIComponent((location.hash || '').replace(/^#\/?/, '').replace(/\/$/, ''));

  const view = $('#view'), main = $('#main'), app = $('#app');
  let current = -1, busy = false, io = null;

  /* ---------------- Sidebar ---------------- */
  function buildNav() {
    const nav = $('#nav-tree');
    nav.innerHTML = `
      <li><a class="nv nv-top" href="#/" data-path="" title="Cover"><span class="nv-ico">${I.arrow}</span><span class="nv-t">Cover</span></a></li>
      <li><a class="nv nv-top" href="#/contents" data-path="contents" title="Contents"><span class="nv-ico nv-grid"><i></i><i></i><i></i><i></i></span><span class="nv-t">Contents</span></a></li>
      ${FC.chapters.map((c) => `
      <li class="nv-ch" data-ch="${c.id}">
        <div class="nv-row">
          <a class="nv nv-chap" href="#/${c.id}" data-path="${c.id}" title="${esc(c.num + ' ' + c.title)}"><span class="nv-num">${c.num}</span><span class="nv-t">${esc(c.title)}</span></a>
          <button class="nv-tog" aria-expanded="false" aria-controls="nv-sub-${c.id}" aria-label="Expand ${esc(c.title)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 10 4 4 4-4"/></svg></button>
        </div>
        <div class="nv-sub" id="nv-sub-${c.id}"><ul>
          ${c.sections.map((s) => `<li><a class="nv nv-sec" href="#/${c.id}/${s.id}" data-path="${c.id}/${s.id}"><span class="nv-sn">${s.num}</span><span class="nv-t">${esc(s.title)}</span></a></li>`).join('')}
        </ul></div>
      </li>`).join('')}`;
    $$('.nv-tog', nav).forEach((b) => b.addEventListener('click', () => toggleCh(b.closest('.nv-ch'))));
    $('#sb-logo').innerHTML = logo('logo-white');
    $('#sb-mark').innerHTML = logo('mark-white');
  }
  function toggleCh(li, force) {
    const open = force !== undefined ? force : !li.classList.contains('open');
    li.classList.toggle('open', open);
    $('.nv-tog', li).setAttribute('aria-expanded', String(open));
  }
  function updateNav(r) {
    $$('.nv').forEach((a) => {
      const on = a.dataset.path === r.path;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    $$('.nv-ch').forEach((li) => {
      const inCh = r.chapter && li.dataset.ch === r.chapter.id;
      li.classList.toggle('in', !!inCh);
      if (r.chapter) toggleCh(li, !!inCh);
    });
    const i = idxOf(r.path), n = routes.length;
    $('#sb-count').textContent = `${String(i + 1).padStart(2, '0')} / ${n}`;
    $('#sb-prog').style.setProperty('--p', ((i + 1) / n).toFixed(3));
  }
  const setCollapsed = (v) => {
    app.classList.toggle('sb-collapsed', v);
    $('#sb-collapse').setAttribute('aria-expanded', String(!v));
    $('#sb-collapse').setAttribute('aria-label', v ? 'Expand sidebar' : 'Collapse sidebar');
    store.lset('fc-sb', v ? '1' : '0');
  };
  const setDrawer = (v) => {
    app.classList.toggle('drawer-open', v);
    $('#menu-btn').setAttribute('aria-expanded', String(v));
    if (v) setTimeout(() => { const a = $('.nv.active') || $('.nv'); a && a.focus(); }, 50);
  };

  /* ---------------- Top bar ---------------- */
  function updateBar(r, i) {
    const crumb = $('#crumb');
    crumb.innerHTML = r.crumb.map((c, k) => `<span class="${k === r.crumb.length - 1 ? 'cur' : ''}">${esc(c)}</span>`).join('<i aria-hidden="true">/</i>');
    $('#pg-count').textContent = `${String(i + 1).padStart(2, '0')} / ${routes.length}`;
    const prev = routes[i - 1], next = routes[i + 1];
    const pb = $('#tb-prev'), nb = $('#tb-next');
    pb.toggleAttribute('disabled', !prev); nb.toggleAttribute('disabled', !next);
    pb.setAttribute('aria-label', prev ? `Previous: ${prev.title}` : 'Previous');
    nb.setAttribute('aria-label', next ? `Next: ${next.title}` : 'Next');
    document.title = `${r.kind === 'cover' ? '' : r.title + ' — '}FC Brandbook Guideline`;
  }
  function pager(i) {
    const prev = routes[i - 1], next = routes[i + 1];
    const card = (r, dir) => r ? `<a class="pg pg--${dir}" href="#/${r.path}"><small>${dir === 'prev' ? 'Previous' : 'Next'}</small><span>${esc(r.title)}</span>${I.arrow}</a>` : '<span></span>';
    return `<footer class="pager"><nav class="pager-nav" aria-label="Pagination">${card(prev, 'prev')}${card(next, 'next')}</nav>
      <div class="sig"><a href="#/contents" class="sig-idx"><span class="nv-grid"><i></i><i></i><i></i><i></i></span>Back to index</a><p class="kbd-tip">Tip: use the <kbd>←</kbd> <kbd>→</kbd> keys to move between pages</p><p><b>${FC.meta.signature[0]}</b> ${FC.meta.signature[1]}</p></div></footer>`;
  }

  /* ---------------- Render ---------------- */
  function pageHTML(r, i) {
    if (r.kind === 'cover') return FC.views.cover();
    if (r.kind === 'contents') return FC.views.contents();
    if (r.kind === 'chapter') return FC.views.chapter(r.chapter);
    const key = `${r.chapter.id}/${r.section.id}`;
    return `<article class="page page--${r.chapter.id} page--${r.section.id}" aria-labelledby="h-${r.section.id}">
      <div class="waves" aria-hidden="true"></div>
      <div class="wrap">${FC.views[key](r.section)}</div></article>`;
  }

  function go() {
    const lbx = document.getElementById("lightbox"); if (lbx && lbx.open) lbx.close();
    let p = parseHash();
    let i = idxOf(p);
    if (i < 0) { i = 0; history.replaceState(null, '', '#/'); }
    if (i === current) return;
    const first = current === -1;
    const dir = i > current ? 1 : -1;
    current = i;
    const r = routes[i];
    updateNav(r); updateBar(r, i);
    app.dataset.kind = r.kind;
    setDrawer(false);

    const swap = () => {
      view.innerHTML = `<div class="screen screen--${r.kind}" data-dir="${dir}">${pageHTML(r, i)}</div>`;
      main.scrollTop = 0;
      const h = $('h1', view); if (h && r.section) h.id = `h-${r.section.id}`;
      bindPage(r);
      fitPage(r); fitSoon();
      requestAnimationFrame(() => requestAnimationFrame(() => {
        $('.screen', view).classList.add('is-in');
        observe();
        if (!first && h) h.focus({ preventScroll: true });
      }));
      progress();
      busy = false;
    };
    const old = $('.screen', view);
    if (old && !reduce.matches) {
      busy = true;
      old.dataset.dir = dir;
      old.classList.add('is-out');
      setTimeout(swap, 260);
    } else swap();
  }

  /* Fit single-screen sections: shrink slightly instead of scrolling a little */
  const FIT_MIN = 0.78;
  let fitR = null;
  function fitPage(r) {
    if (r) fitR = r;
    const wrap = $('.screen .wrap', view);
    if (!wrap) return;
    wrap.style.zoom = '';
    const k = fitR && fitR.section ? `${fitR.chapter.id}/${fitR.section.id}` : '';
    if (k === 'checker/check' || k === 'iconography/library' || innerWidth < 961 || innerHeight < 560 || !('zoom' in wrap.style)) return;
    let z = 1;
    for (let n = 0; n < 5; n++) {
      const over = main.scrollHeight - main.clientHeight;
      if (over <= 2) break;
      const h = wrap.getBoundingClientRect().height;
      z = Math.max(FIT_MIN, z * ((h - over) / h) - 0.003);
      wrap.style.zoom = z.toFixed(3);
      if (z === FIT_MIN) break;
    }
    if (main.scrollHeight - main.clientHeight > 2) wrap.style.zoom = '';
  }
  function fitSoon() {
    $$('.screen img', view).forEach((im) => { if (!im.complete) im.addEventListener('load', () => fitPage(), { once: true }); });
  }
  let fitT;
  window.addEventListener('resize', () => { clearTimeout(fitT); fitT = setTimeout(() => fitPage(), 150); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fitPage());

  /* Reveal on scroll (within the main scroller) */
  function observe() {
    if (io) io.disconnect();
    const els = $$('[data-a]', view);
    if (reduce.matches || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
    io = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { root: main, rootMargin: '0px 0px -6% 0px', threshold: 0.08 });
    els.forEach((e) => io.observe(e));
  }

  function progress() {
    const max = main.scrollHeight - main.clientHeight;
    const p = max > 4 ? main.scrollTop / max : 1;
    $('#read-prog').style.setProperty('--p', p.toFixed(4));
    $('#read-prog').setAttribute('aria-valuenow', Math.round(p * 100));
    app.classList.toggle('scrolled', main.scrollTop > 24);
  }

  /* ---------------- Utilities ---------------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast');
    t.innerHTML = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 1900);
  }
  async function copy(text, label) {
    let ok = false;
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); ok = true; } } catch (e) { ok = false; }
    if (!ok) {
      const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;left:-9999px';
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
    }
    const sw = /^#[0-9A-F]{6}$/i.test(text) ? `<i class="t-sw" style="background:${text}"></i>` : '';
    toast(ok ? `${sw}<span>Copied ${esc(label || '')} <b>${esc(text.length > 46 ? text.slice(0, 44) + '…' : text)}</b></span>` : `<span>Press Ctrl/⌘+C to copy: <b>${esc(text)}</b></span>`);
  }
  function download(key, ext) {
    const src = FC_ASSETS.logos[key] || FC_ASSETS.icons[key];
    const name = (FC_ASSETS.logos[key] ? 'franconnect-' : 'franconnect-icon-') + key.replace(/^logo-/, 'logo-');
    const save = (blob, fn) => { const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast(`<span>Downloading <b>${esc(fn)}</b></span>`); };
    /* Logos ship as real files: a plain same-origin link downloads in every browser */
    if (FC_ASSETS.logos[key] && location.protocol !== 'file:') {
      const a = document.createElement('a'); a.href = `assets/logos/${name}.${ext}`; a.download = `${name}.${ext}`;
      document.body.appendChild(a); a.click(); a.remove();
      return toast(`<span>Downloading <b>${esc(name + '.' + ext)}</b></span>`);
    }
    const blob = new Blob([src], { type: 'image/svg+xml' });
    if (ext === 'svg') return save(blob, name + '.svg');
    const m = src.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/); const w = +m[1], h = +m[2];
    const W = key.includes('logo') ? 2400 : 1200, H = Math.round(W * h / w);
    const img = new Image(); const u = URL.createObjectURL(blob);
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      c.getContext('2d').drawImage(img, 0, 0, W, H); URL.revokeObjectURL(u);
      try { c.toBlob((b) => (b ? save(b, name + '.png') : (location.href = `assets/logos/${name}.png`)), 'image/png'); } catch (e) { window.open(`assets/logos/${name}.png`, '_blank'); }
    };
    img.onerror = () => window.open(`assets/logos/${name}.png`, '_blank');
    img.src = u;
  }

  /* ---------------- Lightbox ---------------- */
  const dlg = $('#lightbox');
  function openLB(html, cap) {
    $('#lb-body').innerHTML = html; $('#lb-cap').innerHTML = cap || '';
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    requestAnimationFrame(() => dlg.classList.add('show'));
  }
  function closeLB() { dlg.classList.remove('show'); setTimeout(() => dlg.close ? dlg.close() : dlg.removeAttribute('open'), reduce.matches ? 0 : 220); }
  dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('[data-lb-close]')) closeLB(); });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); closeLB(); });

  function logoLB(key) {
    const v = FC.logo.variations.find((x) => x.key === key);
    const keys = key === 'mark' ? [['mark', 'light'], ['mark-white', 'dark']] : [[key, key === 'logo-white' ? 'dark' : 'light']];
    openLB(`<div class="lb-logos">${keys.map(([k, t]) => `<div class="lb-logo lb-${t}">${logo(k)}</div>`).join('')}</div>
      <div class="lb-meta"><h2 class="h-md">${esc(v.name)} ${v.nameNote ? esc(v.nameNote) : ''}</h2><p>${esc(v.desc)}</p><div class="chips">${v.files.map(([k, e]) => `<button class="chip" data-dl="${k}" data-ext="${e}">${I.dl}${k.includes('white') && keys.length > 1 ? 'White ' : ''}${e.toUpperCase()}</button>`).join('')}</div></div>`);
  }
  function iconLB(key) {
    openLB(`<div class="lb-icon">${svg(key, 'ico')}</div><div class="lb-meta"><h2 class="h-md">${esc(FC.icons.labels[key] || key)}</h2><p>${key.startsWith('illustrative') ? 'Illustrative icon' : 'Outline icon'} · vector (SVG)</p><div class="chips"><button class="chip" data-dl="${key}" data-ext="svg">${I.dl}SVG</button></div></div>`);
  }

  /* ---------------- Icon library ---------------- */
  const fold = (t) => String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function libItem(slug) { const L = window.FC_ICON_LIBRARY; return L && L.items.find((x) => x.slug === slug); }
  function libLB(slug) {
    const x = libItem(slug); if (!x) return;
    const L = window.FC_ICON_LIBRARY, cat = L.cats.find((c) => c.id === x.cat);
    const f = (ext, wide) => `assets/icon-library/${ext}/${x.slug}${wide ? '-wide' : ''}.${ext}`;
    const a = (ext, wide, label) => `<a class="chip${wide ? '' : ' chip--solid'}" href="${f(ext, wide)}" download="franconnect-${x.slug}${wide ? '-wide' : ''}.${ext}">${I.dl}${label}</a>`;
    openLB(`<div class="lb-icon lb-icon--lib"><img src="${f('svg')}" alt="${esc(x.name)} icon"></div><div class="lb-meta"><h2 class="h-md">${esc(x.name)}</h2><p>${esc(cat ? cat.name : '')} · ${x.style === 'outline' ? 'Style 1 · Outline icon' : 'Style 2 · Illustrated icon'}</p><div class="chips">${a('svg', false, 'SVG')}${a('png', false, 'PNG')}${x.wide ? a('svg', true, 'Wide SVG') + a('png', true, 'Wide PNG') : ''}</div></div>`);
  }
  function bindLibrary() {
    const L = window.FC_ICON_LIBRARY; if (!L) return;
    const q = $('#lib-q'), clr = $('#lib-clear'), cnt = $('#lib-count'), empty = $('#lib-empty');
    const cards = $$('.lib-card');
    const hay = new Map(L.items.map((x) => { const c = L.cats.find((k) => k.id === x.cat) || {}; const st = (L.styles || []).find((k) => k.id === x.style) || {}; return [x.slug, fold(`${x.name} ${c.name || ''} ${c.kw || ''} ${x.kw || ''} ${st.name || ''} ${x.style === 'outline' ? 'line linea lineal outline style 1 estilo 1' : 'illustrated ilustrado color style 2 estilo 2 engage'}`)]; }));
    const run = () => {
      const terms = fold(q.value.trim()).split(/\s+/).filter(Boolean);
      const cat = ($('input[name=lib-cat]:checked') || {}).value || '';
      const sty = ($('input[name=lib-style]:checked') || {}).value || '';
      let n = 0;
      cards.forEach((el) => {
        const h = hay.get(el.dataset.lib) || '';
        const show = (!cat || el.dataset.cat === cat) && (!sty || el.dataset.style === sty) && terms.every((t) => h.includes(t));
        el.hidden = !show; if (show) n++;
      });
      const per = {}; let tot = 0;
      cards.forEach((el) => { const h = hay.get(el.dataset.lib) || ''; if ((!sty || el.dataset.style === sty) && terms.every((t) => h.includes(t))) { per[el.dataset.cat] = (per[el.dataset.cat] || 0) + 1; tot++; } });
      $$('input[name=lib-cat]').forEach((r) => { const em = r.nextElementSibling.querySelector('em'); if (em) em.textContent = r.value ? (per[r.value] || 0) : tot; });
      clr.hidden = !q.value;
      empty.hidden = n > 0; $('#lib-empty-q').textContent = q.value ? `“${q.value.trim()}”` : 'this filter';
      cnt.textContent = n === L.items.length ? `${n} icons` : `${n} of ${L.items.length} icons`;
    };
    q.addEventListener('input', run);
    q.addEventListener('keydown', (e) => { if (e.key === 'Escape' && q.value) { q.value = ''; run(); e.stopPropagation(); } });
    clr.addEventListener('click', () => { q.value = ''; run(); q.focus(); });
    $$('input[name=lib-cat], input[name=lib-style]').forEach((r) => r.addEventListener('change', run));
    $('#lib-reset').addEventListener('click', () => { q.value = ''; $('input[name=lib-cat][value=""]').checked = true; $('input[name=lib-style][value=""]').checked = true; run(); q.focus(); });
    run();
    bindGenerator(q);
  }

  /* AI icon generator (served by /api/icon on Vercel) */
  function bindGenerator(q) {
    const form = $('#lib-gen-form'); if (!form) return;
    const nameI = $('#lib-gen-name'), detI = $('#lib-gen-details'), btn = $('#lib-gen-btn'), msg = $('#lib-gen-msg');
    const out = $('#lib-gen-out'), prev = $('#lib-gen-prev');
    let last = null, busyGen = false;
    const say = (t, kind = '') => { msg.textContent = t; msg.dataset.kind = kind; };
    const slug = (t) => fold(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'icon';
    const save = (blob, fn) => { const u = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = u; a.download = fn; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); toast(`<span>Downloading <b>${esc(fn)}</b></span>`); };
    const MSG = { not_configured: 'The generator is not set up yet. An admin needs to add the API key in Vercel.', rate_limited: 'Hourly limit reached. Try again later.', timeout: 'It took too long. Try again.', invalid_svg: 'The result was not usable. Try again or rephrase it.', forbidden_origin: 'The generator only works on the official site.' };
    async function generate() {
      if (busyGen) return;
      const name = nameI.value.trim();
      if (name.length < 2) { say('Describe the icon first.', 'warn'); nameI.focus(); return; }
      const style = ($('input[name=lib-gen-style]:checked') || {}).value || 'outline';
      busyGen = true; btn.disabled = true; btn.textContent = 'Generating…'; say(style === 'illustrated' ? 'Drawing the illustration — this can take up to a minute.' : 'Drawing the icon — this takes a few seconds.', 'info');
      form.classList.add('is-busy');
      try {
        const r = await fetch('api/icon', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ name, details: detI.value.trim(), style }) });
        const j = await r.json().catch(() => null);
        if (!j) throw Object.assign(new Error('x'), { code: r.status === 404 ? 'not_available' : 'bad_response' });
        if (j.status !== 'ok') throw Object.assign(new Error('x'), { code: j.error && j.error.code, text: j.error && j.error.message });
        last = { svg: j.data.svg, style, name };
        prev.innerHTML = `<img alt="${esc(name)} icon" src="${URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml' }))}">`;
        prev.dataset.style = style;
        $('#lib-gen-title').textContent = name;
        $('#lib-gen-sub').textContent = ` · ${style === 'illustrated' ? 'Style 2 · Illustrated' : 'Style 1 · Outline'} · AI draft`;
        out.hidden = false; say('');
        out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (e) {
        say(e.code === 'not_available' ? 'The generator works on the Vercel site only.' : (MSG[e.code] || e.text || 'Something went wrong. Try again.'), 'warn');
      } finally { busyGen = false; btn.disabled = false; btn.textContent = 'Generate icon'; form.classList.remove('is-busy'); }
    }
    form.addEventListener('submit', (e) => { e.preventDefault(); generate(); });
    $('#lib-gen-again').addEventListener('click', generate);
    $('#lib-gen-svg').addEventListener('click', () => last && save(new Blob([last.svg], { type: 'image/svg+xml' }), `franconnect-${slug(last.name)}.svg`));
    $('#lib-gen-png').addEventListener('click', () => {
      if (!last) return;
      const vb = last.svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), w = vb ? +vb[1] : 1, h = vb ? +vb[2] : 1;
      const W = 1000, H = Math.round(W * h / w), img = new Image(), u = URL.createObjectURL(new Blob([last.svg], { type: 'image/svg+xml' }));
      img.onload = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, 0, 0, W, H); URL.revokeObjectURL(u); c.toBlob((b) => b && save(b, `franconnect-${slug(last.name)}.png`), 'image/png'); };
      img.src = u;
    });
    $('#lib-make').addEventListener('click', () => {
      nameI.value = q.value.trim(); $('#lib-gen').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => nameI.focus({ preventScroll: true }), 400);
    });
  }

  /* ---------------- Global delegated events ---------------- */
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-copy]'); if (c) { copy(c.dataset.copy, c.dataset.copyLabel); return; }
    const d = e.target.closest('[data-dl]'); if (d) { download(d.dataset.dl, d.dataset.ext); return; }
    const z = e.target.closest('[data-zoom]'); if (z) { openLB(`<img class="lb-img" src="${z.dataset.zoom}" alt="">`, esc(z.dataset.caption || '')); return; }
    const zl = e.target.closest('[data-zoom-logo]'); if (zl) { logoLB(zl.dataset.zoomLogo); return; }
    const zi = e.target.closest('[data-zoom-icon]'); if (zi) { iconLB(zi.dataset.zoomIcon); return; }
    const lb = e.target.closest('[data-lib]'); if (lb) { libLB(lb.dataset.lib); return; }
  });

  document.addEventListener('keydown', (e) => {
    if (dlg.open) return;
    const t = e.target, tag = (t.tagName || '').toLowerCase();
    if (t.isContentEditable || ['input', 'textarea', 'select'].includes(tag) || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' && main.scrollTop + main.clientHeight >= main.scrollHeight - 2) { nav(1); hideHint(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { nav(-1); hideHint(); e.preventDefault(); }
    else if (e.key === 'Escape' && app.classList.contains('drawer-open')) setDrawer(false);
  });
  function nav(d) { if (busy) return; const r = routes[current + d]; if (r) location.hash = '#/' + r.path; }

  /* ---------------- Per-page bindings ---------------- */
  function bindPage(r) {
    const k = r.section ? `${r.chapter.id}/${r.section.id}` : r.kind;

    if (k === 'checker/check' && FC.checker) FC.checker.mount();

    if (k === 'iconography/library') bindLibrary();

    if (k === 'logo/clear-space') {
      const t = $('#cs-toggle'), box = $('#clearspace');
      t.addEventListener('change', () => box.classList.toggle('is-guides', t.checked));
    }

    if (k === 'logo/backgrounds') {
      const all = FC.logo.backgrounds.flatMap((g) => g.items);
      const stage = $('#bg-stage'), lw = $('#bg-stage-logo'), verdict = $('#bg-verdict');
      const upd = () => {
        const b = all.find((x) => x.id === $('input[name=bg]:checked').value);
        const pick = $('input[name=lv]:checked').value;
        const v = pick === 'auto' ? b.logo : pick;
        $$('.stage-bg', stage).forEach((s) => s.classList.toggle('on', s.dataset.bg === b.id));
        stage.dataset.tone = b.tone;
        if (lw.dataset.v !== v) { lw.classList.remove('pop'); void lw.offsetWidth; lw.innerHTML = logo(v); lw.dataset.v = v; lw.classList.add('pop'); }
        const ok = v === b.logo;
        verdict.className = 'stage-verdict ' + (ok ? 'ok' : 'bad');
        verdict.innerHTML = ok ? `${I.check}<span>Approved — ${v === 'logo-white' ? 'white logo' : 'primary logo'} on ${esc(b.label.toLowerCase())}</span>`
          : `${I.x}<span>Not approved — use the ${b.logo === 'logo-white' ? 'white logo' : 'primary logo'} on this background</span>`;
      };
      $$('input[name=bg], input[name=lv]').forEach((x) => x.addEventListener('change', upd));
      $$('[data-bg-pick]').forEach((b) => b.addEventListener('click', () => {
        const inp = $(`input[name=bg][value="${b.dataset.bgPick}"]`); inp.checked = true;
        $('input[name=lv][value=auto]').checked = true; upd();
        $('#bg-stage').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'center' });
      }));
      upd();
    }

    if (k === 'logo/incorrect-usage') {
      const b = $('#flip-all');
      b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(on)); $('.donts').classList.toggle('flipped', on); });
      $$('.dont-flip').forEach((x) => x.addEventListener('click', () => {
        const on = x.getAttribute('aria-pressed') !== 'true'; x.setAttribute('aria-pressed', String(on));
        x.closest('.dont').classList.toggle('flip', on);
        x.lastChild.textContent = on ? 'Show incorrect' : 'Show correct';
      }));
    }

    if (k === 'color/values') {
      $$('input[name=vmode]').forEach((x) => x.addEventListener('change', () => { $('#values').dataset.mode = x.value; }));
    }

    if (k === 'color/combinations') {
      const P = FC.pairings.text;
      const a = $('#pp-a'), b = $('#pp-b');
      const ratio = (fg, bg) => { const v = contrast(fg, bg); return `${v.toFixed(1)}:1 · ${v >= 7 ? 'AAA' : v >= 4.5 ? 'AA' : v >= 3 ? 'AA large' : 'Graphic only'}`; };
      const set = (i) => {
        const p = P[i];
        $$('.pair').forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
        const fgA = p.single ? p.fg : '#FFFFFF';
        /* Accent headlines on dark: body copy stays white for comfortable reading */
        a.style.cssText = `--bg:${p.a};--fg:${fgA}${p.single ? ';--body:#FFFFFF' : ''}`;
        $('.pp-ratio', a).textContent = p.single
          ? `Headline: Orange on Navy — ${ratio(fgA, p.a)}  ·  Body: White on Navy — ${ratio('#FFFFFF', p.a)}`
          : `White on ${p.name.split(' +')[0]} — ${ratio(fgA, p.a)}`;
        b.hidden = !!p.single;
        if (!p.single) { b.style.cssText = `--bg:${p.b};--fg:${p.fg}`; $('.pp-ratio', b).textContent = `${p.name.split(' +')[0]} on White — ${ratio(p.fg, p.b)}`; }
        $('#pp-stage').classList.toggle('single', !!p.single);
      };
      $$('.pair').forEach((x) => x.addEventListener('click', () => set(+x.dataset.pair)));
      const ah = $('.pp-h', a), bh = $('.pp-h', b);
      ah.addEventListener('input', () => { bh.textContent = ah.textContent; });
      set(0);
    }

    if (k === 'typography/typefaces') {
      const out = $('#tt-out'), w = $('#tt-w'), sz = $('#tt-s'), so = $('#tt-so');
      const upd = () => { out.style.fontFamily = `'${$('input[name=tt-fam]:checked').value}', sans-serif`; out.style.fontWeight = w.value; out.style.fontSize = `clamp(16px, ${sz.value / 14.4}vw, ${sz.value}px)`; so.textContent = sz.value; };
      [w, sz, ...$$('input[name=tt-fam]')].forEach((x) => x.addEventListener('input', upd)); upd();
    }

    if (k === 'typography/hierarchy') {
      const live = $('#w-live');
      $$('.wrow').forEach((b) => b.addEventListener('click', () => {
        $$('.wrow').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
        live.style.fontWeight = b.dataset.w; live.classList.remove('pop'); void live.offsetWidth; live.classList.add('pop');
      }));
      $('.weights').addEventListener('keydown', (e) => {
        if (!['ArrowDown', 'ArrowUp'].includes(e.key)) return;
        const rows = $$('.wrow'); const i = rows.indexOf(document.activeElement); if (i < 0) return;
        e.preventDefault(); e.stopPropagation(); const n = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length]; n.focus(); n.click();
      });
    }
  }

  /* ---------------- Loader ---------------- */
  function intro() {
    const L = $('#loader');
    const seen = store.get('fc-intro');
    if (reduce.matches) { L.remove(); return Promise.resolve(); }
    $('#ld-logo').innerHTML = logo('logo-primary');
    L.classList.add(seen ? 'quick' : 'full');
    return new Promise((res) => {
      let done = false;
      const end = () => { if (done) return; done = true; store.set('fc-intro', '1'); L.classList.add('out'); res(); setTimeout(() => L.remove(), 900); };
      L.addEventListener('click', end);
      setTimeout(end, seen ? 650 : 2100);
    });
  }

  /* ---------------- Boot ---------------- */
  /* ---------- touch: swipe left / right to change page ---------- */
  const touch = window.matchMedia('(pointer: coarse)');
  function setupSwipe() {
    let sx = 0, sy = 0, st = 0, ok = false;
    const blocked = (el) => {
      for (let e = el; e && e !== main; e = e.parentElement) {
        if (e.matches && e.matches('input, textarea, select, canvas, [contenteditable="true"], .no-swipe, dialog')) return true;
        if (e.scrollWidth > e.clientWidth + 4 && /(auto|scroll)/.test(getComputedStyle(e).overflowX)) return true; // horizontal scroller
      }
      return false;
    };
    main.addEventListener('touchstart', (e) => { if (e.touches.length !== 1) { ok = false; return; } const t = e.touches[0]; sx = t.clientX; sy = t.clientY; st = Date.now(); ok = !blocked(e.target); }, { passive: true });
    main.addEventListener('touchend', (e) => {
      if (!ok || app.classList.contains('drawer-open') || dlg.open) return; ok = false;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Date.now() - st < 700 && Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.8) { nav(dx < 0 ? 1 : -1); hideHint(); }
    }, { passive: true });
  }
  function showHint() {
    if (store.get('fc-hint')) return; store.set('fc-hint', '1');
    const h = $('#nav-hint'); if (!h) return;
    h.innerHTML = touch.matches
      ? `<span class="nh-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12h14M9 8l-4 4 4 4M15 8l4 4-4 4"/></svg></span><span><b>Swipe left or right</b> to move between pages</span>`
      : `<span class="nh-keys" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd></span><span>Use the <b>arrow keys</b> to move between pages</span>`;
    h.insertAdjacentHTML('beforeend', '<button class="nh-x" aria-label="Dismiss">×</button>');
    h.querySelector('.nh-x').addEventListener('click', hideHint);
    h.hidden = false; requestAnimationFrame(() => h.classList.add('show'));
    setTimeout(hideHint, 7000);
  }
  function hideHint() { const h = $('#nav-hint'); if (!h || h.hidden) return; h.classList.remove('show'); setTimeout(() => { h.hidden = true; }, 400); }

  function boot() {
    buildNav();
    if (store.lget('fc-sb') === '1') setCollapsed(true);
    $('#sb-collapse').addEventListener('click', () => setCollapsed(!app.classList.contains('sb-collapsed')));
    $('#menu-btn').addEventListener('click', () => setDrawer(!app.classList.contains('drawer-open')));
    $('#scrim').addEventListener('click', () => setDrawer(false));
    $('#tb-prev').addEventListener('click', () => nav(-1));
    $('#tb-next').addEventListener('click', () => nav(1));
    main.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', progress);
    window.addEventListener('hashchange', go);
    setupSwipe();
    intro().then(() => { app.classList.add('ready'); setTimeout(showHint, 900); });
    go();
  }
  boot();
})();
