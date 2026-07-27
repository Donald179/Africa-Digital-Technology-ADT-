/* ===== ADT - Africa Digital Technology - Vanilla JS ===== */

document.addEventListener('DOMContentLoaded', () => {
  // ── Mobile nav toggle ──
  const toggle = document.querySelector('.nav-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileNav.classList.toggle('open');
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('open');
        mobileNav.classList.remove('open');
      });
    });
  }

  // ── Contact form ──
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-send');
      const originalText = btn.textContent;
      btn.textContent = '✓ Message envoyé !';
      btn.style.background = 'linear-gradient(90deg, #22c55e, #16a34a)';
      setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        form.reset();
      }, 2500);
    });
  }

  // ── Scroll-based header shadow ──
  const header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 30px rgba(0,0,0,.08)';
      } else {
        header.style.boxShadow = 'none';
      }
    }, { passive: true });
  }

  // ── Intersection Observer for fade-in animations ──
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window && animatedEls.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    animatedEls.forEach(el => observer.observe(el));
  }

  // ── Stat counter animation ──
  const statValues = document.querySelectorAll('.stat-card .value');
  if ('IntersectionObserver' in window && statValues.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    statValues.forEach(el => counterObserver.observe(el));
  }

  function animateCounter(el) {
    const text = el.dataset.value || el.textContent;
    const hasPlus = text.includes('+');
    const hasPercent = text.includes('%');
    const num = parseInt(text.replace(/[^0-9]/g, ''), 10);
    if (isNaN(num)) return;
    const duration = 1600;
    const start = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * num);
      el.textContent = (hasPlus ? '+' : '') + current.toLocaleString('fr-FR') + (hasPercent ? '%' : (hasPlus && !hasPercent ? '' : ''));
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
});

/* Add animation styles dynamically */
(function() {
  const style = document.createElement('style');
  style.textContent = `
    .animate-on-scroll {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity .7s ease, transform .7s ease;
    }
    .animate-on-scroll.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .animate-on-scroll:nth-child(2) { transition-delay: .1s }
    .animate-on-scroll:nth-child(3) { transition-delay: .2s }
    .animate-on-scroll:nth-child(4) { transition-delay: .3s }
  `;
  document.head.appendChild(style);
})();
