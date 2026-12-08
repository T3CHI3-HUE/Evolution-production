// Hamburger menu with slide-out functionality
document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger-menu');
  const mobileNav = document.getElementById('mobile-nav');
  const closeArea = document.getElementById('close-area');

  function openMobileNav() {
    mobileNav.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeMobileNav() {
    mobileNav.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (hamburger && mobileNav && closeArea) {
    hamburger.addEventListener('click', openMobileNav);
    hamburger.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        openMobileNav();
      }
    });
    closeArea.addEventListener('click', closeMobileNav);
    mobileNav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        closeMobileNav();
      }
    });
    // Optional: close on Escape key
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        closeMobileNav();
      }
    });
  }
});
// Gallery View More/Less: Toggle images for each section
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.gallery-section').forEach(section => {
    const images = section.querySelectorAll('.gallery-grid .image');
    const btn = section.querySelector('.view-more-btn');
    if (!btn || images.length <= 6) {
      // Hide button if 6 or fewer images
      if (btn) btn.style.display = 'none';
      return;
    }

    // Hide images after the 6th (index 0-5 are shown, 6+ are hidden)
    images.forEach((img, i) => {
      if (i > 5) {
        img.style.display = 'none';
        img.dataset.hidden = 'true';
      }
    });

    btn.textContent = 'View More';
    btn.setAttribute('aria-expanded', 'false');

    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      if (!expanded) {
        // Show all images
        images.forEach((img, i) => {
          if (i > 5) {
            img.style.display = '';
            delete img.dataset.hidden;
          }
        });
        btn.textContent = 'View Less';
        btn.setAttribute('aria-expanded', 'true');
      } else {
        // Hide images after 6th
        images.forEach((img, i) => {
          if (i > 5) {
            img.style.display = 'none';
            img.dataset.hidden = 'true';
          }
        });
        btn.textContent = 'View More';
        btn.setAttribute('aria-expanded', 'false');
        btn.scrollIntoView({behavior: 'smooth', block: 'center'});
      }
    });
  });
});
// Section pop-up on scroll (Intersection Observer)
document.addEventListener('DOMContentLoaded', () => {
  const popSections = document.querySelectorAll('.section-pop');
  const observer = new window.IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      } else {
        entry.target.classList.remove('visible');
      }
    });
  }, { threshold: 0.15 });
  popSections.forEach(section => {
    observer.observe(section);
  });
});
// Gallery View More functionality removed (all effects cancelled)
alert("Welcome to Evolution Production!");

// Gallery image enlarge
const images = document.querySelectorAll('.image');
const enlargedImageContainer = document.getElementById('enlarged-image-container');
const enlargedImage = document.getElementById('enlarged-image');
images.forEach((image) => {
  image.addEventListener('click', () => {
    enlargedImageContainer.style.display = 'Flex';
    enlargedImage.src = image.src;
  });
});
enlargedImageContainer.addEventListener('click', (e) => {
  if (e.target === enlargedImageContainer){
    enlargedImageContainer.style.display = 'none';
  }
});

// Dynamic text effects
function animateText(element, effect = 'fadeInUp', delay = 0) {
  element.style.opacity = 0;
  element.style.transform = 'translateY(30px)';
  setTimeout(() => {
    element.style.transition = 'opacity 0.7s, transform 0.7s';
    element.style.opacity = 1;
    element.style.transform = 'translateY(0)';
  }, delay);
}

// Animate all headings and paragraphs
window.addEventListener('DOMContentLoaded', () => {
  const textSelectors = [
    'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
    'p', '.text-overlay', '.text-overlay1', '.gallery-description', '.name', '.ceo', '.statement', '.contact-info'
  ];
  let delay = 0;
  textSelectors.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      animateText(el, 'fadeInUp', delay);
      delay += 100;
    });
  });
});

// Optional: Add hover effect for text
function addHoverEffect(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mouseenter', () => {
      el.style.transition = 'color 0.3s, text-shadow 0.3s';
      el.style.color = '#e67e22';
      el.style.textShadow = '0 2px 10px #0002';
    });
    el.addEventListener('mouseleave', () => {
      el.style.color = '';
      el.style.textShadow = '';
    });
  });
}
addHoverEffect('h1, h2, h3, h4, h5, h6, p, .gallery-description, .name, .ceo, .statement, .contact-info');

// ========================================
// PARTICLE SYSTEM & MOUSE INTERACTION (Global - Entire Website)
// ========================================

// Particle System - Applied to entire body
function createParticles() {
  // Create container attached to body for global effect
  const container = document.createElement('div');
  container.className = 'particles-container';
  container.id = 'global-particles';
  
  // Reduced particle count for better performance and subtlety
  const particleCount = 15;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    // Random horizontal position
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (18 + Math.random() * 15) + 's';
    
    // Random sizes
    const size = 3 + Math.random() * 5;
    particle.style.width = size + 'px';
    particle.style.height = size + 'px';
    
    container.appendChild(particle);
  }
  
  document.body.appendChild(container);
}

// Interactive Mouse Glow Effect - Applied to entire website
function createGlobalMouseGlow() {
  const glow = document.createElement('div');
  glow.className = 'hero-glow';
  glow.id = 'global-glow';
  glow.style.left = '-250px';
  glow.style.top = '-250px';
  glow.style.position = 'fixed';
  glow.style.width = '500px';
  glow.style.height = '500px';
  glow.style.zIndex = '9999';
  document.body.appendChild(glow);
  
  let mouseX = 0;
  let mouseY = 0;
  let currentX = 0;
  let currentY = 0;
  
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });
  
  // Smooth animation loop
  function animate() {
    // Smooth interpolation
    currentX += (mouseX - currentX) * 0.08;
    currentY += (mouseY - currentY) * 0.08;
    
    glow.style.left = (currentX - 250) + 'px';
    glow.style.top = (currentY - 250) + 'px';
    
    requestAnimationFrame(animate);
  }
  
  animate();
}

// Initialize effects on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  // Particle system disabled
  // createParticles();
  // Mouse glow disabled
  // createGlobalMouseGlow();
});
