document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('currentYear');
  if (year) year.textContent = new Date().getFullYear();

  const menu = document.getElementById('mainMenu');
  const toggle = document.querySelector('.navbar-toggler');
  const navLinks = document.querySelectorAll('#mainMenu .nav-link');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      if (window.bootstrap?.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(menu).toggle();
      } else {
        const isOpen = menu.classList.toggle('show');
        toggle.setAttribute('aria-expanded', String(isOpen));
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992 && menu.classList.contains('show')) {
          if (window.bootstrap?.Collapse) {
            window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
          } else {
            menu.classList.remove('show');
            toggle.setAttribute('aria-expanded', 'false');
          }
        }
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  const contactResult = document.getElementById('contactResult');
  const preparedMessage = document.getElementById('preparedMessage');
  const copyMessage = document.getElementById('copyMessage');
  const copyStatus = document.getElementById('copyStatus');
  const editMessage = document.getElementById('editMessage');

  if (contactForm && contactResult && preparedMessage) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;

      const details = new FormData(contactForm);
      const phone = String(details.get('phone') || '').trim();
      const lines = [
        'Hello Sampalok Candy!',
        '',
        `Name: ${String(details.get('firstName')).trim()} ${String(details.get('lastName')).trim()}`,
        `Email: ${String(details.get('email')).trim()}`,
        ...(phone ? [`Contact number: ${phone}`] : []),
        `Topic: ${String(details.get('subject'))}`,
        '',
        'Message:',
        String(details.get('message')).trim()
      ];

      preparedMessage.textContent = lines.join('\n');
      contactForm.hidden = true;
      contactResult.hidden = false;
      if (copyStatus) copyStatus.textContent = '';
      contactResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      copyMessage?.focus({ preventScroll: true });
    });
  }

  copyMessage?.addEventListener('click', async () => {
    const text = preparedMessage?.textContent || '';
    if (!text) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement('textarea');
        helper.value = text;
        helper.setAttribute('readonly', '');
        helper.style.position = 'fixed';
        helper.style.opacity = '0';
        document.body.append(helper);
        helper.select();
        const copied = document.execCommand('copy');
        helper.remove();
        if (!copied) throw new Error('Copy not available');
      }
      if (copyStatus) copyStatus.textContent = 'Copied. Open Facebook and paste your message.';
    } catch {
      if (copyStatus) copyStatus.textContent = 'Please select and copy the message above, then paste it on Facebook.';
    }
  });

  editMessage?.addEventListener('click', () => {
    if (contactForm) contactForm.hidden = false;
    if (contactResult) contactResult.hidden = true;
    contactForm?.querySelector('input')?.focus();
  });
});
