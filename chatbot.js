/* Ask the Library: a quick-answers assistant.
   No AI and no server: it matches the question against the entries below, which are written from the
   library's own pages. To change an answer, edit it here and keep it in step with the page it cites.
   Link markup in answers: [[text|page-key]] for a library page, [[text|https://…]] for an external site. */
(function () {
  var OPAC = 'http://opac.iiitb.ac.in/';
  var EMAIL = 'library@iiitb.ac.in', PHONE = '+91 80 4140 7777';
  var inner = document.body.classList.contains('inner');
  function page(k) { return (inner ? '' : 'pages/') + k + '.html'; }

  // q: the question as shown, k: phrases and words that should trigger it, a: answer, src: [label, page-key]
  var KB = [
    { q: 'What are the library hours?', k: ['hours', 'timing', 'timings', 'open', 'close', 'closing', 'opening time', 'when open', 'weekend', 'sunday', 'saturday', 'holiday'], live: 1,
      a: 'Monday to Friday: 8:00 AM – 10:00 PM.<br>Saturday and Sunday: 9:00 AM – 6:00 PM.<br>Public holidays: closed.<br>E-resources are available 24 × 7. The library office is open Monday to Friday, 9 AM – 5 PM.', src: ['About the library', 'about-story'] },
    { q: 'How do I contact the library?', k: ['contact', 'phone', 'call', 'email', 'mail', 'address', 'where is', 'location', 'reach', 'number'],
      a: 'Phone: ' + PHONE + '<br>Email: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a><br>Address: 26/C, Electronics City Phase 1, Hosur Road, Bengaluru – 560 100.', src: ['About the library', 'about-story'] },
    { q: 'How many books can I borrow, and for how long?', k: ['how many books', 'borrow limit', 'borrowing limit', 'loan period', 'how long keep', 'how many days', 'issue limit', 'borrow', 'borrowing', 'lending', 'keep a book', 'keep book', 'how long can i keep', 'for a month', 'due date', 'return date'],
      a: 'It depends on your category:<br>PhD / MS scholar: 6 books, 30 days<br>M.Tech.: 4 books, 15 days<br>B.Tech. / iMTech: 3 books, 15 days<br>Faculty / staff: 8 books, 30 days<br>External member: 2 books, 15 days.<br>Reference books, theses and periodicals are for use in the library only.', src: ['Lending policy', 'lending'] },
    { q: 'How do I renew a book?', k: ['renew', 'renewal', 'extend', 'extension', 'more time'],
      a: 'Renew online through the [[OPAC|' + OPAC + ']] or at the circulation desk. A book can be renewed up to 2 times, if no one else has reserved it.', src: ['Circulation and borrowing', 'circulation'] },
    { q: 'What is the fine for late returns?', k: ['fine', 'fines', 'overdue', 'late', 'penalty', 'late fee', 'late return'],
      a: 'Students: ₹2 per book per day. Faculty and staff: ₹1 per book per day. Clear your dues before borrowing more books.', src: ['Lending policy', 'lending'] },
    { q: 'What if I lose or damage a book?', k: ['lost', 'lose', 'damage', 'damaged', 'torn', 'replace', 'missing book'],
      a: 'Replace it with the same edition, or pay the current market price plus a ₹50 processing fee.', src: ['Lending policy', 'lending'] },
    { q: 'How do I reserve a book that is on loan?', k: ['reserve', 'reservation', 'hold', 'on loan', 'checked out', 'not available'],
      a: 'Reserve it through the [[OPAC|' + OPAC + ']]. The library notifies you when it is available, and you should collect it within 2 days of the notice.', src: ['Circulation and borrowing', 'circulation'] },
    { q: 'How do I search the library catalogue?', k: ['catalogue', 'catalog', 'opac', 'koha', 'search book', 'find book', 'is book available', 'availability', 'call number'],
      a: 'Use the [[OPAC (Koha)|' + OPAC + ']] to search by title, author, subject or keyword and to see whether a book is available. You can also type a title in the search bar on the home page.', src: ['Circulation and borrowing', 'circulation'] },
    { q: 'Who can become a member?', k: ['member', 'membership', 'join', 'alumni', 'external', 'outsider', 'library card', 'apply', 'register'],
      a: 'All IIITB students, faculty and staff are members automatically with their ID card. Alumni and external members can apply; a fee applies and borrowing is limited. To apply: collect the form at the circulation desk, submit it with a passport photo and ID proof, pay the fee, and get your card within 2 working days.', src: ['Membership', 'membership'] },
    { q: 'What are the library rules?', k: ['rules', 'rule', 'conduct', 'allowed', 'not allowed', 'mobile', 'phone allowed', 'food', 'eat', 'drink', 'silence', 'bag', 'bags', 'laptop'],
      a: 'Sign in at the entrance, keep silence, no mobile phone use, no food or drink, leave bags at the bag counter, carry your ID card, and use laptops for academic work only. Do not mark library materials, and leave books you do not borrow on the reading tables.', src: ['Library rules', 'rules'] },
    { q: 'How do I access e-resources from off campus?', k: ['off campus', 'off-campus', 'remote', 'vpn', 'shibboleth', 'from home', 'outside campus', 'access ieee', 'access acm', 'login', 'hostel', 'from my hostel', 'from my room', 'not on campus', 'off campus access'],
      a: 'Faculty use the IIITB VPN (contact the IT helpdesk at <a href="mailto:ithelpdesk@iiitb.ac.in">ithelpdesk@iiitb.ac.in</a>). Students use Shibboleth: choose “IIIT Bangalore” on the resource site and sign in with your IIITB credentials, or use [[IIITB Off-Campus Access|https://idp.iiitb.ac.in/]].', src: ['All e-resources', 'eresources'] },
    { q: 'Which e-resources does the library subscribe to?', k: ['e-resources', 'eresources', 'databases', 'database', 'journals', 'subscribed', 'acm', 'ieee', 'jstor', 'springer', 'iop', 'aps', 'physical review', 'e-journals', 'ejournals'],
      a: 'ACM Digital Library, IEEE Xplore (IEL), JSTOR, IoP journals, APS (Physical Review E and PROLA), and Springer Computer Science and LNCS eBooks.', src: ['All e-resources', 'eresources'] },
    { q: 'Which print magazines are available?', k: ['magazine', 'magazines', 'periodical', 'periodicals', 'newspaper', 'economist', 'hbr', 'scientific american', 'print journals'],
      a: 'There are 24 current titles in the reading room, including The Economist, Harvard Business Review, MIT Technology Review, Scientific American, Current Science and Economic &amp; Political Weekly.', src: ['Print magazines', 'magazines'] },
    { q: 'How do I submit my PhD thesis?', k: ['thesis', 'phd thesis', 'dissertation', 'shodhganga', 'submit thesis', 'thesis submission', 'thesis format'],
      a: 'Register on Shodhganga (your guide must approve it), prepare a searchable PDF under 50 MB per chapter, upload chapter by chapter with the metadata, and wait 3 to 5 working days for the library to verify it. Submission to Shodhganga and the IIITB repository is required before the degree is awarded.', src: ['Thesis submission guide', 'thesis'] },
    { q: 'What is the institutional repository?', k: ['repository', 'institutional repository', 'ir', 'irins', 'faculty profile', 'publications', 'research output'],
      a: 'It is an open archive of IIITB theses, papers, technical reports and datasets, indexed by Google Scholar, BASE, CORE and Semantic Scholar. Faculty profiles are on [[IRINS|https://iiitb.irins.org/]].', src: ['Institutional repository', 'ir'] },
    { q: 'How do I get a book or article the library does not have?', k: ['inter library', 'interlibrary', 'ill', 'delnet', 'not in library', 'other library', 'borrow from another', 'request book', 'article request', 'need article', 'paper not available'],
      a: 'Use Inter-Library Loan (through DELNET and INFLIBNET) for books, articles, proceedings and theses. Requests take 3 to 7 working days. Fill the form at the help desk or email the details to <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.', src: ['Inter-library loan', 'ill'] },
    { q: 'Can I get a scanned copy of an article?', k: ['scan', 'scanned', 'document delivery', 'edd', 'copy of article', 'pdf of article', 'photocopy', 'xerox'],
      a: 'Yes, through Electronic Document Delivery, usually within 24 to 48 hours. Email the author, title, journal or book, volume, issue, pages and year. It is for personal academic use and is subject to copyright limits.', src: ['Document delivery', 'edd'] },
    { q: 'How do I check my work for plagiarism?', k: ['plagiarism', 'similarity', 'turnitin', 'ithenticate', 'originality', 'plagiarism check', 'similarity report'],
      a: 'Send your document (PDF or DOCX) to the library. Theses are checked with Turnitin and faculty manuscripts with iThenticate. You get the report in 1 to 2 working days.', src: ['Plagiarism check', 'plagiarism'] },
    { q: 'Which citation tools can I use?', k: ['citation', 'cite', 'zotero', 'mendeley', 'endnote', 'reference manager', 'bibliography', 'references', 'overleaf', 'latex'],
      a: 'Zotero is recommended (free and open source). Mendeley and EndNote are also supported, and the library offers training on request. Overleaf is useful for LaTeX.', src: ['Citation tools', 'citation'] },
    { q: 'Is there a library orientation?', k: ['orientation', 'training', 'workshop', 'new student', 'induction', 'how to use library', 'session'],
      a: 'Yes. New students get a 1-hour introduction (layout, OPAC, membership, borrowing, e-resources). PhD and MS scholars get a 2-hour session on literature review tools, citation management, Shodhganga, IRINS and plagiarism checks. Sessions run at the start of each semester.', src: ['Library orientation', 'orientation'] },
    { q: 'What research support does the library offer?', k: ['research support', 'literature search', 'journal selection', 'impact factor', 'h-index', 'scopus', 'web of science', 'wos', 'scientometrics', 'where to publish', 'sjr', 'citescore'],
      a: 'Literature search guidance (ACM, IEEE, JSTOR, Scopus, Web of Science), citation management, plagiarism checks, Shodhganga help, journal selection using SJR, JIF and CiteScore, scientometrics, and IRINS profile management.', src: ['Research support', 'research'] },
    { q: 'Are there subject guides?', k: ['subject guide', 'subject guides', 'resources for', 'which database', 'best database', 'department', 'ai resources', 'cs resources', 'ece resources'],
      a: 'Yes, there are guides for Computer Science, AI and Data Science, Electronics and Communication, Digital Humanities, Applied Sciences and Mathematics, IT Policy and Management, and Library Science.', src: ['Subject guides', 'subjectguides'] },
    { q: 'What is The Research Compass?', k: ['research compass', 'newsletter', 'compass', 'subscribe newsletter'],
      a: 'It is the library\'s newsletter series on research tools, databases, writing and information literacy. Eighteen issues have been published. To subscribe, email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> with the subject “Subscribe: Research Compass”.', src: ['The Research Compass', 'newsletter'] },
    { q: 'Does the library help with GATE or UGC-NET?', k: ['gate', 'ugc net', 'ugc-net', 'net exam', 'competitive exam', 'exam preparation', 'exams advisory', 'cat exam'],
      a: 'Yes. The Student Exams Advisory Club runs guidance for GATE, UGC-NET and other competitive exams. Contact the library for upcoming sessions.', src: ['The Research Compass', 'newsletter'] },
    { q: 'What free and open resources are there?', k: ['open access', 'free resources', 'free', 'ndli', 'arxiv', 'doaj', 'nptel', 'ocw', 'zenodo', 'preprint', 'open resources', 'courses online'],
      a: 'NDLI, Shodhganga, Vidwan, N-LIST, arXiv, DOAJ, CORE, NPTEL, MIT OpenCourseWare and Zenodo. All are linked from the Open Resources menu.', src: ['All e-resources', 'eresources'] },
    { q: 'Can I ask a librarian for help?', k: ['ask librarian', 'librarian', 'help', 'reference', 'assistance', 'talk to someone', 'human', 'staff'],
      a: 'Yes. Walk in during library hours or email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>. The library replies within 1 working day.', src: ['Ask a librarian', 'reference'] },
    { q: 'Who works in the library?', k: ['team', 'staff', 'who works', 'librarian name', 'associate librarian', 'akshay'],
      a: 'The team page lists the staff and what each person handles, from circulation and the OPAC to research support.', src: ['Library team', 'team'] },
    { q: 'What does the library collect?', k: ['collection', 'collection policy', 'subjects', 'what books', 'about library', 'mission', 'vision', 'motto', 'history', 'founded'],
      a: 'The collection covers Computer Sciences, Engineering, Basic Sciences, Social Sciences and Management, in print and electronic form. The library\'s motto is the right information at the right time in the right format.', src: ['Mission and vision', 'about-mission'] },
    { q: 'Where can I see news and events?', k: ['news', 'events', 'announcements', 'new arrivals', 'new books', 'trial', 'workshop schedule'],
      a: 'The home page shows recent announcements, and the news page lists them by date. New books are listed in the OPAC.', src: ['News and events', 'events'] }
  ];
  var SMALL = [
    { re: /^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/, a: 'Hello. Ask me about library hours, borrowing, e-resources, thesis submission, or anything else in the menu.' },
    { re: /\b(thanks|thank you|thx)\b/, a: 'You are welcome. Ask another question any time.' },
    { re: /\b(who are you|what are you|are you (a )?(bot|human|ai))\b/, a: 'I am a quick-answers assistant for the library website. I answer from the library\'s own pages and I am not a person. For anything I cannot answer, email <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.' }
  ];
  var SUGGEST = ['What are the library hours?', 'How many books can I borrow, and for how long?', 'How do I access e-resources from off campus?', 'How do I submit my PhD thesis?'];

  // ── matching ──
  var STOP = 'a an the is are am was were be to of in on at for and or do does did i me my we you your can could would should how what which where when who why it this that with from about there any please tell want need get have has had will library iiitb'.split(' ');
  function norm(s) { return String(s).toLowerCase().replace(/&amp;/g, '&').replace(/<[^>]+>/g, ' ').replace(/[^a-z0-9\s-]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim(); }
  function stem(w) { return w.length > 4 ? w.replace(/(ing|ed|es|s)$/, '') : w; }
  function toks(s) { return norm(s).split(' ').filter(function (w) { return w && STOP.indexOf(w) < 0; }).map(stem); }
  KB.forEach(function (e) {
    e.kn = e.k.map(norm);
    e.kt = {}; e.kn.forEach(function (p) { p.split(' ').forEach(function (w) { if (w && STOP.indexOf(w) < 0) e.kt[stem(w)] = 1; }); });
    e.qt = {}; toks(e.q).forEach(function (w) { e.qt[w] = 1; });
  });
  function score(e, qn, qt) {
    var s = 0;
    e.kn.forEach(function (p) { if (p.indexOf(' ') > 0 ? qn.indexOf(p) >= 0 : (' ' + qn + ' ').indexOf(' ' + p + ' ') >= 0) s += p.indexOf(' ') > 0 ? 6 : 4; });
    qt.forEach(function (w) { if (e.kt[w]) s += 2; if (e.qt[w]) s += 1.5; });
    return s;
  }
  function rank(q) {
    var qn = norm(q), qt = toks(q);
    return KB.map(function (e) { return { e: e, s: score(e, qn, qt) }; }).filter(function (r) { return r.s > 0; }).sort(function (a, b) { return b.s - a.s; });
  }

  function isOpenNow() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false }).formatToParts(new Date());
    var g = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    var wk = !/Sat|Sun/.test(g('weekday')), m = (+g('hour') % 24) * 60 + (+g('minute'));
    return wk ? (m >= 480 && m < 1320) : (m >= 540 && m < 1080);
  }
  function link(txt) {
    return txt.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, function (_, t, u) { return /^https?:/.test(u) ? '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>' : '<a href="' + page(u) + '">' + t + '</a>'; });
  }

  // Returns {html, related:[questions], src:[label,url]}
  function answer(q) {
    var t = q.trim(), i;
    for (i = 0; i < SMALL.length; i++) if (SMALL[i].re.test(t.toLowerCase())) return { html: SMALL[i].a, related: SUGGEST };
    var r = rank(t);
    if (r.length && r[0].s >= 6) {
      var e = r[0].e, html = link(e.a);
      if (e.live) html = '<strong>' + (isOpenNow() ? 'The library is open now.' : 'The library is closed right now.') + '</strong> (Regular hours; holidays are not tracked here.)<br>' + html;
      return { html: html, src: [e.src[0], page(e.src[1])], related: r.slice(1, 4).filter(function (x) { return x.s >= 4; }).map(function (x) { return x.e.q; }) };
    }
    var bookish = /\b(book|books|title|author|isbn|novel|textbook|do you have|looking for|find|search)\b/i.test(t);
    var term = t.replace(/\b(do you have|is there|looking for|find me|find|search for|search|a book on|books on|book on|book|books|please)\b/ig, ' ').replace(/[?.!]/g, ' ').replace(/\s+/g, ' ').trim();
    if (bookish && term.length > 2) {
      return { html: 'I can\'t check the shelves myself, but the catalogue can. <a href="' + OPAC + 'cgi-bin/koha/opac-search.pl?q=' + encodeURIComponent(term) + '" target="_blank" rel="noopener">Search the OPAC for “' + term.replace(/</g, '&lt;') + '”</a>.', related: SUGGEST.slice(0, 2) };
    }
    return { html: 'I don\'t have an answer for that. Try different words, or ask a librarian: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>, ' + PHONE + '. The library replies to email within 1 working day.', related: r.length ? r.slice(0, 3).map(function (x) { return x.e.q; }) : SUGGEST };
  }
  window.__libBot = { answer: answer, kb: KB };

  // ── UI ──
  var root = document.createElement('div');
  root.className = 'cb';
  root.innerHTML =
    '<button class="cb-fab" id="cbFab" aria-haspopup="dialog" aria-expanded="false" aria-controls="cbPanel"><svg class="i"><use href="#i-chat"/></svg><span>Ask the library</span></button>' +
    '<section class="cb-panel glass" id="cbPanel" role="dialog" aria-label="Ask the library" hidden>' +
      '<header class="cb-head"><div><strong>Ask the library</strong><span>Quick answers from the library\'s own pages. Not a person.</span></div><button class="cb-x" id="cbClose" aria-label="Close chat"><svg class="i"><use href="#i-x"/></svg></button></header>' +
      '<div class="cb-log" id="cbLog" role="log" aria-live="polite"></div>' +
      '<form class="cb-form" id="cbForm"><label class="sr" for="cbIn">Your question</label><input id="cbIn" type="text" autocomplete="off" placeholder="Ask about hours, borrowing, e-resources…" maxlength="200"/><button type="submit" aria-label="Send"><svg class="i"><use href="#i-right"/></svg></button></form>' +
    '</section>';
  document.body.appendChild(root);
  var fab = document.getElementById('cbFab'), panel = document.getElementById('cbPanel'), log = document.getElementById('cbLog'), input = document.getElementById('cbIn');

  function add(cls, html) { var d = document.createElement('div'); d.className = 'cb-msg ' + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function chips(list) {
    if (!list || !list.length) return;
    var w = document.createElement('div'); w.className = 'cb-chips';
    list.forEach(function (q) { var b = document.createElement('button'); b.type = 'button'; b.textContent = q; b.addEventListener('click', function () { ask(q); }); w.appendChild(b); });
    log.appendChild(w); log.scrollTop = log.scrollHeight;
  }
  function ask(q) {
    log.querySelectorAll('.cb-chips').forEach(function (c) { c.remove(); });
    add('me', q.replace(/</g, '&lt;'));
    var a = answer(q);
    add('bot', a.html + (a.src ? '<div class="cb-src">Source: <a href="' + a.src[1] + '">' + a.src[0] + '</a></div>' : ''));
    if (a.related && a.related.length) { var l = document.createElement('div'); l.className = 'cb-rel'; l.textContent = 'Related'; log.appendChild(l); chips(a.related); }
  }
  function open() {
    panel.hidden = false; fab.setAttribute('aria-expanded', 'true'); root.classList.add('open');
    if (!log.childNodes.length) { add('bot', 'Hello. I answer from the library\'s own pages, so I can help with hours, borrowing, e-resources, thesis submission and similar questions.'); chips(SUGGEST); }
    setTimeout(function () { input.focus(); }, 30);
  }
  function close() { panel.hidden = true; fab.setAttribute('aria-expanded', 'false'); root.classList.remove('open'); fab.focus(); }
  fab.addEventListener('click', function () { panel.hidden ? open() : close(); });
  document.getElementById('cbClose').addEventListener('click', close);
  document.getElementById('cbForm').addEventListener('submit', function (e) { e.preventDefault(); var v = input.value.trim(); if (!v) return; input.value = ''; ask(v); });
  panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
})();
