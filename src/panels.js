// Panel content (from the librarian's original file). Edit text here; keys are referenced by data-panel in the nav/cards.
var PANELS = {

'about-story': {
  title: 'About the Library',
  html: `
    <span class="p-tag">IIIT Bangalore Library</span>
    <h2>Our Story</h2>
    <p>IIIT-B Library started functioning with a small collection of books donated by the Founder-Director <strong>Prof. S. Sadagopan</strong> at the ITPL Campus. The motto of the library is to provide the <em>right information / resource at the right time in the right format</em> to the user.</p>
    <p>The library has been developing a comprehensive collection of scholarly literature both in print and electronic format, along with curricula-based resources useful for its academic and research community. Today the library serves as the knowledge hub and intellectual gateway for the entire IIITB community.</p>
    <p>Library uses <strong>Koha</strong> to automate the library collection and services. Patrons can use the OPAC to check the print collection.</p>
    <h3>Library Hours</h3>
    <table class="p-table">
      <tr><th>Day</th><th>Timing</th></tr>
      <tr><td>Monday – Friday</td><td>8:00 AM – 10:00 PM</td></tr>
      <tr><td>Saturday &amp; Sunday</td><td>9:00 AM – 6:00 PM</td></tr>
      <tr><td>Public Holidays</td><td>Closed</td></tr>
      <tr><td>E-Resources (Online)</td><td>24 × 7</td></tr>
    </table>
    <h3>Contact</h3>
    <p>📍 26/C, Opposite Infosys Gate 1, Electronics City Phase 1, Hosur Road, Bengaluru – 560 100<br>
    📞 +91 80 4140 7777 &nbsp;|&nbsp; ✉️ library@iiitb.ac.in<br>
    🌐 <a href="http://opac.iiitb.ac.in/" target="_blank" style="color:var(--navy)">opac.iiitb.ac.in</a></p>`
},

'about-mission': {
  title: 'Mission & Vision',
  html: `
    <span class="p-tag">IIIT Bangalore Library</span>
    <h2>Mission &amp; Vision</h2>
    <div class="p-card">
      <h4>🎯 Mission</h4>
      <p>To provide the required educational resources both in print and electronic format for teaching &amp; learning activities, support the academic and research activities of the institution, and to contribute towards fulfilling the vision set by the institute and to extend its reach to the benefit of the larger professional community.</p>
    </div>
    <div class="p-card">
      <h4>🔭 Vision</h4>
      <p>To build a dynamic learning environment conducive for teaching, learning and research activities of the IIIT-B community and to provide and organize information resources and services to the academic community that are <em>avant-garde, diverse, and of top quality.</em></p>
    </div>
    <div class="p-card">
      <h4>📖 Motto</h4>
      <p><em>"Right information / resource at the right time in the right format to the user."</em></p>
    </div>
    <div class="p-card">
      <h4>📚 Collection Policy</h4>
      <p>The library collection spans across areas of <strong>Computer Sciences, Engineering, Basic Sciences, Social Sciences</strong>, and titles in other areas including Management Sciences and related subjects, in accordance with the vision and objectives of the institute.</p>
    </div>`
},

'team': {
  title: 'Library Team',
  html: `
    <span class="p-tag">Library Staff</span>
    <h2>Library Team</h2>
    <p>Meet the dedicated professionals who manage and operate the IIIT Bangalore Library &amp; Information Centre.</p>
    <div class="p-member-grid">
      <div class="p-member">
        <div class="p-member-avatar">👨‍💼</div>
        <h4>Akshay S.</h4>
        <p>Associate Librarian &amp;<br>Examinations Office Coordinator</p>
        <p style="margin-top:4px;font-size:.68rem;color:#9AA8C0">M.Lib. &amp; I.Sc., Ph.D. (LIS)</p>
      </div>
      <div class="p-member">
        <div class="p-member-avatar" style="background:#3D8FD6">👩‍💼</div>
        <h4>Library Assistant</h4>
        <p>Circulation &amp; Technical Services</p>
        <p style="margin-top:4px;font-size:.68rem;color:#9AA8C0">B.Lib. &amp; I.Sc.</p>
      </div>
      <div class="p-member">
        <div class="p-member-avatar" style="background:#2E7CC4">👨‍💻</div>
        <h4>Library Technician</h4>
        <p>OPAC / Koha Administration</p>
        <p style="margin-top:4px;font-size:.68rem;color:#9AA8C0">Technical Staff</p>
      </div>
      <div class="p-member">
        <div class="p-member-avatar" style="background:#0B4A7A">👩‍🏫</div>
        <h4>Library Attendant</h4>
        <p>Stack Maintenance &amp; Issue/Return</p>
        <p style="margin-top:4px;font-size:.68rem;color:#9AA8C0">Support Staff</p>
      </div>
    </div>
    <h3>Responsibilities</h3>
    <div class="p-card"><h4>Associate Librarian</h4><p>Overall library management, e-resources, IRINS, accreditation support (NAAC, NIRF, AISHE, AICTE), research support, collection development, newsletter, and institutional repository.</p></div>
    <div class="p-card"><h4>Technical Services</h4><p>Cataloguing, classification, Koha ILS administration, OPAC maintenance, acquisition, and stock verification.</p></div>
    <div class="p-card"><h4>Circulation &amp; Reference</h4><p>Issue/return, ILL, document delivery, orientation sessions, and reader advisory services.</p></div>
    <p style="font-size:.78rem;color:var(--muted);margin-top:12px">📧 To contact the library team: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'rules': {
  title: 'Library Rules',
  html: `
    <span class="p-tag">Code of Conduct</span>
    <h2>Library Rules &amp; Code of Conduct</h2>
    <p>All library users must follow the rules below to maintain a productive and respectful learning environment.</p>
    <div class="p-rule"><span class="p-rule-ico">📝</span><div><strong>Sign-in required</strong><br>Sign in the register kept at the entrance before entering the library.</div></div>
    <div class="p-rule"><span class="p-rule-ico">🤫</span><div><strong>Strict silence</strong><br>Strict maintenance of SILENCE is mandatory inside the library at all times.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📵</span><div><strong>No mobile phones</strong><br>Using a mobile phone inside the library is STRICTLY NOT ALLOWED.</div></div>
    <div class="p-rule"><span class="p-rule-ico">🍽️</span><div><strong>No eatables</strong><br>Eatables and beverages are NOT ALLOWED inside the library premises.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📚</span><div><strong>Handle with care</strong><br>Handle all library materials WITH CARE. Damage to library resources will attract penalty.</div></div>
    <div class="p-rule"><span class="p-rule-ico">🪪</span><div><strong>ID card mandatory</strong><br>Institute ID card is mandatory for issuing books and accessing library services.</div></div>
    <div class="p-rule"><span class="p-rule-ico">🧹</span><div><strong>Cleanliness</strong><br>Maintain cleanliness of the library at all times.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📖</span><div><strong>Reshelving</strong><br>Books once picked out from the rack should be left on the reading tables if not borrowed. Do not reshelve books yourself.</div></div>
    <div class="p-rule"><span class="p-rule-ico">✏️</span><div><strong>No markings</strong><br>Strictly NO markings, underlining, or writing on any library resource.</div></div>
    <div class="p-rule"><span class="p-rule-ico">👜</span><div><strong>Personal belongings</strong><br>Personal bags must be deposited at the bag counter before entering the library.</div></div>
    <div class="p-rule"><span class="p-rule-ico">💻</span><div><strong>Laptop use</strong><br>Laptops are permitted for academic work only. Gaming and streaming are not allowed.</div></div>
    <div class="p-rule"><span class="p-rule-ico">⚠️</span><div><strong>Misconduct</strong><br>Any misconduct or violation of library rules may result in suspension of library privileges.</div></div>`
},

'lending': {
  title: 'Lending Policy',
  html: `
    <span class="p-tag">Circulation Policy</span>
    <h2>Lending Policy</h2>
    <p>The following lending policies apply to all registered library members at IIIT Bangalore.</p>
    <h3>Borrowing Privileges</h3>
    <table class="p-table">
      <tr><th>Patron Category</th><th>No. of Books</th><th>Loan Period</th></tr>
      <tr><td>PhD / MS Research Scholar</td><td>6 books</td><td>30 days</td></tr>
      <tr><td>M.Tech. Student</td><td>4 books</td><td>15 days</td></tr>
      <tr><td>B.Tech. / iMTech Student</td><td>3 books</td><td>15 days</td></tr>
      <tr><td>Faculty / Staff</td><td>8 books</td><td>30 days</td></tr>
      <tr><td>External Member</td><td>2 books</td><td>15 days</td></tr>
    </table>
    <h3>Renewal</h3>
    <p>Books can be renewed online via <a href="http://opac.iiitb.ac.in/" target="_blank" style="color:var(--navy);font-weight:600">OPAC (Koha)</a> or in person at the circulation desk, provided no reservation is pending on the book.</p>
    <h3>Overdue Fines</h3>
    <table class="p-table">
      <tr><th>Patron</th><th>Fine per Day</th></tr>
      <tr><td>Students</td><td>₹ 2 per book per day</td></tr>
      <tr><td>Faculty / Staff</td><td>₹ 1 per book per day</td></tr>
    </table>
    <h3>Loss / Damage</h3>
    <p>In case of loss or damage to a library book, the borrower must replace it with the same edition or pay the current market price of the book plus a processing fee of ₹ 50.</p>
    <h3>Reservations</h3>
    <p>Books currently on loan can be reserved via OPAC. The library will notify you when the book is available for collection.</p>
    <div class="p-card"><h4>📌 Note</h4><p>Reference books, theses, dissertations, and periodicals are not issued for home loan. They are for in-library use only.</p></div>`
},

'membership': {
  title: 'Membership',
  html: `
    <span class="p-tag">Library Membership</span>
    <h2>Membership Categories</h2>
    <div class="p-card"><h4>🎓 Students (IIITB)</h4><p>All registered students (B.Tech., iMTech, M.Tech., MS, PhD) are automatically enrolled as library members using their institute ID card.</p></div>
    <div class="p-card"><h4>👨‍🏫 Faculty &amp; Staff (IIITB)</h4><p>All faculty members and regular staff are automatic members. Membership is activated upon joining.</p></div>
    <div class="p-card"><h4>🎓 Alumni Membership</h4><p>IIITB alumni may apply for library membership for reference access. Contact the library for terms and charges.</p></div>
    <div class="p-card"><h4>🌐 External Membership</h4><p>Professionals and scholars from other institutions may apply for external membership. A nominal membership fee applies. Borrowing privileges are limited.</p></div>
    <h3>How to Apply</h3>
    <div class="p-rule"><span class="p-rule-ico">1️⃣</span><div>Collect the membership application form from the circulation desk or download from the library website.</div></div>
    <div class="p-rule"><span class="p-rule-ico">2️⃣</span><div>Submit the completed form with a passport-size photograph and valid ID proof.</div></div>
    <div class="p-rule"><span class="p-rule-ico">3️⃣</span><div>Pay the applicable membership fee (for external/alumni).</div></div>
    <div class="p-rule"><span class="p-rule-ico">4️⃣</span><div>Receive your library card within 2 working days.</div></div>
    <p style="margin-top:12px;font-size:.8rem;color:var(--muted)">📧 For enquiries: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'eresources': {
  title: 'E-Resources',
  html: `
    <span class="p-tag">Subscribed Collections</span>
    <h2>Library E-Resources</h2>
    <p>IIITB Library currently subscribes to the following e-resources. Access is available on-campus directly, or off-campus via VPN (faculty) / Shibboleth (students).</p>
    <a href="https://dl.acm.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2563EB"></div>ACM Digital Library</div><span style="font-size:.7rem;color:var(--muted)">Computing →</span></a>
    <a href="https://ieeexplore.ieee.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#3D8FD6"></div>IEEE Xplore (IEL)</div><span style="font-size:.7rem;color:var(--muted)">CS / ECE →</span></a>
    <a href="https://www.jstor.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#015483"></div>JSTOR</div><span style="font-size:.7rem;color:var(--muted)">Humanities / Sci →</span></a>
    <a href="https://iopscience.iop.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2E7CC4"></div>Institute of Physics (IoP) Journals</div><span style="font-size:.7rem;color:var(--muted)">Physics →</span></a>
    <a href="https://journals.aps.org/pre" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#0B4A7A"></div>APS – Physical Review E + PROLA</div><span style="font-size:.7rem;color:var(--muted)">Physics →</span></a>
    <a href="https://link.springer.com/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2E7CC4"></div>Springer Computer Science &amp; LNCS eBooks</div><span style="font-size:.7rem;color:var(--muted)">CS Books →</span></a>
    <h3>Remote / Off-Campus Access</h3>
    <div class="p-card"><h4>👨‍🏫 Faculty</h4><p>Access all subscribed e-resources from off-campus via <strong>VPN</strong>. Contact IT helpdesk for VPN credentials.</p></div>
    <div class="p-card"><h4>🎓 Students</h4><p>Access via <strong>Shibboleth</strong> federated login using your IIITB credentials. Select IIITB from the institution list on the resource portal.</p></div>
    <div class="p-card"><h4>🖥️ OPAC – Print Collection</h4><p>Library uses <strong>Koha ILS</strong> for print collection management. Search at <a href="http://opac.iiitb.ac.in/" target="_blank" style="color:var(--navy)">opac.iiitb.ac.in</a></p></div>`
},

'magazines': {
  title: 'Print Magazines',
  html: `
    <span class="p-tag">Print Periodicals</span>
    <h2>Subscribed Print Magazines &amp; Journals</h2>
    <p>24 current print magazines and journals available in the IIITB Library reading room. Click any title to visit its website.</p>
    <div class="mag-panel-grid">
      <a href="http://www.businessindiagroup.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2563EB"></div>Business India</a>
      <a href="http://www.bloomberg.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#015483"></div>Business Week</a>
      <a href="http://www.currentscience.ac.in/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2E7CC4"></div>Current Science</a>
      <a href="http://www.dqindia.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#0B4A7A"></div>Dataquest</a>
      <a href="http://www.digit.in/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#3D8FD6"></div>Digit</a>
      <a href="http://www.downtoearth.org.in/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2E7CC4"></div>Down To Earth</a>
      <a href="http://www.epw.in/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2563EB"></div>Economic &amp; Political Weekly</a>
      <a href="http://www.economist.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#015483"></div>The Economist</a>
      <a href="http://www.educationworldonline.net/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#0B4A7A"></div>Education World</a>
      <a href="http://www.efymag.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#3D8FD6"></div>Electronics For You</a>
      <a href="http://hbr.org/magazine" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#015483"></div>Harvard Business Review</a>
      <a href="http://www.technologyreview.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2563EB"></div>MIT Technology Review</a>
      <a href="http://www.pcquest.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2E7CC4"></div>PCQuest</a>
      <a href="http://www.ias.ac.in/resonance/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#0B4A7A"></div>Resonance</a>
      <a href="http://www.scientificamerican.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#3D8FD6"></div>Scientific American</a>
      <a href="http://www.india-seminar.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2563EB"></div>Seminar</a>
      <a href="http://www.thebookreviewindia.org/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#015483"></div>The Book Review</a>
      <a href="http://www.aiuweb.org/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2E7CC4"></div>University News</a>
      <a href="http://insaindia.org/journals/ijhs.php" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#0B4A7A"></div>Indian Journal of History of Science</a>
      <a href="http://link.springer.com/journal/volumesAndIssues/12648" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#3D8FD6"></div>Indian Journal of Physics</a>
      <a href="http://link.springer.com/journal/13226" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2563EB"></div>Indian J. of Pure &amp; Applied Maths</a>
      <a href="http://www.marg-art.org/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#015483"></div>MARG</a>
      <a href="http://www.springer.com/popular/journal/40009" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#2E7CC4"></div>National Academy Science Letters</a>
      <a href="http://www.voicendata.com/" target="_blank" class="mag-p-item"><div class="p-dot" style="background:#0B4A7A"></div>Voice &amp; Data</a>
    </div>`
},

'remote': {
  title: 'Remote Access',
  html: `
    <span class="p-tag">Off-Campus Access</span>
    <h2>Remote Access to E-Resources</h2>
    <p>IIITB provides off-campus access to all subscribed e-resources for faculty and students.</p>
    <div class="p-card"><h4>👨‍🏫 Faculty – VPN Access</h4><p>Faculty can access all library e-resources from off-campus through the <strong>IIITB VPN</strong>. Contact the IT helpdesk at <a href="mailto:ithelpdesk@iiitb.ac.in" style="color:var(--navy)">ithelpdesk@iiitb.ac.in</a> for VPN installation instructions and credentials.</p></div>
    <div class="p-card"><h4>🎓 Students – Shibboleth Login</h4><p>Students can access e-resources using <strong>Shibboleth</strong> (federated identity login). When prompted, search for and select "IIIT Bangalore" from the institution list and log in with your IIITB student credentials.</p></div>
    <h3>Available E-Resources</h3>
    <a href="https://dl.acm.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2563EB"></div>ACM Digital Library</div></a>
    <a href="https://ieeexplore.ieee.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#3D8FD6"></div>IEEE Xplore (IEL)</div></a>
    <a href="https://www.jstor.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#015483"></div>JSTOR</div></a>
    <a href="https://iopscience.iop.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2E7CC4"></div>IOP Journals</div></a>
    <a href="https://journals.aps.org/pre" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#0B4A7A"></div>APS Physical Review</div></a>
    <a href="https://link.springer.com/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2E7CC4"></div>Springer CS &amp; LNCS</div></a>
    <p style="margin-top:12px;font-size:.78rem;color:var(--muted)">For access issues, contact: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'ir': {
  title: 'Institutional Repository',
  html: `
    <span class="p-tag">Institutional Repository</span>
    <h2>IIITB Institutional Repository (IR)</h2>
    <p>The IIITB Institutional Repository is an open-access digital archive preserving and providing global access to the intellectual output of IIIT Bangalore — PhD &amp; MS theses, conference papers, journal articles, technical reports, and working papers.</p>
    <div class="p-card"><h4>🗃️ What's in the IR?</h4>
    <ul>
      <li>PhD and MS by Research theses (full-text)</li>
      <li>Conference papers and journal articles by IIITB faculty</li>
      <li>Technical reports and working papers</li>
      <li>Datasets and software artefacts</li>
    </ul></div>
    <div class="p-card"><h4>🌐 Discovery &amp; Indexing</h4><p>The IR is indexed by <strong>Google Scholar, BASE (Bielefeld), CORE, and Semantic Scholar</strong> using OAI-PMH protocol, ensuring global visibility of IIITB research.</p></div>
    <h3>IRINS – Faculty Research Profiles</h3>
    <p>IIITB uses the <strong>Indian Research Information Network System (IRINS)</strong> by INFLIBNET for faculty research profiles. Visit <a href="https://iiitb.irins.org/" target="_blank" style="color:var(--navy);font-weight:600">iiitb.irins.org</a> to browse faculty publications, patents, and projects — integrated with ORCID, Scopus, and Google Scholar.</p>
    <h3>Shodhganga</h3>
    <p>All IIITB PhD theses must be submitted to <a href="https://shodhganga.inflibnet.ac.in/" target="_blank" style="color:var(--navy);font-weight:600">Shodhganga</a> (INFLIBNET national thesis repository). Contact the library for the submission guide.</p>
    <p style="margin-top:12px;font-size:.78rem;color:var(--muted)">To submit your work to the IR: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'thesis': {
  title: 'Thesis Submission Guide',
  html: `
    <span class="p-tag">PhD / MS Scholars</span>
    <h2>Thesis Submission Guide</h2>
    <p>All IIITB PhD and MS by Research scholars must submit their theses to <strong>Shodhganga</strong> (INFLIBNET) and the <strong>IIITB Institutional Repository</strong> before degree award.</p>
    <h3>Steps for Shodhganga Submission</h3>
    <div class="p-rule"><span class="p-rule-ico">1️⃣</span><div>Register at <a href="https://shodhganga.inflibnet.ac.in/" target="_blank" style="color:var(--navy)">shodhganga.inflibnet.ac.in</a> — your guide / supervisor must approve the registration.</div></div>
    <div class="p-rule"><span class="p-rule-ico">2️⃣</span><div>Prepare thesis PDF — ensure it is text-searchable (not scanned), bookmarked, and below 50 MB per chapter.</div></div>
    <div class="p-rule"><span class="p-rule-ico">3️⃣</span><div>Upload chapter-wise: Abstract, Introduction, Literature Review, Methodology, Results, Conclusion, Bibliography, and Synopsis.</div></div>
    <div class="p-rule"><span class="p-rule-ico">4️⃣</span><div>Fill in thesis metadata: title, abstract, keywords, supervisor details, subject, and language.</div></div>
    <div class="p-rule"><span class="p-rule-ico">5️⃣</span><div>Library staff will verify and approve the submission within 3–5 working days.</div></div>
    <div class="p-rule"><span class="p-rule-ico">6️⃣</span><div>A Shodhganga ID/URL will be generated — include this in your thesis submission form to the Academics office.</div></div>
    <div class="p-card"><h4>📌 Important</h4><p>Shodhganga submission is <strong>mandatory</strong> as per UGC regulations before award of PhD degree. The library will assist with format and upload issues. Contact: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p></div>`
},

'circulation': {
  title: 'Circulation Services',
  html: `
    <span class="p-tag">Library Services</span>
    <h2>Circulation &amp; Borrowing</h2>
    <p>The library uses <strong>Koha ILS</strong> for all circulation services. Members can borrow, return, and renew books using their institute ID card.</p>
    <div class="p-card"><h4>📖 Borrowing</h4><p>Present your IIITB ID card at the circulation desk. Books are issued for the loan period applicable to your patron category. See Lending Policy for details.</p></div>
    <div class="p-card"><h4>🔄 Renewal</h4><p>Renew books online via <a href="http://opac.iiitb.ac.in/" target="_blank" style="color:var(--navy)">OPAC (Koha)</a> or in person at the circulation desk. Books without reservations can be renewed up to 2 times.</p></div>
    <div class="p-card"><h4>📌 Reservations</h4><p>Reserve books currently on loan via OPAC. You'll be notified when available. Collected within 2 days of notification.</p></div>
    <div class="p-card"><h4>💰 Overdue Fines</h4><p>Students: ₹2/book/day · Faculty/Staff: ₹1/book/day. Clear dues before borrowing additional books.</p></div>
    <p style="font-size:.78rem;color:var(--muted);margin-top:10px">OPAC: <a href="http://opac.iiitb.ac.in/" target="_blank" style="color:var(--navy)">opac.iiitb.ac.in</a> &nbsp;|&nbsp; Contact: library@iiitb.ac.in</p>`
},

'ill': {
  title: 'Inter-Library Loan',
  html: `
    <span class="p-tag">Library Services</span>
    <h2>Inter-Library Loan (ILL)</h2>
    <p>IIITB Library is a member of <strong>DELNET</strong> and the INFLIBNET ILL network, enabling access to documents not available in our collection from partner libraries across India.</p>
    <div class="p-card"><h4>📋 How to Request</h4><ul><li>Fill out the ILL request form at the library help desk</li><li>Provide complete bibliographic details of the required document</li><li>Requests are processed within 3–7 working days</li><li>You'll be notified by email when the document is available</li></ul></div>
    <div class="p-card"><h4>📄 What Can Be Requested?</h4><ul><li>Books not in IIITB Library collection</li><li>Journal articles from non-subscribed journals</li><li>Conference proceedings</li><li>Theses from other universities</li></ul></div>
    <p style="font-size:.78rem;color:var(--muted)">Submit ILL requests at the circulation desk or email: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'edd': {
  title: 'Document Delivery',
  html: `
    <span class="p-tag">Library Services</span>
    <h2>Electronic Document Delivery (EDD)</h2>
    <p>The library provides scanned copies of journal articles and book chapters from partner libraries or our print collection, delivered electronically within <strong>24–48 hours</strong>.</p>
    <div class="p-card"><h4>📬 How to Request</h4><ul><li>Email a request to <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a> with full bibliographic details</li><li>Include: Author, Title, Journal/Book, Volume, Issue, Pages, Year</li><li>Requests fulfilled subject to copyright restrictions (fair use limits apply)</li></ul></div>
    <div class="p-card"><h4>⚠️ Copyright Note</h4><p>EDD is provided for personal academic and research use only, in compliance with copyright law. Reproduction or redistribution of delivered documents is not permitted.</p></div>`
},

'reference': {
  title: 'Ask a Librarian',
  html: `
    <span class="p-tag">Reference Service</span>
    <h2>Ask a Librarian</h2>
    <p>Our librarians provide personalised reference assistance to students, faculty, and researchers.</p>
    <div class="p-card"><h4>💬 What We Help With</h4><ul><li>Literature search strategy and database guidance</li><li>Finding specific books, articles, and reports</li><li>Citation and reference management (Zotero, Mendeley)</li><li>Journal selection and impact factor queries</li><li>Thesis formatting and Shodhganga submission</li><li>IRINS profile setup and updates</li></ul></div>
    <div class="p-card"><h4>📧 Contact</h4><p>Walk in during library hours or email us at <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a>. We respond within 1 working day.</p></div>`
},

'orientation': {
  title: 'Library Orientation',
  html: `
    <span class="p-tag">Information Literacy</span>
    <h2>Library Orientation Programme</h2>
    <p>The library conducts structured orientation sessions for new students and research scholars at the beginning of each semester.</p>
    <div class="p-card"><h4>🎓 For New Students</h4><p>A 1-hour introductory session covering library layout, OPAC usage, membership activation, borrowing procedures, and e-resource access.</p></div>
    <div class="p-card"><h4>🔬 For PhD / MS Scholars</h4><p>An in-depth 2-hour session covering literature review tools (Scopus, WoS, ACM, IEEE), citation management (Zotero/Mendeley), Shodhganga, IRINS, and plagiarism checking.</p></div>
    <div class="p-card"><h4>📅 Schedule</h4><p>Sessions are conducted at the start of each semester. Watch for announcements on the library notice board and IIITB intranet. Special sessions can be arranged for departments on request.</p></div>
    <p style="font-size:.78rem;color:var(--muted)">Request a session: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'research': {
  title: 'Research Support',
  html: `
    <span class="p-tag">For Researchers &amp; Faculty</span>
    <h2>Research Support Services</h2>
    <div class="p-rule"><span class="p-rule-ico">🔍</span><div><strong>Literature Search</strong><br>Expert guidance for comprehensive searches across ACM DL, IEEE Xplore, JSTOR, Scopus, and Web of Science.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📑</span><div><strong>Citation Management</strong><br>Training and support for Zotero, Mendeley, and EndNote.</div></div>
    <div class="p-rule"><span class="p-rule-ico">✔️</span><div><strong>Plagiarism / Similarity Check</strong><br>Access to Turnitin and iThenticate for thesis and manuscript originality checking.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📝</span><div><strong>Shodhganga Submission</strong><br>End-to-end guidance for PhD thesis upload to the national repository.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📊</span><div><strong>Journal Selection</strong><br>Identify Scopus/WoS-indexed journals using SJR, JIF, and CiteScore.</div></div>
    <div class="p-rule"><span class="p-rule-ico">📈</span><div><strong>Scientometrics</strong><br>Analyse h-index, citation impact, and institutional research performance via IRINS and Scopus Author.</div></div>
    <div class="p-rule"><span class="p-rule-ico">👨‍🔬</span><div><strong>IRINS Profile Management</strong><br>Assistance with creating, updating, and linking your IRINS profile with ORCID and Scopus ID.</div></div>
    <p style="margin-top:12px;font-size:.78rem;color:var(--muted)">Appointment: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'citation': {
  title: 'Citation Tools',
  html: `
    <span class="p-tag">Reference Management</span>
    <h2>Citation &amp; Reference Management Tools</h2>
    <div class="p-card"><h4>🦊 Zotero (Recommended)</h4><p>Free, open-source tool. Integrates with browsers and Word. Download at <a href="https://www.zotero.org/" target="_blank" style="color:var(--navy)">zotero.org</a>. Library provides training on request.</p></div>
    <div class="p-card"><h4>📖 Mendeley</h4><p>Free reference manager by Elsevier with PDF annotation and academic social features. <a href="https://www.mendeley.com/" target="_blank" style="color:var(--navy)">mendeley.com</a></p></div>
    <div class="p-card"><h4>📚 EndNote</h4><p>Professional reference management tool used widely in academia. Training available via library orientation sessions.</p></div>
    <h3>Useful Links</h3>
    <a href="https://www.zotero.org/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#015483"></div>Zotero – Download &amp; Guide</div></a>
    <a href="https://www.mendeley.com/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#015483"></div>Mendeley</div></a>
    <a href="https://www.overleaf.com/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2E7CC4"></div>Overleaf – Online LaTeX Editor</div></a>
    <a href="https://scholar.google.com/" target="_blank" class="p-lnk"><div class="p-lnk-l"><div class="p-dot" style="background:#2563EB"></div>Google Scholar</div></a>`
},

'plagiarism': {
  title: 'Plagiarism Check',
  html: `
    <span class="p-tag">Originality Check</span>
    <h2>Plagiarism &amp; Similarity Check</h2>
    <p>IIITB Library provides access to plagiarism detection tools for thesis and manuscript checking.</p>
    <div class="p-card"><h4>🛡️ Turnitin</h4><p>Industry-standard tool for similarity checking. Used for thesis and dissertation submissions. Contact the library to initiate a Turnitin check for your document.</p></div>
    <div class="p-card"><h4>🔍 iThenticate</h4><p>Used for faculty research manuscripts before journal submission. Request access through the library.</p></div>
    <div class="p-card"><h4>📋 Process</h4>
    <ul>
      <li>Submit your document (PDF or DOCX) to the library in person or by email</li>
      <li>The librarian runs the similarity check and provides the report</li>
      <li>Turnaround: 1–2 working days</li>
      <li>Allowed similarity threshold: as per IIITB / supervisor guidelines</li>
    </ul></div>
    <p style="font-size:.78rem;color:var(--muted)">Submit requests to: <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a></p>`
},

'subjectguides': {
  title: 'Subject Guides',
  html: `
    <span class="p-tag">Research Guides</span>
    <h2>Subject &amp; Research Guides</h2>
    <p>Curated resources mapped to IIITB's academic departments and research domains.</p>
    <div class="p-card"><h4>💻 Computer Science &amp; Engineering</h4><p>ACM Digital Library, IEEE Xplore, Springer LNCS, arXiv (cs), DBLP, Semantic Scholar</p></div>
    <div class="p-card"><h4>🤖 AI &amp; Data Science</h4><p>arXiv (cs.LG, stat.ML), ACM, IEEE, Scopus, Papers With Code, Kaggle Datasets</p></div>
    <div class="p-card"><h4>📡 Electronics &amp; Communication Engg</h4><p>IEEE Xplore, IOP Journals, APS Physical Review, Springer</p></div>
    <div class="p-card"><h4>🌐 Digital Humanities &amp; Society</h4><p>JSTOR, Economic &amp; Political Weekly, SSRN, NDLI, Shodhganga</p></div>
    <div class="p-card"><h4>🧮 Applied Sciences &amp; Mathematics</h4><p>APS Journals, IOP, MathSciNet, Indian J. of Pure &amp; Applied Maths</p></div>
    <div class="p-card"><h4>💼 IT Policy &amp; Management</h4><p>Harvard Business Review, EPW, JSTOR, Scopus</p></div>
    <div class="p-card"><h4>📚 Library &amp; Information Science</h4><p>DOAJ, LISTA (EBSCO), Scopus, NDLI, Shodhganga (LIS theses)</p></div>`
},

'newsletter': {
  title: 'The Research Compass',
  html: `
    <span class="p-tag">IIITB Library Newsletter</span>
    <h2>The Research Compass</h2>
    <p>A 36-week newsletter series published by the IIITB Library to help the academic community navigate research tools, databases, academic writing, and information literacy. <strong>18 issues published and counting.</strong></p>
    <div class="p-card"><h4>📋 What it covers</h4><ul><li>Database tutorials (Scopus, WoS, ACM, IEEE)</li><li>Citation management (Zotero, Mendeley, EndNote)</li><li>Thesis writing and Shodhganga tips</li><li>Journal selection and impact metrics</li><li>Open access and preprint resources</li><li>Research data management</li></ul></div>
    <div class="p-card"><h4>📬 How to Subscribe</h4><p>Email <a href="mailto:library@iiitb.ac.in" style="color:var(--navy)">library@iiitb.ac.in</a> with subject "Subscribe: Research Compass" to receive issues directly in your inbox.</p></div>
    <div class="p-card"><h4>🏛️ Student Exams Advisory Club</h4><p>Library-run guidance initiative for GATE, UGC-NET, and other competitive examinations for IIITB students. Contact the library for upcoming sessions.</p></div>`
}

}; // end PANELS
