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
});
