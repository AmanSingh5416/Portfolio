/* ─── CUSTOM CURSOR ─── */
const dot = document.getElementById('cursor-dot');
const ring = document.getElementById('cursor-ring');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

function animCursor() {
  dot.style.left = mx + 'px';
  dot.style.top = my + 'px';
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + 'px';
  ring.style.top = ry + 'px';
  requestAnimationFrame(animCursor);
}
animCursor();

document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

/* ─── LENIS SMOOTH SCROLL ─── */
const lenis = new Lenis({ lerp: 0.08, smooth: true });
function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
requestAnimationFrame(raf);
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(time => lenis.raf(time * 1000));
gsap.ticker.lagSmoothing(0);

/* ─── PRELOADER ─── */
const bar = document.getElementById('preBar');
const preloader = document.getElementById('preloader');
const preSpans = document.querySelectorAll('.pre-name span');

gsap.to(preSpans, {
  y: 0, stagger: 0.15, duration: 0.9,
  ease: 'power4.out', delay: 0.2
});

gsap.to(bar, {
  width: '100%', duration: 1.2,
  ease: 'power2.inOut', delay: 0.3,
  onComplete: () => {
    gsap.to(preloader, {
      yPercent: -100, duration: 0.9,
      ease: 'power4.inOut', delay: 0.2,
      onComplete: () => {
        preloader.style.display = 'none';
        heroEntrance();
      }
    });
  }
});

/* ─── HERO ENTRANCE ─── */
function heroEntrance() {
  const tl = gsap.timeline();
  tl.to('.hero-title .line span', {
    y: 0, duration: 1.1, stagger: 0.12,
    ease: 'power4.out'
  })
  .to('.hero-tag', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.6')
  .to('.hero-desc', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
  .to('.hero-cta', { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.5')
  .to('.scroll-line', { opacity: 1, duration: 0.5 }, '-=0.3');
}

/* ─── HERO BG TEXT PARALLAX ─── */
gsap.to('.hero-bg-text', {
  yPercent: 40,
  ease: 'none',
  scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true }
});

/* ─── ABOUT ANIMATIONS ─── */
gsap.from('.about-headline', {
  y: 60, opacity: 0, duration: 1,
  ease: 'power3.out',
  scrollTrigger: { trigger: '#about', start: 'top 80%' }
});
gsap.from('.about-text', {
  y: 40, opacity: 0, duration: 0.9, delay: 0.2,
  ease: 'power3.out',
  scrollTrigger: { trigger: '#about', start: 'top 80%' }
});
gsap.from('.stat-box', {
  y: 50, opacity: 0, stagger: 0.1, duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.stats-grid', start: 'top 85%' }
});

/* ─── SKILLS ANIMATIONS ─── */
gsap.from('.skill-card', {
  y: 60, opacity: 0, stagger: 0.08, duration: 0.8,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.skills-grid', start: 'top 80%' }
});

/* ─── HORIZONTAL PINNED SCROLL ─── */
gsap.registerPlugin(ScrollTrigger);

const track = document.getElementById('horizTrack');

gsap.to(track, {
  x: () => -(track.scrollWidth - window.innerWidth + (window.innerWidth * 0.08)),
  ease: 'none',
  scrollTrigger: {
    trigger: '#projects-pin',
    start: 'top top',
    end: 'bottom bottom',
    scrub: 1.2,
    pin: false,
    invalidateOnRefresh: true,
  }
});

/* ─── CONTACT ANIMATIONS ─── */
gsap.from('.contact-headline', {
  y: 80, opacity: 0, duration: 1.1,
  ease: 'power4.out',
  scrollTrigger: { trigger: '#contact', start: 'top 80%' }
});
gsap.from('.contact-links a', {
  y: 30, opacity: 0, stagger: 0.1, duration: 0.7,
  ease: 'power3.out',
  scrollTrigger: { trigger: '.contact-links', start: 'top 90%' }
});

/* ─── NAV SCROLL HIDE/SHOW ─── */
ScrollTrigger.create({
  onUpdate: self => {
    const nav = document.querySelector('nav');
    if (self.direction === 1 && window.scrollY > 100) {
      gsap.to(nav, { yPercent: -120, duration: 0.4, ease: 'power2.in' });
    } else {
      gsap.to(nav, { yPercent: 0, duration: 0.4, ease: 'power2.out' });
    }
  }
});

/* ─── SMOOTH ANCHOR SCROLL ─── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -80, duration: 1.4 }); }
  });
});
