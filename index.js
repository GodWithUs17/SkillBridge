
  const hamburger = document.getElementById('hamburger-menu');
  const nav = document.querySelector('nav');
  const navLinks = document.querySelectorAll('nav a');

  hamburger.onclick = function() {
    nav.classList.toggle('active');
  }

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      nav.classList.remove('active');
    });
  });
  


   function saveEmail() {
      const email = document.getElementById('emailInput').value;

      // Simple email validation
      if (!email || !email.includes('@')) {
        alert('Please enter a valid email address.');
        return;
      }

      // Save to localStorage
      localStorage.setItem('subscriberEmail', email);
      alert('Thank you for subscribing!');
      document.getElementById('emailInput').value = ''; // Clear the input field
    }


    
const contactBtn = document.querySelector('.btn-1');

  contactBtn.addEventListener('click', function() {
    document.getElementById('contact-me').scrollIntoView({ behavior: 'smooth' });
  });

const callBtn = document.querySelector('.btn-2');

  callBtn.addEventListener('click', function() {
    document.getElementById('contact-me').scrollIntoView({ behavior: 'smooth' });
  });  