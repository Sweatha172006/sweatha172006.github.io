document.addEventListener('DOMContentLoaded',function(){
  // year
  const y = new Date().getFullYear();
  const el = document.getElementById('year'); if(el) el.textContent = y;

  // mobile nav
  const btn = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav-links');
  btn && btn.addEventListener('click',()=>{
    // toggle aria-expanded
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    nav.style.display = (nav.style.display === 'flex') ? '' : 'flex';
  });

  // Smooth scrolling for nav links
  document.querySelectorAll('.nav-links a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const id = a.getAttribute('href');
      const target = document.querySelector(id);
      if(target) target.scrollIntoView({behavior:'smooth', block:'start'});
      // close mobile nav
      if(window.innerWidth <= 900 && nav) nav.style.display = '';
    });
  });

  // Intersection observer for reveal animations with staggered delays
  const revealSelectors = '.project-card, .skill-card, .leadership-card, .hero-text, .hero-card';
  const revealEls = Array.from(document.querySelectorAll(revealSelectors));
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{
      if(e.isIntersecting){
        e.target.classList.add('reveal');
        // animate skill bars when they reveal
        if(e.target.classList.contains('skill-card')){
          const bar = e.target.querySelector('.bar');
          if(bar){
            const val = bar.getAttribute('data-value') || '70';
            setTimeout(()=> bar.style.width = val + '%', 80 + Math.random()*120);
          }
        }
      }
    });
  },{threshold:0.12});

  // Apply staggered transition delays and observe
  revealEls.forEach((el,i)=>{
    const delay = Math.min(600, i*80 + Math.floor(Math.random()*60));
    el.style.transitionDelay = `${delay}ms`;
    io.observe(el);
  });

  // Make project cards tiltable by cursor for a handcrafted feel
  const projCards = document.querySelectorAll('.projects-grid .project-card');
  projCards.forEach((card, idx)=>{
    // store base rotation (odd/even)
    const base = (idx % 2 === 0) ? -0.6 : 0.6;
    card.classList.add('tiltable');
    card.dataset.base = String(base);
    card.style.transform = `rotate(${base}deg)`;

    card.addEventListener('mousemove', (ev)=>{
      const rect = card.getBoundingClientRect();
      const px = (ev.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const py = (ev.clientY - rect.top) / rect.height - 0.5;
      const rotY = (px * 8).toFixed(2); // left-right
      const rotX = (-py * 6).toFixed(2); // up-down
      const baseRot = parseFloat(card.dataset.base || '0');
      card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) rotate(${baseRot}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', ()=>{
      const baseRot = parseFloat(card.dataset.base || '0');
      card.style.transition = 'transform 400ms cubic-bezier(.2,.9,.3,1)';
      card.style.transform = `rotate(${baseRot}deg)`;
      setTimeout(()=> card.style.transition = '', 420);
    });
  });

  // Add skill progress bars dynamically based on skill name mapping
  const skillMap = {
    'Python': 92,
    'Java': 78,
    'R': 72,
    'SQL': 80,
    'Power BI': 68,
    'GitHub': 82,
    'Machine Learning': 86,
    'Data Structures & Algorithms': 76
  };
  document.querySelectorAll('.skill-card').forEach(card=>{
    const txt = card.textContent || '';
    let key = null;
    Object.keys(skillMap).forEach(k=>{ if(txt.includes(k)) key = k; });
    const val = key ? skillMap[key] : 65;
    // create progress markup
    const progress = document.createElement('div');
    progress.className = 'progress';
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.setAttribute('data-value', String(val));
    progress.appendChild(bar);
    card.appendChild(progress);
  });

  // sticky nav shadow on scroll
  const navEl = document.querySelector('.nav');
  window.addEventListener('scroll', ()=>{
    if(window.scrollY > 24) navEl.classList.add('scrolled');
    else navEl.classList.remove('scrolled');
  });

  // animate any bars already visible
  document.querySelectorAll('.skill-card').forEach(card=>{
    const rect = card.getBoundingClientRect();
    const bar = card.querySelector('.bar');
    if(bar && rect.top < window.innerHeight){
      const val = bar.getAttribute('data-value') || '70';
      setTimeout(()=> bar.style.width = val + '%', 120);
    }
  });

  // small accessibility: focus outlines for keyboard nav
  document.addEventListener('keyup', (e)=>{
    if(e.key === 'Tab') document.body.classList.add('show-focus');
  });
  document.addEventListener('click', ()=> document.body.classList.remove('show-focus'));

});

// ------- Particle background and extra neon interactions (keeps HTML unchanged) --------
(function(){
  // create canvas for subtle particle field
  const canvas = document.createElement('canvas');
  canvas.className = 'canvas-bg';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  let w = canvas.width = innerWidth;
  let h = canvas.height = innerHeight;
  let particles = [];

  function rand(min,max){ return Math.random()*(max-min)+min }

  function createParticles(){
    particles = [];
    const count = Math.max(28, Math.floor((w*h)/90000));
    for(let i=0;i<count;i++){
      particles.push({
        x: Math.random()*w,
        y: Math.random()*h,
        vx: rand(-0.25,0.25),
        vy: rand(-0.15,0.15),
        r: rand(0.6,1.8),
        hue: (Math.random()>0.6) ? 200 : 270,
        alpha: rand(0.06,0.18)
      });
    }
  }

  function resize(){
    w = canvas.width = innerWidth;
    h = canvas.height = innerHeight;
    createParticles();
  }
  addEventListener('resize', resize);
  createParticles();

  function draw(){
    ctx.clearRect(0,0,w,h);
    // subtle gradient overlay
    const g = ctx.createLinearGradient(0,0,w,h);
    g.addColorStop(0,'rgba(2,6,23,0.06)');
    g.addColorStop(1,'rgba(7,18,38,0.08)');
    ctx.fillStyle = g;
    ctx.fillRect(0,0,w,h);

    // draw particles
    for(let i=0;i<particles.length;i++){
      const p = particles[i];
      p.x += p.vx; p.y += p.vy;
      if(p.x < -10) p.x = w+10; if(p.x > w+10) p.x = -10;
      if(p.y < -10) p.y = h+10; if(p.y > h+10) p.y = -10;
      ctx.beginPath();
      ctx.fillStyle = `rgba(34,211,238,${p.alpha})`;
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fill();
    }

    // connect nearby particles with faint lines
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a = particles[i], b = particles[j];
        const dx = a.x-b.x, dy = a.y-b.y; const d2 = dx*dx+dy*dy;
        if(d2 < 12000){
          const alpha = (1 - d2/12000) * 0.06;
          ctx.beginPath();
          ctx.strokeStyle = `rgba(56,189,248,${alpha})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);

  // Add glow on project card hover via JS (adds/removes class)
  function addProjectGlow(){
    const cards = document.querySelectorAll('.projects-grid .project-card');
    cards.forEach(c=>{
      c.addEventListener('mouseenter', ()=> c.classList.add('glow'));
      c.addEventListener('mouseleave', ()=> c.classList.remove('glow'));
    });
  }
  // re-run after DOM ready
  if(document.readyState === 'complete') addProjectGlow();
  else window.addEventListener('load', addProjectGlow);

})();
