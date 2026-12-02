(() => {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const year = document.getElementById('year');
  const galleryGrid = document.querySelector('.gallery-grid');
  const galleryViewer = document.querySelector('.gallery-viewer');
  const promotersGrid = document.querySelector('.promoters-grid');

  if (year) year.textContent = new Date().getFullYear();

  if (promotersGrid) {
    const promoterCards = Array.from(promotersGrid.querySelectorAll('.promoter-card'));
    promoterCards.sort((a, b) => {
      const nameA = a.querySelector('h3').textContent.trim();
      const nameB = b.querySelector('h3').textContent.trim();
      return nameA.localeCompare(nameB, undefined, { sensitivity: 'base' });
    });

    promoterCards.forEach((card, index) => {
      promotersGrid.insertBefore(card, promotersGrid.children[index] || null);
    });
  }

  if (galleryGrid && galleryViewer instanceof HTMLDialogElement) {
    const viewerImage = galleryViewer.querySelector('.gallery-viewer-image');
    const closeButton = galleryViewer.querySelector('.gallery-viewer-close');

    if (viewerImage && closeButton) {
      galleryGrid.querySelectorAll('a.gallery-item').forEach((link) => {
        link.addEventListener('click', (event) => {
          const thumbnail = link.querySelector('img');
          if (!thumbnail) return;

          event.preventDefault();
          viewerImage.src = link.href;
          viewerImage.alt = thumbnail.alt;
          galleryViewer.showModal();
        });
      });

      closeButton.addEventListener('click', () => galleryViewer.close());
      galleryViewer.addEventListener('click', (event) => {
        if (event.target === galleryViewer) galleryViewer.close();
      });
    }
  }

  if (navToggle && navMenu) {
    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      navMenu.classList.remove('open');
    };

    navToggle.addEventListener('click', () => {
      const open = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!open));
      navMenu.classList.toggle('open', !open);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.classList.contains('open')) return;
      if (navMenu.contains(event.target) || navToggle.contains(event.target)) return;
      closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860) closeMenu();
    });
  }

})();
