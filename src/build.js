// Static site generator: node src/build.js  →  index.html + pages/*.html + assets/hero.svg
// Content lives in src/panels.js (one entry per page). Navigation lives in NAV below.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.join(__dirname, '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, 'panels.js'), 'utf8'), ctx);
const PANELS = vm.runInContext('PANELS', ctx);
const SPRITE = fs.readFileSync(path.join(__dirname, 'sprite.part.html'), 'utf8');
const OPAC = 'http://opac.iiitb.ac.in/';

// ── extra page that is not in the librarian's panels ──
const NEWS = [
  { d: '2025-06-10', n: 1, t: 'New Books Added – June 2025 list available in OPAC' },
  { d: '2025-06-08', n: 1, t: 'The Research Compass – Issue 18 published (Module 3)' },
  { d: '2025-06-05', t: 'Library Orientation for PhD/MS scholars – June 20, 2025' },
  { d: '2025-06-02', t: 'Scopus & WoS Training Workshop – June 25, 2025' },
  { d: '2025-05-30', t: 'Trial access: Taylor & Francis – until July 15, 2025' }
];
const fmt = d => new Date(d + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
PANELS.events = {
  title: 'News & Events',
  html: `<span class="p-tag">Updates</span><h2>News, Events &amp; Announcements</h2>
  <p>Orientation sessions, workshops, new arrivals and database trials. Event photos and reports can be added here by year.</p>
  <h3>2025</h3><ul class="news-list">${NEWS.map(n => `<li><time>${fmt(n.d)}</time><div>${n.n ? '<b class="new">NEW</b> ' : ''}${n.t}</div></li>`).join('')}</ul>`
};

// ── Navigation (mega-menu). k = internal page key, u = external url ──
const NAV = [
  { t: 'Home', u: 'index' },
  { t: 'About', cols: [
    { h: 'The Library', items: [
      { t: 'About the Library', d: 'Our story, hours and contact', i: 'book', k: 'about-story' },
      { t: 'Mission & Vision', d: 'Motto and collection policy', i: 'globe', k: 'about-mission' },
      { t: 'Library Team', d: 'Staff and responsibilities', i: 'users', k: 'team' }] },
    { h: 'Policies', items: [
      { t: 'Library Rules', d: 'Code of conduct', i: 'list', k: 'rules' },
      { t: 'Lending Policy', d: 'Limits, loan period, fines', i: 'file', k: 'lending' },
      { t: 'Membership', d: 'Students, alumni, external', i: 'id', k: 'membership' }] },
    { h: 'Stay informed', items: [
      { t: 'News & Events', d: 'Announcements and workshops', i: 'cal', k: 'events' },
      { t: 'Patron Instructions', d: 'Using the OPAC (Koha)', i: 'user', u: OPAC },
      { t: 'The Research Compass', d: 'Library newsletter', i: 'news', k: 'newsletter' }] }] },
  { t: 'Resources', cols: [
    { h: 'Catalogue & Print', items: [
      { t: 'OPAC Catalogue', d: 'Search the print collection', i: 'search', u: OPAC },
      { t: 'Print Magazines', d: '24 subscribed titles', i: 'news', k: 'magazines' },
      { t: 'Remote Access', d: 'VPN and Shibboleth', i: 'lock', k: 'remote' }] },
    { h: 'Subscribed E-Resources', items: [
      { t: 'ACM Digital Library', d: 'Computing journals', i: 'chip', u: 'https://dl.acm.org/' },
      { t: 'IEEE Xplore', d: 'CS & ECE journals', i: 'bolt', u: 'https://ieeexplore.ieee.org/' },
      { t: 'JSTOR', d: 'Humanities & sciences', i: 'news', u: 'https://www.jstor.org/' }] },
    { h: 'More Databases', items: [
      { t: 'IOP & APS Journals', d: 'Physics', i: 'flask', u: 'https://iopscience.iop.org/' },
      { t: 'Springer CS & LNCS', d: 'eBooks and proceedings', i: 'book', u: 'https://link.springer.com/' },
      { t: 'All E-Resources', d: 'Complete subscribed list', i: 'archive', k: 'eresources' }] }] },
  { t: 'Open Resources', cols: [
    { h: 'National', items: [
      { t: 'NDLI', d: 'National Digital Library of India', i: 'globe', u: 'https://ndl.iitkgp.ac.in/' },
      { t: 'Shodhganga', d: 'Indian PhD theses', i: 'file', u: 'https://shodhganga.inflibnet.ac.in/' },
      { t: 'Vidwan', d: 'Expert profiles database', i: 'user', u: 'https://vidwan.inflibnet.ac.in/' },
      { t: 'N-LIST', d: 'INFLIBNET consortium', i: 'link', u: 'https://nlist.inflibnet.ac.in/' }] },
    { h: 'Global Open Access', items: [
      { t: 'arXiv', d: 'Preprints', i: 'file', u: 'https://arxiv.org/' },
      { t: 'DOAJ', d: 'Open-access journals', i: 'globe', u: 'https://doaj.org/' },
      { t: 'CORE', d: 'Aggregated research papers', i: 'link', u: 'https://core.ac.uk/' },
      { t: 'Zenodo', d: 'Research data & software', i: 'archive', u: 'https://zenodo.org/' }] },
    { h: 'Free Courses', items: [
      { t: 'NPTEL', d: 'Video and web courses', i: 'cap', u: 'https://nptel.ac.in/' },
      { t: 'MIT OpenCourseWare', d: 'Course materials', i: 'cap', u: 'https://ocw.mit.edu/' }] }] },
  { t: 'Repository', cols: [
    { h: 'IIITB Research', items: [
      { t: 'Institutional Repository', d: 'IIITB theses & papers', i: 'archive', k: 'ir' },
      { t: 'IRINS Faculty Profiles', d: 'Portal of IIITB faculty', i: 'user', u: 'https://iiitb.irins.org/' }] },
    { h: 'Theses', items: [
      { t: 'Thesis Submission Guide', d: 'Shodhganga & IR steps', i: 'list', k: 'thesis' },
      { t: 'Shodhganga', d: 'National thesis repository', i: 'file', u: 'https://shodhganga.inflibnet.ac.in/' }] }] },
  { t: 'Services', cols: [
    { h: 'Borrowing', items: [
      { t: 'Circulation & Borrowing', d: 'Issue, return, renewal', i: 'book', k: 'circulation' },
      { t: 'Membership', d: 'Get your library card', i: 'id', k: 'membership' }] },
    { h: 'Get Documents', items: [
      { t: 'Inter-Library Loan', d: 'DELNET & INFLIBNET', i: 'link', k: 'ill' },
      { t: 'Document Delivery', d: 'Scanned articles in 24–48 h', i: 'file', k: 'edd' }] },
    { h: 'Help', items: [
      { t: 'Ask a Librarian', d: 'Reference assistance', i: 'chat', k: 'reference' },
      { t: 'Library Orientation', d: 'Sessions each semester', i: 'cap', k: 'orientation' },
      { t: 'Remote Access', d: 'Off-campus e-resources', i: 'lock', k: 'remote' }] }] },
  { t: 'Research', cols: [
    { h: 'Research Support', items: [
      { t: 'Research Support', d: 'Search, metrics, journals', i: 'flask', k: 'research' },
      { t: 'Subject Guides', d: 'Resources by department', i: 'list', k: 'subjectguides' }] },
    { h: 'Writing & Citation', items: [
      { t: 'Citation Tools', d: 'Zotero, Mendeley, EndNote', i: 'quote', k: 'citation' },
      { t: 'Plagiarism Check', d: 'Turnitin & iThenticate', i: 'shield', k: 'plagiarism' }] },
    { h: 'Publications', items: [
      { t: 'IRINS', d: 'Faculty research profiles', i: 'user', u: 'https://iiitb.irins.org/' },
      { t: 'The Research Compass', d: 'Library newsletter', i: 'news', k: 'newsletter' }] }] },
  { t: 'OPAC', u: OPAC, cta: true }
];

// sidebar groups for inner pages
const GROUPS = [
  { h: 'About the Library', keys: ['about-story', 'about-mission', 'team', 'rules', 'lending', 'membership', 'events'] },
  { h: 'Resources', keys: ['eresources', 'magazines', 'remote'] },
  { h: 'Repository', keys: ['ir', 'thesis'] },
  { h: 'Services', keys: ['circulation', 'ill', 'edd', 'reference', 'orientation'] },
  { h: 'Research', keys: ['research', 'citation', 'plagiarism', 'subjectguides', 'newsletter'] }
];

// ── helpers ──
const ic = n => `<svg class="i"><use href="#i-${n}"/></svg>`;
const E = s => String(s).replace(/&(?![a-z#0-9]+;)/g, '&amp;');
const link = (x, inner) => x.k ? `${inner ? '' : 'pages/'}${x.k}.html` : x.u === 'index' ? (inner ? '../index.html' : 'index.html') : x.u;
const ext = u => /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : '';
const rel = inner => inner ? '../' : '';

function nav(inner) {
  return NAV.map(n => {
    if (!n.cols) { const h = link(n, inner); return `<li><a href="${h}"${ext(h)}${n.cta ? ' class="btn-opac"' : ''}>${n.cta ? ic('search') : ''}${n.t}</a></li>`; }
    return `<li class="has-mega"><button aria-haspopup="true" aria-expanded="false">${n.t}<svg class="i chev"><use href="#i-chev"/></svg></button>
      <div class="mega glass"><div class="mega-in cols-${n.cols.length}">${n.cols.map(c => `<div class="mega-col"><h3>${c.h}</h3>${c.items.map(x => { const h = link(x, inner); return `<a class="tile" href="${h}"${ext(h)}><span class="tico">${ic(x.i)}</span><span><b>${x.t}</b><small>${x.d}</small></span></a>`; }).join('')}</div>`).join('')}</div></div></li>`;
  }).join('');
}
function drawer(inner) {
  return `<div class="drawer-head">Menu<button data-close-drawer aria-label="Close menu">${ic('x')}</button></div>` + NAV.map(n => {
    if (!n.cols) { const h = link(n, inner); return `<a href="${h}"${ext(h)}>${n.t}</a>`; }
    return `<details><summary>${n.t}</summary>${n.cols.flatMap(c => c.items).map(x => { const h = link(x, inner); return `<a href="${h}"${ext(h)}>${x.t}</a>`; }).join('')}</details>`;
  }).join('');
}

function head(title, inner, desc) {
  const r = rel(inner);
  return `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"/><meta name="viewport" content="width=device-width,initial-scale=1.0"/>
<title>${E(title)}</title><meta name="description" content="${E(desc || 'Library & Information Centre, IIIT Bangalore')}"/>
<link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin/>
<link href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700;800&display=swap" rel="stylesheet"/>
<link rel="stylesheet" href="${r}style.css"/></head>
<body class="${inner ? 'inner' : 'home'}">
<a class="skip" href="#main">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${SPRITE}</svg>
<div class="bg-blobs" aria-hidden="true"></div>
<div class="topbar"><div class="wrap">
  <div class="tb-l"><a href="tel:+918041407777">${ic('phone')}+91 80 4140 7777</a><a href="mailto:library@iiitb.ac.in">${ic('mail')}library@iiitb.ac.in</a></div>
  <div class="tb-r"><a href="${OPAC}" target="_blank" rel="noopener">OPAC</a><a href="https://iiitb.irins.org/" target="_blank" rel="noopener">IRINS</a><a href="https://shodhganga.inflibnet.ac.in/" target="_blank" rel="noopener">Shodhganga</a><a href="https://ndl.iitkgp.ac.in/" target="_blank" rel="noopener">NDLI</a><a href="https://www.iiitb.ac.in/" target="_blank" rel="noopener">IIITB Website ${ic('ext')}</a></div>
</div></div>
<header class="site glass"><div class="wrap nav-wrap">
  <a href="${r}index.html" class="brand" aria-label="IIIT Bangalore Library – home"><div class="brand-mark">IIITB</div><div class="brand-text"><strong>Library &amp; Information Centre</strong><span>International Institute of Information Technology Bangalore</span></div></a>
  <nav aria-label="Main"><ul class="nav-menu" id="navMenu">${nav(inner)}</ul></nav>
  <button class="ham" id="hamBtn" aria-label="Open menu" aria-expanded="false">${ic('menu')}</button>
</div></header>
<div class="drawer" id="drawer"><div class="drawer-bg" data-close-drawer></div><div class="drawer-box" id="drawerBox" role="dialog" aria-label="Menu">${drawer(inner)}</div></div>`;
}

function foot(inner) {
  const r = rel(inner);
  const L = (t, u) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`;
  return `<footer><div class="wrap"><div class="ft-grid">
  <div class="ft-brand"><div class="brand"><div class="brand-mark">IIITB</div><div class="brand-text"><strong>Library &amp; Information Centre</strong><span>IIIT Bangalore</span></div></div>
    <p>Supporting academic excellence through curated resources, research services and information literacy. <em>Right information · Right time · Right format.</em></p>
    <p style="margin-top:10px">${ic('pin')} 26/C, Electronics City Phase 1, Hosur Road, Bengaluru – 560 100</p>
    <div class="ft-soc"><a href="https://www.facebook.com/IIITBofficial/" target="_blank" rel="noopener" aria-label="Facebook">f</a><a href="https://twitter.com/iiitb_official" target="_blank" rel="noopener" aria-label="X">𝕏</a><a href="https://www.linkedin.com/school/iiit-bangalore/" target="_blank" rel="noopener" aria-label="LinkedIn">in</a><a href="https://www.youtube.com/@IIITB_official" target="_blank" rel="noopener" aria-label="YouTube">▶</a></div></div>
  <div><h4>E-Resources</h4><ul>${L('OPAC (Koha)', OPAC)}${L('ACM Digital Library', 'https://dl.acm.org/')}${L('IEEE Xplore', 'https://ieeexplore.ieee.org/')}${L('JSTOR', 'https://www.jstor.org/')}${L('IOP Journals', 'https://iopscience.iop.org/')}${L('Springer LNCS', 'https://link.springer.com/')}</ul></div>
  <div><h4>Open Access</h4><ul>${L('NDLI', 'https://ndl.iitkgp.ac.in/')}${L('Shodhganga', 'https://shodhganga.inflibnet.ac.in/')}${L('Vidwan', 'https://vidwan.inflibnet.ac.in/')}${L('arXiv', 'https://arxiv.org/')}${L('DOAJ', 'https://doaj.org/')}${L('NPTEL', 'https://nptel.ac.in/')}</ul></div>
  <div><h4>Library</h4><ul><li><a href="${inner ? '' : 'pages/'}about-story.html">About</a></li><li><a href="${inner ? '' : 'pages/'}rules.html">Rules</a></li><li><a href="${inner ? '' : 'pages/'}lending.html">Lending Policy</a></li><li><a href="${inner ? '' : 'pages/'}events.html">News &amp; Events</a></li>${L('IIITB Main Site', 'https://www.iiitb.ac.in/')}${L('Privacy Policy', 'https://www.iiitb.ac.in/privacy-policy')}</ul></div>
</div><div class="ft-bottom"><span>© 2026 Library &amp; Information Centre, IIIT Bangalore · +91 80 4140 7777</span><span>library@iiitb.ac.in</span></div></div></footer>
<button id="scrollTop" aria-label="Back to top">${ic('up')}</button>
<script src="${r}app.js"></script><script src="${r}chatbot.js"></script></body></html>`;
}

// ── inner pages ──
function innerPage(key) {
  const p = PANELS[key];
  let html = p.html;
  const tag = (html.match(/<span class="p-tag">([\s\S]*?)<\/span>/) || [])[1] || p.title;
  const h2 = (html.match(/<h2>([\s\S]*?)<\/h2>/) || [])[1] || p.title;
  html = html.replace(/<span class="p-tag">[\s\S]*?<\/span>/, '').replace(/<h2>[\s\S]*?<\/h2>/, '');
  const g = GROUPS.find(x => x.keys.includes(key)) || GROUPS[0];
  const side = g.keys.map(k => `<a href="${k}.html"${k === key ? ' class="on" aria-current="page"' : ''}>${PANELS[k].title}</a>`).join('');
  return head(`${p.title} – IIIT Bangalore Library`, true, tag) + `
<section class="banner"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span>/</span><span>${g.h}</span><span>/</span><span aria-current="page">${p.title}</span></nav>
  <div class="eyebrow">${tag}</div><h1>${h2}</h1>
</div></section>
<main id="main" class="wrap page-grid">
  <aside class="side glass"><h2>${g.h}</h2>${side}</aside>
  <article class="article glass">${html}</article>
</main>` + foot(true);
}

// ── home page ──
const SVC = [
  ['Services', 'search', 'OPAC Catalogue', 'Search, reserve and renew books', { u: OPAC }],
  ['Services', 'book', 'Circulation & Borrowing', 'Issue, return, renewal, fines', { k: 'circulation' }],
  ['Services', 'link', 'Inter-Library Loan', 'DELNET & INFLIBNET network', { k: 'ill' }],
  ['Services', 'file', 'Document Delivery', 'Scanned articles in 24–48 h', { k: 'edd' }],
  ['Services', 'chat', 'Ask a Librarian', 'Reference help, reply in 1 day', { k: 'reference' }],
  ['Services', 'cap', 'Library Orientation', 'Sessions every semester', { k: 'orientation' }],
  ['Services', 'lock', 'Remote Access', 'VPN (faculty) / Shibboleth (students)', { k: 'remote' }],
  ['E-Resources', 'chip', 'ACM Digital Library', 'Computing journals', { u: 'https://dl.acm.org/' }],
  ['E-Resources', 'bolt', 'IEEE Xplore', 'CS & ECE journals', { u: 'https://ieeexplore.ieee.org/' }],
  ['E-Resources', 'news', 'JSTOR', 'Humanities & sciences', { u: 'https://www.jstor.org/' }],
  ['E-Resources', 'flask', 'IOP & APS Journals', 'Physics', { u: 'https://iopscience.iop.org/' }],
  ['E-Resources', 'book', 'Springer CS & LNCS', 'eBooks and proceedings', { u: 'https://link.springer.com/' }],
  ['E-Resources', 'news', 'Print Magazines', '24 subscriptions', { k: 'magazines' }],
  ['E-Resources', 'archive', 'All E-Resources', 'Full subscribed list', { k: 'eresources' }],
  ['Open Access', 'globe', 'NDLI', 'National Digital Library', { u: 'https://ndl.iitkgp.ac.in/' }],
  ['Open Access', 'file', 'Shodhganga', 'Indian PhD theses', { u: 'https://shodhganga.inflibnet.ac.in/' }],
  ['Open Access', 'file', 'arXiv', 'Preprints', { u: 'https://arxiv.org/' }],
  ['Open Access', 'cap', 'NPTEL', 'Video & web courses', { u: 'https://nptel.ac.in/' }],
  ['Research', 'archive', 'Institutional Repository', 'IIITB theses & papers', { k: 'ir' }],
  ['Research', 'user', 'IRINS', 'Faculty research profiles', { u: 'https://iiitb.irins.org/' }],
  ['Research', 'flask', 'Research Support', 'Search, metrics, journal choice', { k: 'research' }],
  ['Research', 'quote', 'Citation Tools', 'Zotero, Mendeley, EndNote', { k: 'citation' }],
  ['Research', 'shield', 'Plagiarism Check', 'Turnitin & iThenticate', { k: 'plagiarism' }],
  ['Research', 'list', 'Thesis Submission', 'Shodhganga & IR steps', { k: 'thesis' }],
  ['About', 'users', 'Library Team', 'Staff & responsibilities', { k: 'team' }],
  ['About', 'list', 'Rules & Conduct', 'Code of conduct', { k: 'rules' }],
  ['About', 'file', 'Lending Policy', 'Limits, loan period, fines', { k: 'lending' }],
  ['About', 'id', 'Membership', 'Students, alumni, external', { k: 'membership' }]
];
const P = k => `pages/${k}.html`;

function home() {
  const svc = SVC.map(([c, i, t, d, x]) => { const h = x.k ? P(x.k) : x.u; return `<a class="svc glass" data-c="${c}" href="${h}"${ext(h)}><span class="tico">${ic(i)}</span><span><h3>${t}</h3><p>${d}</p></span></a>`; }).join('');
  const aud = (i, h, lim, links) => `<div class="aud glass"><div class="tico big">${ic(i)}</div><h3>${h}</h3><div class="lim">${lim}</div><ul>${links.map(([t, u]) => { const hh = /^https?:/.test(u) ? u : P(u); return `<li><a href="${hh}"${ext(hh)}>${t}${ic('right')}</a></li>`; }).join('')}</ul></div>`;
  const faq = [
    ['Borrow or renew a book?', 'Present your IIITB ID card at the circulation desk. Renew online via <a href="' + OPAC + '" target="_blank" rel="noopener">OPAC</a> or at the desk, provided no reservation is pending.', 'lending', 'See the lending policy'],
    ['Access e-resources from off campus?', 'Faculty connect through the IIITB VPN; students use Shibboleth login and select “IIIT Bangalore”.', 'remote', 'Remote access details'],
    ['Submit my PhD thesis?', 'Theses go to Shodhganga and the IIITB Institutional Repository before the degree is awarded.', 'thesis', 'Step-by-step guide'],
    ['Get a book or article we don’t have?', 'Request it through Inter-Library Loan (3–7 working days) or Electronic Document Delivery (24–48 hours).', 'ill', 'Inter-library loan'],
    ['Check my thesis or manuscript for plagiarism?', 'Send the document to the library; Turnitin or iThenticate reports are returned in 1–2 working days.', 'plagiarism', 'Plagiarism check'],
    ['Become a member as an alumnus or external user?', 'Collect the application form, submit it with a photo and ID proof, pay the fee, and receive your card within 2 working days.', 'membership', 'Membership'],
    ['Get help with a literature search or citations?', 'Walk in during library hours or email <a href="mailto:library@iiitb.ac.in">library@iiitb.ac.in</a>; we reply within 1 working day.', 'reference', 'Ask a librarian']
  ].map(([q, a, k, l]) => `<details class="glass"><summary>${q}</summary><div class="ans">${a} <a href="${P(k)}">${l} →</a></div></details>`).join('');

  return head('Library & Information Centre – IIIT Bangalore', false) + `
<main id="main">
<section class="hero"><div class="wrap hero-grid">
  <div>
    <div class="eyebrow">${ic('book')}Library &amp; Information Centre</div>
    <h1>Your gateway to <em>knowledge</em> and discovery</h1>
    <p class="hero-sub">Right information · Right time · Right format — serving every member of the IIITB community.</p>
    <div class="s-tabs" role="tablist" aria-label="Search scope">
      <button class="stab on" role="tab" data-scope="all">All Resources</button><button class="stab" role="tab" data-scope="books">Books</button><button class="stab" role="tab" data-scope="journals">E-Journals</button><button class="stab" role="tab" data-scope="theses">Theses</button><button class="stab" role="tab" data-scope="irins">IRINS</button>
    </div>
    <form class="s-box" id="searchForm" role="search">${ic('search')}<input type="text" id="srch" placeholder="Search library catalogue and more…" aria-label="Search the catalogue"/><button class="s-btn" type="submit" aria-label="Search">Search ${ic('right')}</button></form>
    <p class="s-hint">Quick links: <a href="${OPAC}" target="_blank" rel="noopener">OPAC</a><a href="https://dl.acm.org/" target="_blank" rel="noopener">ACM DL</a><a href="https://ieeexplore.ieee.org/" target="_blank" rel="noopener">IEEE Xplore</a><a href="https://www.jstor.org/" target="_blank" rel="noopener">JSTOR</a><a href="https://shodhganga.inflibnet.ac.in/" target="_blank" rel="noopener">Shodhganga</a></p>
  </div>
  <aside class="hours-card glass-dark" aria-label="Library hours">
    <h2>${ic('clock')}Library Hours <span class="pill" id="openPill">Open</span></h2>
    <table class="hrs"><tr><td>Mon – Fri</td><td>8:00 AM – 10:00 PM</td></tr><tr><td>Sat &amp; Sun</td><td>9:00 AM – 6:00 PM</td></tr><tr><td>Public Holidays</td><td>Closed</td></tr><tr><td>E-Resources</td><td>24 × 7</td></tr></table>
    <div class="hc-contact"><strong>Office: Mon–Fri, 9 AM – 5 PM</strong><a href="tel:+918041407777">${ic('phone')}+91 80 4140 7777</a><a href="mailto:library@iiitb.ac.in">${ic('mail')}library@iiitb.ac.in</a></div>
  </aside>
</div>
<div class="wrap stats" id="stats">
  <div class="stat glass-dark"><span class="sn" data-t="50000" data-s="">0</span><div class="sl">Print Volumes</div></div>
  <div class="stat glass-dark"><span class="sn" data-t="6" data-s="+">0</span><div class="sl">E-Resources</div></div>
  <div class="stat glass-dark"><span class="sn" data-t="24" data-s="">0</span><div class="sl">Print Magazines</div></div>
  <div class="stat glass-dark"><span class="sn" data-t="54" data-s="+">0</span><div class="sl">IRINS Profiles</div></div>
  <div class="stat glass-dark"><span class="sn">Koha</span><div class="sl">Library System</div></div>
</div></section>

<section class="sec"><div class="wrap">
  <div class="sec-head"><div><div class="sec-tag">Find your way</div><h2 class="sec-h">Library for…</h2></div></div>
  <div class="aud-grid">
    ${aud('cap', 'B.Tech / iMTech / M.Tech', '3–4 books · 15 days', [['Lending policy', 'lending'], ['Library orientation', 'orientation'], ['Off-campus access', 'remote']])}
    ${aud('flask', 'PhD / MS Scholars', '6 books · 30 days', [['Research support', 'research'], ['Thesis submission guide', 'thesis'], ['Plagiarism check', 'plagiarism']])}
    ${aud('users', 'Faculty & Staff', '8 books · 30 days', [['IRINS profiles', 'https://iiitb.irins.org/'], ['Document delivery', 'edd'], ['Inter-library loan', 'ill']])}
    ${aud('id', 'Alumni & External', '2 books · 15 days', [['Membership', 'membership'], ['Library rules', 'rules'], ['About the library', 'about-story']])}
  </div>
</div></section>

<section class="sec dark" id="arrivals"><div class="wrap">
  <div class="sec-head"><div><div class="sec-tag">New additions</div><h2 class="sec-h">Latest books &amp; arrivals</h2><p class="sec-sub">Select a cover for details. All titles are catalogued in the Koha OPAC.</p></div>
  <a class="link-btn" href="${OPAC}" target="_blank" rel="noopener">View all in OPAC ${ic('right')}</a></div>
  <div class="sl-tabs" id="slTabs"><button class="slt on" data-cat="all">All</button><button class="slt" data-cat="cs">Computer Science</button><button class="slt" data-cat="ai">AI &amp; Data Science</button><button class="slt" data-cat="ece">Electronics</button><button class="slt" data-cat="mgt">Management</button><button class="slt" data-cat="lis">Library Science</button></div>
  <div class="sl-outer"><button class="sl-arrow sl-prev" id="slPrev" aria-label="Previous">${ic('left')}</button><div class="sl-track" id="slTrack"></div><button class="sl-arrow sl-next" id="slNext" aria-label="Next">${ic('right')}</button></div>
  <p class="cover-credit">Book covers courtesy of <a href="https://openlibrary.org" target="_blank" rel="noopener">Open Library</a>.</p>
</div></section>
<div class="modal-bg" id="bookModal" role="dialog" aria-modal="true"><div class="modal glass"><button class="modal-x" id="modalClose" aria-label="Close">${ic('x')}</button><div id="modalBody"></div></div></div>

<section class="sec" id="services"><div class="wrap">
  <div class="sec-head"><div><div class="sec-tag">Browse</div><h2 class="sec-h">Library resources &amp; services</h2></div></div>
  <div class="chips" id="svcChips"><button class="chip on" data-f="all">All</button><button class="chip" data-f="Services">Services</button><button class="chip" data-f="E-Resources">E-Resources</button><button class="chip" data-f="Open Access">Open Access</button><button class="chip" data-f="Research">Research</button><button class="chip" data-f="About">About &amp; Policies</button></div>
  <div class="svc-grid" id="svcGrid">${svc}</div>
</div></section>

<section class="sec" id="news"><div class="wrap info-grid">
  <div class="card glass"><h3>${ic('clock')}Hours &amp; Access</h3>
    <table class="hrs light"><tr><td>Mon – Fri</td><td>8:00 AM – 10:00 PM</td></tr><tr><td>Sat &amp; Sun</td><td>9:00 AM – 6:00 PM</td></tr><tr><td>Holidays</td><td>Closed</td></tr><tr><td>E-Resources</td><td>24 × 7</td></tr></table>
    <p class="muted-p">Carry your institute ID card. Books can be renewed online through the OPAC.</p><a class="link-btn" href="${P('rules')}">Library rules ${ic('right')}</a></div>
  <div class="card glass"><h3>${ic('news')}News &amp; Announcements</h3>
    <ul class="news">${NEWS.map(n => `<li><span class="dot"></span><div>${n.n ? '<b class="new">NEW</b>' : ''}${n.t}<time>${fmt(n.d)}</time></div></li>`).join('')}</ul>
    <a class="link-btn" href="${P('events')}">All news &amp; events ${ic('right')}</a></div>
  <div class="card glass"><h3>${ic('pin')}Contact &amp; Links</h3>
    <div class="c-row">${ic('pin')}<div><strong>Address</strong>26/C, Electronics City Phase 1, Hosur Road, Bengaluru – 560 100</div></div>
    <div class="c-row">${ic('mail')}<div><strong>Email</strong><a href="mailto:library@iiitb.ac.in">library@iiitb.ac.in</a></div></div>
    <div class="c-row">${ic('phone')}<div><strong>Phone</strong><a href="tel:+918041407777">+91 80 4140 7777</a></div></div>
    <div class="c-row">${ic('search')}<div><strong>OPAC</strong><a href="${OPAC}" target="_blank" rel="noopener">opac.iiitb.ac.in</a></div></div>
    <div class="c-row">${ic('user')}<div><strong>IRINS</strong><a href="https://iiitb.irins.org/" target="_blank" rel="noopener">iiitb.irins.org</a></div></div></div>
</div></section>

<section class="sec" id="faq"><div class="wrap"><div class="sec-head"><div><div class="sec-tag">Help</div><h2 class="sec-h">How do I…</h2></div></div><div class="faq">${faq}</div></div></section>

<section class="nl" aria-label="Library updates"><div class="wrap"><div><h3>Library updates &amp; alerts</h3><p>New arrivals, workshops, database trials and service updates.</p></div>
  <form id="nlForm"><input type="email" id="nlEmail" placeholder="your.email@iiitb.ac.in" aria-label="Email address" required/><button type="submit">Subscribe</button></form></div></section>
</main>` + foot(false);
}

// ── hero backdrop: generated bookshelf wall (swap for a real photo: assets/hero.jpg + CSS --hero) ──
function heroSvg() {
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const pal = ['#0A3556', '#0F4A78', '#15609A', '#1A64A8', '#2E7CC4', '#3D8FD6', '#6FB0E8', '#EAF2FA', '#9CCBF3', '#0B4A7A'];
  let o = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 760" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#062B47"/><stop offset="1" stop-color="#1A64A8"/></linearGradient></defs><rect width="1600" height="760" fill="url(#g)"/>`;
  const rows = 4, rh = 190;
  for (let r = 0; r < rows; r++) {
    const base = (r + 1) * rh; let x = -10;
    while (x < 1610) {
      const w = 22 + rnd() * 34, h = 100 + rnd() * 70, c = pal[Math.floor(rnd() * pal.length)];
      const tilt = rnd() < .06 ? (rnd() - .5) * 14 : 0;
      o += `<g transform="rotate(${tilt.toFixed(1)} ${x.toFixed(0)} ${base})"><rect x="${x.toFixed(1)}" y="${(base - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${c}" opacity="${(.55 + rnd() * .4).toFixed(2)}"/><rect x="${(x + 4).toFixed(1)}" y="${(base - h + 14).toFixed(1)}" width="${(w - 8).toFixed(1)}" height="3" fill="#fff" opacity=".35"/><rect x="${(x + 4).toFixed(1)}" y="${(base - 22).toFixed(1)}" width="${(w - 8).toFixed(1)}" height="2" fill="#fff" opacity=".25"/></g>`;
      x += w + 1 + (rnd() < .12 ? 24 : 0);
    }
    o += `<rect x="0" y="${base}" width="1600" height="12" fill="#041E33" opacity=".7"/>`;
  }
  return o + '</svg>';
}

// ── write ──
fs.mkdirSync(path.join(ROOT, 'pages'), { recursive: true });
fs.mkdirSync(path.join(ROOT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets', 'hero.svg'), heroSvg());
fs.writeFileSync(path.join(ROOT, 'index.html'), home());
Object.keys(PANELS).forEach(k => fs.writeFileSync(path.join(ROOT, 'pages', k + '.html'), innerPage(k)));
console.log('built index + ' + Object.keys(PANELS).length + ' pages');
