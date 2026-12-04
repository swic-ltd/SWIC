/* SWIC shared layout: header, sub menu and footer for every page.
   Edit the menus here once; every page picks them up.
   Each page includes:  <script src="js/layout.js" data-part="head|sub|foot"></script> */
(function () {
  var NAV = [
    ['1-0_SWIC.htm', 'SWIC KOREA', 'swic'], ['2-1_Offshore.htm', 'FABRICATION', 'fab'],
    ['3-0_Engineering.htm', 'ENGINEERING', 'eng'], ['4-0_Facilities.htm', 'FACILITIES', 'fac'],
    ['5-0_QHSE.htm', 'QHSE', 'qhse'], ['6-0_Contact_us.htm', 'CONTACT US', 'contact']
  ];
  var SUB = {
    swic: { name: 'SWIC KOREA', items: [['1-0_SWIC.htm', 'CORPORATE PROFILE'], ['1-1_IMS_policy.htm', 'IMS POLICY'], ['1-2_ESG_policy.htm', 'ESG POLICY'], ['1-3_Human_rights.htm', 'HUMAN RIGHTS'], ['1-4_Code_of_ethics.htm', 'CODE OF ETHICS'], ['1-5_Quality_certificate.htm', 'QUALITY CERTIFICATE']] },
    fab: { name: 'FABRICATION', items: [['2-1_Offshore.htm', 'OFFSHORE'], ['2-2_Marine.htm', 'MARINE'], ['2-3_Plant.htm', 'PLANT'], ['2-4_Pipe_Spool.htm', 'PIPE SPOOL']] },
    fac: { name: 'SWIC FACILITIES', items: [['4-0_Facilities.htm', 'FACTORY OVERVIEW'], ['4-1_Factory.htm', 'HEAD QUARTER'], ['4-2_Factory.htm', 'FACTORY 1'], ['4-3_Factory.htm', 'FACTORY 2']] }
  };
  var GA = ['G-7KSELDVMN4', 'UA-170196271-2'];   // Google Analytics IDs from the original site

  var me = document.currentScript, part = me.getAttribute('data-part');
  var file = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  var sec = null, k;
  for (k in SUB) SUB[k].items.forEach(function (i) { if (i[0] === file) sec = k; });
  NAV.forEach(function (n) { if (n[0] === file) sec = n[2]; });
  var html = '';

  if (part === 'head') {
    html = '<header class="top" id="top"><a class="logo" href="index.html" aria-label="SWIC Korea home"><img src="images/swic_logo.png" alt="SWIC" width="213" height="31"></a>' +
      '<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[2] === sec ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '</nav></header>';
    // Google Analytics, loaded async so it never slows the page
    if (location.protocol !== 'file:' && /sukwoo21\.com$/.test(location.hostname)) {
      var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA[0];
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); GA.forEach(function (id) { gtag('config', id); });
    }
  } else if (part === 'sub' && SUB[sec]) {
    var s = SUB[sec], cur = s.items.filter(function (i) { return i[0] === file; })[0];
    html = '<nav class="sub" id="sub"><span class="ttl">' + s.name + ' : ' + (cur ? cur[1] : '') + '</span>' +
      s.items.map(function (i) { return '<a href="' + i[0] + '"' + (i[0] === file ? ' aria-current="page"' : '') + '>' + i[1] + '</a>'; }).join('') + '</nav>';
  } else if (part === 'foot') {
    html = '<footer class="foot"><a href="1-0_SWIC.htm">ABOUT SWIC</a>' +
      '<a class="mark" href="index.html" aria-label="SWIC home"><img src="images/swic_logo.png" alt="" width="80" height="12"></a>' +
      '<div class="right"><a href="9-1_Privacy_policy.htm">Privacy Policy</a> &nbsp;|&nbsp; <a href="9-2_Terms_conditions.htm">Terms &amp; Conditions</a><br>© 2014-2020 SWIC KOREA &nbsp; All Rights Reserved.</div></footer>';
  }
  me.insertAdjacentHTML('beforebegin', html);
})();
