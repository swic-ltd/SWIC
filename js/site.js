{
  // mobile menu
  const top = document.getElementById('top');
  const burger = top.querySelector('.burger');
  burger.addEventListener('click', () => {
    const open = top.classList.toggle('open');
    burger.setAttribute('aria-expanded', open);
  });

  // hero slider: native scroll-snap + arrows, thumbs, autoplay, keys
  const box = document.getElementById('slides');
  if (box) {
    const slides = [...box.children];
    const tabs = [...document.querySelectorAll('#thumbs button')];
    let i = 0, timer;
    const go = n => {
      i = (n + slides.length) % slides.length;
      box.scrollTo({ left: i * box.clientWidth, behavior: 'smooth' });
    };
    const mark = () => tabs.forEach((t, k) => t.setAttribute('aria-selected', k === i));
    box.addEventListener('scroll', () => {
      const n = Math.round(box.scrollLeft / box.clientWidth);
      if (n !== i) { i = n; } mark();
    }, { passive: true });
    document.querySelector('.prev').onclick = () => { go(i - 1); restart(); };
    document.querySelector('.next').onclick = () => { go(i + 1); restart(); };
    tabs.forEach((t, k) => t.onclick = () => { go(k); restart(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') go(i - 1);
      if (e.key === 'ArrowRight') go(i + 1);
    });
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const restart = () => { clearInterval(timer); if (!still) timer = setInterval(() => go(i + 1), 5000); };
    box.addEventListener('pointerdown', () => clearInterval(timer));
    mark(); restart();
  }

  // YouTube: load the player only when clicked (faster page)
  document.querySelectorAll('[data-yt]').forEach(v => {
    v.querySelector('button').addEventListener('click', () => {
      v.innerHTML = '<iframe src="https://www.youtube.com/embed/' + v.dataset.yt +
        '?rel=0&autoplay=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="SWIC Korea video"></iframe>';
    });
  });
}
{
  // panning sky behind a cut-out photo (original "scroller" effect)
  const setPw = () => document.querySelectorAll('.pan').forEach(p => p.style.setProperty('--pw', p.clientWidth + 'px'));
  setPw(); addEventListener('resize', setPw);

  // sub menu bar: show the page title once it sticks under the header
  const sub = document.getElementById('sub');
  if (sub) {
    const onScroll = () => sub.classList.toggle('stuck', sub.getBoundingClientRect().top <= parseInt(getComputedStyle(sub).top) + 1);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }

  // cross-fade photo sets
  document.querySelectorAll('[data-fade]').forEach(box => {
    const imgs = [...box.querySelectorAll('img')]; let k = 0;
    if (imgs.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      setInterval(() => { imgs[k].classList.remove('on'); k = (k + 1) % imgs.length; imgs[k].classList.add('on'); }, 4000);
  });
}
{
  // References: tabbed tables loaded from data/references.json
  const box = document.getElementById('refs');
  if (box) fetch('data/references.json').then(r => r.json()).then(data => {
    const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    box.innerHTML = '<div class="rtabs" role="tablist">' + data.map((t, i) =>
      `<button role="tab" aria-selected="${i === 0}" data-i="${i}">${esc(t.name)}</button>`).join('') + '</div>' +
      data.map((t, i) => `<div class="rtab"${i ? ' hidden' : ''}><table><thead><tr>${t.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>` +
        t.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('') + '</tbody></table></div>').join('');
    const tabs = box.querySelectorAll('[role=tab]'), panes = box.querySelectorAll('.rtab');
    tabs.forEach(b => b.onclick = () => {
      tabs.forEach(x => x.setAttribute('aria-selected', x === b));
      panes.forEach((p, k) => p.hidden = k != b.dataset.i);
    });
  }).catch(() => { box.textContent = 'References could not be loaded.'; });
}
