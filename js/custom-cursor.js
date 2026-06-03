// Custom Magnetic Cursor and Interactions
// Using globally loaded GSAP library

export function initCustomCursor() {
  const cursor = document.querySelector('#custom-cursor');
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');

  if (!cursor || !dot || !ring) return;

  let mouse = { x: 0, y: 0 };
  let dotPos = { x: 0, y: 0 };
  let ringPos = { x: 0, y: 0 };

  // Set initial position out of view
  mouse.x = window.innerWidth / 2;
  mouse.y = window.innerHeight / 2;
  dotPos.x = mouse.x;
  dotPos.y = mouse.y;
  ringPos.x = mouse.x;
  ringPos.y = mouse.y;

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  // Smooth lerp loop
  function updateCursor() {
    // Dot positioning (slight lag for fluidity)
    dotPos.x += (mouse.x - dotPos.x) * 0.25;
    dotPos.y += (mouse.y - dotPos.y) * 0.25;
    
    // Ring positioning (more lag for trailing effect)
    ringPos.x += (mouse.x - ringPos.x) * 0.15;
    ringPos.y += (mouse.y - ringPos.y) * 0.15;

    // Apply styles
    dot.style.transform = `translate3d(${dotPos.x}px, ${dotPos.y}px, 0)`;
    ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0)`;

    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Hide cursor when leaving window
  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });

  // HOVER STATES AND MAGNETIC PULL EFFECTS
  const interactiveElements = document.querySelectorAll('.magnetic-target, a, button, input, textarea, select');

  interactiveElements.forEach((el) => {
    // Standard Cursor Hover Expansions
    el.addEventListener('mouseenter', () => {
      cursor.classList.add('hovered');
    });

    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovered');
      
      // Reset magnetic element transform if applicable
      if (el.classList.contains('magnetic-target')) {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: 'power3.out'
        });
      }
    });

    // Magnetic Pull Logic
    if (el.classList.contains('magnetic-target')) {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        
        // Calculate offset from center of element
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Distance from center to mouse
        const deltaX = e.clientX - centerX;
        const deltaY = e.clientY - centerY;
        
        // Apply micro displacement (pull strength max 12px)
        const strength = 12;
        const xDisplacement = (deltaX / rect.width) * strength;
        const yDisplacement = (deltaY / rect.height) * strength;

        gsap.to(el, {
          x: xDisplacement,
          y: yDisplacement,
          duration: 0.3,
          ease: 'power2.out'
        });
      });
    }
  });
}
