/**
 * Silvino Díaz Carreras - JavaScript Principal
 * Funcionalidad e interactividad del sitio
 */

// ==========================================
// 1. NAVEGACIÓN
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
  
  // Navbar scroll effect
  const navbar = document.querySelector('.navbar');
  const navbarToggle = document.querySelector('.navbar-toggle');
  const navbarMenu = document.querySelector('.navbar-menu');
  
  if (navbar) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
  
  // Mobile menu toggle
  if (navbarToggle && navbarMenu) {
    navbarToggle.addEventListener('click', function() {
      navbarToggle.classList.toggle('active');
      navbarMenu.classList.toggle('active');
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navbar.contains(event.target);
      if (!isClickInsideNav && navbarMenu.classList.contains('active')) {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      }
    });
    
    // Close menu when clicking a link
    const navLinks = navbarMenu.querySelectorAll('.navbar-link');
    navLinks.forEach(link => {
      link.addEventListener('click', function() {
        navbarToggle.classList.remove('active');
        navbarMenu.classList.remove('active');
      });
    });
  }
  
  // Set active link based on current page
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.navbar-link');
  
  navLinks.forEach(link => {
    const linkHref = link.getAttribute('href');
    if (linkHref === currentPage || 
        (currentPage === '' && linkHref === 'index.html') ||
        (currentPage === '/' && linkHref === 'index.html')) {
      link.classList.add('active');
    }
  });
  
  // ==========================================
  // 2. SCROLL ANIMATIONS
  // ==========================================
  
  // Intersection Observer for fade-in animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe elements with fade-in classes
  const fadeElements = document.querySelectorAll('.fade-in-up, .timeline-item, .card');
  fadeElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 600ms cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    observer.observe(el);
  });
  
  // ==========================================
  // 3. SERVICE CARDS (página Servicios)
  // ==========================================
  
  const serviceCards = document.querySelectorAll('.service-card');
  
  serviceCards.forEach(card => {
    const toggle = card.querySelector('.service-card-toggle');
    
    if (toggle) {
      toggle.addEventListener('click', function() {
        card.classList.toggle('expanded');
        
        if (card.classList.contains('expanded')) {
          toggle.textContent = 'Ver Menos';
        } else {
          toggle.textContent = 'Ver Más';
        }
      });
    }
  });
  
  // ==========================================
  // 4. FORMULARIO DE CONTACTO
  // ==========================================
  
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const formData = {
        nombre: document.getElementById('nombre').value,
        email: document.getElementById('email').value,
        asunto: document.getElementById('asunto').value,
        mensaje: document.getElementById('mensaje').value
      };
      
      // Basic validation
      let isValid = true;
      const errors = [];
      
      if (formData.nombre.trim().length < 2) {
        errors.push('Por favor, ingrese un nombre válido');
        isValid = false;
      }
      
      if (!validateEmail(formData.email)) {
        errors.push('Por favor, ingrese un email válido');
        isValid = false;
      }
      
      if (formData.asunto.trim().length < 3) {
        errors.push('Por favor, ingrese un asunto válido');
        isValid = false;
      }
      
      if (formData.mensaje.trim().length < 10) {
        errors.push('Por favor, ingrese un mensaje de al menos 10 caracteres');
        isValid = false;
      }
      
      if (!isValid) {
        showFormErrors(errors);
        return;
      }
      
      // Simulate form submission (replace with actual backend)
      showFormSuccess();
      contactForm.reset();
      
      // In production, you would send data to server:
      // fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(formData)
      // })
      // .then(response => response.json())
      // .then(data => showFormSuccess())
      // .catch(error => showFormErrors(['Error al enviar el formulario']));
    });
  }
  
  function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  }
  
  function showFormErrors(errors) {
    const errorContainer = document.getElementById('form-errors');
    if (errorContainer) {
      errorContainer.innerHTML = errors.map(err => `<p class="form-error">${err}</p>`).join('');
      errorContainer.style.display = 'block';
    }
  }
  
  function showFormSuccess() {
    const successContainer = document.getElementById('form-success');
    if (successContainer) {
      successContainer.innerHTML = '<p style="color: var(--color-success); font-size: 16px; margin: 1rem 0;">¡Gracias por tu mensaje! Te contactaremos pronto.</p>';
      successContainer.style.display = 'block';
      
      setTimeout(() => {
        successContainer.style.display = 'none';
      }, 5000);
    }
  }
  
  // ==========================================
  // 5. SMOOTH SCROLL
  // ==========================================
  
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        const offsetTop = target.offsetTop - 96; // Navbar height
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ==========================================
  // 6. LAZY LOADING IMAGES
  // ==========================================
  
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });
    
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // ==========================================
  // 7. TIMELINE ANIMATIONS (página Sobre Mí)
  // ==========================================
  
  const timelineItems = document.querySelectorAll('.timeline-item');
  
  timelineItems.forEach((item, index) => {
    item.style.animationDelay = `${index * 100}ms`;
  });
  
  // ==========================================
  // 8. PERFORMANCE OPTIMIZATIONS
  // ==========================================
  
  // Debounce function for scroll events
  function debounce(func, wait = 10) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  // Optimize scroll events
  window.addEventListener('scroll', debounce(function() {
    // Any scroll-dependent functionality can go here
  }, 10));
  
  // ==========================================
  // 9. ACCESSIBILITY ENHANCEMENTS
  // ==========================================
  
  // Focus management for keyboard navigation
  const focusableElements = document.querySelectorAll(
    'a, button, input, textarea, select, [tabindex]:not([tabindex="-1"])'
  );
  
  focusableElements.forEach(el => {
    el.addEventListener('focus', function() {
      this.classList.add('keyboard-focus');
    });
    
    el.addEventListener('blur', function() {
      this.classList.remove('keyboard-focus');
    });
  });
  
  // Skip to main content link
  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.addEventListener('click', function(e) {
      e.preventDefault();
      const main = document.querySelector('main');
      if (main) {
        main.setAttribute('tabindex', '-1');
        main.focus();
      }
    });
  }
  
  // ==========================================
  // 10. HERO PARALLAX EFFECT (optional, subtle)
  // ==========================================
  
  const heroBackground = document.querySelector('.hero-background img');
  
  if (heroBackground) {
    window.addEventListener('scroll', debounce(function() {
      const scrolled = window.pageYOffset;
      const parallaxSpeed = 0.5;
      
      if (scrolled < 800) { // Only apply within hero section
        heroBackground.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
      }
    }, 5));
  }
});

// ==========================================
// 11. UTILITY FUNCTIONS
// ==========================================

// Check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

// Generate mailto link with form data
function createMailtoLink(data) {
  const subject = encodeURIComponent(data.asunto);
  const body = encodeURIComponent(
    `Nombre: ${data.nombre}\nEmail: ${data.email}\n\nMensaje:\n${data.mensaje}`
  );
  return `mailto:sarerac@gmail.com?subject=${subject}&body=${body}`;
}

// ==========================================
// 12. CONSOLE MESSAGE
// ==========================================

console.log('%cSilvino Díaz Carreras', 'font-size: 24px; font-weight: bold; color: #B8860B;');
console.log('%cSitio Web Profesional - Músico Clásico, Compositor, Docente y Académico', 'font-size: 14px; color: #4A4A45;');
console.log('%cDesarrollado por MiniMax Agent - 2025', 'font-size: 12px; color: #9B9A94;');
