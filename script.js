// Hide loader when page is ready
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (loader) loader.classList.add('hidden');
});

// Toggle engagement gallery
function toggleGallery(id, btn) {
  const gallery = document.getElementById(id);
  gallery.classList.toggle('open');
  if (btn) btn.textContent = gallery.classList.contains('open') ? '− View Less' : '+ View More';
}

// Open cover image in lightbox and expand gallery
function openCover(src, alt, galleryId) {
  openLightbox(src, alt);
  if (galleryId) {
    const gallery = document.getElementById(galleryId);
    const btn = gallery && gallery.nextElementSibling;
    if (gallery && !gallery.classList.contains('open')) {
      gallery.classList.add('open');
      if (btn && btn.classList.contains('engage-toggle')) btn.textContent = '− View Less';
    }
  }
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
});

// Lightbox with swipe navigation
let currentGalleryImages = [];
let currentImageIndex = 0;

function buildGalleryFromElement(clickedSrc, galleryId) {
  currentGalleryImages = [];

  if (galleryId) {
    const gallery = document.getElementById(galleryId);
    const cover = gallery ? gallery.previousElementSibling : null;

    if (cover && cover.classList.contains('engage-cover')) {
      currentGalleryImages.push(cover.src);
    }
    if (gallery) {
      gallery.querySelectorAll('img').forEach(img => currentGalleryImages.push(img.src));
    }
  } else {
    currentGalleryImages = [clickedSrc];
  }

  currentImageIndex = currentGalleryImages.indexOf(clickedSrc);
  if (currentImageIndex < 0) currentImageIndex = 0;
}

function openLightbox(src, alt, galleryId) {
  buildGalleryFromElement(src, galleryId);
  document.getElementById('lb-img').src = currentGalleryImages[currentImageIndex];
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
  updateLightboxNav();
}

// Called from gallery images — auto-detects parent gallery
function openGalleryImg(el) {
  const parentGallery = el.closest('.engage-gallery');
  const galleryId = parentGallery ? parentGallery.id : null;
  buildGalleryFromElement(el.src, galleryId);
  document.getElementById('lb-img').src = currentGalleryImages[currentImageIndex];
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
  updateLightboxNav();
}

function openCover(src, alt, galleryId) {
  // Expand gallery
  if (galleryId) {
    const gallery = document.getElementById(galleryId);
    const btn = gallery && gallery.nextElementSibling;
    if (gallery && !gallery.classList.contains('open')) {
      gallery.classList.add('open');
      if (btn && btn.classList.contains('engage-toggle')) btn.textContent = '− View Less';
    }
  }
  openLightbox(src, alt, galleryId);
}

function updateLightboxNav() {
  const show = currentGalleryImages.length > 1;
  document.getElementById('lb-prev').style.display = show ? 'flex' : 'none';
  document.getElementById('lb-next').style.display = show ? 'flex' : 'none';
  document.getElementById('lb-counter').textContent = show ? `${currentImageIndex + 1} / ${currentGalleryImages.length}` : '';
}

function lightboxNext() {
  if (currentImageIndex < currentGalleryImages.length - 1) {
    currentImageIndex++;
    document.getElementById('lb-img').src = currentGalleryImages[currentImageIndex];
    updateLightboxNav();
  }
}

function lightboxPrev() {
  if (currentImageIndex > 0) {
    currentImageIndex--;
    document.getElementById('lb-img').src = currentGalleryImages[currentImageIndex];
    updateLightboxNav();
  }
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lightboxNext();
  if (e.key === 'ArrowLeft') lightboxPrev();
});

// Touch swipe
let touchStartX = 0;
document.getElementById('lightbox').addEventListener('touchstart', e => {
  touchStartX = e.touches[0].clientX;
}, { passive: true });

document.getElementById('lightbox').addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? lightboxNext() : lightboxPrev();
  } else {
    // Tap right side to close, left side to go back
    const tapX = e.changedTouches[0].clientX;
    const screenWidth = window.innerWidth;
    if (tapX > screenWidth * 0.7) {
      closeLightbox();
    } else if (tapX < screenWidth * 0.3) {
      lightboxPrev();
    }
  }
});

// Fade-up on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, i * 80);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// Cursor glow effect
const glow = document.createElement('div');
glow.style.cssText = `
  position: fixed; pointer-events: none; z-index: 9999;
  width: 300px; height: 300px; border-radius: 50%;
  background: radial-gradient(circle, rgba(124,58,237,0.08) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
`;
document.body.appendChild(glow);

document.addEventListener('mousemove', (e) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
});

// Mobile nav toggle
function toggleNav() {
  const ul = document.querySelector('nav ul');
  const toggle = document.querySelector('.nav-toggle');
  const overlay = document.querySelector('.nav-overlay');
  ul.classList.toggle('open');
  toggle.classList.toggle('active');
  overlay.classList.toggle('active');
}

// Close nav when a link is clicked
document.querySelectorAll('nav ul a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('nav ul').classList.remove('open');
    document.querySelector('.nav-toggle').classList.remove('active');
    document.querySelector('.nav-overlay').classList.remove('active');
  });
});

// Toggle extra skills
function toggleSkills(btn) {
  const extras = document.querySelectorAll('.skill-extra');
  const isOpen = btn.textContent.includes('↑');
  extras.forEach(el => el.classList.toggle('visible', !isOpen));
  btn.textContent = isOpen ? 'View All ↓' : 'View Less ↑';
}

// Typewriter effect
const phrases = [
  'Graphic & Digital Designer',
  'Turning Ideas into Visuals',
  'Creating with Purpose',
  'Designing for Impact',
  'AI Enthusiast'
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typeEl = document.getElementById('typewriter');

function type() {
  const current = phrases[phraseIndex];
  if (isDeleting) {
    typeEl.textContent = current.substring(0, charIndex--);
  } else {
    typeEl.textContent = current.substring(0, charIndex++);
  }

  let speed = isDeleting ? 50 : 80;

  if (!isDeleting && charIndex === current.length + 1) {
    speed = 1800;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    speed = 400;
  }

  setTimeout(type, speed);
}

type();

// Animate skill bars on scroll
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const fill = entry.target.querySelector('.skill-bar-fill');
      if (fill) {
        fill.style.width = fill.getAttribute('data-width') + '%';
      }
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-bar-item').forEach(el => barObserver.observe(el));

