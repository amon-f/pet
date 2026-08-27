document.addEventListener('DOMContentLoaded', () => {
  // Dog filter
  const filterBtns = document.querySelectorAll('.filter-btn');
  const dogCards = document.querySelectorAll('.dog-card');
  const dogSearch = document.getElementById('dogSearch');
  const emptyState = document.getElementById('emptyState');
  let activeFilter = 'all';

  document.querySelectorAll('.dog-card img').forEach(image => {
    image.loading = 'lazy';
  });

  const updateCatalog = () => {
    const searchTerm = dogSearch ? dogSearch.value.trim().toLowerCase() : '';
    let visibleCards = 0;

    dogCards.forEach(card => {
      const matchesFilter = activeFilter === 'all' || card.dataset.breed === activeFilter;
      const matchesSearch = !searchTerm || card.textContent.toLowerCase().includes(searchTerm);
      const isVisible = matchesFilter && matchesSearch;

      card.classList.toggle('hidden', !isVisible);
      card.setAttribute('aria-hidden', String(!isVisible));
      if (isVisible) visibleCards += 1;
    });

    if (emptyState) emptyState.classList.toggle('d-none', visibleCards !== 0);
  };

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      activeFilter = btn.dataset.filter;
      updateCatalog();
    });
  });

  if (dogSearch) dogSearch.addEventListener('input', updateCatalog);

  // Contact form (bottom section)
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      form.classList.add('d-none');
      if (successMsg) successMsg.classList.remove('d-none');
    });
  }

  // Inquiry modal - pre-fill dog name
  const inquiryModal = document.getElementById('inquiryModal');
  const inqDogInput = document.getElementById('inqDog');
  const inqDogName = document.getElementById('inquiryDogName');
  const inqForm = document.getElementById('inquiryForm');
  const inqSuccess = document.getElementById('inquirySuccess');

  document.querySelectorAll('.inq-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const dogName = btn.dataset.dog;
      inqDogInput.value = dogName;
      inqDogName.textContent = 'Inquire About ' + dogName;
      // Reset form state
      inqForm.classList.remove('d-none');
      inqSuccess.classList.add('d-none');
      inqForm.reset();
      inqDogInput.value = dogName;
    });
  });

  if (inqForm) {
    inqForm.addEventListener('submit', (e) => {
      e.preventDefault();
      inqForm.classList.add('d-none');
      inqSuccess.classList.remove('d-none');
    });
  }

  // Lightbox
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');

  if (lightboxModal && lightboxImg) {
    document.querySelectorAll('[data-lightbox]').forEach(el => {
      el.setAttribute('role', 'button');
      el.setAttribute('tabindex', '0');
      el.setAttribute('aria-label', 'Open larger dog photo');

      const openLightbox = () => {
        lightboxImg.src = el.dataset.lightbox;
        const modal = new bootstrap.Modal(lightboxModal);
        modal.show();
      };

      el.addEventListener('click', openLightbox);
      el.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openLightbox();
        }
      });
    });
  }

  // Back to top button
  const backToTop = document.getElementById('backToTop');

  if (backToTop) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTop.classList.add('show');
      } else {
        backToTop.classList.remove('show');
      }
    });

    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Navbar scroll shadow
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.style.boxShadow = window.scrollY > 50 ? '0 2px 20px rgba(0,0,0,0.2)' : 'none';
    });
  }
});
