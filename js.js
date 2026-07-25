/**
 * Clean, stable js for the portfolio — minimal interactions.
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Loader */
  const loader = document.getElementById('loader');
  function hideLoader() { loader?.classList.add('hidden'); }
  if (sessionStorage.getItem('ym-visited')) hideLoader(); else { sessionStorage.setItem('ym-visited','true'); window.addEventListener('load', () => setTimeout(hideLoader, 1200)); }

  /* Typing effect */
  const typingEl = document.getElementById('typing-text');
  const roles = ['Full-Stack Web Developer','UI/UX Enthusiast','Graphic Designer','Team Leader & Educator'];
  if (typingEl && !prefersReducedMotion) {
    let r = 0, c = 0, del = false;
    (function tick(){
      const cur = roles[r];
      typingEl.textContent = del ? cur.slice(0,c-1) : cur.slice(0,c+1);
      c = del ? c-1 : c+1;
      let t = del ? 40 : 80;
      if (!del && c===cur.length) { del = true; t = 1800; }
      if (del && c===0) { del = false; r = (r+1)%roles.length; t = 400; }
      setTimeout(tick, t);
    })();
  } else if (typingEl) typingEl.textContent = roles[0];

  /* Simple reveal */
  const reveals = document.querySelectorAll('.reveal');
  const ro = new IntersectionObserver((entries) => { entries.forEach(e=>{ if (e.isIntersecting) { e.target.classList.add('visible'); ro.unobserve(e.target); } }); }, { threshold: 0.12 });
  reveals.forEach(rEl => ro.observe(rEl));

  /* Counters */
  const counters = document.querySelectorAll('.counter-value');
  function animateCounter(el){ const target = Number(el.getAttribute('data-target')||0); const dur=1500; const start=performance.now(); (function f(now){ const p=Math.min(1,(now-start)/dur); el.textContent = Math.floor((1-Math.pow(1-p,3))*target); if (p<1) requestAnimationFrame(f); else el.textContent=target; })(start);
  }
  const co = new IntersectionObserver((entries)=>{ entries.forEach(en=>{ if(en.isIntersecting){ animateCounter(en.target); co.unobserve(en.target); } }); },{threshold:0.6});
  counters.forEach(cEl=>co.observe(cEl));

  /* Project filters */
  document.querySelectorAll('.filter-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.getAttribute('data-filter');
      document.querySelectorAll('.project-card').forEach(card=>{
        const cat = card.getAttribute('data-category')||'all';
        const show = f==='all' || f===cat;
        card.classList.toggle('hidden', !show);
      });
    });
  });

  /* Ripple for buttons */
  document.querySelectorAll('.btn').forEach(b=>{
    b.addEventListener('click', function(e){
      const r = document.createElement('span'); r.className='ripple';
      const rect = this.getBoundingClientRect(); const size = Math.max(rect.width, rect.height);
      r.style.width = r.style.height = size+'px';
      r.style.left = (e.clientX - rect.left - size/2)+'px'; r.style.top = (e.clientY - rect.top - size/2)+'px';
      this.appendChild(r); setTimeout(()=>r.remove(),800);
    });
  });

  /* Contact (mailto fallback) */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');
  if (contactForm) contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    const fd = new FormData(contactForm); const name = (fd.get('name')||'').toString().trim(); const email=(fd.get('email')||'').toString().trim(); const subject=(fd.get('subject')||'').toString().trim(); const message=(fd.get('message')||'').toString().trim();
    if(!name||!email||!subject||!message){ formStatus && (formStatus.textContent='Please fill all fields.'); formStatus && formStatus.classList.add('error'); return; }
    const mailto = `mailto:youssef.marzook@email.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailto; formStatus && (formStatus.textContent='Opening email client...');
    contactForm.reset();
  });

})();
