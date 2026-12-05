// BOWLING IFRANE - interactions principales
(() => {
  const header = document.querySelector('.header');
  const menuButton = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const backToTop = document.querySelector('.back-to-top');
  const year = document.querySelector('#year');

  year.textContent = new Date().getFullYear();

  // Ouvre et ferme le menu mobile avec gestion accessible.
  const closeMenu = () => {
    menuButton.classList.remove('active');
    navMenu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
    document.body.classList.remove('menu-open');
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuButton.classList.toggle('active', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
    document.body.classList.toggle('menu-open', isOpen);
  });

  navMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  });

  // Affiche l'en-tête condensé et le bouton de retour en haut.
  const handleScroll = () => {
    const scrolled = window.scrollY > 30;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('visible', window.scrollY > 550);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Révélation progressive des sections sans mouvement excessif.
  const revealItems = [...document.querySelectorAll('.reveal')].filter((item) => !item.closest('.hero'));
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('visible'));
  }

  // Lightbox accessible au clavier.
  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const lightboxClose = document.querySelector('.lightbox-close');
  let lastGalleryTrigger = null;

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
    if (lastGalleryTrigger) lastGalleryTrigger.focus();
  };

  document.querySelectorAll('.gallery-item').forEach((item) => {
    item.addEventListener('click', () => {
      lastGalleryTrigger = item;
      const sourceImage = item.querySelector('img');
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = sourceImage.alt;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('menu-open');
      lightboxClose.focus();
    });
  });
  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      else closeMenu();
    }
  });

  // Prépare WhatsApp dès que le numéro réel est renseigné dans ce fichier.
  const WHATSAPP_NUMBER = ''; // Exemple: 212600000000 sans espaces ni signes.
  const whatsappLink = document.querySelector('#whatsapp-link');
  if (/^\d{8,15}$/.test(WHATSAPP_NUMBER)) {
    const message = encodeURIComponent('Bonjour BOWLING IFRANE, je souhaite obtenir des informations.');
    whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
    whatsappLink.removeAttribute('aria-disabled');
  } else {
    whatsappLink.addEventListener('click', (event) => {
      event.preventDefault();
      whatsappLink.setAttribute('title', 'Numéro WhatsApp à compléter');
    });
  }

  // Validation locale du formulaire, sans envoyer de données vers un service fictif.
  const form = document.querySelector('#contact-form');
  const status = form.querySelector('.form-status');
  const setError = (input, message) => {
    const error = input.closest('label').querySelector('.error');
    error.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = form.elements.name;
    const phone = form.elements.phone;
    const message = form.elements.message;
    let valid = true;

    setError(name, name.value.trim().length < 2 ? 'Veuillez saisir votre nom.' : '');
    if (name.value.trim().length < 2) valid = false;

    const phonePattern = /^[+0-9 ()-]{8,20}$/;
    setError(phone, !phonePattern.test(phone.value.trim()) ? 'Veuillez saisir un numéro valide.' : '');
    if (!phonePattern.test(phone.value.trim())) valid = false;

    setError(message, message.value.trim().length < 10 ? 'Votre message doit contenir au moins 10 caractères.' : '');
    if (message.value.trim().length < 10) valid = false;

    if (!valid) {
      status.textContent = 'Veuillez vérifier les champs indiqués.';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }

    status.textContent = 'Merci pour votre message. Ce formulaire devra être relié à un service de réception.';
    form.reset();
  });
})();