// GSAP Animations and ScrollTriggers
// Using globally loaded GSAP and ScrollTrigger libraries

export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);

  // 1. PRELOADER & HERO INTRO SEQUENCE
  const preloader = document.querySelector('#preloader');
  const progressBar = document.querySelector('.progress-bar');
  
  if (preloader) {
    // Simulate loading progress
    let width = 0;
    const interval = setInterval(() => {
      width += Math.floor(Math.random() * 20) + 5;
      if (width >= 100) {
        width = 100;
        clearInterval(interval);
        
        // Hide preloader
        setTimeout(() => {
          preloader.classList.add('fade-out');
          playHeroIntro();
        }, 300);
      }
      progressBar.style.width = width + '%';
    }, 80);
  } else {
    playHeroIntro();
  }

  function playHeroIntro() {
    const tl = gsap.timeline();

    // Stagger reveal of hero components
    tl.to('.header', {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: 'power4.out'
    });

    tl.from('.system-status', {
      opacity: 0,
      y: -20,
      duration: 0.6,
      ease: 'power3.out'
    }, '-=0.5');

    tl.from('.hero-title-container', {
      opacity: 0,
      y: 50,
      scale: 0.98,
      duration: 1.2,
      ease: 'power4.out'
    }, '-=0.4');

    tl.from('.hero-subtitle', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.8');

    tl.from('.hero-tagline', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    tl.from('.hero-actions', {
      opacity: 0,
      y: 20,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.6');

    tl.from('.hero-hud', {
      opacity: 0,
      duration: 1,
      ease: 'power2.out'
    }, '-=0.4');
  }

  // 2. SCROLL TRIGGER REVEALS
  // Stagger animate cards on scroll enter
  const revealSections = document.querySelectorAll('.section');
  revealSections.forEach((section) => {
    // Skip hero since it has a loader intro
    if (section.id === 'hero') return;

    const tag = section.querySelector('.section-tag');
    const title = section.querySelector('.section-title');
    const line = section.querySelector('.header-line');
    const panels = section.querySelectorAll('.glass-panel');

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 75%',
        toggleActions: 'play none none none'
      }
    });

    if (tag) tl.from(tag, { opacity: 0, y: 15, duration: 0.4 });
    if (title) tl.from(title, { opacity: 0, y: 20, duration: 0.6 }, '-=0.2');
    if (line) tl.from(line, { width: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3');
    
    if (panels.length > 0) {
      tl.from(panels, {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.3');
    }
  });

  // 3. 3D PARALLAX CARD TILT EFFECT
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position inside element
      const y = e.clientY - rect.top;  // y position inside element
      
      const width = rect.width;
      const height = rect.height;
      
      // Calculate rotation angles based on cursor offset (-10 to 10 degrees)
      const rotateX = -(y - height / 2) / (height / 2) * 8;
      const rotateY = (x - width / 2) / (width / 2) * 8;
      
      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        scale: 1.015,
        duration: 0.2,
        ease: 'power2.out',
        transformPerspective: 1000,
        overwrite: 'auto'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        scale: 1,
        duration: 0.6,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    });
  });

  // 4. MOBILE MENU INTERACTION
  const mobileToggle = document.querySelector('#mobile-toggle');
  const mobileOverlay = document.querySelector('#mobile-nav-overlay');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (mobileToggle && mobileOverlay) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.classList.toggle('active');
      mobileOverlay.classList.toggle('active', isOpen);

      if (isOpen) {
        document.body.style.overflow = 'hidden';
        // Stagger slide mobile nav items
        gsap.fromTo(mobileLinks, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.5, ease: 'power3.out', delay: 0.2 }
        );
      } else {
        document.body.style.overflow = '';
      }
    });

    // Close menu when links are clicked
    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // 5. SECURE INPUT FIELD INTERACTIVE SHADER/GLOW LINES
  const inputs = document.querySelectorAll('.input-wrapper input, .input-wrapper textarea');
  inputs.forEach((input) => {
    input.addEventListener('focus', () => {
      const parent = input.closest('.glass-panel');
      if (parent) {
        gsap.to(parent, {
          borderColor: 'rgba(0, 245, 212, 0.3)',
          boxShadow: '0 8px 32px 0 rgba(0, 245, 212, 0.08)',
          duration: 0.3
        });
      }
    });

    input.addEventListener('blur', () => {
      const parent = input.closest('.glass-panel');
      if (parent) {
        gsap.to(parent, {
          borderColor: 'rgba(255, 255, 255, 0.05)',
          boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.8)',
          duration: 0.4
        });
      }
    });
  });

  // 6. SCROLL HIGHLIGHT FOR ACTIVE NAV LINKS
  window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href').slice(1) === current) {
        link.classList.add('active');
      }
    });
  });

  // 7. GLOBAL HERO TITLE PARALLAX TILT
  const heroSection = document.querySelector('#hero');
  const heroTitle3D = document.querySelector('.hero-title-3d');
  if (heroSection && heroTitle3D) {
    heroSection.addEventListener('mousemove', (e) => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      // Normalized coordinates: -1 to 1
      const mouseX = (e.clientX - width / 2) / (width / 2);
      const mouseY = (e.clientY - height / 2) / (height / 2);
      
      // Calculate smooth tilt values (max 8 degrees vertical, 10 degrees horizontal)
      const tiltX = -mouseY * 8;
      const tiltY = mouseX * 10;
      
      // Apply 3D transform using GSAP
      gsap.to(heroTitle3D, {
        rotateX: tiltX,
        rotateY: tiltY,
        x: mouseX * 15,
        y: mouseY * 15,
        duration: 0.8,
        ease: 'power2.out',
        transformPerspective: 1200,
        overwrite: 'auto'
      });
    });
    
    // Reset positioning when cursor leaves hero section
    heroSection.addEventListener('mouseleave', () => {
      gsap.to(heroTitle3D, {
        rotateX: 0,
        rotateY: 0,
        x: 0,
        y: 0,
        duration: 1.5,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    });
  }
}
