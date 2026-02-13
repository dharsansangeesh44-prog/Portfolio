// script.js — Dharsan Sangeesh Portfolio

document.addEventListener('DOMContentLoaded', () => {

  // ── HAMBURGER MENU ──
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // ── NAV ACTIVE HIGHLIGHT ──
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.style.color = '';
      if (link.getAttribute('href') === `#${current}`) {
        link.style.color = '#f5d800';
      }
    });
  });

  // ── SCROLL REVEAL ──
  const revealEls = document.querySelectorAll(
    '.about-glass, .skill-card, .timeline-item, .lang-item, .contact-inner, .deco-block'
  );
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, entry.target.dataset.index ? entry.target.dataset.index * 80 : 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  // ── CIRCULAR LANGUAGE INDICATORS ──
  const langCircles = document.querySelectorAll('.lang-circle');
  const circleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const percent = parseFloat(el.dataset.percent) || 80;
        const circumference = 314; // 2 * π * 50
        const offset = circumference - (percent / 100) * circumference;
        const progressEl = el.querySelector('.progress');
        if (progressEl) {
          el.classList.add('animated');
          progressEl.style.setProperty('--offset', offset);
        }
        circleObserver.unobserve(el);
      }
    });
  }, { threshold: 0.3 });

  langCircles.forEach(circle => circleObserver.observe(circle));

  // ── SKILL CARDS STAGGER ──
  const skillCards = document.querySelectorAll('.skill-card');
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.dataset.index || 0);
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, idx * 100);
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(24px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    skillObserver.observe(card);
  });

  // ── CURSOR BLOB (desktop) ──
  if (window.innerWidth > 768) {
    const blob = document.createElement('div');
    blob.style.cssText = `
      position: fixed; width: 18px; height: 18px;
      border-radius: 50%; pointer-events: none;
      background: #e30613; mix-blend-mode: multiply;
      transform: translate(-50%, -50%);
      transition: transform 0.1s, width 0.2s, height 0.2s, opacity 0.2s;
      z-index: 9999; opacity: 0.7;
    `;
    document.body.appendChild(blob);
    document.addEventListener('mousemove', e => {
      blob.style.left = e.clientX + 'px';
      blob.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .skill-card').forEach(el => {
      el.addEventListener('mouseenter', () => {
        blob.style.width = '40px';
        blob.style.height = '40px';
        blob.style.opacity = '0.35';
      });
      el.addEventListener('mouseleave', () => {
        blob.style.width = '18px';
        blob.style.height = '18px';
        blob.style.opacity = '0.7';
      });
    });
  }

  // ── HERO NAME GLITCH ON HOVER ──
  const heroName = document.querySelector('.hero-name');
  if (heroName) {
    heroName.addEventListener('mouseenter', () => {
      heroName.style.transition = 'letter-spacing 0.3s ease';
      heroName.style.letterSpacing = '0.06em';
    });
    heroName.addEventListener('mouseleave', () => {
      heroName.style.letterSpacing = '0.02em';
    });
  }

  // ── SMOOTH SECTION TRANSITIONS ──
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});
