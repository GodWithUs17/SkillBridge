
  const hamburger = document.getElementById('hamburger-menu');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav a');

  function closeMenu() {
    nav.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.setAttribute('aria-label', 'Open navigation');
  }

  hamburger.addEventListener('click', function () {
    const isOpen = nav.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    hamburger.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closeMenu();
  });

  const subscribeForm = document.getElementById('subscribeForm');
  subscribeForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const emailInput = document.getElementById('emailInput');

    if (!emailInput.checkValidity()) {
      emailInput.reportValidity();
      return;
    }

    localStorage.setItem('subscriberEmail', emailInput.value.trim());
    emailInput.value = '';
    alert('Thank you for subscribing!');
  });


    
const contactBtn = document.querySelector('.btn-1');

  contactBtn.addEventListener('click', function() {
    document.getElementById('contact-me').scrollIntoView({ behavior: 'smooth' });
  });

const callBtn = document.querySelector('.btn-2');

  callBtn.addEventListener('click', function() {
    document.getElementById('contact-me').scrollIntoView({ behavior: 'smooth' });
  });  