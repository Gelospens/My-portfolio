document.addEventListener('DOMContentLoaded', () => {
  // === ADD AS MANY SECRET CODES AS YOU WANT HERE ===
  const SECRET_CODES = {
    'YAGAMI': {
      src: 'Images/Yagami.jpg',
      title: '// CLASSIFIED ARTWORK: YAGAMI',
      alt: 'Yagami artwork'
    },
    'DIHHH': {
      src: 'Images/DIHHH.jpg',
      title: '// CLASSIFIED ARTWORK: DIHHH',
      alt: 'Dih artwork'
    },
    'QUE PRO': {
      src: 'Images/Que pro.jpg',
      title: '// ARCHIVE #01: QUE PRO',
      alt: 'Goofy artwork'
    },
    'GHOSTED': {
      src: 'Images/GHOSTED.jpg',
      title: '// CLASSIFIED ARTWORK: GHOSTED',
      alt: 'Ghosted artwork'
    },
  };

  // Elements
  const form = document.getElementById('secret-code-form');
  const input = document.getElementById('secret-code-input');
  const lightbox = document.getElementById('secret-lightbox');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxImg = document.getElementById('lightbox-img');
  const zoomBtn = document.getElementById('lightbox-zoom-btn');
  const closeBtn = document.getElementById('lightbox-close-btn');
  const stage = document.getElementById('lightbox-stage');

  function toggleZoom() {
    const isZoomed = lightboxImg.classList.toggle('zoomed');
    zoomBtn.textContent = isZoomed ? 'Zoom Out' : 'Zoom In';
  }

  function closeLightbox() {
    lightbox.classList.remove('active');
    lightboxImg.classList.remove('zoomed');
    zoomBtn.textContent = 'Zoom In';
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredCode = input.value.trim().toUpperCase();
    const secret = SECRET_CODES[enteredCode];

    if (secret) {
      // Reset zoom state before loading the new image
      lightboxImg.classList.remove('zoomed');
      zoomBtn.textContent = 'Zoom In';

      // Load the matching secret image & title
      lightboxImg.src = secret.src;
      lightboxImg.alt = secret.alt;
      lightboxTitle.textContent = secret.title;

      input.value = '';
      input.classList.remove('error');
      lightbox.classList.add('active');
    } else {
      input.classList.remove('error');
      void input.offsetWidth;
      input.classList.add('error');
    }
  });

  zoomBtn.addEventListener('click', toggleZoom);
  lightboxImg.addEventListener('click', toggleZoom);

  closeBtn.addEventListener('click', closeLightbox);

  stage.addEventListener('click', (e) => {
    if (e.target === stage) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      closeLightbox();
    }
  });
});