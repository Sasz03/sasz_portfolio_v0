// Main Entrypoint Script
// Orchestrates initialization of all modules

import { initScene3D } from './scene3d.js';
import { initCustomCursor } from './custom-cursor.js';
import { initAnimations } from './animations.js';

document.addEventListener('DOMContentLoaded', () => {
  // Console Branding Logs
  console.log(
    '%c[SASZ] SYSTEM DIAGNOSTICS: INITIALIZING PROTOCOLS...',
    'color: #00f5d4; font-family: monospace; font-size: 13px; font-weight: bold;'
  );

  try {
    // 1. Initialize 3D Engine
    initScene3D();
    console.log('%c[OK] WEBGL 3D BACKGROUND ENGINE ONLINE', 'color: #00ff66; font-family: monospace;');

    // 2. Initialize Custom Cursor & Magnetic Interactions
    initCustomCursor();
    console.log('%c[OK] CUSTOM MAGNETIC INTERACTIVE CURSOR ACTIVE', 'color: #00ff66; font-family: monospace;');

    // 3. Initialize Animations & Triggers
    initAnimations();
    console.log('%c[OK] GSAP ENGINE & SCROLL TRIGGERS ENGAGED', 'color: #00ff66; font-family: monospace;');
    
    console.log(
      '%c[SASZ] SYSTEM DECRYPTION COMPLETE // ALL SYSTEMS STATUS: NOMINAL',
      'color: #00f5d4; font-family: monospace; font-size: 11px; font-weight: bold;'
    );
  } catch (error) {
    console.error(
      '%c[FATAL] PROTOCOL INITIALIZATION FAILURE:',
      'color: #ff0055; font-weight: bold; font-family: monospace;',
      error
    );
  }
});
