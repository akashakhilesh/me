// Mobile-first responsive portfolio with advanced animations - FIXED VERSION
class PortfolioApp {
  constructor() {
    this.isInitialized = false;
    this.init();
  }

  init() {
    // Ensure DOM is ready before initializing
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        this.initializeApp();
      });
    } else {
      this.initializeApp();
    }
  }

  initializeApp() {
    if (this.isInitialized) return;
    
    this.setupEventListeners();
    this.initLoading();
    this.initCursor();
    this.initParticles();
    this.initNavigation();
    this.initScrollAnimations();
    this.initTypingAnimation();
    this.initSkillBars();
    this.initThemeToggle();
    this.initContactForm();
    this.initPerformanceOptimizations();
    
    this.isInitialized = true;
  }

  setupEventListeners() {
    // Handle window resize for responsive behavior
    window.addEventListener('resize', this.debounce(() => {
      this.handleResize();
      this.updateParticles();
    }, 250));

    // Handle scroll events
    window.addEventListener('scroll', this.throttle(() => {
      this.handleScroll();
    }, 16)); // 60fps

    // Handle orientation change for mobile devices
    window.addEventListener('orientationchange', () => {
      setTimeout(() => {
        this.handleResize();
        this.updateParticles();
      }, 100);
    });

    // Handle visibility change for performance
    document.addEventListener('visibilitychange', () => {
      this.handleVisibilityChange();
    });
  }

  // Loading screen animations
  initLoading() {
    const loadingScreen = document.getElementById('loadingScreen');
    if (!loadingScreen) return;
    
    const loadingBar = document.querySelector('.loading-bar');
    
    let progress = 0;
    const progressInterval = setInterval(() => {
      progress += Math.random() * 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(progressInterval);
        
        setTimeout(() => {
          loadingScreen.classList.add('hidden');
          document.body.style.overflow = 'visible';
          this.triggerEntranceAnimations();
        }, 500);
      }
      
      if (loadingBar) {
        loadingBar.style.width = `${progress}%`;
      }
    }, 100);

    // Fallback to ensure loading screen disappears
    setTimeout(() => {
      if (!loadingScreen.classList.contains('hidden')) {
        loadingScreen.classList.add('hidden');
        document.body.style.overflow = 'visible';
        this.triggerEntranceAnimations();
      }
    }, 3000);
  }

  // Custom cursor for desktop
  initCursor() {
    if (!this.isTouch()) {
      this.cursor = document.getElementById('cursor');
      if (this.cursor) {
        this.updateCursor();
        this.initCursorEffects();
      }
    }
  }

  updateCursor() {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animateCursor = () => {
      const speed = 0.15;
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;
      
      if (this.cursor) {
        this.cursor.style.left = cursorX + 'px';
        this.cursor.style.top = cursorY + 'px';
      }
      
      requestAnimationFrame(animateCursor);
    };
    
    animateCursor();
  }

  initCursorEffects() {
    // Magnetic effect for buttons
    const magneticElements = document.querySelectorAll('.btn-magnetic');
    
    magneticElements.forEach(element => {
      element.addEventListener('mouseenter', () => {
        if (this.cursor) this.cursor.classList.add('cursor-hover');
      });
      
      element.addEventListener('mouseleave', () => {
        if (this.cursor) this.cursor.classList.remove('cursor-hover');
        element.style.transform = '';
      });
      
      element.addEventListener('mousemove', (e) => {
        const rect = element.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
      });
      
      element.addEventListener('mousedown', () => {
        if (this.cursor) this.cursor.classList.add('cursor-click');
      });
      
      element.addEventListener('mouseup', () => {
        if (this.cursor) this.cursor.classList.remove('cursor-click');
      });
    });
  }

  // Particle system
  initParticles() {
    this.particlesContainer = document.getElementById('particles');
    if (!this.particlesContainer) return;
    
    this.particles = [];
    this.maxParticles = this.getMaxParticles();
    
    this.createParticles();
    this.animateParticles();
  }

  getMaxParticles() {
    const width = window.innerWidth;
    if (width < 768) return 20; // Mobile
    if (width < 1024) return 30; // Tablet
    return 50; // Desktop
  }

  createParticles() {
    for (let i = 0; i < this.maxParticles; i++) {
      this.createParticle();
    }
  }

  createParticle() {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const startX = Math.random() * window.innerWidth;
    const duration = 15 + Math.random() * 10;
    const delay = Math.random() * 5;
    
    particle.style.left = startX + 'px';
    particle.style.animationDuration = duration + 's';
    particle.style.animationDelay = delay + 's';
    
    this.particlesContainer.appendChild(particle);
    this.particles.push(particle);
    
    // Remove particle after animation
    setTimeout(() => {
      if (particle.parentNode) {
        particle.parentNode.removeChild(particle);
        const index = this.particles.indexOf(particle);
        if (index > -1) {
          this.particles.splice(index, 1);
        }
      }
    }, (duration + delay) * 1000);
  }

  animateParticles() {
    const createNewParticle = () => {
      if (this.particles.length < this.maxParticles && !document.hidden) {
        this.createParticle();
      }
    };

    setInterval(createNewParticle, 800);
  }

  updateParticles() {
    this.maxParticles = this.getMaxParticles();
  }

  // Navigation functionality - FIXED
  initNavigation() {
    this.initMobileMenu();
    this.initSmoothScrolling();
    this.initActiveNavigation();
    this.initNavbarScroll();
  }

  initMobileMenu() {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
      navToggle.addEventListener('click', (e) => {
        e.preventDefault();
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
      });

      // Close menu when clicking on nav links
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          document.body.style.overflow = '';
        });
      });

      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          document.body.style.overflow = '';
        }
      });
    }
  }

  initSmoothScrolling() {
    // FIXED: Better smooth scrolling implementation
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
          const navbarHeight = document.getElementById('navbar')?.offsetHeight || 70;
          const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
          
          // Smooth scroll with better browser support
          if ('scrollBehavior' in document.documentElement.style) {
            window.scrollTo({
              top: targetPosition,
              behavior: 'smooth'
            });
          } else {
            // Fallback for older browsers
            this.smoothScrollTo(targetPosition, 1000);
          }
        }
      });
    });
  }

  // Fallback smooth scroll for older browsers
  smoothScrollTo(targetPosition, duration) {
    const startPosition = window.pageYOffset;
    const distance = targetPosition - startPosition;
    let startTime = null;

    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const run = this.easeInOutQuad(timeElapsed, startPosition, distance, duration);
      window.scrollTo(0, run);
      if (timeElapsed < duration) requestAnimationFrame(animation);
    };

    requestAnimationFrame(animation);
  }

  easeInOutQuad(t, b, c, d) {
    t /= d / 2;
    if (t < 1) return c / 2 * t * t + b;
    t--;
    return -c / 2 * (t * (t - 2) - 1) + b;
  }

  initActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0) return;
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const activeNavLink = document.querySelector(`.nav-link[data-section="${entry.target.id}"]`);
          
          navLinks.forEach(link => link.classList.remove('active'));
          if (activeNavLink) activeNavLink.classList.add('active');
        }
      });
    }, { threshold: 0.3, rootMargin: '-70px 0px 0px 0px' });
    
    sections.forEach(section => observer.observe(section));
  }

  initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      
      // Hide/show navbar on scroll for mobile
      if (window.innerWidth < 768) {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          navbar.style.transform = 'translateY(-100%)';
        } else {
          navbar.style.transform = 'translateY(0)';
        }
      }
      
      lastScrollY = currentScrollY;
    });
  }

  // Scroll animations
  initScrollAnimations() {
    this.observeElements();
    this.initParallaxEffects();
  }

  observeElements() {
    const animatedElements = document.querySelectorAll('.animate-reveal');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const delay = entry.target.dataset.delay || 0;
          setTimeout(() => {
            entry.target.classList.add('revealed');
          }, parseInt(delay));
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    
    animatedElements.forEach(element => observer.observe(element));
  }

  initParallaxEffects() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    if (floatingElements.length > 0) {
      window.addEventListener('scroll', this.throttle(() => {
        const scrollY = window.scrollY;
        
        floatingElements.forEach(element => {
          const speed = parseFloat(element.dataset.speed) || 1;
          const yPos = -(scrollY * speed * 0.1);
          element.style.transform = `translate3d(0, ${yPos}px, 0)`;
        });
      }, 16));
    }
  }

  // Typing animation
  initTypingAnimation() {
    const typingElement = document.getElementById('typingText');
    if (!typingElement) return;
    
    const texts = [
      'Developer & Analyst',
      'Data Scientist',
      'Full Stack Developer',
      'Machine Learning Engineer',
      'Business Intelligence Expert'
    ];
    
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    
    const typeSpeed = 100;
    const deleteSpeed = 50;
    const pauseTime = 2000;
    
    const type = () => {
      const currentText = texts[textIndex];
      
      if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
      }
      
      let timeout = typeSpeed;
      
      if (isDeleting) {
        timeout = deleteSpeed;
      }
      
      if (!isDeleting && charIndex === currentText.length) {
        timeout = pauseTime;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
      }
      
      setTimeout(type, timeout);
    };
    
    // Start typing animation after a delay
    setTimeout(type, 1000);
  }

  // Skill bar animations
  initSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const skillLevel = entry.target.dataset.skill;
          setTimeout(() => {
            entry.target.style.width = skillLevel + '%';
          }, 200);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => observer.observe(bar));
  }

  // Theme toggle - FIXED
  initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle?.querySelector('.theme-icon');
    
    if (!themeToggle || !themeIcon) return;
    
    // Check for saved theme preference or default to system preference
    let currentTheme = localStorage.getItem('theme');
    
    if (!currentTheme) {
      currentTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    
    // Apply initial theme
    this.setTheme(currentTheme);
    
    themeToggle.addEventListener('click', (e) => {
      e.preventDefault();
      const currentTheme = document.documentElement.getAttribute('data-color-scheme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      
      this.setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  setTheme(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    
    document.documentElement.setAttribute('data-color-scheme', theme);
    
    if (themeIcon) {
      themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    
    // Animate theme transition
    document.body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    setTimeout(() => {
      document.body.style.transition = '';
    }, 300);
  }

  // Contact form handling - FIXED
  initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      this.handleFormSubmission(contactForm);
    });

    // Real-time validation
    const formInputs = contactForm.querySelectorAll('input, textarea');
    formInputs.forEach(input => {
      input.addEventListener('blur', () => {
        this.validateField(input);
      });
      
      input.addEventListener('input', () => {
        this.clearFieldError(input);
      });
    });
  }

  validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    // Clear previous errors
    this.clearFieldError(field);
    
    if (field.hasAttribute('required') && !value) {
      isValid = false;
      this.showFieldError(field, 'This field is required');
    } else if (field.type === 'email' && value && !this.isValidEmail(value)) {
      isValid = false;
      this.showFieldError(field, 'Please enter a valid email address');
    }
    
    return isValid;
  }

  showFieldError(field, message) {
    field.style.borderColor = 'var(--color-error)';
    field.style.boxShadow = '0 0 0 3px rgba(192, 21, 47, 0.1)';
    
    const errorElement = document.createElement('div');
    errorElement.className = 'field-error';
    errorElement.textContent = message;
    errorElement.style.cssText = `
      color: var(--color-error);
      font-size: var(--text-sm);
      margin-top: var(--space-4);
      animation: shake 0.3s ease-in-out;
    `;
    
    field.parentNode.appendChild(errorElement);
  }

  clearFieldError(field) {
    field.style.borderColor = '';
    field.style.boxShadow = '';
    const errorElement = field.parentNode.querySelector('.field-error');
    if (errorElement) {
      errorElement.remove();
    }
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  handleFormSubmission(form) {
    const formInputs = form.querySelectorAll('input, textarea');
    const submitButton = form.querySelector('button[type="submit"]');
    const buttonText = submitButton?.querySelector('.btn-text');
    
    // Validate all fields
    let isFormValid = true;
    
    formInputs.forEach(input => {
      if (!this.validateField(input)) {
        isFormValid = false;
      }
    });
    
    if (!isFormValid) {
      this.showNotification('Please correct the errors and try again.', 'error');
      return;
    }
    
    // Show loading state
    if (buttonText) {
      buttonText.textContent = 'Sending...';
    }
    if (submitButton) {
      submitButton.setAttribute('disabled', 'true');
    }
    
    // Simulate form submission (replace with actual endpoint)
    setTimeout(() => {
      this.showNotification('Thank you! Your message has been sent successfully.', 'success');
      form.reset();
      
      if (buttonText) {
        buttonText.textContent = 'Send Message';
      }
      if (submitButton) {
        submitButton.removeAttribute('disabled');
      }
    }, 2000);
  }

  showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
      position: 'fixed',
      top: '20px',
      right: '20px',
      padding: 'var(--space-16) var(--space-20)',
      borderRadius: 'var(--radius-lg)',
      color: 'white',
      fontWeight: 'var(--font-weight-medium)',
      zIndex: 'var(--z-modal)',
      transform: 'translateX(400px)',
      transition: 'transform 0.3s ease-in-out',
      maxWidth: '300px',
      wordWrap: 'break-word',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)'
    });
    
    if (type === 'success') {
      notification.style.background = 'var(--color-success)';
    } else if (type === 'error') {
      notification.style.background = 'var(--color-error)';
    } else {
      notification.style.background = 'var(--color-info)';
    }
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
      notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      notification.style.transform = 'translateX(400px)';
      setTimeout(() => {
        if (notification.parentNode) {
          notification.parentNode.removeChild(notification);
        }
      }, 300);
    }, 5000);
  }

  // Performance optimizations
  initPerformanceOptimizations() {
    this.initLazyLoading();
    this.initReducedMotion();
    this.initBatteryOptimizations();
  }

  initLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window && images.length > 0) {
      const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            img.classList.remove('lazy');
            imageObserver.unobserve(img);
          }
        });
      });
      
      images.forEach(img => imageObserver.observe(img));
    }
  }

  initReducedMotion() {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    
    if (prefersReducedMotion.matches) {
      // Disable heavy animations
      document.body.classList.add('reduced-motion');
      
      // Stop particle system
      if (this.particlesContainer) {
        this.particlesContainer.style.display = 'none';
      }
    }
  }

  initBatteryOptimizations() {
    if ('getBattery' in navigator) {
      navigator.getBattery().then(battery => {
        if (battery.level < 0.2) {
          // Low battery - reduce animations
          document.body.classList.add('low-battery');
          if (this.particlesContainer) {
            this.particlesContainer.style.display = 'none';
          }
        }
      }).catch(() => {
        // Battery API not supported, continue normally
      });
    }
  }

  // Entrance animations
  triggerEntranceAnimations() {
    const heroTitle = document.querySelector('.hero-title');
    const heroLines = heroTitle?.querySelectorAll('.hero-line');
    
    heroLines?.forEach((line, index) => {
      setTimeout(() => {
        line.style.animation = 'slideInUp 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards';
      }, index * 200);
    });
  }

  // Event handlers
  handleResize() {
    this.updateViewportHeight();
    this.handleResponsiveLayout();
  }

  updateViewportHeight() {
    // Fix for mobile viewport height issues
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
  }

  handleResponsiveLayout() {
    const width = window.innerWidth;
    
    // Update particle count based on screen size
    if (this.particles) {
      const newMaxParticles = this.getMaxParticles();
      if (newMaxParticles !== this.maxParticles) {
        this.maxParticles = newMaxParticles;
      }
    }
    
    // Handle navigation layout changes
    if (width >= 768) {
      const navMenu = document.getElementById('navMenu');
      const navToggle = document.getElementById('navToggle');
      
      if (navMenu) navMenu.classList.remove('active');
      if (navToggle) navToggle.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  handleScroll() {
    this.updateScrollProgress();
  }

  updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Update scroll progress indicator if it exists
    const progressBar = document.querySelector('.scroll-progress-bar');
    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }
  }

  handleVisibilityChange() {
    if (document.hidden) {
      // Pause animations when page is not visible
      this.pauseAnimations();
    } else {
      // Resume animations when page becomes visible
      this.resumeAnimations();
    }
  }

  pauseAnimations() {
    document.body.classList.add('animations-paused');
  }

  resumeAnimations() {
    document.body.classList.remove('animations-paused');
  }

  // Utility functions
  isTouch() {
    return 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  }

  isMobile() {
    return window.innerWidth < 768;
  }

  throttle(func, limit) {
    let inThrottle;
    return function() {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  debounce(func, wait) {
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
}

// Initialize the application
new PortfolioApp();

// Additional CSS animations via JavaScript
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }
  
  .animations-paused * {
    animation-play-state: paused !important;
  }
  
  .reduced-motion *,
  .low-battery * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  
  /* Mobile-specific enhancements */
  @media (max-width: 767px) {
    .hero-section {
      min-height: calc(100vh - 70px);
      min-height: calc(var(--vh, 1vh) * 100 - 70px);
    }
    
    .navbar {
      transition: transform 0.3s ease;
    }
  }
  
  /* Touch-friendly improvements */
  @media (hover: none) and (pointer: coarse) {
    .btn, .nav-link, .project-link {
      min-height: 44px;
      min-width: 44px;
    }
    
    .skill-card, .project-card, .contact-card {
      transition: none;
    }
    
    .skill-card:active, .project-card:active, .contact-card:active {
      transform: scale(0.98);
    }
  }
`;

document.head.appendChild(style);

// Handle touch gestures for mobile navigation
let touchStartX = 0;
let touchStartY = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
}, { passive: true });

document.addEventListener('touchend', (e) => {
  const touchEndX = e.changedTouches[0].clientX;
  const touchEndY = e.changedTouches[0].clientY;
  
  const diffX = touchStartX - touchEndX;
  const diffY = touchStartY - touchEndY;
  
  // Swipe detection (minimum 100px swipe)
  if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 100) {
    if (diffX > 0) {
      // Swipe left - could trigger next section
      console.log('Swipe left detected');
    } else {
      // Swipe right - could trigger previous section
      console.log('Swipe right detected');
    }
  }
}, { passive: true });

// Prevent zoom on double tap for iOS
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = (new Date()).getTime();
  if (now - lastTouchEnd <= 300) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, false);

// Handle device orientation for better responsive experience
window.addEventListener('orientationchange', () => {
  // Hide address bar on mobile when orientation changes
  setTimeout(() => {
    window.scrollTo(0, 1);
  }, 500);
});