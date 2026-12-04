/* =====================================================================
   모든 페이지 공통: 상단 메뉴 / 회색 하위 메뉴 / 바닥글 / 구글 애널리틱스
   ---------------------------------------------------------------------
   여기 한 곳만 고치면 20개 페이지에 모두 적용돼요.
   - 상단 메뉴 바꾸기 : 아래 NAV 목록  ['파일 이름', '보이는 글자', '구역 이름']
   - 하위 메뉴 바꾸기 : 아래 SUB 목록  (구역 이름별로 ['파일 이름', '보이는 글자'])
   - 바닥글 문구·연도 : 맨 아래 part === 'foot' 부분
   - 애널리틱스 ID     : GA 목록 (sukwoo21.com 주소로 접속했을 때만 집계)
   각 페이지에는 <script src="js/layout.js" data-part="head|sub|foot"> 로 들어가 있어요.
   ※ IE에서도 동작하도록 오래된 자바스크립트 문법(ES5)만 써요.
   ===================================================================== */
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

  var all = document.getElementsByTagName('script');
  // 지금 실행 중인 <script> 태그와, 몇 번째 부분(head/sub/foot)인지 알아내기
  var me = document.currentScript || all[all.length - 1], part = me.getAttribute('data-part');
  // 지금 페이지 파일 이름 → 어느 메뉴를 빨갛게(선택) 표시할지 결정
  var file = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  var sec = null, k;
  for (k in SUB) SUB[k].items.forEach(function (i) { if (i[0] === file) sec = k; });
  NAV.forEach(function (n) { if (n[0] === file) sec = n[2]; });
  var html = '';

  // ---- 상단 로고 + 메뉴 ----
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
  // ---- 회색 하위 메뉴 바 ----
  } else if (part === 'sub' && SUB[sec]) {
    var s = SUB[sec], cur = s.items.filter(function (i) { return i[0] === file; })[0];
    html = '<nav class="sub" id="sub"><span class="ttl">' + s.name + ' : ' + (cur ? cur[1] : '') + '</span>' +
      s.items.map(function (i) { return '<a href="' + i[0] + '"' + (i[0] === file ? ' aria-current="page"' : '') + '>' + i[1] + '</a>'; }).join('') + '</nav>';
  // ---- 바닥글 ----
  } else if (part === 'foot') {
    html = '<footer class="foot"><a href="1-0_SWIC.htm">ABOUT SWIC</a>' +
      '<a class="mark" href="index.html" aria-label="SWIC home"><img src="images/swic_logo.png" alt="" width="80" height="12"></a>' +
      '<div class="right"><a href="9-1_Privacy_policy.htm">Privacy Policy</a> &nbsp;|&nbsp; <a href="9-2_Terms_conditions.htm">Terms &amp; Conditions</a><br>© 2014-2026 SWIC KOREA &nbsp; All Rights Reserved.</div></footer>';
  }
  me.insertAdjacentHTML('beforebegin', html);
})();
