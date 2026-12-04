/* =====================================================================
   SWIC 홈페이지 동작
   ---------------------------------------------------------------------
   1. 휴대폰 메뉴(☰)        2. 메인 슬라이드(5초 자동)   3. 유튜브(누를 때만 불러오기)
   4. 하늘 흐름 효과         5. 하위 메뉴 고정 표시        6. 사진 바뀜 효과
   7. 사진 복사 방지(사진만)  8. REFERENCES 표(data/references.js)
   ※ IE11에서도 동작하도록 오래된 자바스크립트 문법(ES5)만 써요. (=>, `...`, const 금지)
   ===================================================================== */
(function () {
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // mobile menu (the header itself comes from js/layout.js)
  var top = document.getElementById('top');
  if (top) {
    var burger = top.querySelector('.burger');
    burger.addEventListener('click', function () {
      var open = top.classList.toggle('open');
      burger.setAttribute('aria-expanded', open);
    });
  }

  // home slider: native scroll-snap + arrows, tabs, autoplay, keys
  var box = document.getElementById('slides');
  if (box && box.scrollTo) {
    var slides = box.children, tabs = $$('#thumbs button'), i = 0, timer;
    var go = function (n) { i = (n + slides.length) % slides.length; box.scrollTo({ left: i * box.clientWidth, behavior: 'smooth' }); };
    var mark = function () { tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === i); }); };
    var restart = function () { clearInterval(timer); if (!still) timer = setInterval(function () { go(i + 1); }, 5000); };
    box.addEventListener('scroll', function () { i = Math.round(box.scrollLeft / box.clientWidth); mark(); });
    document.querySelector('.prev').onclick = function () { go(i - 1); restart(); };
    document.querySelector('.next').onclick = function () { go(i + 1); restart(); };
    tabs.forEach(function (t, k) { t.onclick = function () { go(k); restart(); }; });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === 'ArrowRight') go(i + 1);
    });
    box.addEventListener('pointerdown', function () { clearInterval(timer); });
    mark(); restart();
  }

  // YouTube: load the player only when clicked (keeps the page light)
  $$('[data-yt]').forEach(function (v) {
    v.querySelector('button').addEventListener('click', function () {
      v.innerHTML = '<iframe src="https://www.youtube.com/embed/' + v.getAttribute('data-yt') +
        '?rel=0&autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen title="SWIC Korea video"></iframe>';
    });
  });

  // panning sky behind a cut-out photo (original "scroller" effect)
  var setPw = function () { $$('.pan').forEach(function (p) { p.style.setProperty('--pw', p.clientWidth + 'px'); }); };
  if (document.documentElement.style.setProperty) { setPw(); window.addEventListener('resize', setPw); }

  // sub menu bar: show the page title once it sticks under the header
  var sub = document.getElementById('sub');
  if (sub && window.getComputedStyle) {
    var onScroll = function () { sub.classList.toggle('stuck', sub.getBoundingClientRect().top <= parseInt(getComputedStyle(sub).top, 10) + 1); };
    window.addEventListener('scroll', onScroll); onScroll();
  }

  // cross-fade photo sets
  $$('[data-fade]').forEach(function (f) {
    var imgs = $$('img', f), k = 0;
    if (imgs.length > 1 && !still) setInterval(function () {
      imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on');
    }, 4000);
  });

  // photo copy guard (like the original site, but only on images so text, emails and addresses stay copyable)
  var guard = function (e) { if (e.target && e.target.tagName === 'IMG') { e.preventDefault(); return false; } };
  document.addEventListener('contextmenu', guard);
  document.addEventListener('dragstart', guard);

  // References: tabbed tables from data/references.js (a plain script, so it also works offline and in IE)
  var refs = document.getElementById('refs');
  if (refs) {
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
    var render = function (data) {
      var h = '<div class="rtabs" role="tablist">';
      var start = parseInt(refs.getAttribute('data-start'), 10) || 0;
      data.forEach(function (t, n) { h += '<button role="tab" aria-selected="' + (n === start) + '" data-i="' + n + '">' + esc(t.name) + '</button>'; });
      h += '</div>';
      data.forEach(function (t, n) {
        h += '<div class="rtab"' + (n !== start ? ' style="display:none"' : '') + '><table><thead><tr>';
        t.head.forEach(function (c) { h += '<th>' + esc(c) + '</th>'; });
        h += '</tr></thead><tbody>';
        t.rows.forEach(function (r) { h += '<tr>'; r.forEach(function (c) { h += '<td>' + esc(c) + '</td>'; }); h += '</tr>'; });
        h += '</tbody></table></div>';
      });
      refs.innerHTML = h;
      var bt = $$('[role=tab]', refs), panes = $$('.rtab', refs);
      bt.forEach(function (b) {
        b.onclick = function () {
          bt.forEach(function (x) { x.setAttribute('aria-selected', x === b); });
          panes.forEach(function (p, k) { p.style.display = String(k) === b.getAttribute('data-i') ? '' : 'none'; });
        };
      });
    };
    if (window.SWIC_REFERENCES) render(window.SWIC_REFERENCES);
    else {
      var sc = document.createElement('script');
      sc.src = 'data/references.js';
      sc.onload = function () { render(window.SWIC_REFERENCES); };
      sc.onerror = function () { refs.textContent = 'References could not be loaded.'; };
      document.body.appendChild(sc);
    }
  }
})();
