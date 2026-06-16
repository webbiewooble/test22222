// KITA Systems main JS
document.addEventListener('DOMContentLoaded',()=>{
  const header=document.querySelector('.header');
  const onScroll=()=>{
    if(window.scrollY>40)header?.classList.add('scrolled');else header?.classList.remove('scrolled');
    const bt=document.querySelector('.back-top');
    if(bt){if(window.scrollY>400)bt.classList.add('show');else bt.classList.remove('show')}
  };
  window.addEventListener('scroll',onScroll);onScroll();

  // mobile menu
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.nav');
  toggle?.addEventListener('click',()=>nav.classList.toggle('open'));
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

  // back to top
  document.querySelector('.back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));

  // reveal on scroll
  const io=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}});
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  // counters
  const counters=document.querySelectorAll('[data-count]');
  const cio=new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(!e.isIntersecting)return;
      const el=e.target;const target=+el.dataset.count;const suffix=el.dataset.suffix||'';
      let cur=0;const step=Math.max(1,Math.ceil(target/60));
      const tick=()=>{cur+=step;if(cur>=target){el.textContent=target+suffix;return}el.textContent=cur+suffix;requestAnimationFrame(tick)};
      tick();cio.unobserve(el);
    });
  },{threshold:.4});
  counters.forEach(c=>cio.observe(c));

  // contact form (static)
  const form=document.getElementById('contactForm');
  form?.addEventListener('submit',(e)=>{
    e.preventDefault();
    const msg=document.getElementById('formMsg');
    if(msg){msg.textContent="Thank you! We'll reach out within 24 hours.";msg.style.color='#2ECC71'}
    form.reset();
  });
});
