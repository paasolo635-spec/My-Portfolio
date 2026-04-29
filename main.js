function updateClock() {
  const now = new Date();
  const clock = document.getElementById('clock');
  if (!clock) return;
  clock.textContent = now.toLocaleTimeString('en-GB', { hour12: false });
}

function hidePreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  preloader.classList.add('loaded');
}

function showPreloaderForSection(targetId) {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  preloader.classList.remove('loaded'); // make it visible
  setTimeout(() => {
    // scroll to section
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    // then hide preloader
    setTimeout(() => {
      preloader.classList.add('loaded');
    }, 500); // fade out after scroll
  }, 1000); // show for 1 second
}

function initScrollAnimations() {
  const elements = document.querySelectorAll('.timeline-item, .skill-card, .project-card, .cert-card, .edu-card');

  if (!elements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  elements.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.2s';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  updateClock();
  setInterval(updateClock, 1000);
  initScrollAnimations();

  // Add event listeners to nav links
  const navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      showPreloaderForSection(targetId);
      // Close mobile menu after click
      document.querySelector('.nav-links').classList.remove('active');
      document.querySelector('.hamburger').classList.remove('active');
    });
  });

  // Hamburger menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinksEl = document.querySelector('.nav-links');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinksEl.classList.toggle('active');
  });
});

window.addEventListener('load', hidePreloader);
