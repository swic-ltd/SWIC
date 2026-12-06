/* =====================================================================
   모든 페이지 공통: 상단 메뉴 / 회색 하위 메뉴 / 바닥글 / 구글 애널리틱스
   ---------------------------------------------------------------------
   여기 한 곳만 고치면 20개 페이지에 모두 적용돼요.
   - 상단 메뉴 바꾸기 : 아래 NAV 목록  ['페이지 주소', '보이는 글자', '구역 이름']
   - 하위 메뉴 바꾸기 : 아래 SUB 목록  (구역 이름별로 ['페이지 주소', '보이는 글자'])
   - 페이지 주소 = 파일 이름에서 .html 을 뺀 것 (예: offshore.html → www.sukwoo21.com/offshore)
   - 바닥글 문구·연도 : 맨 아래 part === 'foot' 부분
   - 애널리틱스 ID     : GA 목록 (sukwoo21.com 주소로 접속했을 때만 집계)
   각 페이지에는 <script src="js/layout.js" data-part="head|sub|foot"> 로 들어가 있어요.
   ※ IE에서도 동작하도록 오래된 자바스크립트 문법(ES5)만 써요.
   ===================================================================== */
(function () {
  var NAV = [
    ['about', 'SWIC KOREA', 'swic'], ['offshore', 'FABRICATION', 'fab'],
    ['engineering', 'ENGINEERING', 'eng'], ['facilities', 'FACILITIES', 'fac'],
    ['qhse', 'QHSE', 'qhse'], ['contact', 'CONTACT US', 'contact']
  ];
  var SUB = {
    swic: { name: 'SWIC KOREA', items: [['about', 'CORPORATE PROFILE'], ['ims-policy', 'IMS POLICY'], ['esg-policy', 'ESG POLICY'], ['human-rights', 'HUMAN RIGHTS'], ['code-of-ethics', 'CODE OF ETHICS'], ['quality-certificate', 'QUALITY CERTIFICATE']] },
    fab: { name: 'FABRICATION', items: [['offshore', 'OFFSHORE'], ['marine', 'MARINE'], ['plant', 'PLANT'], ['pipe-spool', 'PIPE SPOOL']] },
    fac: { name: 'SWIC FACILITIES', items: [['facilities', 'FACTORY OVERVIEW'], ['headquarters', 'HEAD QUARTER'], ['factory-1', 'FACTORY 1'], ['factory-2', 'FACTORY 2']] }
  };
  var GA = ['G-7KSELDVMN4', 'UA-170196271-2'];   // Google Analytics IDs from the original site

  var all = document.getElementsByTagName('script');
  // 지금 실행 중인 <script> 태그와, 몇 번째 부분(head/sub/foot)인지 알아내기
  var me = document.currentScript || all[all.length - 1], part = me.getAttribute('data-part');
  // PC에서 파일을 직접 열었을 때(file:)는 주소 끝에 .html 을 붙여야 링크가 열려요
  var LOCAL = location.protocol === 'file:';
  function u(name) { return LOCAL ? name + '.html' : name; }
  var HOME = LOCAL ? 'index.html' : './';
  // 지금 페이지 주소(.html 뺀 것) → 어느 메뉴를 빨갛게(선택) 표시할지 결정
  var file = decodeURIComponent(location.pathname.split('/').pop()).replace(/\.html?$/i, '') || 'index';
  var sec = null, k;
  for (k in SUB) SUB[k].items.forEach(function (i) { if (i[0] === file) sec = k; });
  NAV.forEach(function (n) { if (n[0] === file) sec = n[2]; });
  var html = '';

  // ---- 상단 로고 + 메뉴 ----
  if (part === 'head') {
    html = '<header class="top" id="top"><a class="logo" href="' + HOME + '" aria-label="SWIC Korea home"><img src="images/swic_logo.png" alt="SWIC" width="213" height="31"></a>' +
      '<button class="burger" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav">' +
      NAV.map(function (n) { return '<a href="' + u(n[0]) + '"' + (n[2] === sec ? ' aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') +
      '</nav></header>';
    // Google Analytics, loaded async so it never slows the page
    if (location.protocol !== 'file:' && /sukwoo21\.com$/.test(location.hostname)) {
      var g = document.createElement('script'); g.async = true; g.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA[0];
      document.head.appendChild(g);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date()); GA.forEach(function (id) { gtag('config', id); });
    }
  // ---- 회색 하위 메뉴 바 ----
  } else if (part === 'sub' && SUB[sec]) {
    var s = SUB[sec], cur = s.items.filter(function (i) { return i[0] === file; })[0];
    html = '<nav class="sub" id="sub"><span class="ttl">' + s.name + ' : ' + (cur ? cur[1] : '') + '</span>' +
      s.items.map(function (i) { return '<a href="' + u(i[0]) + '"' + (i[0] === file ? ' aria-current="page"' : '') + '>' + i[1] + '</a>'; }).join('') + '</nav>';
  // ---- 바닥글 ----
  } else if (part === 'foot') {
    html = '<footer class="foot"><a href="' + u('about') + '">ABOUT SWIC</a>' +
      '<a class="mark" href="' + HOME + '" aria-label="SWIC home"><img src="images/swic_logo.png" alt="" width="80" height="12"></a>' +
      '<div class="right"><a href="' + u('privacy-policy') + '">Privacy Policy</a> &nbsp;|&nbsp; <a href="' + u('terms') + '">Terms &amp; Conditions</a><br>© 2014-2026 SWIC KOREA &nbsp; All Rights Reserved.</div></footer>';
  }
  me.insertAdjacentHTML('beforebegin', html);

  // ---- PC에서 파일로 열었을 때만: 본문 안 링크(예: offshore)에도 .html 을 붙여 줌 ----
  if (LOCAL && part === 'foot') {
    var links = document.getElementsByTagName('a'), j, h;
    for (j = 0; j < links.length; j++) {
      h = links[j].getAttribute('href');
      if (h && /^[a-z0-9\-]+$/.test(h)) links[j].setAttribute('href', h + '.html');
    }
  }
})();
