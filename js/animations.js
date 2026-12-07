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

  // ==================== 💻 INTERACTIVE TYPEWRITER EFFECT (TECH MODE) ====================
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const techTitleEl = document.getElementById('tech-typed-title');
  const techPhrases = [
    "Sistemas Web Hechos a tu Medida",
    "Soluciones para tu Local Comercial",
    "Controla tu Inventario y Ventas",
    "Sistemas Web 100% Personalizados"
  ];
  
  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typewriterActive = true;
  let typingSpeed = 100;

  function runTypewriter() {
    if (!techTitleEl || !typewriterActive) return;

    const currentPhrase = techPhrases[phraseIdx];
    
    if (isDeleting) {
      // Deleting character
      techTitleEl.textContent = currentPhrase.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // Deletes faster
    } else {
      // Writing character
      techTitleEl.textContent = currentPhrase.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 120; // Natural typing delay
    }

    // Append cursor class
    techTitleEl.classList.add('typewriter-cursor');

    // Transitions
    if (!isDeleting && charIdx === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000; // Pause at full phrase
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % techPhrases.length;
      typingSpeed = 500; // Pause before typing next phrase
    }

    setTimeout(runTypewriter, typingSpeed);
  }

  // Initialise typewriter (omit continuous loop if user prefers reduced motion)
  if (!prefersReducedMotion) {
    runTypewriter();
  }

  // Pausar efecto máquina de escribir si la pestaña está oculta
  document.addEventListener('visibilitychange', () => {
    typewriterActive = !document.hidden && !prefersReducedMotion;
    if (typewriterActive && techTitleEl) {
      runTypewriter();
    }
  });



  // ==================== 👁️ SCROLL REVEALS (INTERSECTION OBSERVER) ====================
  const revealElements = document.querySelectorAll(
    '.glass-card, .system-card, .news-card, .game-card, .setup-card, .hud-box, .console-mockup, .skill-pill'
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
