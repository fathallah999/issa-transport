// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function(){
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  burger && burger.addEventListener('click', ()=>{
    nav.classList.toggle('open');
    burger.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click', ()=>{
    nav.classList.remove('open');
    burger.classList.remove('open');
  }));

  // Smooth appearance on scroll
  const observer = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
      }
    });
  },{threshold:0.12});

  document.querySelectorAll('.card, .contact-card, .contact-form, .stat, .testimonial, .gallery-item').forEach(el=>observer.observe(el));

  // Counters
  const counters = document.querySelectorAll('.counter');
  const runCounter = (el)=>{
    const target = +el.dataset.target;
    const duration = 1600;
    let start = 0;
    const step = (timestamp, startTime) => {
      if(!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime)/duration,1);
      el.textContent = Math.floor(progress * target);
      if(progress < 1) window.requestAnimationFrame((t)=>step(t,startTime));
      else el.textContent = target;
    };
    window.requestAnimationFrame(step);
  };
  const counterObserver = new IntersectionObserver((entries, obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        runCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },{threshold:0.6});
  counters.forEach(c=>counterObserver.observe(c));

  // Testimonials auto-rotate
  const slider = document.getElementById('testimonials');
  if(slider){
    const items = Array.from(slider.querySelectorAll('.testimonial'));
    let idx = items.findIndex(i=>i.classList.contains('active')) || 0;
    setInterval(()=>{
      items[idx].classList.remove('active');
      idx = (idx+1)%items.length;
      items[idx].classList.add('active');
    },4500);
  }

  // Contact form (demo handler)
  const form = document.getElementById('contactForm');
  form && form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    if(!name || !phone){
      alert('Veuillez renseigner votre nom et téléphone.');
      return;
    }
    // In production, submit to server. For demo, show a friendly message.
    alert('Merci '+name+'! Nous vous contacterons bientôt au '+phone+'.');
    form.reset();
  });

  // Year
  const y = new Date().getFullYear();
  document.getElementById('year').textContent = y;
});
