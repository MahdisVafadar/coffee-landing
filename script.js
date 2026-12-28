const menuButton = document.querySelector('.menu-btn');
const menu = document.querySelector('#menu');

// Show or hide the menu on small screens
menuButton.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', isOpen);
});

// Close the menu after choosing a link
menu.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    menu.classList.remove('open');
    menuButton.setAttribute('aria-expanded', false);
  }
});

const form = document.querySelector('#form');
const email = document.querySelector('#email');
const message = document.querySelector('#message');

// Validate the email (demo only: nothing is sent)
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (email.validity.valid) {
    message.textContent = 'Thanks! This is a demo, so no email was saved.';
    form.reset();
  } else {
    message.textContent = 'Please enter a valid email address.';
  }
});
