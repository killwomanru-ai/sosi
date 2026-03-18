/* Entrance animations for cards only (minimal) */
const els = document.querySelectorAll('[data-anim]');
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); }
  });
},{threshold:0.12});
els.forEach(e=>io.observe(e));

/* Smooth scroll on internal links */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', (ev)=>{
    const target = document.querySelector(a.getAttribute('href'));
    if(target){ ev.preventDefault(); target.scrollIntoView({behavior:'smooth'}); }
  });
});

/* Keyboard: ArrowDown scroll to how */
document.addEventListener('keydown', (e)=>{
  if(e.key === 'ArrowDown'){
    const how = document.querySelector('#how');
    if(how) how.scrollIntoView({behavior:'smooth'});
  }
});

/* Respect reduced motion */
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  document.querySelectorAll('*').forEach(n=> n.style.animation = 'none');
}