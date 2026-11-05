(function () {
  var OPAC = 'http://opac.iiitb.ac.in/';
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ── Mega menu: hover/focus handled in CSS; click toggles for touch + keyboard ──
  var menu = $('navMenu');
  function closeMenus() { menu.querySelectorAll('.has-mega.open').forEach(function (l) { l.classList.remove('open'); l.querySelector('button').setAttribute('aria-expanded', 'false'); }); }
  menu.addEventListener('click', function (e) {
    var b = e.target.closest('.has-mega > button'); if (!b) return;
    var li = b.parentNode, was = li.classList.contains('open'); closeMenus();
    if (!was) { li.classList.add('open'); b.setAttribute('aria-expanded', 'true'); }
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('#navMenu')) closeMenus(); });

  // ── Mobile drawer ──
  var drawer = $('drawer'), ham = $('hamBtn');
  function setDrawer(o) { drawer.classList.toggle('open', o); ham.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; }
  ham.addEventListener('click', function () { setDrawer(true); });
  drawer.addEventListener('click', function (e) { if (e.target.closest('[data-close-drawer]')) setDrawer(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenus(); setDrawer(false); if (window.closeModal) closeModal(); } });

  // ── Scroll top ──
  var st = $('scrollTop');
  window.addEventListener('scroll', function () { st.classList.toggle('vis', window.scrollY > 300); });
  st.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  if (!document.body.classList.contains('home')) return;

  // ── Search ──
  var scope = 'all';
  document.querySelectorAll('.stab').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.stab').forEach(function (x) { x.classList.remove('on'); });
      b.classList.add('on'); scope = b.dataset.scope;
      $('srch').placeholder = 'Search ' + b.textContent + ' by title, author, keyword…';
    });
  });
  $('searchForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var q = $('srch').value.trim();
    if (!q) { $('srch').focus(); return; }
    var url = OPAC + 'cgi-bin/koha/opac-search.pl?q=' + encodeURIComponent(q);
    if (scope === 'theses') url = 'https://shodhganga.inflibnet.ac.in/simple-search?query=' + encodeURIComponent(q);
    if (scope === 'irins') url = 'https://iiitb.irins.org/';
    window.open(url, '_blank', 'noopener');
  });

  // ── Open/closed pill (IST, regular hours; holidays not tracked) ──
  (function () {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    var wk = !/Sat|Sun/.test(g('weekday')), mins = (+g('hour') % 24) * 60 + (+g('minute'));
    var open = wk ? (mins >= 480 && mins < 1320) : (mins >= 540 && mins < 1080);
    var p = $('openPill'); p.textContent = open ? 'Open now' : 'Closed now'; p.classList.toggle('closed', !open);
  })();

  // ── Stats counter ──
  var counted = false;
  new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting || counted) return; counted = true;
    document.querySelectorAll('.sn[data-t]').forEach(function (el) {
      var t = +el.dataset.t, s = el.dataset.s, c = 0, step = Math.ceil(t / 60);
      var timer = setInterval(function () { c = Math.min(c + step, t); el.textContent = c.toLocaleString('en-IN') + s; if (c >= t) clearInterval(timer); }, 22);
    });
  }, { threshold: .3 }).observe($('stats'));

  // ── Service filter chips ──
  $('svcChips').addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    document.querySelectorAll('.chip').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on');
    document.querySelectorAll('#svcGrid .svc').forEach(function (s) { s.hidden = b.dataset.f !== 'all' && s.dataset.c !== b.dataset.f; });
  });

  // ── New arrivals (titles are SAMPLE DATA – replace with the real list / a Koha feed; covers via Open Library cover id) ──
  var COVER = 'https://covers.openlibrary.org/b/id/';
  var BOOKS = [
    { t: 'Deep Learning', a: 'Goodfellow, Bengio & Courville', sub: 'AI & ML', col: '#0A3556', cat: 'ai', call: '006.31 GOO', avail: true, tags: ['AI', 'Neural Networks'], cid: 8086288 },
    { t: 'Computer Networks', a: 'Tanenbaum & Wetherall', sub: 'CS', col: '#1A64A8', cat: 'cs', call: '004.6 TAN', avail: true, tags: ['Networking', 'TCP/IP'], cid: 9378629 },
    { t: 'Pattern Recognition and Machine Learning', a: 'Christopher Bishop', sub: 'AI & ML', col: '#015483', cat: 'ai', call: '006.4 BIS', avail: true, tags: ['Machine Learning'], cid: 245089 },
    { t: 'CMOS VLSI Design', a: 'Weste & Harris', sub: 'Electronics', col: '#2E7CC4', cat: 'ece', call: '621.39 WES', avail: true, tags: ['VLSI', 'CMOS'], cid: 135104 },
    { t: 'Digital Signal Processing', a: 'Proakis & Manolakis', sub: 'Electronics', col: '#0B4A7A', cat: 'ece', call: '621.382 PRO', avail: false, tags: ['DSP'], cid: 13862545 },
    { t: 'Algorithms Illuminated', a: 'Tim Roughgarden', sub: 'CS', col: '#3D8FD6', cat: 'cs', call: '005.1 ROU', avail: true, tags: ['Algorithms'], cid: 9230325 },
    { t: 'Research Methods in Library and Information Science', a: 'Connaway & Radford', sub: 'Library Science', col: '#1A64A8', cat: 'lis', call: '020.72 CON', avail: true, tags: ['LIS', 'Research'], cid: 13907726 },
    { t: 'The Pragmatic Programmer', a: 'Hunt & Thomas', sub: 'Software Engg', col: '#0A3556', cat: 'cs', call: '005.13 HUN', avail: true, tags: ['Programming'], cid: 10143650 },
    { t: 'Designing Data-Intensive Applications', a: 'Martin Kleppmann', sub: 'Data Science', col: '#2E7CC4', cat: 'ai', call: '005.74 KLE', avail: true, tags: ['Distributed Systems'], cid: 8434671 },
    { t: 'Introduction to Robotics', a: 'John J. Craig', sub: 'Robotics', col: '#015483', cat: 'ece', call: '629.892 CRA', avail: true, tags: ['Robotics'], cid: 10117972 },
    { t: 'Introduction to Information Retrieval', a: 'Manning, Raghavan & Schütze', sub: 'Library Science', col: '#0B4A7A', cat: 'lis', call: '025.04 MAN', avail: true, tags: ['IR', 'Search'], cid: 8665087 },
    { t: 'Contemporary Strategy Analysis', a: 'Robert M. Grant', sub: 'Management', col: '#3D8FD6', cat: 'mgt', call: '658.4012 GRA', avail: true, tags: ['Strategy'], cid: 9388546 }
  ];
  var cur = [], pos = 0, track = $('slTrack');
  // Cover from Open Library; if it fails to load, the generated blue cover underneath shows instead.
  function cover(b, size) {
    return '<div class="bk-cover" style="background:' + b.col + '"><div class="bk-label"><div class="bk-sub">' + esc(b.sub) + '</div><div class="bk-title">' + esc(b.t) + '</div></div>' +
      '<img src="' + COVER + b.cid + '-' + size + '.jpg?default=false" alt="Cover of ' + esc(b.t) + '"' + (size === 'M' ? ' loading="lazy"' : '') + ' onerror="this.remove()"/><span class="bk-shine"></span></div>';
  }
  function render(cat) {
    pos = 0; cur = cat === 'all' ? BOOKS : BOOKS.filter(function (b) { return b.cat === cat; });
    track.innerHTML = cur.map(function (b, i) {
      return '<button class="bk-card" data-i="' + i + '" aria-label="' + esc(b.t) + ', ' + esc(b.a) + '">' + cover(b, 'M') +
        '<span class="bk-badge ' + (b.avail ? 'ok' : 'out') + '">' + (b.avail ? 'Available' : 'On loan') + '</span>' +
        '<div class="bk-info"><h4>' + esc(b.t) + '</h4><span>' + esc(b.a) + '</span></div></button>';
    }).join('');
    move();
  }
  function move() { track.style.transform = 'translateX(-' + (pos * 190) + 'px)'; }
  function slide(d) {
    var vis = Math.max(1, Math.floor((document.querySelector('.sl-outer').offsetWidth - 96) / 190));
    pos = Math.max(0, Math.min(pos + d, Math.max(0, cur.length - vis))); move();
  }
  $('slPrev').addEventListener('click', function () { slide(-1); });
  $('slNext').addEventListener('click', function () { slide(1); });
  $('slTabs').addEventListener('click', function (e) {
    var b = e.target.closest('.slt'); if (!b) return;
    document.querySelectorAll('.slt').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); render(b.dataset.cat);
  });
  var modal = $('bookModal');
  window.closeModal = function () { modal.classList.remove('open'); };
  track.addEventListener('click', function (e) {
    var c = e.target.closest('.bk-card'); if (!c) return; var b = cur[+c.dataset.i];
    $('modalBody').innerHTML =
      '<div class="m-wrap"><div class="m-cover-wrap">' + cover(b, 'L') + '</div><div class="m-meta"><span class="m-sub">' + esc(b.sub) + '</span><h3>' + esc(b.t) + '</h3>' +
      '<p class="m-author">' + esc(b.a) + '</p><p><strong>Call No.</strong> ' + esc(b.call) + '</p>' +
      '<p><strong>Status</strong> <span class="bk-badge inline ' + (b.avail ? 'ok' : 'out') + '">' + (b.avail ? 'Available' : 'On loan') + '</span></p>' +
      '<div class="m-tags">' + b.tags.map(function (t) { return '<span class="m-tag">' + esc(t) + '</span>'; }).join('') + '</div>' +
      '<div class="m-acts"><a class="m-btn m-pri" href="' + OPAC + 'cgi-bin/koha/opac-search.pl?q=' + encodeURIComponent(b.t) + '" target="_blank" rel="noopener">View in OPAC</a><button class="m-btn m-sec" id="mClose2">Close</button></div></div></div>';
    modal.classList.add('open'); $('mClose2').addEventListener('click', closeModal);
  });
  $('modalClose').addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  render('all');

  // ── Newsletter (no backend yet → opens mail client addressed to the library) ──
  $('nlForm').addEventListener('submit', function (e) {
    e.preventDefault();
    var em = $('nlEmail').value.trim();
    location.href = 'mailto:library@iiitb.ac.in?subject=' + encodeURIComponent('Subscribe: Library Updates') + '&body=' + encodeURIComponent('Please add ' + em + ' to the library updates mailing list.');
  });
})();
