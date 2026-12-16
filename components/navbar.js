(function () {
  var isInner = document.body.classList.contains('inner');
  var base = isInner ? '../' : '';
  var OPAC = 'http://opac.iiitb.ac.in/';

  var NAV = [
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
        { t: 'Print Magazines', d: '24 subscribed titles', i: 'news', k: 'magazines' }] },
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
        { t: 'IIITB Off-Campus Access', d: 'Shibboleth / IdP login', i: 'globe', u: 'https://idp.iiitb.ac.in/' }] }] },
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

  function ic(n) { return '<svg class="i"><use href="#i-' + n + '"/></svg>'; }
  function link(x) {
    if (x.k) return (isInner ? '' : 'pages/') + x.k + '.html';
    if (x.u === 'index') return base + 'index.html';
    return x.u;
  }
  function ext(u) { return /^https?:/.test(u) ? ' target="_blank" rel="noopener"' : ''; }

  var navHtml = NAV.map(function (n) {
    if (!n.cols) {
      var h = link(n);
      return '<li><a href="' + h + '"' + ext(h) + (n.cta ? ' class="btn-opac"' : '') + '>' + (n.cta ? ic('search') : '') + n.t + '</a></li>';
    }
    return '<li class="has-mega"><button aria-haspopup="true" aria-expanded="false">' + n.t + '<svg class="i chev"><use href="#i-chev"/></svg></button>' +
      '<div class="mega glass"><div class="mega-in cols-' + n.cols.length + '">' +
      n.cols.map(function (c) {
        return '<div class="mega-col"><h3>' + c.h + '</h3>' +
          c.items.map(function (x) {
            var h = link(x);
            return '<a class="tile" href="' + h + '"' + ext(h) + '><span class="tico">' + ic(x.i) + '</span><span><b>' + x.t + '</b><small>' + x.d + '</small></span></a>';
          }).join('') +
        '</div>';
      }).join('') +
      '</div></div></li>';
  }).join('');

  var drawerHtml = '<div class="drawer-head">Menu<button data-close-drawer aria-label="Close menu">' + ic('x') + '</button></div>' +
    NAV.map(function (n) {
      if (!n.cols) {
        var h = link(n);
        return '<a href="' + h + '"' + ext(h) + '>' + n.t + '</a>';
      }
      return '<details><summary>' + n.t + '</summary>' +
        n.cols.flatMap(function (c) { return c.items; }).map(function (x) {
          var h = link(x);
          return '<a href="' + h + '"' + ext(h) + '>' + x.t + '</a>';
        }).join('') +
      '</details>';
    }).join('');

  var html =
    '<header class="site glass">' +
      '<div class="wrap nav-wrap">' +
        '<a href="' + base + 'index.html" class="brand" aria-label="IIIT Bangalore Library – home">' +
          '<div class="brand-mark"><img src="' + base + 'assets/IIITBlogo.png" alt="IIITB Logo" /></div>' +
          '<div class="brand-text"><strong>International Institute of Information Technology, Bangalore</strong><span>Library &amp; Information Centre</span></div>' +
        '</a>' +
        '<nav aria-label="Main"><ul class="nav-menu" id="navMenu">' + navHtml + '</ul></nav>' +
        '<button class="ham" id="hamBtn" aria-label="Open menu" aria-expanded="false">' + ic('menu') + '</button>' +
      '</div>' +
    '</header>' +
    '<div class="drawer" id="drawer">' +
      '<div class="drawer-bg" data-close-drawer></div>' +
      '<div class="drawer-box" id="drawerBox" role="dialog" aria-label="Menu">' + drawerHtml + '</div>' +
    '</div>';

  if (document.currentScript) {
    document.currentScript.insertAdjacentHTML('beforebegin', html);
  }
})();
