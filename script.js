document.addEventListener('DOMContentLoaded', () => {

  function setDevice() {
    const w = window.innerWidth;
    let device = 'desktop';
    if (w < 480) device = 'phone';
    else if (w < 768) device = 'phone-lg';
    else if (w < 1024) device = 'tablet';
    else if (w < 1440) device = 'laptop';
    else if (w < 1920) device = 'desktop';
    else device = 'tv';
    document.documentElement.dataset.device = device;
  }

  setDevice();
  window.addEventListener('resize', setDevice);
  window.addEventListener('orientationchange', setDevice);

  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  }, { passive: true });

  const mobMenu = document.getElementById('mobMenu');
  const burger = document.getElementById('burger');

  burger.addEventListener('click', () => {
    mobMenu.classList.toggle('open');
  });

  window.closeMob = () => mobMenu.classList.remove('open');

  document.querySelectorAll('.mob-menu a, .desk-nav a').forEach(link => {
    link.addEventListener('click', () => mobMenu.classList.remove('open'));
  });

  const navLinks = document.querySelectorAll('.desk-nav a');
  const sections = [];

  navLinks.forEach(link => {
    const id = link.getAttribute('href');
    if (id && id.startsWith('#')) {
      const sec = document.querySelector(id);
      if (sec) sections.push({ link, sec });
    }
  });

  function updateNav() {
    const pos = window.scrollY + header.offsetHeight + 40;
    let current = null;
    sections.forEach(item => {
      if (item.sec.offsetTop <= pos) current = item;
    });
    navLinks.forEach(l => l.classList.remove('active'));
    if (current) current.link.classList.add('active');
  }

  window.addEventListener('scroll', updateNav, { passive: true });
  updateNav();

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');

  const gallery = [];
  document.querySelectorAll('.img-frame').forEach(frame => {
    const img = frame.querySelector('img');
    if (!img) return;
    gallery.push({ src: img.src, alt: img.alt || '' });
  });

  let galleryIndex = 0;

  function showLightbox(index) {
    if (!gallery.length) return;
    galleryIndex = (index + gallery.length) % gallery.length;
    const item = gallery[galleryIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.alt;
    lightbox.classList.add('open');
    document.body.classList.add('lb-open');
  }

  function openLightbox(src, alt) {
    const idx = gallery.findIndex(item => item.src === src);
    showLightbox(idx >= 0 ? idx : 0);
  }

  function closeLightbox() {
    lightbox.classList.remove('open');
    document.body.classList.remove('lb-open');
    lightboxImg.src = '';
    lightboxCaption.textContent = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', e => { e.stopPropagation(); showLightbox(galleryIndex - 1); });
  lightboxNext.addEventListener('click', e => { e.stopPropagation(); showLightbox(galleryIndex + 1); });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (!lightbox.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightbox(galleryIndex - 1);
    if (e.key === 'ArrowRight') showLightbox(galleryIndex + 1);
  });

  document.querySelectorAll('.img-frame').forEach(frame => {
    frame.addEventListener('click', () => {
      const img = frame.querySelector('img');
      if (!img) return;
      openLightbox(img.src, img.alt);
    });
  });

  window.submitForm = function () {
    const fname   = document.getElementById('fname');
    const lname   = document.getElementById('lname');
    const email   = document.getElementById('email');
    const service = document.getElementById('service');
    const phone   = document.getElementById('phone');
    const message = document.getElementById('message');
    const btn     = document.getElementById('submitBtn');

    let ok = true;
    [fname, lname, email, service].forEach(el => {
      const empty = !el.value.trim();
      el.style.borderColor = empty ? 'var(--red)' : '';
      if (empty) ok = false;
    });
    if (!ok) return;

    btn.disabled = true;
    btn.textContent = 'E-Mail wird geöffnet …';

    const subject = encodeURIComponent('Anfrage: ' + service.value);
    const body = encodeURIComponent(
      'Vorname: ' + fname.value.trim() + '\n' +
      'Nachname: ' + lname.value.trim() + '\n' +
      'E-Mail: ' + email.value.trim() + '\n' +
      'Telefon: ' + (phone.value.trim() || '-') + '\n' +
      'Leistung: ' + service.value + '\n\n' +
      (message.value.trim() || 'Keine Nachricht')
    );

    window.location.href = 'mailto:conquest-industrie@outlook.de?subject=' + subject + '&body=' + body;

    setTimeout(() => {
      document.querySelectorAll('#contactForm .fg, #contactForm .form-row, #contactForm h3, #contactForm .form-btn')
        .forEach(el => el.style.display = 'none');
      document.getElementById('formSuccess').style.display = 'block';
    }, 500);
  };

});
