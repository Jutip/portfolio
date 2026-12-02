const portraitCard = document.querySelector('#portrait-card');
const portraitArea = document.querySelector('#portrait-area');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (portraitCard && window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
  const resetCard = () => {
    portraitCard.classList.remove('is-active');
    portraitCard.style.transform = 'perspective(1100px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
    portraitCard.style.setProperty('--pointer-x', '50%');
    portraitCard.style.setProperty('--pointer-y', '50%');
    portraitCard.style.setProperty('--glare-shift', '-20%');
  };

  portraitCard.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const rect = portraitCard.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 17;
    const rotateX = (0.5 - y) * 14;
    const lift = -5;

    portraitCard.classList.add('is-active');
    portraitCard.style.transform = `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translate3d(0, ${lift}px, 16px)`;
    portraitCard.style.setProperty('--pointer-x', `${x * 100}%`);
    portraitCard.style.setProperty('--pointer-y', `${y * 100}%`);
    portraitCard.style.setProperty('--glare-shift', `${(x - 0.5) * 48 - 20}%`);
  });
  portraitCard.addEventListener('pointerleave', resetCard);
  portraitCard.addEventListener('pointercancel', resetCard);
}

const themeToggle = document.querySelector('.theme-toggle');
const storedTheme = localStorage.getItem('portfolio-theme');
if (storedTheme === 'dark') document.body.classList.add('dark-theme');
function updateThemeLabel() {
  const isDark = document.body.classList.contains('dark-theme');
  themeToggle?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}
updateThemeLabel();
themeToggle?.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  localStorage.setItem('portfolio-theme', document.body.classList.contains('dark-theme') ? 'dark' : 'light');
  updateThemeLabel();
});

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
menuToggle?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
mainNav?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('is-open');
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
}));

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !reduceMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });
  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach((section) => sectionObserver.observe(section));
}

const projectDetails = [
  { category: '01 / WEB DEVELOPMENT', title: 'Car Care Guide', description: 'A comprehensive guide to maintaining your vehicle. This is a beginner-friendly resource for new drivers.', role: 'UI/UX Designer', tools: 'HTML, CSS, JavaScript, Next.js, .json, sql', link: 'https://github.com/Akihiiro1/Car-website.git' },
  { category: '02 / SIMPLE PROJECT', title: 'A Valentine Project', description: 'This is what I have in mind about a Valentine\'s Day project. Although a bit childish but i sent it to my friends and family.', role: 'Frontend Developer', tools: 'HTML, CSS, JavaScript', link: 'https://jutip.github.io/Valentino/' },
  { category: '03 / BIRTHDAY CARD', title: 'Birthday Card', description: 'A small dedication for my eldest sister, with the joke of her being 30 instead of her real age.', role: 'Frontend Developer', tools: 'HTML, CSS, JavaScript', link: 'https://jutip.github.io/Birthday-card/' },
  { category: '04 / SCHOOL PROJECT', title: 'Tara Kaon', description: 'This android application is designed to help users know what to do with specific recipes especially for Philippine cuisine and can put their favorite dishes in a list.', role: 'Android Developer', tools: 'Android Studio, Kotlin Java', link: 'https://github.com/Jutip/IPT_FINAL_PROJECT.git' },
];
const modal = document.querySelector('#project-modal');
const modalTitle = document.querySelector('#modal-title');
const modalCategory = document.querySelector('#modal-category');
const modalDescription = document.querySelector('#modal-description');
const modalImage = document.querySelector('#modal-image');
const modalDetails = document.querySelectorAll('.modal-detail-grid strong');
const modalLink = document.querySelector('#modal-link');
let lastFocusedElement = null;
function openProject(index) {
  const project = projectDetails[index];
  if (!project || !modal) return;
  lastFocusedElement = document.activeElement;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalDescription.textContent = project.description;
  modalLink.href = project.link;
  modalLink.rel = 'noopener noreferrer';
  modalLink.textContent = project.link;
  if (modalImage) {
    const cardImage = document.querySelector(`.project-card[data-project="${index}"] .project-art--image img`);
    const imagePath = cardImage?.getAttribute('src');
    modalImage.hidden = !imagePath;
    modalImage.alt = `Preview image for ${project.title}`;
    modalImage.onerror = () => { modalImage.hidden = true; };
    if (imagePath) modalImage.src = imagePath;
  }
  modalDetails[0].textContent = project.role;
  modalDetails[1].textContent = project.tools;
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close')?.focus();
}
function closeProject() {
  if (!modal) return;
  modal.classList.remove('is-open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastFocusedElement?.focus();
}
document.querySelectorAll('.project-card').forEach((card) => card.addEventListener('click', () => openProject(Number(card.dataset.project))));
modal?.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', closeProject));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && modal?.classList.contains('is-open')) closeProject();
});

const contactTrigger = document.querySelector('#contact-trigger');
const contactModal = document.querySelector('#contact-modal');
let lastContactFocus = null;
function openContactModal() {
  if (!contactModal) return;
  lastContactFocus = document.activeElement;
  contactModal.classList.add('is-open');
  contactModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  contactModal.querySelector('.modal-close')?.focus();
}
function closeContactModal() {
  if (!contactModal) return;
  contactModal.classList.remove('is-open');
  contactModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastContactFocus?.focus();
}
contactTrigger?.addEventListener('click', openContactModal);
contactModal?.querySelectorAll('[data-close-contact]').forEach((button) => button.addEventListener('click', closeContactModal));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && contactModal?.classList.contains('is-open')) closeContactModal();
});

const customCursor = document.querySelector('.custom-cursor');
if (customCursor && window.matchMedia('(pointer: fine)').matches && !reduceMotion) {
  window.addEventListener('pointermove', (event) => {
    customCursor.style.left = `${event.clientX}px`;
    customCursor.style.top = `${event.clientY}px`;
    customCursor.classList.add('is-visible');
    customCursor.classList.toggle('is-link', Boolean(event.target.closest('a, button')));
  });
  document.addEventListener('pointerleave', () => customCursor.classList.remove('is-visible'));
}

function watchImage(image, container) {
  if (!image || !container) return;

  const markLoaded = () => container.classList.remove('is-empty');
  const markMissing = () => container.classList.add('is-empty');

  image.addEventListener('load', markLoaded);
  image.addEventListener('error', markMissing);

  if (image.complete) {
    if (image.naturalWidth > 0) markLoaded();
    else markMissing();
  }
}

document.querySelectorAll('.project-art--image img').forEach((image) => {
  watchImage(image, image.closest('.project-art--image'));
});
document.querySelectorAll('.trip-photo img').forEach((image) => {
  watchImage(image, image.closest('.trip-photo'));
});

document.querySelectorAll('.certificate-thumb img').forEach((image) => {
  watchImage(image, image.closest('.certificate-thumb'));
});

const certificateModal = document.querySelector('#certificate-modal');
const certificateModalImage = document.querySelector('#certificate-modal-image');
const certificateModalTitle = document.querySelector('#certificate-modal-title');
let lastCertificateFocus = null;
function openCertificatePreview(imagePath, title, trigger) {
  if (!certificateModal || !certificateModalImage || !imagePath) return;
  lastCertificateFocus = trigger || document.activeElement;
  if (certificateModalTitle) certificateModalTitle.textContent = title || 'Image preview';
  certificateModalImage.src = imagePath;
  certificateModalImage.alt = title || 'Expanded image preview';
  certificateModal.classList.add('is-open');
  certificateModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  certificateModal.querySelector('.certificate-modal__close')?.focus();
}
function closeCertificatePreview() {
  if (!certificateModal) return;
  certificateModal.classList.remove('is-open');
  certificateModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastCertificateFocus?.focus();
}
document.querySelectorAll('[data-certificate]').forEach((button) => {
  button.addEventListener('click', () => {
    const thumbnailImage = button.querySelector('img');
    const imagePath = thumbnailImage?.getAttribute('src');
    const title = button.dataset.certificateTitle || 'Certificate preview';
    openCertificatePreview(imagePath, title, button);
  });
});

const tripHoverPreview = document.createElement('div');
tripHoverPreview.className = 'trip-hover-preview';
tripHoverPreview.setAttribute('aria-hidden', 'true');
tripHoverPreview.innerHTML = `
  <div class="trip-hover-preview__panel">
    <img class="trip-hover-preview__image" alt="" />
    <p class="trip-hover-preview__caption"></p>
  </div>
`;
document.body.appendChild(tripHoverPreview);
const tripHoverPreviewImage = tripHoverPreview.querySelector('.trip-hover-preview__image');
const tripHoverPreviewCaption = tripHoverPreview.querySelector('.trip-hover-preview__caption');
const hasHoverPointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
let activeTripHoverPhoto = null;

function showTripHoverPreview(photo) {
  if (!photo) return;
  const image = photo.querySelector('img');
  if (!image) return;

  activeTripHoverPhoto = photo;
  photo.dataset.hoverPreview = 'true';

  // If a lazy-loaded image is still downloading, only show it if the pointer
  // is still over this same photo when the image finishes loading.
  if (!image.complete) {
    image.addEventListener('load', () => {
      if (activeTripHoverPhoto === photo && photo.dataset.hoverPreview === 'true') {
        showTripHoverPreview(photo);
      }
    }, { once: true });
    image.addEventListener('error', () => hideTripHoverPreview(photo), { once: true });
    return;
  }

  if (image.naturalWidth === 0) {
    hideTripHoverPreview(photo);
    return;
  }

  const caption = photo.querySelector('figcaption')?.textContent?.trim() || image.alt || 'Educational trip photo';
  tripHoverPreviewImage.src = image.currentSrc || image.src;
  tripHoverPreviewImage.alt = image.alt || caption;
  tripHoverPreviewCaption.textContent = caption;
  tripHoverPreview.classList.add('is-open');
  tripHoverPreview.setAttribute('aria-hidden', 'false');
}

function hideTripHoverPreview(photo = null) {
  if (photo && activeTripHoverPhoto && photo !== activeTripHoverPhoto) {
    delete photo.dataset.hoverPreview;
    return;
  }

  if (photo) delete photo.dataset.hoverPreview;
  if (activeTripHoverPhoto) delete activeTripHoverPhoto.dataset.hoverPreview;
  activeTripHoverPhoto = null;
  tripHoverPreview.classList.remove('is-open');
  tripHoverPreview.setAttribute('aria-hidden', 'true');
}

if (hasHoverPointer) {
  document.addEventListener('pointermove', (event) => {
    if (!activeTripHoverPhoto || event.pointerType === 'touch') return;
    const elementUnderPointer = document.elementFromPoint(event.clientX, event.clientY);
    if (!elementUnderPointer || !activeTripHoverPhoto.contains(elementUnderPointer)) {
      hideTripHoverPreview(activeTripHoverPhoto);
    }
  }, { passive: true });

  document.documentElement.addEventListener('pointerleave', () => hideTripHoverPreview());
  window.addEventListener('blur', () => hideTripHoverPreview());
}

document.querySelectorAll('.trip-photo').forEach((photo) => {
  const image = photo.querySelector('img');
  if (!image) return;

  if (!photo.closest('[aria-hidden="true"]')) {
    photo.tabIndex = 0;
    photo.setAttribute('role', 'button');
    photo.setAttribute('aria-label', `Preview ${image.alt || 'educational trip photo'}`);
  }

  if (hasHoverPointer && !reduceMotion) {
    photo.addEventListener('pointerenter', (event) => {
      if (event.pointerType === 'touch') return;
      showTripHoverPreview(photo);
    });
    photo.addEventListener('pointerleave', () => hideTripHoverPreview(photo));
  }

  photo.addEventListener('focus', () => showTripHoverPreview(photo));
  photo.addEventListener('blur', () => hideTripHoverPreview(photo));
  photo.addEventListener('click', () => {
    const caption = photo.querySelector('figcaption')?.textContent?.trim() || image.alt || 'Educational trip photo';
    const imagePath = image.getAttribute('src');
    hideTripHoverPreview(photo);
    openCertificatePreview(imagePath, caption, photo);
  });
  photo.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      photo.click();
    }
  });
});

certificateModal?.querySelectorAll('[data-close-certificate]').forEach((button) => button.addEventListener('click', closeCertificatePreview));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certificateModal?.classList.contains('is-open')) closeCertificatePreview();
  if (event.key === 'Escape') hideTripHoverPreview();
});

document.querySelector('#year').textContent = new Date().getFullYear();