(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const all = (s, root = document) => Array.from(root.querySelectorAll(s));
  // With scripting off, the full guide stays in the document and photos are ordinary links.
  for (const group of all('[data-choices]')) {
    const picker = $('.choice', group), tabs = all('button', picker);
    const panels = all('[data-panel]', group), markers = all('[data-zone]', group);
    const activate = (tab) => {
      const value = tab.dataset.pick;
      for (const btn of tabs) btn.setAttribute('aria-pressed', String(btn === tab));
      for (const panel of panels) panel.hidden = panel.dataset.panel !== value;
      for (const marker of markers) marker.hidden = marker.dataset.zone !== value;
    };
    for (const tab of tabs) tab.addEventListener('click', () => activate(tab));
    picker.hidden = false;
    group.classList.add('enhanced');
    activate(tabs[0]);
  }
  const sections = all('main section[id]');
  const links = all('.trail a');
  const highlight = () => {
    const current = sections.filter(s => s.getBoundingClientRect().top <= 110).pop() || sections[0];
    for (const a of links) {
      const active = a.hash === '#' + current.id;
      a.classList.toggle('current', active);
      if (active) a.setAttribute('aria-current','location'); else a.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', highlight, {passive:true}); highlight();
  const d = $('#lightbox');
  if (!d || !d.showModal) return;
  const hero = $('img', d), caption = $('.controls span',d);
  let photos = [], index = 0, trigger;
  const go = (next) => {
    index = (next + photos.length) % photos.length;
    const src = $('img', photos[index]);
    hero.src = src.src; hero.alt = src.alt;
    caption.textContent = (index + 1) + ' / ' + photos.length + '　' + src.alt;
  };
  for (const photo of all('a.view')) {
    photo.addEventListener('click', e => {
      if (e.button || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      e.preventDefault();
      trigger = photo; photos = all('a.view').filter(a => !a.closest('[hidden]'));
      go(photos.indexOf(photo)); d.showModal(); $('.close', d).focus();
    });
  }
  d.addEventListener('close', () => { if (trigger) trigger.focus({preventScroll:true}); });
  $('.close',d).onclick = () => d.close();
  $('.prev',d).onclick = () => go(index-1);
  $('.next',d).onclick = () => go(index+1);
  d.onkeydown = e => { if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();go(index+(e.key==='ArrowLeft'?-1:1));} };
  d.onclick = e => {if(e.target===d) d.close();};
  let start;
  hero.addEventListener('touchstart', e => {start = e.touches.length === 1 ? e.touches[0] : null;},{passive:true});
  hero.addEventListener('touchend', e => {
    if(!start || e.touches.length) return;
    const dx=e.changedTouches[0].clientX-start.clientX,dy=e.changedTouches[0].clientY-start.clientY;
    if(Math.abs(dx)>55 && Math.abs(dy)<45) go(index+(dx<0?1:-1));
    start=null;
  },{passive:true});
})();
