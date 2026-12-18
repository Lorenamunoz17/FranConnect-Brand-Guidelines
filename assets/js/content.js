/* =========================================================================
   FranConnect Brand Guidelines — Content & Data
   Source of truth: WORKFILE_Brand_Guidelines__FranConnectv2.ai (19 artboards)
   Edit copy and values here; templates in sections.js read from this file.
   ========================================================================= */
window.FC = window.FC || {};

FC.meta = {
  title: 'Brand Guidelines',
  tagline: 'A consistent identity across every touchpoint.',
  edition: 'Visual Identity / 2026',
  signature: ['FranConnect', 'Brand Guidelines']
};

/* Navigation hierarchy — mirrors the artboard order of the Illustrator file. */
FC.chapters = [
  {
    id: 'logo', num: '01', title: 'Logo Guidelines', artboard: 2,
    desc: 'Standards for consistent logo use across digital, print, internal, and customer-facing communications.',
    sections: [
      { id: 'variations', num: '1.1', title: 'Logo Variations', artboard: 3,
        lead: 'Use the approved logo version that provides the clearest, most consistent representation of the FranConnect brand for the format and background.' },
      { id: 'clear-space', num: '1.2', title: 'Clear Space & Minimum Size', artboard: 4,
        lead: 'Protect the logo from competing elements and preserve legibility by maintaining clear space and respecting minimum reproduction sizes.' },
      { id: 'placement', num: '1.3', title: 'Placement', artboard: 5,
        lead: 'Place the logo where it remains visible, balanced, and separated from surrounding content. Placement may vary by format, but clarity should always take priority.' },
      { id: 'backgrounds', num: '1.4', title: 'Background Usage', artboard: 6,
        lead: 'Use the appropriate logo version based on the background to ensure optimal visibility and contrast.' },
      { id: 'incorrect-usage', num: '1.5', title: 'Incorrect Usage', artboard: 7,
        lead: 'To protect the integrity of the brand, avoid the following incorrect uses of the logo.' }
    ]
  },
  {
    id: 'color', num: '02', title: 'Color Palette', artboard: 8,
    desc: 'Color is a key part of the FranConnect brand. This section provides guidance on our color palette and its proper use to ensure consistency and clarity across all communications.',
    sections: [
      { id: 'palette', num: '2.1', title: 'Color Palette', artboard: 9,
        lead: 'The FranConnect color palette is composed of core, supporting, and accent colors, plus gradients. Use these colors consistently across all brand communications.' },
      { id: 'application', num: '2.2', title: 'Color Application', artboard: 10,
        lead: 'Each color in the FranConnect palette has a specific role. Using them correctly helps create a clear, consistent, and recognizable brand experience across all communications.' },
      { id: 'values', num: '2.3', title: 'Color Values', artboard: 11,
        lead: 'Use the appropriate color values based on the application to maintain consistent brand reproduction. Use Pantone and CMYK for print production, and RGB and HEX for digital and screen-based applications.' },
      { id: 'combinations', num: '2.4', title: 'Color Combinations', artboard: 12,
        lead: 'Use approved color combinations to maintain a consistent, balanced, and recognizable visual identity. The examples below show recommended combinations for different applications.' }
    ]
  },
  {
    id: 'typography', num: '03', title: 'Typography', artboard: 13,
    desc: 'Typography is a key part of the FranConnect brand. This section provides guidance on our typefaces and their proper use to ensure clarity and consistency across brand communications and digital experiences.',
    sections: [
      { id: 'typefaces', num: '3.1', title: 'Typography', artboard: 14,
        lead: 'FranConnect uses two typefaces across its brand ecosystem. Poppins is used for brand communications and website content, while Montserrat is used throughout the FranConnect platform interface.' },
      { id: 'hierarchy', num: '3.2', title: 'Font Hierarchy & Weights', artboard: 15,
        lead: 'Poppins is used for all FranConnect brand communications and website content. Different weights and sizes create a clear visual hierarchy and help organize information across all materials.' },
      { id: 'digital', num: '3.3', title: 'Digital and Presentation Usage', artboard: 16,
        lead: 'These examples show how Poppins is applied in digital and presentation materials. Consistent use of font weights and hierarchy helps create clear, organized, and professional communication across all touchpoints.' }
    ]
  },
  {
    id: 'iconography', num: '04', title: 'Iconography', artboard: 17,
    desc: 'Iconography is an essential part of FranConnect’s visual identity. This section provides guidance on icon styles and their proper use to ensure consistency, clarity, and visual cohesion across all brand communications.',
    sections: [
      { id: 'styles', num: '4.1', title: 'Icon Styles', artboard: 18,
        lead: 'FranConnect uses two complementary icon styles. Each serves a different communication purpose while maintaining a consistent brand identity.' },
      { id: 'consistency', num: '4.2', title: 'Icon Consistency & Usage', artboard: 19,
        lead: 'Maintain a consistent icon style to ensure clarity and visual cohesion across brand materials.' },
      { id: 'library', num: '4.3', title: 'Icon Library',
        lead: 'Every FranConnect icon in one place: Style 1 outline icons and Style 2 illustrated icons for the Engage portal. Search by name or topic, filter by style or category, and download any icon as SVG or PNG.' }
    ]
  },
  {
    id: 'checker', num: '05', title: 'Brand Checker', tool: true,
    desc: 'Upload a design to check it against these guidelines before it goes out: palette colors, logo integrity and background contrast.',
    sections: [
      { id: 'check', num: '5.1', title: 'Check a File',
        lead: 'Add a design — an image, PDF, PowerPoint or Word file, or a link. The checker compares its colors with the official palette, finds the FranConnect logo and tests it for distortion, recoloring, rotation and background contrast, and checks the typefaces used. Your file is analyzed in this browser and never uploaded anywhere.' }
    ]
  }
];

/* ---------- 1. Logo ---------- */
FC.logo = {
  variations: [
    { key: 'logo-primary', name: 'Primary Logo', desc: 'Full color - preferred version', bg: 'light',
      files: [['logo-primary', 'svg'], ['logo-primary', 'png']] },
    { key: 'mark', name: 'Brand Mark', desc: 'FranConnect’s signature symbol for compact applications.', bg: 'split',
      files: [['mark', 'svg'], ['mark', 'png'], ['mark-white', 'svg'], ['mark-white', 'png']] },
    { key: 'logo-white', name: 'Logo Variation', nameNote: '(White)', desc: 'Full color - preferred version', bg: 'dark',
      files: [['logo-white', 'svg'], ['logo-white', 'png']] }
  ],
  clearSpace: {
    title: 'Clear Space',
    text: 'Maintain clear space equal to the height of the logo symbol (X) on all sides.'
  },
  minSize: {
    title: 'Minimum Size',
    text: 'Do not reproduce the logo below these recommended widths.',
    items: [
      { asset: 'logo-primary', label: '60 px', scale: 1 },
      { asset: 'logo-primary', label: '45 px', scale: 0.62 },
      { asset: 'mark', label: '45 px', scale: 0.2 }
    ]
  },
  placement: [
    { key: 'top-left', label: 'Top Left' },
    { key: 'center', label: 'Center' },
    { key: 'top-right', label: 'Top Right' }
  ],
  placementNote: 'Placement may vary depending on the format, but the logo should always be clear, visible, and surrounded by enough clear space.',
  backgrounds: [
    { group: 'On white or light backgrounds', sub: '', items: [
      { id: 'white', label: 'White', css: '#FFFFFF', logo: 'logo-primary', tone: 'light' },
      { id: 'light', label: 'Light (#F9F9F9)', css: '#F9F9F9', logo: 'logo-primary', tone: 'light' } ] },
    { group: 'On photos', sub: '(use high contrast area)', items: [
      { id: 'photo-light', label: 'Light photo', img: 'assets/images/photos/photo-light-texture.jpg', logo: 'logo-primary', tone: 'light' },
      { id: 'photo-dark', label: 'Dark photo', img: 'assets/images/photos/photo-blue-building.jpg', logo: 'logo-white', tone: 'dark' } ] },
    { group: 'On dark backgrounds', sub: '', items: [
      { id: 'navy', label: 'Navy (#021A38)', css: '#021A38', logo: 'logo-white', tone: 'dark' },
      { id: 'gray', label: 'Gray (#717171)', css: '#717171', logo: 'logo-white', tone: 'dark' } ] }
  ],
  backgroundNote: 'Placement may vary depending on the format, but the logo should always be clear, visible, and surrounded by enough clear space.',
  incorrect: [
    { img: 'dont-stretch.png', text: 'Do not stretch or distort the logo.', fix: { logo: 'logo-primary', bg: '#FFFFFF' } },
    { img: 'dont-recolor.png', text: 'Do not change the colors of the logo.', fix: { logo: 'logo-primary', bg: '#FFFFFF' } },
    { img: 'dont-rotate.png', text: 'Do not rotate the logo.', fix: { logo: 'logo-primary', bg: '#FFFFFF' } },
    { img: 'dont-text-only.png', text: 'Do not use the text without the icon.', fix: { logo: 'logo-primary', bg: '#F9F9F9' } },
    { img: 'dont-busy-background.jpg', text: 'Do not place the logo on busy backgrounds.', fix: { logo: 'logo-white', bg: 'url(assets/images/photos/photo-blue-building.jpg) center/cover' } },
    { img: 'dont-shadows.png', text: 'Don’t use shadows unless a neutral shadow is needed for white logo legibility.', fix: { logo: 'mark', bg: '#FFFFFF' } }
  ]
};

/* ---------- 2. Color ---------- */
FC.palette = {
  core: [
    { name: 'Orange', tints: ['#CA5409', '#E07300', '#FF7F0B', '#F5A54F', '#FFE2C7'] },
    { name: 'Blue Navy', tints: ['#021A38', '#134564', '#89A2B2', '#C1DBEA', '#E6EBEF'] },
    { name: 'Blue', tints: ['#17669B', '#0093EE', '#40C9FF', '#8BB2CD', '#A5CFE5'] },
    /* Source swatch fill is #E7E6E4; its printed label reads #8BB2CD (see README). */
    { name: 'Gray', tints: ['#717171', '#B8B8B8', '#CFCDC9', '#E7E6E4', '#F9F9F9'] }
  ],
  supporting: [
    { name: 'Red Berry', tints: ['#AC3446', '#D599A2', '#B599A2', '#F2CCD4', '#F9E1E6'] },
    { name: 'Green', tints: ['#59898B', '#6BA092', '#A2CEBD', '#D9E8E5', '#EFF4F4'] }
  ],
  /* Gradient stops sampled from the artboard render. */
  gradients: [
    { name: 'Orange', items: [
      'linear-gradient(90deg,#CA5409 0%,#E07300 75%,#FF7F0B 100%)',
      'linear-gradient(90deg,#FF7F0B 0%,#FFE2C7 100%)',
      'linear-gradient(90deg,#E07300 0%,#F5A54F 100%)' ] },
    { name: 'Blue', items: [
      'linear-gradient(90deg,#021A38 0%,#021A38 15%,#042344 50%,#0A3961 75%,#17669B 100%)',
      'linear-gradient(90deg,#021A38 0%,#134564 100%)',
      'linear-gradient(90deg,#021A38 0%,#125787 50%,#1B699C 75%,#3A80A3 88%,#A2CEBD 100%)' ] }
  ],
  accent: ['#FF921E', '#FCDB54', '#4CE05A', '#0B8F48']
};

FC.application = [
  { title: 'Core Colors', share: 80, label: 'Up to 80%',
    text: 'Our core colors are the foundation of the brand. They should be used most frequently across all communications, including key brand elements, layouts, text, backgrounds, and main UI components.',
    img: 'core-colors-examples.png', caption: 'Should dominate the overall composition and establish the primary brand identity.',
    swatches: ['#021A38', '#134564', '#17669B', '#E07300', '#FF7F0B', '#717171', '#CFCDC9'] },
  { title: 'Supporting Colors', share: 15, label: 'Up to 15%',
    text: 'Supporting colors complement the core palette and add variety. Use them for secondary elements such as icons, labels, highlights, charts, and non-critical UI components.',
    img: 'supporting-colors-examples.png', caption: 'Use when needed to organize, differentiate, or support secondary and functional information.',
    swatches: ['#AC3446', '#59898B', '#6BA092'] },
  { title: 'Accent Colors', share: 5, label: 'Up to 5%',
    text: 'Accent colors are used sparingly to draw attention to key elements such as calls to action, highlights, alerts, or important data. They should make up approximately 5% of the overall composition, adding emphasis without competing with or overpowering the core palette.',
    img: 'accent-colors-examples.png', caption: 'Use sparingly to highlight key information or draw attention to specific elements.',
    swatches: ['#FF921E', '#FCDB54', '#4CE05A', '#0B8F48'] }
];

FC.values = {
  core: [
    { name: 'Orange', pantone: 'PANTONE 138C', cmyk: '0 54 100 1', rgb: '224 115 0', hex: '#E07300' },
    { name: 'Vivid Orange', pantone: 'PANTONE 1505C', cmyk: '0 60 100 0', rgb: '255 127 11', hex: '#FF7F0B' },
    { name: 'Navy', pantone: 'PANTONE 296C', cmyk: '96 54 0 78', rgb: '2 26 56', hex: '#021A38' },
    { name: 'Deep Blue', pantone: 'PANTONE 2210C', cmyk: '93 44 9 42', rgb: '19 69 100', hex: '#134564' },
    { name: 'Blue', pantone: 'PANTONE 647C', cmyk: '88 52 3 12', rgb: '23 102 155', hex: '#17669B' },
    { name: 'Gray', pantone: 'PANTONE 424C', cmyk: '52 41 38 20', rgb: '113 113 113', hex: '#717171' },
    { name: 'Light Gray', pantone: 'PANTONE 2330C', cmyk: '14 12 11 0', rgb: '207 205 201', hex: '#CFCDC9' }
  ],
  supporting: [
    { name: 'Red Berry', pantone: 'PANTONE 703 C', cmyk: '3 88 52 16', rgb: '172 52 70', hex: '#AC3446' },
    { name: 'Muted Teal', pantone: 'PANTONE 5483C', cmyk: '36 1 0 45', rgb: '89 137 139', hex: '#59898B' },
    { name: 'Soft Green', pantone: 'PANTONE 624C', cmyk: '33 0 9 37', rgb: '107 160 146', hex: '#6BA092' }
  ]
};

FC.pairings = {
  text: [
    { name: 'Navy + White', a: '#021A38', b: '#FFFFFF', fg: '#021A38', text: 'Strong contrast for clear, high-visibility applications.' },
    { name: 'Blue + White', a: '#17669B', b: '#FFFFFF', fg: '#17669B', text: 'Balanced contrast for clean open compositions.' },
    /* Named "Light Gray" in the source, but rendered with Gray #717171. */
    { name: 'Light Gray + White', a: '#717171', b: '#FFFFFF', fg: '#717171', text: 'Soft contrast for neutral, structured layouts.' },
    { name: 'Orange + Navy', a: '#021A38', b: '#021A38', fg: '#FF7F0B', single: true, text: 'High-impact contrast for headlines; keep body copy white.' },
    { name: 'Red Berry + White', a: '#AC3446', b: '#FFFFFF', fg: '#AC3446', text: 'Supporting contrast for emphasis without competing with core colors.' }
  ],
  graphic: [
    { outer: '#021A38', inner: '#E07300', ink: '#FFFFFF' },
    { outer: '#FF7F0B', inner: '#021A38', ink: '#FFFFFF' },
    { outer: '#AC3446', inner: '#E7E6E4', ink: '#021A38' },
    { outer: '#717171', inner: '#E7E6E4', ink: '#021A38' },
    { outer: '#A5CFE5', inner: '#021A38', ink: '#FFFFFF' },
    { outer: '#FF7F0B', inner: '#CA5409', ink: '#FFFFFF' },
    { outer: '#0093EE', inner: '#40C9FF', ink: '#021A38' },
    { outer: '#59898B', inner: '#D9E8E5', ink: '#021A38' }
  ]
};

/* ---------- 3. Typography ---------- */
FC.type = {
  poppins: {
    name: 'Poppins', role: 'Brand & Web Typeface',
    text: 'Poppins is the primary typeface for FranConnect brand communications and website content. Its clean, modern character provides consistency across headlines, subheadings, and body copy.',
    alphabet: ['Aa Bb Cc Dd Ee Ff Gg Hh Ii Jj Kk Ll Mm', 'Nn Oo Pp Qq Rr Ss Tt Uu Vv Ww Xx Yy Zz'],
    numerals: '0123456789',
    symbols: '!@#$%&*()-_+=[]{}/\\|:;"\'<>,.?¿¡°©®™€£¥¢%‰'
  },
  montserrat: {
    name: 'Montserrat', role: 'Platform Typeface',
    text: 'Montserrat is used throughout the FranConnect platform to support clear and consistent interface content. Its use should remain within the product experience rather than general brand or website communications.'
  },
  hierarchy: [
    { tag: 'H1', font: 'Poppins Bold', use: 'Main headlines and key messages.', sample: 'Build better franchise experiences.', cls: 'h1' },
    { tag: 'H2', font: 'Poppins Semibold', use: 'Subheadings and supporting messages.', sample: 'Clear communication across every touchpoint.', cls: 'h2' },
    { tag: 'Body Text', font: 'Poppins Regular', use: 'Paragraphs, descriptions and general content.', sample: 'FranConnect empowers franchise brands with the tools, insights, and support to grow stronger together.', cls: 'body' }
  ],
  commonUses: [
    { label: 'Headlines', font: 'Poppins Bold', w: 700 },
    { label: 'Subheadlines', font: 'Poppins Semibold', w: 600 },
    { label: 'Body Copy', font: 'Poppins Regular', w: 400 }
  ],
  weights: [
    { name: 'Thin', w: 100 }, { name: 'Light', w: 300 }, { name: 'Regular', w: 400 },
    { name: 'Medium', w: 500 }, { name: 'Semibold', w: 600 }, { name: 'Bold', w: 700 }
  ],
  weightSample: 'Franchise growth made easier.',
  digitalTip: 'Keep a clear visual hierarchy using Poppins weights. Use bold for key messages, semibold for supporting titles, and regular for body text.'
};

/* ---------- 4. Iconography ---------- */
FC.icons = {
  outline: {
    title: 'Outline Icons',
    text: 'Simple, line-based icons used to communicate information, represent categories, and support content without adding unnecessary visual complexity.',
    items: ['outline-content', 'outline-chat', 'outline-target', 'outline-image', 'outline-award']
  },
  illustrative: {
    title: 'Illustrative Icons',
    text: 'Colorful, detailed icons used to highlight key features, services, and important messages, creating greater visual emphasis.',
    items: ['illustrative-rocket', 'illustrative-security', 'illustrative-megaphone']
  },
  note: 'You can use both styles in the same presentation, but icons with similar purposes should keep a consistent visual style.',
  rules: [
    { title: 'Style', text: 'Keep a consistent style within each visual group.', icons: ['outline-target', 'illustrative-rocket'] },
    { title: 'Stroke & Fill', text: 'Maintain consistent line weights and fill treatments.', icons: ['outline-image', 'usage-filled-image'] },
    { title: 'Size & Proportion', text: 'Keep icons visually balanced without distortion.', icons: ['usage-size-proportion'] },
    { title: 'Color', text: 'Use brand colors with sufficient contrast.', icons: ['usage-color'] }
  ],
  labels: {
    'outline-content': 'Content', 'outline-chat': 'Conversation', 'outline-target': 'Target',
    'outline-image': 'Image', 'outline-award': 'Award', 'illustrative-rocket': 'Launch',
    'illustrative-security': 'Security & compliance', 'illustrative-megaphone': 'Announcement',
    'usage-filled-image': 'Image (filled)', 'usage-size-proportion': 'Size & proportion', 'usage-color': 'Color'
  }
};
