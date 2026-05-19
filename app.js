// ===== NAV SCROLL =====
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== GALLERY =====
const IMAGES = Array.from({ length: 29 }, (_, i) =>
  `public/images/img${String(i + 1).padStart(2, '0')}.jpg`
);

const BATCH = 9; // show 9 initially, load 9 more on click
let shown = 0;

const grid = document.getElementById('galleryGrid');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const moreWrap = document.getElementById('galleryMore');

function renderBatch() {
  const next = Math.min(shown + BATCH, IMAGES.length);
  // Make every 7th item tall for visual variety
  for (let i = shown; i < next; i++) {
    const item = document.createElement('div');
    item.className = 'gallery-item' + (i % 7 === 0 && i !== 0 ? ' tall' : '');
    item.dataset.index = i;
    const img = document.createElement('img');
    img.src = IMAGES[i];
    img.alt = `Young Green Kenya conservation photo ${i + 1}`;
    img.loading = 'lazy';
    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(i));
    grid.appendChild(item);
  }
  shown = next;
  if (shown >= IMAGES.length) moreWrap.style.display = 'none';
}

loadMoreBtn.addEventListener('click', renderBatch);
renderBatch(); // initial render

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lbImg');
const lbCounter = document.getElementById('lbCounter');
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightbox() {
  lbImg.src = IMAGES[currentIndex];
  lbImg.alt = `Young Green Kenya photo ${currentIndex + 1}`;
  lbCounter.textContent = `${currentIndex + 1} / ${IMAGES.length}`;
}

document.getElementById('lbClose').addEventListener('click', closeLightbox);

document.getElementById('lbPrev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
  updateLightbox();
});

document.getElementById('lbNext').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % IMAGES.length;
  updateLightbox();
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', e => {
  if (!lightbox.classList.contains('open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + IMAGES.length) % IMAGES.length;
    updateLightbox();
  }
  if (e.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % IMAGES.length;
    updateLightbox();
  }
});

// ===== CONTACT FORM =====
document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  success.classList.add('show');
  e.target.reset();
  setTimeout(() => success.classList.remove('show'), 5000);
});

// ===== SCROLL REVEAL (lightweight) =====
const observerOpts = { threshold: 0.12, rootMargin: '0px 0px -40px 0px' };
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, observerOpts);

document.querySelectorAll('.pillar, .about-grid, .contact-grid').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
  observer.observe(el);
});
