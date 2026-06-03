// Three.js WebGL Scene Setup
// Using globally loaded THREE library

export function initScene3D() {
  const canvas = document.querySelector('#webgl-canvas');
  if (!canvas) return;

  // Scene
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x030305, 0.007);

  // Camera
  const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 80;
  camera.position.y = 10;

  // Renderer
  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance"
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.2);
  scene.add(ambientLight);

  const mainLight = new THREE.PointLight(0x00f5d4, 2, 200);
  mainLight.position.set(0, 30, 50);
  scene.add(mainLight);

  const secondaryLight = new THREE.PointLight(0xff0055, 3, 200);
  secondaryLight.position.set(-50, -30, -50);
  scene.add(secondaryLight);

  // 1. STARFIELD / PARTICLE FIELD
  const particlesCount = 1200;
  const positions = new Float32Array(particlesCount * 3);
  const colors = new Float32Array(particlesCount * 3);
  
  const colorTeal = new THREE.Color(0x00f5d4);
  const colorCrimson = new THREE.Color(0xff0055);
  const colorWhite = new THREE.Color(0xffffff);

  for (let i = 0; i < particlesCount; i++) {
    // Distribute particles in a large sphere
    const radius = 100 + Math.random() * 150;
    const u = Math.random();
    const v = Math.random();
    const theta = u * 2.0 * Math.PI;
    const phi = Math.acos(2.0 * v - 1.0);
    
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = z;

    // Color mixing (mostly teal/crimson, some white)
    const rand = Math.random();
    let mixedColor = colorWhite;
    if (rand < 0.5) {
      mixedColor = colorTeal;
    } else if (rand < 0.9) {
      mixedColor = colorCrimson;
    }

    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
  }

  const particlesGeometry = new THREE.BufferGeometry();
  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Custom shader-like point material for soft circular particles
  const particleMaterial = new THREE.PointsMaterial({
    size: 2.2,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particleField = new THREE.Points(particlesGeometry, particleMaterial);
  scene.add(particleField);

  // 2. FUTURISTIC TECH GRID
  // Recedes into the distance
  const gridHelper = new THREE.GridHelper(300, 60, 0x00f5d4, 0x1a1a2e);
  gridHelper.position.y = -35;
  gridHelper.material.opacity = 0.15;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  // Secondary grid for depth layering
  const gridHelper2 = new THREE.GridHelper(300, 60, 0xff0055, 0x12121c);
  gridHelper2.position.y = -34.8;
  gridHelper2.rotation.y = Math.PI / 4;
  gridHelper2.material.opacity = 0.08;
  gridHelper2.material.transparent = true;
  scene.add(gridHelper2);

  // 3. CENTRAL HOLOGRAPHIC GEOMETRY
  const holoGroup = new THREE.Group();
  
  // Wireframe shape
  const holoGeometry = new THREE.IcosahedronGeometry(15, 1);
  const holoMaterial = new THREE.MeshBasicMaterial({
    color: 0x00f5d4,
    wireframe: true,
    transparent: true,
    opacity: 0.1,
    blending: THREE.AdditiveBlending
  });
  const holoMesh = new THREE.Mesh(holoGeometry, holoMaterial);
  holoGroup.add(holoMesh);

  // Outer ring orbiting the hologram
  const ringGeometry = new THREE.RingGeometry(22, 22.5, 64);
  const ringMaterial = new THREE.MeshBasicMaterial({
    color: 0xff0055,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.15,
    blending: THREE.AdditiveBlending
  });
  const ringMesh = new THREE.Mesh(ringGeometry, ringMaterial);
  ringMesh.rotation.x = Math.PI / 2;
  holoGroup.add(ringMesh);

  // Vertices points
  const pointsMaterial = new THREE.PointsMaterial({
    color: 0x00f5d4,
    size: 1.2,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending
  });
  const holoPoints = new THREE.Points(holoGeometry, pointsMaterial);
  holoGroup.add(holoPoints);

  scene.add(holoGroup);
  holoGroup.position.set(0, 5, 0);

  // 4. INTERACTION SYSTEM VARIABLES
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  const windowHalfX = window.innerWidth / 2;
  const windowHalfY = window.innerHeight / 2;

  // Track Mouse Movements
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX - windowHalfX) * 0.05;
    mouseY = (e.clientY - windowHalfY) * 0.05;
  });

  // Track Scroll Position for Z-depth travel
  let scrollProgress = 0;
  window.addEventListener('scroll', () => {
    const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (totalScroll > 0) {
      scrollProgress = window.pageYOffset / totalScroll;
    }
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  });

  // Performance/FPS HUD counter helper
  let lastTime = performance.now();
  let frameCount = 0;
  const fpsDisplay = document.querySelector('#fps-counter');

  // 5. ANIMATION LOOP
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Subtle drift rotation of particle fields
    particleField.rotation.y = time * 0.015;
    particleField.rotation.x = time * 0.005;

    // Grid forward travel (locomotion illusion)
    gridHelper.position.z = (time * 8) % 10;
    gridHelper2.position.z = (time * 5) % 10;

    // Spin hologram
    holoGroup.rotation.y = time * 0.15;
    holoGroup.rotation.x = time * 0.08;
    ringMesh.rotation.z = -time * 0.3;

    // React to mouse movement (smooth interpolation)
    targetX += (mouseX - targetX) * 0.08;
    targetY += (mouseY - targetY) * 0.08;

    // Camera offset from mouse
    camera.position.x = targetX * 0.6;
    camera.position.y = 10 - targetY * 0.6;
    
    // Zoom/Move camera on scroll progress (flight trajectory)
    // Z starts at 80 (hero), and goes to 30 (bottom contact)
    camera.position.z = 80 - scrollProgress * 55;
    
    // Slight yaw rotation corresponding to mouse
    camera.lookAt(new THREE.Vector3(0, 5 - scrollProgress * 5, 0));

    // Dynamic coloring based on scroll
    // Turn grid and hologram redder towards contact section
    const currentHue = 0.5 + scrollProgress * 0.4; // shift hue
    if (holoMaterial.color) {
      // Lerp color from Teal (0x00f5d4) to Crimson (0xff0055)
      holoMaterial.color.setHSL(0.48 - scrollProgress * 0.5, 1, 0.48);
      pointsMaterial.color.setHSL(0.48 - scrollProgress * 0.5, 1, 0.48);
      mainLight.color.setHSL(0.48 - scrollProgress * 0.5, 1, 0.48);
    }

    renderer.render(scene, camera);

    // Frame counter diagnostics
    frameCount++;
    const now = performance.now();
    if (now >= lastTime + 1000) {
      if (fpsDisplay) {
        const fps = (frameCount * 1000) / (now - lastTime);
        fpsDisplay.textContent = fps.toFixed(2);
      }
      frameCount = 0;
      lastTime = now;
    }
  }

  animate();
}
