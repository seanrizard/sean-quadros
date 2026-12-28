document.addEventListener('DOMContentLoaded', () => {
  // 1. Accessible Mobile Menu Toggle
  const menuToggleBtn = document.getElementById('mobileMenuBtn');
  const mobileMenu = document.getElementById('mobileMenu');

  if (menuToggleBtn && mobileMenu) {
    const closeMobileMenu = (restoreFocus = false) => {
      mobileMenu.hidden = true;
      menuToggleBtn.setAttribute('aria-expanded', 'false');
      menuToggleBtn.setAttribute('aria-label', 'Abrir menu de navegação');
      if (restoreFocus) menuToggleBtn.focus();
    };

    menuToggleBtn.addEventListener('click', () => {
      const isOpen = !mobileMenu.hidden;
      if (isOpen) {
        closeMobileMenu(false);
      } else {
        mobileMenu.hidden = false;
        menuToggleBtn.setAttribute('aria-expanded', 'true');
        menuToggleBtn.setAttribute('aria-label', 'Fechar menu de navegação');
        const firstLink = mobileMenu.querySelector('a, button');
        if (firstLink) firstLink.focus();
      }
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => closeMobileMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        closeMobileMenu(true);
      }
    });

    document.addEventListener('click', (e) => {
      if (!mobileMenu.hidden && !mobileMenu.contains(e.target) && !menuToggleBtn.contains(e.target)) {
        closeMobileMenu(false);
      }
    });
  }

  // 2. Audit CTA WhatsApp Redirection & Google Sheets Integration
  const auditForm = document.getElementById('auditForm');
  const auditEmail = document.getElementById('auditEmail');
  const auditStatus = document.getElementById('auditStatus');
  const GOOGLE_SHEETS_WEBAPP_URL = 'https://script.google.com/macros/s/AKfycbyjO4lpTS5uA-smXUTWzm2NKlHE-FepiSBXGpj3kJcCbXjuCmqlpeM9qegUk1RlDwFD-w/exec';

  if (auditForm && auditEmail) {
    const setFeedback = (msg, isError = false) => {
      if (!auditStatus) return;
      auditStatus.textContent = msg;
      auditStatus.classList.toggle('text-rose-400', isError);
      auditStatus.classList.toggle('text-emerald-400', !isError);
      auditEmail.setAttribute('aria-invalid', isError ? 'true' : 'false');
    };

    auditEmail.addEventListener('input', () => {
      if (auditEmail.getAttribute('aria-invalid') === 'true') {
        setFeedback('', false);
      }
    });

    auditForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = auditEmail.value.trim();

      if (!email || !auditEmail.checkValidity()) {
        setFeedback('Por favor, insira um e-mail comercial válido para iniciarmos a auditoria técnica.', true);
        auditEmail.focus();
        return;
      }

      if (GOOGLE_SHEETS_WEBAPP_URL) {
        fetch(`${GOOGLE_SHEETS_WEBAPP_URL}?email=${encodeURIComponent(email)}`, {
          mode: 'no-cors'
        }).catch((err) => console.error('Erro ao registrar lead:', err));
      }

      setFeedback('Redirecionando para o WhatsApp com seu e-mail...', false);
      const message = `Olá Sean, gostaria de iniciar uma auditoria técnica. Meu e-mail comercial é: ${email}`;
      const url = `https://wa.me/5547996217735?text=${encodeURIComponent(message)}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }

  // 3. Accessible ARIA Tabs for Case Console Panels
  document.querySelectorAll('.console-panel').forEach((panel) => {
    const tabs = Array.from(panel.querySelectorAll('.console-tab'));
    if (!tabs.length) return;

    const activateTab = (tab) => {
      const targetId = tab.getAttribute('data-target');
      tabs.forEach((t) => {
        const isSelected = t === tab;
        t.classList.toggle('active', isSelected);
        t.setAttribute('aria-selected', String(isSelected));
        t.tabIndex = isSelected ? 0 : -1;
      });

      panel.querySelectorAll('.console-view').forEach((view) => {
        view.classList.toggle('hidden', view.id !== targetId);
      });
    };

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activateTab(tab));
      tab.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const nextIdx = e.key === 'ArrowRight'
            ? (idx + 1) % tabs.length
            : (idx - 1 + tabs.length) % tabs.length;
          tabs[nextIdx].focus();
          activateTab(tabs[nextIdx]);
        }
      });
    });
  });

  // 4. Slideshow for Palácio Flyers (respects prefers-reduced-motion)
  const slides = document.querySelectorAll('.slideshow-img');
  const slideshowToggleBtn = document.getElementById('slideshowToggleBtn');
  if (slides.length > 0) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let currentSlide = 0;
    let slideshowPaused = reducedMotion.matches;
    let slideTimer = null;

    const loadSlide = (idx) => {
      const img = slides[idx];
      if (img && !img.getAttribute('src') && img.dataset.src) {
        img.src = img.dataset.src;
      }
    };

    const syncSlideshow = () => {
      if (slideshowToggleBtn) {
        slideshowToggleBtn.textContent = slideshowPaused ? 'Retomar slideshow' : 'Pausar slideshow';
      }
      if (!slideshowPaused && !slideTimer) {
        loadSlide((currentSlide + 1) % slides.length);
        slideTimer = setInterval(() => {
          slides[currentSlide].classList.remove('active');
          currentSlide = (currentSlide + 1) % slides.length;
          loadSlide(currentSlide);
          loadSlide((currentSlide + 1) % slides.length);
          slides[currentSlide].classList.add('active');
        }, 1800);
      } else if (slideshowPaused && slideTimer) {
        clearInterval(slideTimer);
        slideTimer = null;
      }
    };

    if (slideshowToggleBtn) {
      slideshowToggleBtn.addEventListener('click', () => {
        slideshowPaused = !slideshowPaused;
        syncSlideshow();
      });
    }

    reducedMotion.addEventListener('change', (e) => {
      slideshowPaused = e.matches;
      syncSlideshow();
    });

    syncSlideshow();
  }
});
