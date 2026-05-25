document.addEventListener('DOMContentLoaded', () => {

  // --- PARTICLES ---
  const wrap = document.getElementById('particles');
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'p';
    const size = 1 + Math.random() * 2.5;
    const left = Math.random() * 100;
    const startY = 20 + Math.random() * 80;
    const dur = 12 + Math.random() * 14;
    const delay = -Math.random() * dur;
    const dx = (Math.random() * 60 - 30).toFixed(1) + 'px';
    const op = (0.08 + Math.random() * 0.18).toFixed(2);
    p.style.cssText = `
      width:${size.toFixed(1)}px; height:${size.toFixed(1)}px;
      left:${left.toFixed(1)}%; top:${startY.toFixed(1)}%;
      opacity:${op};
      --dx:${dx};
      animation-duration:${dur.toFixed(1)}s;
      animation-delay:${delay.toFixed(1)}s;
    `;
    wrap.appendChild(p);
  }

  // --- CINEMATIC LOAD SEQUENCE ---
  const logo  = document.querySelector('.logo-wrap');
  const title = document.querySelector('.title');
  const line  = document.querySelector('.gold-line');
  const tag   = document.querySelector('.tagline');
  const nav   = document.querySelector('.nav-label');
  const cards = Array.from(document.querySelectorAll('.card'));
  const fmot  = document.querySelector('.footer-motto');
  const fsub  = document.querySelector('.footer-sub');

  const show = (el, delay) => {
    if (!el) return;
    setTimeout(() => el.classList.add('in'), delay);
  };

  setTimeout(() => document.body.classList.add('ready'), 30);
  show(line,   180);
  show(logo,   350);
  show(title,  680);
  show(tag,    850);
  show(nav,    980);
  cards.forEach((c, i) => show(c, 1080 + i * 110));
  show(fmot, 1620);
  show(fsub, 1700);

  // --- CARD INTERACTIONS ---
  cards.forEach(card => {
    card.setAttribute('tabindex', '0');

    // keyboard
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const href = card.getAttribute('href');
        if (href) window.open(href, '_blank', 'noopener,noreferrer');
      }
    });

    // tactile press feedback
    card.addEventListener('pointerdown', () => {
      card.style.transition = 'transform 120ms ease';
      card.style.transform = 'scale(0.97)';
    });
    card.addEventListener('pointerup', () => {
      card.style.transform = '';
      setTimeout(() => { card.style.transition = ''; }, 200);
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
      setTimeout(() => { card.style.transition = ''; }, 200);
    });
  });

  // --- REDUCED MOTION FALLBACK ---
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    [logo, title, line, tag, nav, fmot, fsub, ...cards].forEach(el => {
      if (el) el.classList.add('in');
    });
    document.querySelectorAll('.p').forEach(p => p.style.animation = 'none');
  }

});
