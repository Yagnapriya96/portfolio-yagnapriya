// Mobile nav toggle
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Smooth scroll and close menu on click
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const targetId = link.getAttribute('href');
    if (targetId.length > 1) {
      e.preventDefault();
      const target = document.querySelector(targetId);
      target.scrollIntoView({ behavior: 'smooth' });
      navLinks.classList.remove('show');
    }
  });
});

// Simple scroll reveal
const revealElements = document.querySelectorAll(
  '.section, .project-card, .skill-card, .contact-info'
);

function handleScrollReveal() {
  const triggerBottom = window.innerHeight * 0.9;

  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add('reveal');
    }
  });
}

window.addEventListener('scroll', handleScrollReveal);
window.addEventListener('load', handleScrollReveal);
