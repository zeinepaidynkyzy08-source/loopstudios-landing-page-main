const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('main-nav');
const closeBtn = document.querySelector('.close-btn');

if (menuBtn && nav) {
  menuBtn.addEventListener('click', () => {
    const isOpen = nav.hasAttribute('hidden') === false;
    if (isOpen) {
      nav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    } else {
      nav.removeAttribute('hidden');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      const firstLink = nav.querySelector('a');
      if (firstLink) firstLink.focus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.hasAttribute('hidden') === false) {
      nav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      nav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    });
  }

  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A' && nav.hasAttribute('hidden') === false) {
      nav.setAttribute('hidden', '');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      menuBtn.focus();
    }
  });
}

