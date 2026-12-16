(function () {
  var html =
    '<div class="topbar">' +
      '<div class="wrap">' +
        '<div class="tb-l">' +
          '<a href="tel:+918041407777"><svg class="i"><use href="#i-phone"/></svg>+91 80 4140 7777</a>' +
          '<a href="mailto:library@iiitb.ac.in"><svg class="i"><use href="#i-mail"/></svg>library@iiitb.ac.in</a>' +
        '</div>' +
        '<div class="tb-r">' +
          '<a href="http://opac.iiitb.ac.in/" target="_blank" rel="noopener">OPAC</a>' +
          '<a href="https://iiitb.irins.org/" target="_blank" rel="noopener">IRINS</a>' +
          '<a href="https://shodhganga.inflibnet.ac.in/" target="_blank" rel="noopener">Shodhganga</a>' +
          '<a href="https://ndl.iitkgp.ac.in/" target="_blank" rel="noopener">NDLI</a>' +
          '<a href="https://www.iiitb.ac.in/" target="_blank" rel="noopener">IIITB Website <svg class="i"><use href="#i-ext"/></svg></a>' +
        '</div>' +
      '</div>' +
    '</div>';

  if (document.currentScript) {
    document.currentScript.insertAdjacentHTML('beforebegin', html);
  }
})();
