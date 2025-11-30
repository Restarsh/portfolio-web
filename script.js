// Basic interactivity: nav toggle, smooth scroll, form handling, year
(function(){
  const navToggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('primary-nav');
  if(navToggle && nav){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      // Use aria-hidden on nav to allow CSS to open/close on small screens
      if(!expanded){
        nav.setAttribute('aria-hidden','false');
      } else {
        nav.setAttribute('aria-hidden','true');
      }
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      if(href.length>1){
        const el = document.querySelector(href);
        if(el){
          e.preventDefault();
          el.scrollIntoView({behavior:'smooth', block:'start'});
          // close nav on small screens
          if(window.innerWidth < 1000 && nav){
            nav.setAttribute('aria-hidden','true');
            navToggle.setAttribute('aria-expanded','false');
          }
        }
      }
    });
  });

  // Set current year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.textContent = new Date().getFullYear();

  // Contact form handling (client-side only)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const f = new FormData(form);
      const name = f.get('name')?.toString().trim();
      const email = f.get('email')?.toString().trim();
      const message = f.get('message')?.toString().trim();
      if(!name || !email || !message){
        status.textContent = 'Please fill out all fields.';
        status.style.color = 'crimson';
        return;
      }
      // Simulate sending
      status.textContent = 'Sending…';
      status.style.color = '';
      setTimeout(()=>{
        status.textContent = 'Thanks — your message was (not really) sent! Replace this with a real backend or email service.';
        form.reset();
      },800);
    });
  }

})();
