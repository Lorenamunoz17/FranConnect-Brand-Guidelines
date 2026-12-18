/* =========================================================================
   FranConnect Brand Guidelines — Page templates
   Each template returns an HTML string. Animation hooks:
     data-a="up|fade|mask|scale|wipe|swatch|pop|line"  +  style="--i:n" (stagger index)
   ========================================================================= */
(function () {
  const A = window.FC_ASSETS;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (k, cls = '', label = '') => {
    const src = A.logos[k] || A.icons[k];
    const a11y = label ? `role="img" aria-label="${esc(label)}"` : 'aria-hidden="true" focusable="false"';
    return src.replace('<svg ', `<svg class="${cls}" ${a11y} preserveAspectRatio="xMidYMid meet" `).replace(/ width="[\d.]+" height="[\d.]+"/, '');
  };
  const logoLabel = { 'logo-primary': 'FranConnect primary logo', 'logo-white': 'FranConnect white logo', mark: 'FranConnect brand mark', 'mark-white': 'FranConnect brand mark, white' };
  const logo = (k, cls = '') => svg(k, 'logo ' + cls, logoLabel[k]);
  const hexToRgb = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
  const lum = (h) => { const c = hexToRgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
  const contrast = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const inkFor = (h) => (contrast(h, '#FFFFFF') >= 3 ? '#FFFFFF' : '#021A38');
  const rgbStr = (h) => hexToRgb(h).join(' ');
  const I = { // UI glyphs (interface only, not brand icons)
    copy: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
    dl: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4h5v5M9 20H4v-5M20 4l-6 6M4 20l6-6"/></svg>',
    info: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" class="f"/><path d="M12 11v6M12 7.5v.5" class="w"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" class="f"/><path d="m7.5 12.5 3 3 6-6.5" class="w"/></svg>',
    x: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 8l8 8M16 8l-8 8"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5"/></svg>',
    flip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h13l-3-3M20 15H7l3 3"/></svg>'
  };
  FC.ui = { esc, svg, logo, I, contrast, inkFor, hexToRgb };

  /* ---------- shared blocks ---------- */
  const head = (s, tip) => `
    <header class="sec-head">
      <h1 class="sec-title" tabindex="-1" data-a="mask"><span class="sec-num">${s.num}</span><span class="sec-name">${esc(s.title)}</span></h1>
      <p class="lead" data-a="up" style="--i:2">${esc(s.lead)}</p>
      ${tip ? howto(tip) : ''}
    </header>`;
  const tab = (t, d = '', v = '', i = 0) => `
    <div class="tab-head ${v}" data-a="up" style="--i:${i}"><span class="tab">${esc(t)}</span>${d ? `<span class="tab-desc">${esc(d)}</span>` : ''}</div>`;
  const note = (t, kind = 'info', i = 0) => `
    <p class="note note--${kind}" data-a="up" style="--i:${i}">${kind === 'ok' ? I.check : I.info}<span>${esc(t)}</span></p>`;
  const sw = (hex, i, extra = '') => `
    <button class="swatch" data-copy="${hex}" data-copy-label="HEX" style="--c:${hex};--ink:${inkFor(hex)};--i:${i}" data-a="swatch" ${extra}>
      <span class="swatch-hex">${hex}</span><span class="swatch-act">${I.copy}</span>
    </button>`;
  const dlBtns = (files) => files.map(([k, ext]) => `<button class="chip" data-dl="${k}" data-ext="${ext}" aria-label="Download ${esc(logoLabel[k] || k)} as ${ext.toUpperCase()}">${I.dl}${k.includes('white') && files.length > 2 ? 'White ' : ''}${ext.toUpperCase()}</button>`).join('');

  const HAND = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5a1.5 1.5 0 0 1 3 0V12m0-1a1.5 1.5 0 0 1 3 0v3.5a6 6 0 0 1-6 6h-.6a6 6 0 0 1-4.8-2.4L4.3 15a1.5 1.5 0 0 1 2.3-1.9L9 15.5"/></svg>';
  const howto = (t, i = 3) => `<p class="howto" data-a="up" style="--i:${i}"><span class="howto-tag">${HAND}Interactive</span><span>${t}</span></p>`;
  FC.ui.howto = howto;

  const V = {};

  /* ---------- Cover ---------- */
  V.cover = () => `
    <section class="cover" aria-label="Cover">
      <div class="cover-bg" aria-hidden="true"><img src="assets/images/patterns/cover-bg.jpg" alt=""></div>
      <div class="cover-logo" data-a="fade" style="--i:6">${logo('logo-primary')}</div>
      <div class="cover-inner">
        <h1 class="cover-title" tabindex="-1">
          <span class="ln" data-a="mask" style="--i:1"><span>Brand</span></span>
          <span class="ln ln-2" data-a="mask" style="--i:2"><span>Guidelines</span></span>
          <span class="cover-rule" data-a="line" style="--i:5"></span>
        </h1>
        <p class="cover-tag" data-a="up" style="--i:6">${esc(FC.meta.tagline)}</p>
        <div class="cover-cta" data-a="up" style="--i:8">
          <a class="btn btn--primary" href="#/logo">Explore the guidelines ${I.arrow}</a>
          <a class="btn btn--ghost" href="#/contents">Contents</a>
        </div>
        <p class="cover-nav" data-a="fade" style="--i:9"><span class="cn-keys"><kbd>←</kbd><kbd>→</kbd> Use the arrow keys to move through the manual</span><span class="cn-swipe">Swipe left or right to move through the manual</span></p>
      </div>
      <p class="cover-edition" data-a="fade" style="--i:9">${esc(FC.meta.edition)}</p>
    </section>`;

  /* ---------- Contents ---------- */
  V.contents = () => `
    <section class="page page--contents">
      <div class="waves" aria-hidden="true"></div>
      <div class="wrap">
        <header class="sec-head">
          <h1 class="sec-title" tabindex="-1" data-a="mask"><span class="sec-name">Contents</span></h1>
          <p class="lead" data-a="up" style="--i:2">${esc(FC.meta.tagline)} Four guideline chapters plus the Brand Checker. Select any chapter or section to jump straight in.</p>
        </header>
        <ol class="toc">
          ${FC.chapters.map((c, ci) => `
          <li class="toc-ch" data-a="up" style="--i:${3 + ci}">
            <a class="toc-link" href="#/${c.id}">
              <span class="toc-num">${c.num}</span>
              <span class="toc-main"><span class="toc-title">${esc(c.title)}</span><span class="toc-desc">${esc(c.desc)}</span></span>
              <span class="toc-go">${I.arrow}</span>
            </a>
            <ul class="toc-subs">
              ${c.sections.map((s) => `<li><a href="#/${c.id}/${s.id}"><b>${s.num}</b> ${esc(s.title)}</a></li>`).join('')}
            </ul>
          </li>`).join('')}
        </ol>
        <div class="downloads" data-a="up" style="--i:8">
          <div><h2 class="h-sm">Official brand assets</h2><p class="muted">Vector logos and icons extracted from the master Illustrator file.</p></div>
          <div class="chips"><a class="chip chip--solid" href="downloads/franconnect-logo-pack.zip" download>${I.dl}Logo pack (.zip)</a><a class="chip chip--solid" href="downloads/franconnect-icon-pack.zip" download>${I.dl}Icon pack (.zip)</a><a class="chip chip--solid" href="downloads/franconnect-icon-library.zip" download>${I.dl}Icon library (.zip)</a><a class="chip chip--solid" href="downloads/poppins-font.zip" download>${I.dl}Poppins font (.zip)</a><a class="chip chip--solid" href="downloads/montserrat-font.zip" download>${I.dl}Montserrat font (.zip)</a></div>
        </div>
      </div>
    </section>`;

  /* ---------- Chapter opener ---------- */
  V.chapter = (c) => `
    <section class="chapter" aria-labelledby="ch-${c.id}">
      <div class="chapter-bg" aria-hidden="true"><img src="assets/images/patterns/chapter-bg.jpg" alt=""></div>
      <div class="chapter-inner">
        <div class="chapter-copy">
          <p class="chapter-num" aria-hidden="true" data-a="digits">${c.num.split('').map((d, i) => `<span style="--i:${i}">${d}</span>`).join('')}</p>
          <span class="chapter-rule" data-a="line" style="--i:3"></span>
          <h1 class="chapter-title" id="ch-${c.id}" tabindex="-1" data-a="up" style="--i:4"><span class="sr-only">Chapter ${c.num}: </span>${esc(c.title)}</h1>
          <p class="chapter-desc" data-a="up" style="--i:5">${esc(c.desc)}</p>
          <a class="btn btn--light" href="#/${c.id}/${c.sections[0].id}" data-a="up" style="--i:6">${c.tool ? 'Open the checker' : 'Start chapter'} ${I.arrow}</a>
        </div>
        <nav class="chapter-toc" aria-label="In this chapter">
          <p class="eyebrow" data-a="fade" style="--i:6">In this chapter</p>
          <ol>${c.sections.map((s, i) => `<li data-a="up" style="--i:${7 + i}"><a href="#/${c.id}/${s.id}"><span>${s.num}</span>${esc(s.title)}${I.arrow}</a></li>`).join('')}</ol>
        </nav>
      </div>
    </section>`;

  /* ======================= 01 LOGO ======================= */
  V['logo/variations'] = (s) => `${head(s, 'Select a logo to see it larger, or use the SVG and PNG buttons to download it.')}
    <div class="grid-3 variations">
      ${FC.logo.variations.map((v, i) => `
      <figure class="var" data-a="up" style="--i:${3 + i}">
        <button class="var-tile var-tile--${v.bg}" data-zoom-logo="${v.key}" aria-label="Enlarge ${esc(v.name)}">
          ${v.bg === 'split' ? `<span class="half">${logo('mark', 'reveal')}</span><span class="half dark">${logo('mark-white', 'reveal')}</span>` : logo(v.key, 'reveal')}
          <span class="tile-zoom">${I.zoom}</span>
        </button>
        <figcaption><strong>${esc(v.name)}${v.nameNote ? ` <small>${esc(v.nameNote)}</small>` : ''}</strong><span>${esc(v.desc)}</span>
          <span class="chips">${dlBtns(v.files)}</span></figcaption>
      </figure>`).join('')}
    </div>
    <div class="downloads downloads--inline" data-a="up" style="--i:7">
      <p class="muted">All approved logo files — SVG and PNG, light and dark.</p>
      <a class="chip chip--solid" href="downloads/franconnect-logo-pack.zip" download>${I.dl}Download logo pack (.zip)</a>
    </div>`;

  V['logo/clear-space'] = (s) => `${head(s, 'Use the switch to show or hide the clear-space guides on the logo.')}
    <div class="split">
      <div class="split-text" data-a="up" style="--i:3">
        <h2 class="h-sm">${esc(FC.logo.clearSpace.title)}</h2><p>${esc(FC.logo.clearSpace.text)}</p>
        <label class="switch"><input type="checkbox" id="cs-toggle" checked><span class="switch-ui"></span> Show clear-space guides</label>
      </div>
      <div class="clearspace is-guides" id="clearspace" data-a="scale" style="--i:4">
        <div class="cs-box">
          ${['tl', 'tr', 'bl', 'br'].map((p) => `<span class="cs-x cs-${p}">X</span>`).join('')}
          <span class="cs-band cs-band--h t"></span><span class="cs-band cs-band--h b"></span><span class="cs-band cs-band--v l"></span><span class="cs-band cs-band--v r"></span>
          <div class="cs-logo">${logo('logo-primary')}<span class="cs-mark-guide" aria-hidden="true"><i>X</i></span></div>
        </div>
      </div>
    </div>
    <div class="split">
      <div class="split-text" data-a="up" style="--i:5"><h2 class="h-sm">${esc(FC.logo.minSize.title)}</h2><p>${esc(FC.logo.minSize.text)}</p></div>
      <div class="minsize">
        ${FC.logo.minSize.items.map((m, i) => `<figure data-a="up" style="--i:${6 + i}"><div class="ms-art" style="--s:${m.scale}">${logo(m.asset)}</div><figcaption>${m.label}</figcaption></figure>`).join('')}
      </div>
    </div>`;

  V['logo/placement'] = (s) => `${head(s)}
    <div class="grid-3 placement">
      ${FC.logo.placement.map((p, i) => `
      <figure data-a="up" style="--i:${3 + i}">
        <figcaption class="h-xs">${p.label}</figcaption>
        <div class="pl-frame pl-${p.key}">
          <span class="pl-logo">${logo('logo-primary')}</span>
          <span class="pl-lines"><i></i><i></i><i></i></span>
          ${p.key !== 'center' ? '<span class="pl-block"></span>' : ''}
        </div>
      </figure>`).join('')}
    </div>
    ${note(FC.logo.placementNote, 'info', 7)}`;

  V['logo/backgrounds'] = (s) => {
    const all = FC.logo.backgrounds.flatMap((g) => g.items);
    const bgStyle = (b) => (b.img ? `background-image:url(${b.img})` : `background:${b.css}`);
    return `${head(s, 'Select any background to try it in the <b>Background tester</b> below, or pick a background and logo version there.')}
    <div class="grid-3 bgs">
      ${FC.logo.backgrounds.map((g, gi) => `
      <div class="bg-col" data-a="up" style="--i:${3 + gi}">
        <h2 class="h-xs">${esc(g.group)}${g.sub ? `<small>${esc(g.sub)}</small>` : ''}</h2>
        ${g.items.map((b) => `<button class="bg-tile" style="${bgStyle(b)}" data-bg-pick="${b.id}" aria-label="Preview ${esc(b.label)}">${logo(b.logo, 'reveal')}</button>`).join('')}
      </div>`).join('')}
    </div>
    ${note(FC.logo.backgroundNote, 'ok', 6)}
    <section class="stage-wrap" data-a="up" style="--i:7" aria-labelledby="bgtest">
      ${tab('Background tester', 'Pick a background and logo version — approved pairings are confirmed automatically.', '', 0)}
      <div class="panel stage-panel">
        <div class="stage" id="bg-stage" data-tone="light">${all.map((b) => `<span class="stage-bg" data-bg="${b.id}" style="${bgStyle(b)}"></span>`).join('')}
          <div class="stage-logo" id="bg-stage-logo">${logo('logo-primary')}</div>
          <p class="stage-verdict" id="bg-verdict" aria-live="polite"></p>
        </div>
        <div class="stage-ctrl">
          <fieldset><legend class="h-xs" id="bgtest">Background</legend>
            <div class="seg seg--wrap">${all.map((b, i) => `<label><input type="radio" name="bg" value="${b.id}" ${i === 0 ? 'checked' : ''}><span><i style="${bgStyle(b)}"></i>${esc(b.label)}</span></label>`).join('')}</div></fieldset>
          <fieldset><legend class="h-xs">Logo version</legend>
            <div class="seg"><label><input type="radio" name="lv" value="auto" checked><span>Auto (approved)</span></label><label><input type="radio" name="lv" value="logo-primary"><span>Primary</span></label><label><input type="radio" name="lv" value="logo-white"><span>White</span></label></div></fieldset>
        </div>
      </div>
    </section>`;
  };

  V['logo/incorrect-usage'] = (s) => `${head(s, 'Select <b>Show correct</b> under any example, or hover it, to compare it with the approved version.')}
    <div class="dont-bar" data-a="up" style="--i:3"><button class="chip" id="flip-all" aria-pressed="false">${I.flip}Compare with correct usage</button><span class="muted">Or compare one example at a time.</span></div>
    <div class="grid-3 donts">
      ${FC.logo.incorrect.map((d, i) => `
      <figure class="dont" data-a="up" style="--i:${4 + i}">
        <div class="dont-card" tabindex="0" aria-label="${esc(d.text)}">
          <div class="face face--bad"><img src="assets/images/usage/${d.img}" alt="Incorrect: ${esc(d.text)}" loading="lazy"><span class="badge badge--x" aria-hidden="true">${I.x}</span></div>
          <div class="face face--good" style="background:${d.fix.bg}">${logo(d.fix.logo)}<span class="badge badge--ok" aria-hidden="true">${I.check.replace('class="f"', 'class="f" fill="none"')}</span></div>
        </div>
        <figcaption>${esc(d.text)}</figcaption>
        <button class="chip dont-flip" aria-pressed="false">${I.flip}Show correct</button>
      </figure>`).join('')}
    </div>`;

  /* ======================= 02 COLOR ======================= */
  V['color/palette'] = (s) => {
    let k = 0;
    const col = (c) => `<div class="pal-col"><h3 class="h-xs">${esc(c.name)}</h3>${c.tints.map((h) => sw(h, k++)).join('')}</div>`;
    return `${head(s, 'Select any swatch to copy its HEX value. Gradient swatches copy their CSS.')}
    <div class="palette">
      <section class="pal-group pal-core">${tab('Core Colors', '', '', 3)}<div class="panel pal-cols">${FC.palette.core.map(col).join('')}</div></section>
      <section class="pal-group pal-sup">${tab('Supporting Colors', '', '', 4)}<div class="panel pal-cols">${FC.palette.supporting.map(col).join('')}</div></section>
      <div class="pal-stack">
        <section class="pal-group">${tab('Gradients', '', '', 5)}<div class="panel pal-cols">${FC.palette.gradients.map((g) => `<div class="pal-col"><h3 class="h-xs">${g.name}</h3>${g.items.map((gr) => `<button class="swatch swatch--grad" style="--c:${gr};--i:${k++}" data-a="swatch" data-copy="${gr}" data-copy-label="CSS gradient" aria-label="Copy ${g.name} gradient CSS"><span class="swatch-act">${I.copy}</span></button>`).join('')}</div>`).join('')}</div></section>
        <section class="pal-group">${tab('Accent Colors', '', '', 6)}<div class="panel pal-accent">${FC.palette.accent.map((h) => sw(h, k++)).join('')}</div></section>
      </div>
    </div>
`;
  };

  V['color/application'] = (s) => `${head(s, 'Select a color dot to copy its HEX value, or an example to see it full size.')}
    <div class="ratio" data-a="up" style="--i:3" role="img" aria-label="Recommended color proportions: core up to 80%, supporting up to 15%, accent up to 5%">
      ${FC.application.map((a, i) => `<span class="ratio-seg ratio-${i}" style="--w:${a.share}%;--i:${i}"><b>${a.share}%</b><em>${a.title.replace(' Colors', '')}</em></span>`).join('')}
    </div>
    <div class="apps">
      ${FC.application.map((a, i) => `
      <article class="app-row" data-a="up" style="--i:${4 + i}">
        <div class="app-copy">
          <p class="app-share">${a.label}</p>
          <h2 class="h-md">${esc(a.title)}</h2><p>${esc(a.text)}</p>
          <div class="mini-sw">${a.swatches.map((h) => `<button data-copy="${h}" data-copy-label="HEX" style="--c:${h}" aria-label="Copy ${h}" title="${h}"></button>`).join('')}</div>
        </div>
        <figure class="app-fig">
          <p class="eyebrow">Examples</p>
          <button class="zoomable" data-zoom="assets/images/applications/${a.img}" data-caption="${esc(a.title)} — ${esc(a.caption)}" aria-label="Enlarge ${esc(a.title)} examples">
            <img src="assets/images/applications/${a.img}" alt="${esc(a.title)} usage examples" loading="lazy" data-a="wipe"><span class="tile-zoom">${I.zoom}</span></button>
          <figcaption>${esc(a.caption)}</figcaption>
        </figure>
      </article>`).join('')}
    </div>`;

  V['color/values'] = (s) => {
    const card = (c, i) => `
      <article class="val" data-a="swatch" style="--i:${i}">
        <h3 class="h-xs">${esc(c.name)}</h3>
        <button class="val-chip" style="--c:${c.hex}" data-copy="${c.hex}" data-copy-label="HEX" aria-label="Copy ${c.hex}"></button>
        <dl>
          <div class="v-print"><dt>PANTONE</dt><dd><button data-copy="${esc(c.pantone)}" data-copy-label="Pantone">${esc(c.pantone.replace('PANTONE ', ''))}</button></dd></div>
          <div class="v-print"><dt>CMYK</dt><dd><button data-copy="${c.cmyk}" data-copy-label="CMYK">${c.cmyk}</button></dd></div>
          <div class="v-digital"><dt>RGB</dt><dd><button data-copy="rgb(${c.rgb.split(' ').join(', ')})" data-copy-label="RGB">${c.rgb}</button></dd></div>
          <div class="v-digital"><dt>HEX</dt><dd><button data-copy="${c.hex}" data-copy-label="HEX">${c.hex}</button></dd></div>
        </dl>
      </article>`;
    return `${head(s, 'Select any value to copy it. Use the filter to highlight print or digital values.')}
    <div class="val-bar" data-a="up" style="--i:3">
      <div class="seg" role="radiogroup" aria-label="Highlight values for">
        <label><input type="radio" name="vmode" value="all" checked><span>All values</span></label>
        <label><input type="radio" name="vmode" value="print"><span>Print · Pantone & CMYK</span></label>
        <label><input type="radio" name="vmode" value="digital"><span>Digital · RGB & HEX</span></label>
      </div>
    </div>
    <div class="values" id="values" data-mode="all">
      <section>${tab('Core Colors', '', '', 4)}<div class="panel val-grid val-grid--7">${FC.values.core.map(card).join('')}</div></section>
      <section>${tab('Supporting Colors', '', '', 6)}<div class="panel val-grid val-grid--3">${FC.values.supporting.map((c, i) => card(c, i + 8)).join('')}</div></section>
    </div>
`;
  };

  V['color/combinations'] = (s) => {
    const P = FC.pairings;
    return `${head(s, 'Select a pairing to preview it below, and type in the preview to test your own headline. Select a diamond to copy its two colors.')}
    <section class="combo-sec">${tab('Text & UI Pairings', 'Examples of high-contrast combinations for clear, readable applications.', 'tab-head--plain', 3)}
      <div class="panel pairs">
        ${P.text.map((p, i) => `
        <button class="pair" data-pair="${i}" data-a="up" style="--i:${4 + i}" aria-pressed="${i === 0}">
          <span class="pair-sw ${p.single ? 'single' : ''}"><span style="background:${p.a};color:${p.single ? p.fg : '#fff'}">Aa</span>${p.single ? '' : `<span style="background:${p.b};color:${p.fg}">Aa</span>`}</span>
          <strong>${esc(p.name)}</strong><span>${esc(p.text)}</span>
        </button>`).join('')}
      </div>
    </section>
    <section class="pair-preview" data-a="up" style="--i:8" aria-label="Pairing preview">
      <div class="pp-stage" id="pp-stage">
        <div class="pp-side" id="pp-a"><p class="pp-h" contenteditable="true" spellcheck="false" aria-label="Editable preview headline">Franchise growth made easier.</p><p class="pp-b">FranConnect empowers franchise brands with the tools, insights, and support to grow stronger together.</p><span class="pp-ratio"></span></div>
        <div class="pp-side" id="pp-b"><p class="pp-h" aria-hidden="true">Franchise growth made easier.</p><p class="pp-b">FranConnect empowers franchise brands with the tools, insights, and support to grow stronger together.</p><span class="pp-ratio"></span></div>
      </div>
      <p class="hint">${I.info} Select a pairing above and edit the headline to preview it. Contrast ratios are calculated (WCAG 2.x).</p>
    </section>
    <section class="combo-sec">${tab('Graphic color Pairings', 'Examples of color combinations with effective contrast for graphic elements.', 'tab-head--plain', 9)}
      <div class="panel diamonds">
        ${P.graphic.map((g, i) => `<button class="diamond" style="--o:${g.outer};--n:${g.inner};--k:${g.ink};--i:${i}" data-a="pop" data-copy="${g.outer} / ${g.inner}" data-copy-label="Pairing" aria-label="Copy pairing ${g.outer} and ${g.inner}"><span class="d-art"><span class="d-o"></span><span class="d-n"></span><span class="d-t">Aa</span></span><span class="d-hex">${g.outer}<br>${g.inner}</span></button>`).join('')}
      </div>
    </section>`;
  };

  /* ======================= 03 TYPOGRAPHY ======================= */
  const letters = (t, base = 0) => t.split('').map((ch, i) => (ch === ' ' ? ' ' : `<span class="ch" style="--i:${base + i}">${esc(ch)}</span>`)).join('');
  V['typography/typefaces'] = (s) => {
    const P = FC.type.poppins, M = FC.type.montserrat;
    return `${head(s, 'Scroll to the <b>Type tester</b> to type your own text and change typeface, weight and size.')}
    <div class="type-grid">
      <section class="tf">${tab(P.name, P.role, '', 3)}
        <div class="panel tf-panel" data-a="up" style="--i:4">
          <p>${esc(P.text)}</p>
          <div class="specimen">
            <span class="spec-aa" data-a="letters">${letters('Aa')}</span>
            <div class="spec-set" data-a="letters">${P.alphabet.map((l, li) => `<span class="spec-line">${letters(l, 4 + li * 20)}</span>`).join('')}<span class="spec-line spec-num">${letters(P.numerals, 44)}</span></div>
          </div>
          <p class="spec-sym">${esc(P.symbols)}</p>
          <a class="chip chip--solid tf-dl" href="downloads/poppins-font.zip" download>${I.dl}Download Poppins (.ttf)</a>
        </div>
      </section>
      <section class="tf">${tab(M.name, M.role, '', 4)}
        <div class="panel tf-panel tf-mont" data-a="up" style="--i:5">
          <p>${esc(M.text)}</p>
          <p class="spec-aa mont" data-a="letters"><span class="ch" style="--i:0">A</span><span class="ch" style="--i:1">a</span> <small><span class="ch" style="--i:3">A</span><span class="ch" style="--i:4">a</span></small></p>
          <div class="ui-demo" aria-label="Montserrat in the platform interface">
            <ul class="ui-nav"><li><i class="d1"></i>COMMAND CENTER</li><li><i class="d2"></i>ANALYTICS</li><li><i class="d3"></i>SALES</li></ul>
            <div class="ui-card"><strong>Training Dashboard</strong><span>View your assigned learning and track your progress.</span><span class="ui-btn">View Training</span></div>
          </div>
          <a class="chip chip--solid tf-dl" href="downloads/montserrat-font.zip" download>${I.dl}Download Montserrat (.ttf)</a>
        </div>
      </section>
    </div>
    ${tester(6)}`;
  };
  const tester = (i) => `
    <section class="tester" data-a="up" style="--i:${i}" aria-labelledby="tester-h">
      ${tab('Type tester', 'Type to preview. Choose a typeface, weight and size.', '', 0)}
      <div class="panel">
        <div class="tester-ctrl">
          <div class="seg" role="radiogroup" aria-label="Typeface"><label><input type="radio" name="tt-fam" value="Poppins" checked><span>Poppins</span></label><label><input type="radio" name="tt-fam" value="Montserrat"><span>Montserrat</span></label></div>
          <label class="ctrl"><span id="tester-h">Weight</span><select id="tt-w">${FC.type.weights.map((w) => `<option value="${w.w}" ${w.w === 600 ? 'selected' : ''}>${w.name} · ${w.w}</option>`).join('')}</select></label>
          <label class="ctrl ctrl--range"><span>Size <output id="tt-so">64</output>px</span><input type="range" id="tt-s" min="16" max="140" value="64"></label>
        </div>
        <p class="tester-out" id="tt-out" contenteditable="true" spellcheck="false" aria-label="Editable type preview">Franchise growth made easier.</p>
      </div>
    </section>`;

  V['typography/hierarchy'] = (s) => {
    const T = FC.type;
    return `${head(s, 'Select a weight in <b>Poppins Weights</b> to preview it at the bottom of that panel.')}
    <div class="hier-grid">
      <section>${tab('Poppins', 'How Poppins is used to organize content.', '', 3)}
        <div class="panel hier">
          <div class="hier-rows">
            ${T.hierarchy.map((h, i) => `
            <div class="hier-row" data-a="up" style="--i:${4 + i}">
              <p class="hs hs--${h.cls}">${esc(h.sample)}</p><span class="hier-line" aria-hidden="true"></span>
              <p class="hier-meta"><b>${h.tag}</b><span class="hm-f">${h.font}</span><span>${esc(h.use)}</span></p>
            </div>`).join('')}
          </div>
          <div class="uses">
            <div class="tab-head tab-head--plain tab-head--mini"><span class="tab-lite">Common Uses</span><span class="tab-desc">How Poppins is used to organize content.</span></div>
            <div class="uses-row">${T.commonUses.map((u, i) => `<div class="use" data-a="pop" style="--i:${8 + i}"><small>${u.label}</small><span style="font-weight:${u.w}">Aa</span><em>${u.font}</em></div>`).join('')}</div>
          </div>
        </div>
      </section>
      <section>${tab('Poppins Weights', 'Available weights and examples.', '', 4)}
        <div class="panel weights" role="radiogroup" aria-label="Select a weight to preview">
          ${T.weights.map((w, i) => `
          <button class="wrow" role="radio" aria-checked="${w.w === 700}" data-w="${w.w}" data-a="up" style="--i:${5 + i};font-weight:${w.w}">
            <span class="wn">${w.name}</span><span class="wa">Aa</span><span class="ws">${esc(T.weightSample)}</span>
          </button>`).join('')}
          <p class="w-live" id="w-live" aria-live="polite" style="font-weight:700">Franchise growth made easier.</p>
        </div>
      </section>
    </div>`;
  };

  V['typography/digital'] = (s) => `${head(s, 'Select an example to see it full size.')}
    ${tab('Digital Usage', 'Examples of Poppins in digital applications.', 'tab-head--plain', 3)}
    <div class="panel digital">
      <button class="zoomable dg-main" data-zoom="assets/images/applications/digital-web-landing.jpg" data-caption="Web / landing pages — H1 Poppins Bold · H2 Poppins Semibold · Body Poppins Regular" aria-label="Enlarge web landing page example">
        <img src="assets/images/applications/digital-web-landing.jpg" alt="FranConnect website hero and landing page modules set in Poppins" data-a="wipe" style="--i:4"><span class="tile-zoom">${I.zoom}</span></button>
      <div class="dg-side">
        <button class="zoomable" data-zoom="assets/images/applications/digital-creative-services.jpg" data-caption="Creative Services landing page" aria-label="Enlarge Creative Services example">
          <img src="assets/images/applications/digital-creative-services.jpg" alt="Creative Services landing page set in Poppins" data-a="wipe" style="--i:5"><span class="tile-zoom">${I.zoom}</span></button>
        <p class="note note--info" data-a="up" style="--i:7">${I.info}<span><b>Tip:</b> ${esc(FC.type.digitalTip)}</span></p>
        <dl class="dg-spec" data-a="up" style="--i:8"><div><dt>H1</dt><dd style="font-weight:700">Poppins Bold</dd></div><div><dt>H2</dt><dd style="font-weight:600">Poppins Semibold</dd></div><div><dt>Body</dt><dd>Poppins Regular</dd></div></dl>
      </div>
    </div>`;

  /* ======================= 04 ICONOGRAPHY ======================= */
  const iconBtn = (k, i, cls = '') => `<button class="icon ${cls}" data-zoom-icon="${k}" data-a="pop" style="--i:${i}" aria-label="${esc(FC.icons.labels[k] || k)} icon — enlarge and download"><span class="icon-art">${svg(k, 'ico')}</span><span class="icon-lbl">${esc(FC.icons.labels[k] || k)}</span><span class="icon-zoom">${I.zoom}</span></button>`;
  V['iconography/styles'] = (s) => {
    const O = FC.icons.outline, L = FC.icons.illustrative;
    return `${head(s, 'Select any icon to enlarge it and download the SVG.')}
    <div class="icon-grid">
      <section>${tab(O.title, '', '', 3)}<div class="panel icon-panel"><p>${esc(O.text)}</p><div class="icons">${O.items.map((k, i) => iconBtn(k, 5 + i)).join('')}</div></div></section>
      <section>${tab(L.title, '', 'tab-head--orange', 4)}<div class="panel icon-panel"><p>${esc(L.text)}</p><div class="icons icons--ill">${L.items.map((k, i) => iconBtn(k, 9 + i)).join('')}</div></div></section>
    </div>
    ${note(FC.icons.note, 'info', 12)}
    <div class="downloads downloads--inline" data-a="up" style="--i:13"><p class="muted">Select any icon to enlarge it and download the SVG.</p><a class="chip chip--solid" href="downloads/franconnect-icon-pack.zip" download>${I.dl}Download icon pack (.zip)</a></div>`;
  };

  V['iconography/consistency'] = (s) => `${head(s)}
    <div class="panel rules">
      ${FC.icons.rules.map((r, i) => `
      <article class="rule rule--${i}" data-a="up" style="--i:${3 + i}">
        <div class="rule-art ${r.icons.length > 1 ? 'two' : ''}">${r.icons.map((k, j) => `<span class="ra" style="--i:${4 + i + j}" data-a="pop">${svg(k, 'ico')}</span>`).join('')}</div>
        <h2 class="pill">${esc(r.title)}</h2><p>${esc(r.text)}</p>
      </article>`).join('')}
    </div>`;

  V['iconography/library'] = (s) => {
    const L = window.FC_ICON_LIBRARY || { cats: [], items: [] };
    const count = (c) => L.items.filter((x) => x.cat === c).length;
    const card = (x, i) => `<button class="lib-card lib-card--${x.style}" data-lib="${x.slug}" data-cat="${x.cat}" data-style="${x.style}" aria-label="${esc(x.name)} — preview and download"><span class="lib-art"><img src="assets/icon-library/svg/${x.slug}.svg" alt="" loading="lazy" decoding="async" width="160" height="160"></span><span class="lib-name">${esc(x.name)}</span></button>`;
    return `${head(s, 'Type in the search box or pick a style or category. Select an icon to preview it and download it as SVG or PNG.')}
    <div class="lib" id="lib">
      <div class="lib-bar no-swipe" data-a="up" style="--i:3">
        <label class="lib-search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>
          <input id="lib-q" type="search" placeholder="Search icons — e.g. support, training" autocomplete="off" spellcheck="false" maxlength="60" aria-label="Search icons">
          <button type="button" class="lib-clear" id="lib-clear" aria-label="Clear search" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </label>
        <a class="chip chip--solid lib-all" href="downloads/franconnect-icon-library.zip" download>${I.dl}Download all ${L.items.length} icons (.zip)</a>
      </div>
      <div class="seg lib-styles no-swipe" role="radiogroup" aria-label="Filter by style" data-a="up" style="--i:4">
        <label><input type="radio" name="lib-style" value="" checked><span>All styles</span></label>
        ${(L.styles || []).map((st) => `<label><input type="radio" name="lib-style" value="${st.id}"><span>${esc(st.name)} <em>${L.items.filter((x) => x.style === st.id).length}</em></span></label>`).join('')}
      </div>
      <div class="lib-cats no-swipe" role="radiogroup" aria-label="Filter by category" data-a="up" style="--i:4">
        <label><input type="radio" name="lib-cat" value="" checked><span>All <em>${L.items.length}</em></span></label>
        ${L.cats.map((c) => `<label><input type="radio" name="lib-cat" value="${c.id}"><span>${esc(c.name)} <em>${count(c.id)}</em></span></label>`).join('')}
      </div>
      <p class="lib-count" id="lib-count" aria-live="polite" data-a="up" style="--i:5"></p>
      <div class="lib-grid" id="lib-grid">${L.items.map(card).join('')}</div>
      <div class="lib-empty" id="lib-empty" hidden><p>No icons match <b id="lib-empty-q"></b>.</p><div class="chips"><button type="button" class="chip chip--solid" id="lib-make">Create it with AI</button><button type="button" class="chip" id="lib-reset">Show all icons</button></div></div>
      <section class="lib-gen no-swipe" id="lib-gen" aria-labelledby="lib-gen-h">
        <div class="lib-gen-head"><span class="lib-gen-badge">AI</span><div><h2 id="lib-gen-h" class="h-md">Can’t find an icon? Create one</h2><p class="muted">Describe it, choose a style and the generator draws a new icon following the FranConnect style. Review it before using it in official materials.</p></div></div>
        <form id="lib-gen-form" class="lib-gen-form" novalidate>
          <label class="lib-field"><span>What should the icon show?</span><input id="lib-gen-name" required minlength="2" maxlength="80" placeholder="e.g. Customer loyalty program" autocomplete="off"></label>
          <label class="lib-field"><span>Details <em>(optional)</em></span><input id="lib-gen-details" maxlength="240" placeholder="e.g. a gift card with a heart" autocomplete="off"></label>
          <fieldset class="lib-gen-styles"><legend>Style</legend>
            <label><input type="radio" name="lib-gen-style" value="outline" checked><span><img src="assets/icon-library/svg/outline-chat.svg" alt=""><b>Style 1 · Outline</b><small>Simple navy line icon</small></span></label>
            <label><input type="radio" name="lib-gen-style" value="illustrated"><span><img src="assets/icon-library/svg/franchisee-support.svg" alt=""><b>Style 2 · Illustrated</b><small>Colorful Engage illustration</small></span></label>
          </fieldset>
          <div class="lib-gen-go"><button type="submit" class="chip chip--solid" id="lib-gen-btn">Generate icon</button><p class="lib-gen-msg" id="lib-gen-msg" role="status" aria-live="polite"></p></div>
        </form>
        <div class="lib-gen-out" id="lib-gen-out" hidden>
          <div class="lib-gen-prev" id="lib-gen-prev"></div>
          <div class="lib-gen-acts"><p><b id="lib-gen-title"></b><span id="lib-gen-sub"></span></p><div class="chips"><button type="button" class="chip chip--solid" id="lib-gen-svg">${I.dl}SVG</button><button type="button" class="chip chip--solid" id="lib-gen-png">${I.dl}PNG</button><button type="button" class="chip" id="lib-gen-again">Generate another version</button></div></div>
        </div>
      </section>
    </div>`;
  };

  /* ======================= 05 BRAND CHECKER ======================= */
  V['checker/check'] = (s) => `${head(s)}
    <div class="checker" id="checker">
      <ol class="ck-steps" data-a="up" style="--i:3">
        <li><b>1</b><span><strong>Add your design</strong>Drop a file, choose one, paste a link or paste a screenshot. You can also try one of the examples.</span></li>
        <li><b>2</b><span><strong>Read the results</strong>Each check passes, needs a review, or fails, with the reason.</span></li>
        <li><b>3</b><span><strong>Fix it</strong>Follow the link on each check to the guideline that explains it.</span></li>
      </ol>
      <div class="ck-drop" id="ck-drop" data-a="up" style="--i:4">
        <svg class="ck-drop-ico" viewBox="0 0 48 48" aria-hidden="true"><path d="M24 31V13m0 0-7 7m7-7 7 7"/><path d="M10 30v6a3 3 0 0 0 3 3h22a3 3 0 0 0 3-3v-6"/></svg>
        <div><p class="ck-drop-t"><strong>Drop a file here</strong> or paste a screenshot (Ctrl/⌘ + V)</p><p class="ck-formats"><span>PDF</span><span>PowerPoint .pptx</span><span>Word .docx</span><span>PNG</span><span>JPG</span><span>WebP</span><span>SVG</span></p><p class="muted">Analyzed on this device — your file is never uploaded.</p></div>
        <label class="btn btn--primary ck-pick">Choose a file<input type="file" id="ck-file" accept="image/png,image/jpeg,image/webp,image/svg+xml,application/pdf,.pdf,.pptx,.docx,.ppt,.doc,application/vnd.openxmlformats-officedocument.presentationml.presentation,application/vnd.openxmlformats-officedocument.wordprocessingml.document"></label>
      </div>
      <form class="ck-link" id="ck-link" data-a="up" style="--i:5" autocomplete="off" novalidate>
        <label for="ck-url">Or check a link</label>
        <div class="ck-link-row"><input type="url" id="ck-url" inputmode="url" placeholder="https://… link to an image, PDF, .pptx or .docx" spellcheck="false"><button class="btn btn--ghost" type="submit">Check link</button></div>
        <p class="ck-link-msg" id="ck-link-msg" role="status" hidden></p>
        <p class="muted">Links to images, PDF, .pptx or .docx files are read directly. Public web pages are captured with a free screenshot service (the link is sent to it). Pages behind a sign-in can’t be captured.</p>
      </form>
      <div class="ck-samples" data-a="up" style="--i:5"><span class="muted">Or try an example:</span>${FC.checker.SAMPLES.map((x) => `<button class="chip" data-sample="${x.id}" aria-pressed="false">${esc(x.label)}</button>`).join('')}</div>
      <p class="ck-status" id="ck-status" aria-live="polite"></p>
      <div class="ck-grid" data-a="up" style="--i:6">
        <section class="ck-preview" id="ck-preview" aria-label="File preview">
          <div class="ck-stage" id="ck-stage"><canvas id="ck-canvas" aria-label="Preview of the checked design"></canvas></div>
          <div class="ck-pages" id="ck-pages" hidden></div>
          <p class="ck-pv-cap muted" id="ck-pv-cap"></p>
          <div class="ck-tools">
            <button class="chip" id="ck-manual" aria-pressed="false">${I.zoom}Select logo manually</button>
            <button class="chip" id="ck-auto">${I.flip}Detect again</button>
          </div>
          <p class="hint" id="ck-manual-hint" hidden>${I.info} Drag a box around the logo in the preview.</p>
        </section>
        <section class="ck-results" aria-label="Results" aria-live="polite">
          <div id="ck-summary"></div>
        </section>
      </div>
      <p class="ck-note" data-a="fade" style="--i:8">${I.info}<span>Automatic first check — it doesn’t replace a design review.</span></p>
    </div>`;

  FC.views = V;
})();
