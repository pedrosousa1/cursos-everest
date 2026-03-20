/* =========================================================
   EVEREST MAKER — ESCOLA DE FOTOGRAFIA
   script.js — Interações e Animações
   ========================================================= */

(function () {
  'use strict';

  /* ── 1. NAV: Scroll efeito ── */
  const nav = document.getElementById('nav');
  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 2. Animações hero no load ── */
  const heroEls = document.querySelectorAll('.animate-fade-up');
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );
  heroEls.forEach((el) => observer.observe(el));

  /* ── 3. Animações ao rolar ── */
  const scrollEls = document.querySelectorAll('.animate-on-scroll');
  const scrollObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          scrollObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );
  scrollEls.forEach((el) => scrollObserver.observe(el));

  /* ── 4. Partículas âmbar no hero ── */
  const particlesContainer = document.getElementById('particles');
  if (particlesContainer) {
    const numParticles = 28;
    for (let i = 0; i < numParticles; i++) {
      const p = document.createElement('div');
      p.classList.add('particle');
      const size = Math.random() * 3 + 1;
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      const dur = Math.random() * 12 + 8;
      const delay = Math.random() * 6;
      const opacity = Math.random() * 0.4 + 0.05;
      Object.assign(p.style, {
        width: size + 'px',
        height: size + 'px',
        left: x + '%',
        top: y + '%',
        opacity: 0,
        animationDelay: delay + 's',
        animationDuration: dur + 's',
        animationName: 'floatParticle',
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
      });
      particlesContainer.appendChild(p);
    }

    // Injetar keyframe da partícula dinamicamente
    const styleEl = document.createElement('style');
    styleEl.textContent = `
      @keyframes floatParticle {
        0%   { opacity: 0; transform: translateY(0px) scale(1); }
        20%  { opacity: var(--op, 0.2); }
        50%  { opacity: var(--op, 0.2); transform: translateY(-60px) scale(1.2); }
        80%  { opacity: var(--op, 0.1); }
        100% { opacity: 0; transform: translateY(-120px) scale(0.8); }
      }
    `;
    document.head.appendChild(styleEl);

    // Definir opacidade por partícula via CSS var
    particlesContainer.querySelectorAll('.particle').forEach((p) => {
      const op = (Math.random() * 0.4 + 0.05).toFixed(2);
      p.style.setProperty('--op', op);
    });
  }

  /* ── 5. Parallax sutil no hero ── */
  const heroBgImg = document.querySelector('.hero__bg-img');
  if (heroBgImg) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < window.innerHeight * 1.5) {
        heroBgImg.style.transform = `translateY(${y * 0.25}px)`;
      }
    }, { passive: true });
  }

  /* ── 6. Cursor glow âmbar customizado ── */
  const cursor = document.createElement('div');
  cursor.id = 'cursor-glow';
  Object.assign(cursor.style, {
    position: 'fixed',
    width: '280px',
    height: '280px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(212,135,42,0.07) 0%, transparent 70%)',
    pointerEvents: 'none',
    zIndex: '9999',
    transform: 'translate(-50%, -50%)',
    transition: 'opacity 0.3s ease',
    opacity: '0',
  });
  document.body.appendChild(cursor);

  let cursorX = 0, cursorY = 0;
  let raf = null;

  document.addEventListener('mousemove', (e) => {
    cursorX = e.clientX;
    cursorY = e.clientY;
    cursor.style.opacity = '1';
    if (!raf) {
      raf = requestAnimationFrame(() => {
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        raf = null;
      });
    }
  });
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });

  /* ── 7. CTA link suave para âncora ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ── 8. Contador animado nas stat-cards ── */
  const statNums = document.querySelectorAll('.stat-card__num');
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const raw = el.textContent.replace(/\D/g, '');
        const end = parseInt(raw, 10);
        if (isNaN(end) || end === 0) return;
        const suffix = el.textContent.replace(/[0-9]/g, '');
        const duration = 1400;
        const start = performance.now();
        const animate = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(eased * end) + suffix;
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  statNums.forEach((el) => countObserver.observe(el));

  /* ── 9. Highlight de CTA ao rolar perto do final ── */
  const finalCta = document.getElementById('final-cta');
  if (finalCta) {
    const ctaObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            finalCta.style.transform = 'scale(1.02)';
            finalCta.style.transition = 'transform 0.4s ease';
            setTimeout(() => { finalCta.style.transform = ''; }, 600);
          }
        });
      },
      { threshold: 0.8 }
    );
    ctaObserver.observe(finalCta);
  }

})();
