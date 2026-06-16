/* ==========================================================================
   AHUJA INFRACORE — animations.js
   ========================================================================== */

window.AhujaApp = window.AhujaApp || {};

window.AhujaApp.initAnimations = () => {
  'use strict';

  /* ---------- REVEAL TRANSITIONS ON SCROLL ---------- */
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-zoom');
  
  if (revealElements.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Check for staggered animation index
          const delayIndex = entry.target.style.getPropertyValue('--i') || 0;
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, parseFloat(delayIndex) * 100);
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if IntersectionObserver isn't supported
    revealElements.forEach(el => el.classList.add('visible'));
  }

  /* ---------- NUMERICAL STAT COUNTER ANIMATION ---------- */
  const statsElements = document.querySelectorAll('.stat-item');

  const animateCounter = (el) => {
    const numberEl = el.querySelector('.stat-number');
    if (!numberEl) return;

    const targetVal = parseInt(el.dataset.target, 10) || 0;
    const suffix = el.dataset.suffix || '';
    const duration = 2000; // 2 seconds
    const startVal = 0;
    const startTime = performance.now();

    el.classList.add('stat-counter-active');

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function: Ease Out Cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(easeProgress * targetVal);

      numberEl.textContent = currentVal + suffix;

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        numberEl.textContent = targetVal + suffix;
        el.classList.remove('stat-counter-active');
      }
    };

    requestAnimationFrame(tick);
  };

  if (statsElements.length && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.5
    });

    statsElements.forEach(stat => statsObserver.observe(stat));
  } else {
    // Fallback
    statsElements.forEach(stat => {
      const numberEl = stat.querySelector('.stat-number');
      if (numberEl) {
        numberEl.textContent = (stat.dataset.target || '0') + (stat.dataset.suffix || '');
      }
    });
  }

  /* ---------- PARALLAX SCROLL COMPONENT ---------- */
  const parallaxBg = document.querySelector('.parallax-bg');
  
  if (parallaxBg) {
    window.addEventListener('scroll', () => {
      const scrollPosition = window.scrollY;
      // move background image at 1/10th speed of scroll
      parallaxBg.style.transform = `translate3d(0, ${scrollPosition * 0.1}px, 0)`;
    }, { passive: true });
  }

  // Parallax Hero Grid movement
  const heroGrid = document.querySelector('.hero__grid');
  if (heroGrid) {
    window.addEventListener('scroll', () => {
      const scrolled = window.scrollY;
      heroGrid.style.transform = `translate3d(${-scrolled * 0.03}px, ${-scrolled * 0.07}px, 0)`;
    }, { passive: true });
  }
};
