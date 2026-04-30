(() => {
  'use strict';

  // Scroll-triggered reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Contact form → mailto handoff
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
        if (hint) hint.textContent = 'Lütfen tüm alanları doldurun.';
        return;
      }

      const subject = `RDT İletişim — ${name}`;
      const body = `İsim: ${name}\nE-posta: ${email}\n\nMesaj:\n${message}`;
      const href = `mailto:rdt.tech.tr@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      if (hint) hint.textContent = 'Mesajınız e-posta uygulamanızda hazırlandı, açın ve gönderin.';
      window.location.href = href;
    });
  }
})();
