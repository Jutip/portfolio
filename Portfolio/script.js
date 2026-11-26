const portraitCard = document.querySelector('#portrait-card');
const portraitArea = document.querySelector('#portrait-area');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Holographic portrait tilt: pointer position controls both the 3D angle and the light sheen.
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

// Theme toggle with local persistence.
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

// Mobile navigation.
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

// Scroll reveal, with a graceful fallback for browsers without IntersectionObserver.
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

// Keep the active nav item in sync with the visible section.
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

// Project detail windows. Replace these examples with the actual project information later.
const projectDetails = [
  { category: '01 / WEB DEVELOPMENT', title: 'Car Care Guide', description: 'A comprehensive guide to maintaining your vehicle. This is a beginner-friendly resource for new drivers.', role: 'UI/UX Designer', tools: 'HTML, CSS, JavaScript, Next.js, .json, sql' },
  { category: '02 / PROGRAMMING', title: 'A Valentine Project', description: 'This is what I have in mind about a Valentine\'s Day project. Although a bit childish but i sent it to my friends and family.', role: 'Frontend Developer', tools: 'HTML, CSS, JavaScript' },
  { category: '03 / SCHOOL PROJECT', title: 'Tara Kaon', description: 'This android application is designed to help users know what to do with specific recipes especially for Philippine cuisine and can put their favorite dishes in a list.', role: 'Android Developer', tools: 'Android Studio, Kotlin Java' },
];
const modal = document.querySelector('#project-modal');
const modalTitle = document.querySelector('#modal-title');
const modalCategory = document.querySelector('#modal-category');
const modalDescription = document.querySelector('#modal-description');
const modalImage = document.querySelector('#modal-image');
const modalDetails = document.querySelectorAll('.modal-detail-grid strong');
let lastFocusedElement = null;
function openProject(index) {
  const project = projectDetails[index];
  if (!project || !modal) return;
  lastFocusedElement = document.activeElement;
  modalTitle.textContent = project.title;
  modalCategory.textContent = project.category;
  modalDescription.textContent = project.description;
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

// Contact details dialog.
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

// Lightweight custom cursor on fine pointers only; it never replaces the native click target.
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

// Update image placeholders reliably, including images already cached or loaded
// before this script attaches its event listeners.
function watchImage(image, container) {
  if (!image || !container) return;

  const markLoaded = () => container.classList.remove('is-empty');
  const markMissing = () => container.classList.add('is-empty');

  image.addEventListener('load', markLoaded);
  image.addEventListener('error', markMissing);

  // `complete` is true for both successful and failed image requests.
  // `naturalWidth` distinguishes a successfully loaded image from a broken path.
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

// Keep certificate thumbnails tidy and show a helpful fallback if a file is missing.
document.querySelectorAll('.certificate-thumb img').forEach((image) => {
  watchImage(image, image.closest('.certificate-thumb'));
});

// Certificate preview: click a certificate thumbnail to view it at a larger size.
const certificateModal = document.querySelector('#certificate-modal');
const certificateModalImage = document.querySelector('#certificate-modal-image');
let lastCertificateFocus = null;
function closeCertificatePreview() {
  if (!certificateModal) return;
  certificateModal.classList.remove('is-open');
  certificateModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
  lastCertificateFocus?.focus();
}
document.querySelectorAll('[data-certificate]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!certificateModal || !certificateModalImage) return;
    lastCertificateFocus = button;
    const thumbnailImage = button.querySelector('img');
    const imagePath = thumbnailImage?.getAttribute('src');
    if (!imagePath) return;
    const title = button.dataset.certificateTitle || 'Certificate preview';
    const titleElement = document.querySelector('#certificate-modal-title');
    if (titleElement) titleElement.textContent = title;
    certificateModalImage.src = imagePath;
    certificateModalImage.alt = title;
    certificateModal.classList.add('is-open');
    certificateModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    certificateModal.querySelector('.certificate-modal__close')?.focus();
  });
});
certificateModal?.querySelectorAll('[data-close-certificate]').forEach((button) => button.addEventListener('click', closeCertificatePreview));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && certificateModal?.classList.contains('is-open')) closeCertificatePreview();
});

document.querySelector('#year').textContent = new Date().getFullYear();

// Interactive technology chips: highlight the selected item and show a short prompt.
const techDescriptions = {
  'HTML': 'Used to structure web pages and organize content.',
  'CSS': 'Used to style layouts, colors, responsive pages, and animations.',
  'JavaScript': 'Used to add interaction and dynamic behavior to websites.',
  'React': 'A library for building component-based user interfaces.',
  'Next.js': 'A React framework for building full-stack web applications.',
  'Tailwind CSS': 'A utility-first CSS framework for styling interfaces.',
  'Java': 'A programming language used in application development.',
  'Node.js': 'A JavaScript runtime for server-side development.',
  'Firebase': 'A platform offering backend services such as authentication and databases.',
  'MySQL': 'A relational database system for storing and querying data.',
  'Android Studio': 'The development environment for building Android applications.',
  'GitHub': 'A platform for hosting code and collaborating with Git.',
  'XAMPP': 'A local development environment commonly used for PHP and MySQL projects.'
};
const techButtons = document.querySelectorAll('.tech-chip');
const techSelected = document.querySelector('#tech-selected');
const techDescription = document.querySelector('#tech-description');
techButtons.forEach((button) => button.addEventListener('click', () => {
  techButtons.forEach((item) => item.classList.toggle('is-selected', item === button));
  const name = button.dataset.tech;
  if (techSelected) techSelected.textContent = name;
  if (techDescription) techDescription.textContent = techDescriptions[name] || 'Add a short note about how you have used this technology.';
}));
