// Portfolio Interactive Logic

document.addEventListener('DOMContentLoaded', () => {
  // Theme Toggle (Default to Light / Warm Beige)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  
  // Set default theme to light (Blanc et Beige) if not explicitly set
  const currentTheme = savedTheme ? savedTheme : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const activeTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = activeTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      themeToggleBtn.innerText = newTheme === 'dark' ? 'Light Theme' : 'Dark Theme';
    });
    themeToggleBtn.innerText = currentTheme === 'dark' ? 'Light Theme' : 'Dark Theme';
  }

  // Project Filtering
  const filterTabs = document.querySelectorAll('.filter-tab');
  const projectCards = document.querySelectorAll('.project-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // Copy Email Toast
  window.copyEmail = function() {
    const email = 'lyak@ept.sn';
    navigator.clipboard.writeText(email).then(() => {
      showToast('Email copied to clipboard: ' + email);
    });
  };

  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.innerText = message;
    toast.classList.add('show');

    setTimeout(() => {
      toast.classList.remove('show');
    }, 3000);
  }

  // Certificate Lightbox Modal
  const lightbox = document.getElementById('cert-lightbox');
  const lightboxImg = document.getElementById('cert-lightbox-img');
  const lightboxTitle = document.getElementById('cert-lightbox-title');

  window.openCertificateModal = function(src, title) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = title || 'Official Certificate';
    if (lightboxTitle) lightboxTitle.innerText = title || 'Official Certificate';
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeCertificateModal = function() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
  };

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) window.closeCertificateModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') window.closeCertificateModal();
  });
});
