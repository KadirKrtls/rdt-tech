(() => {
  'use strict';

  // ===== Scroll-triggered reveal with stagger =====
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ===== Navbar scroll state =====
  const nav = document.querySelector('.nav');
  if (nav) {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          nav.classList.toggle('nav--scrolled', window.scrollY > 60);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ===== Active nav link highlight =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  if (sections.length && navLinks.length) {
    const sectionIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.style.opacity = link.getAttribute('href') === '#' + id ? '1' : '';
            link.style.color = link.getAttribute('href') === '#' + id ? 'var(--c-accent)' : '';
          });
        }
      });
    }, { threshold: 0.3, rootMargin: '-80px 0px -40% 0px' });
    sections.forEach((s) => sectionIO.observe(s));
  }

  // ===== Smooth scroll for anchor links =====
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== Contact form → mailto handoff =====
  const form = document.getElementById('contact-form');
  const hint = document.getElementById('form-hint');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();

      if (!name || !email || !message) {
        if (hint) {
          hint.textContent = 'Lütfen tüm alanları doldurun.';
          hint.style.color = '#e74c3c';
        }
        return;
      }

      const subject = `RDT İletişim — ${name}`;
      const body = `İsim: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`;
      const href = `mailto:rdt.tech.tr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (hint) {
        hint.textContent = 'Mesajınız e-posta uygulamanızda hazırlandı, açın ve gönderin.';
        hint.style.color = 'var(--c-accent)';
      }
      window.location.href = href;
    });
  }
})();
