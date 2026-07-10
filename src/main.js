import './style.css'

// Custom Cursor Implementation
const cursorDot = document.getElementById('cursor-dot');
const cursorOutline = document.getElementById('cursor-outline');

window.addEventListener('mousemove', (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  if (cursorDot && cursorOutline) {
    cursorDot.style.left = `${posX}px`;
    cursorDot.style.top = `${posY}px`;

    // Add a slight delay for the outline for a playful effect
    cursorOutline.animate({
      left: `${posX}px`,
      top: `${posY}px`
    }, { duration: 500, fill: "forwards" });
  }
});

// Cursor Hover Effects for Buttons and Links
const interactiveElements = document.querySelectorAll('a, button, .product-card');

interactiveElements.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    if (cursorOutline) {
      cursorOutline.style.width = '60px';
      cursorOutline.style.height = '60px';
      cursorOutline.style.backgroundColor = 'rgba(228, 255, 0, 0.3)'; /* Electric Yellow with opacity */
    }
  });

  el.addEventListener('mouseleave', () => {
    if (cursorOutline) {
      cursorOutline.style.width = '40px';
      cursorOutline.style.height = '40px';
      cursorOutline.style.backgroundColor = 'transparent';
    }
  });
});


// Buy Button Interactions
const buyButtons = document.querySelectorAll('.buy-btn');

buyButtons.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const container = btn.closest('.buy-container');
    
    // Close other open containers
    document.querySelectorAll('.buy-container').forEach(c => {
      if (c !== container) c.classList.remove('active');
    });
    
    container.classList.toggle('active');
  });
});

// Close buy links when clicking outside
window.addEventListener('click', () => {
  document.querySelectorAll('.buy-container').forEach(c => {
    c.classList.remove('active');
  });
});


// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav a');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
  });

  // Close menu when a link is clicked
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Remove active class from all links
      navLinks.forEach(l => l.classList.remove('active-link'));
      // Add active class to clicked link
      link.classList.add('active-link');

      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('menu-open');
    });
  });
}

// Scroll Reveal Implementation using Intersection Observer
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      // Optional: stop observing once revealed
      observer.unobserve(entry.target);
    }
  });
};

const revealOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
  revealObserver.observe(el);
});
