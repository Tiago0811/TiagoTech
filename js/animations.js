/* ==========================================================================
   🎬 ADVANCED DYNAMIC TEXT EFFECTS & SCROLL REVEALS (ANIMATIONS.JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // Inject scroll reveal transition styles dynamically to keep modules isolated
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: opacity 0.3s ease-out, transform 0.3s ease-out;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }
    /* Simple cursor styling for typewriter */
    .typewriter-cursor::after {
      content: '|';
      margin-left: 2px;
      color: var(--accent-primary);
      animation: blink 0.8s steps(2) infinite;
    }
    @keyframes blink {
      0% { opacity: 1; }
      50% { opacity: 0; }
    }
  `;
  document.head.appendChild(style);

  // ==================== 💻 TITULAR HERO ESTABLE ====================
  // Titular H1 estático de alta legibilidad para evitar saltos de altura (CLS) o pantalla en blanco "|"
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;



  // ==================== 👁️ SCROLL REVEALS (INTERSECTION OBSERVER) ====================
  const revealElements = document.querySelectorAll(
    '.glass-card:not(.system-card), .news-card, .game-card, .setup-card, .hud-box, .console-mockup, .skill-pill'
  );

  if (!prefersReducedMotion) {
    const viewH = window.innerHeight || document.documentElement.clientHeight;
    const deferredTargets = [];

    revealElements.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Solo diferir elementos fuera del primer pantallazo para no retrasar el primer pintado (FCP/LCP)
      if (rect.top >= viewH * 0.95) {
        el.classList.add('reveal');
        deferredTargets.push(el);
      }
    });

    if (deferredTargets.length > 0) {
      const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); // Reveal only once for clean UX
          }
        });
      }, {
        threshold: 0.01,
        rootMargin: '140px 0px' // Pre-reveal 140px before entering screen for ultra-responsive feel
      });

      deferredTargets.forEach(el => revealObserver.observe(el));
    }
  }

  // ==================== ✨ 3D TILT & HOLOGRAPHIC GLARE ENGINE ====================
  function init3DTiltCards() {
    // Only run on devices supporting hover/mouse
    const isTouch = !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (isTouch) return;

    const tiltCards = document.querySelectorAll(
      '.game-card, .download-card, .news-card, .hud-box, .stat-card'
    );

    tiltCards.forEach(card => {
      card.classList.add('tilt-card');

      // Inject glare overlay if not present
      let glare = card.querySelector('.card-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'card-glare';
        card.appendChild(glare);
      }

      let bounds = null;
      let rafId = null;

      function onMouseEnter() {
        bounds = card.getBoundingClientRect();
        card.style.transition = 'transform 0.12s ease-out';
      }

      function onMouseMove(e) {
        if (!bounds) bounds = card.getBoundingClientRect();

        const mouseX = e.clientX - bounds.left;
        const mouseY = e.clientY - bounds.top;

        const xPct = (mouseX / bounds.width - 0.5) * 2;
        const yPct = (mouseY / bounds.height - 0.5) * 2;

        const maxRotate = 5;
        const rotX = (-yPct * maxRotate).toFixed(2);
        const rotY = (xPct * maxRotate).toFixed(2);

        if (rafId) cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(() => {
          card.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;
        });
      }

      function onMouseLeave() {
        if (rafId) cancelAnimationFrame(rafId);
        bounds = null;
        card.style.transition = 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      }

      card.addEventListener('mouseenter', onMouseEnter, { passive: true });
      card.addEventListener('mousemove', onMouseMove, { passive: true });
      card.addEventListener('mouseleave', onMouseLeave, { passive: true });
    });
  }

  // Initialize Tilt
  init3DTiltCards();

  // Re-run when switching identity theme so new cards get refreshed bounds
  const themeToggleEl = document.getElementById('theme-toggle');
  if (themeToggleEl) {
    themeToggleEl.addEventListener('click', () => {
      setTimeout(init3DTiltCards, 300);
    });
  }
});
