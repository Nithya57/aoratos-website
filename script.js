// ---------------------------------------------------------------
// AORATOS TECH SOLUTIONS — shared behaviour
// ---------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {

  /* mobile nav toggle */
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('open');
      toggle.classList.toggle('active');
    });
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => links.classList.remove('open'));
    });
  }

  /* footer year */
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  /* draw pulse-line SVGs (signature motif) wherever a .js-pulse container exists */
  document.querySelectorAll('.js-pulse').forEach(container => {
    const w = container.dataset.w || 1200;
    const h = container.dataset.h || 46;
    const mid = h / 2;
    const path = `M0,${mid} L${w*0.18},${mid} L${w*0.24},${mid-12} L${w*0.30},${mid+16} L${w*0.34},${mid} L${w*0.52},${mid} L${w*0.57},${mid-10} L${w*0.61},${mid+12} L${w*0.65},${mid} L${w},${mid}`;
    container.innerHTML = `<svg class="pulse-divider" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><path class="flow" d="${path}"/></svg>`;
  });

  /* reveal-on-scroll */
  const revealEls = document.querySelectorAll('.reveal-on-scroll');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('reveal'));
  }

  /* contact form -> opens the user's mail app with a prefilled message */
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value;
      const message = form.message.value.trim();
      const status = document.getElementById('form-status');

      if (!name || !email || !message) {
        status.textContent = 'Please fill in your name, email and message.';
        return;
      }

      const subject = encodeURIComponent(`Website enquiry — ${service || 'General'} — ${name}`);
      const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Phone: ${phone || '-'}
Interested in: ${service || 'Not specified'}

Message:
${message}`
      );

      window.location.href = `mailto:aoratostechsolutions@gmail.com?subject=${subject}&body=${body}`;
      status.textContent = 'Opening your email app with this message pre-filled — hit send to reach us.';
      form.reset();
    });
  }

});
