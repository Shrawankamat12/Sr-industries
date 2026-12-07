/* ============================================================
   SR INDUSTRIES — THREE.JS INTERACTIVE 3D HERO SCENE
   Contains: Large Lithium Pack, Floating Cylindrical Cells,
   Stylized Electric Scooter, Stylized E-Rickshaw, Energy Rings,
   Animated Lights, Particles & Mouse Parallax
============================================================ */
(function () {
  "use strict";

  const container = document.getElementById("hero-3d");
  if (!container) return;

  function renderFallback() {
    container.innerHTML =
      '<img src="assets/images/about-company.jpg" alt="SR INDUSTRIES Lithium Battery Solutions and EV Power Systems" class="hero-fallback">';
  }

  if (typeof THREE === "undefined") {
    renderFallback();
    return;
  }

  // WebGL support check
  try {
    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
    if (!gl) throw new Error("No WebGL");
  } catch (_) {
    renderFallback();
    return;
  }

  const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth < 768;

  const width = container.clientWidth || 560;
  const height = container.clientHeight || 500;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 100);
  camera.position.set(0, 1.1, 7.6);

  const renderer = new THREE.WebGLRenderer({
    antialias: !prefersReduce && !isMobile,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  // Lighting
  scene.add(new THREE.AmbientLight(0xdbeeff, 0.75));
  const keyLight = new THREE.DirectionalLight(0x13b7b0, 1.6);
  keyLight.position.set(5, 6, 5);
  scene.add(keyLight);

  const rimLight = new THREE.PointLight(0x0877d9, 2.2, 18);
  rimLight.position.set(-4.5, 2.5, 3.5);
  scene.add(rimLight);

  const glowLight = new THREE.PointLight(0x13b7b0, 1.8, 14);
  glowLight.position.set(2.5, -1.5, 3);
  scene.add(glowLight);

  const masterGroup = new THREE.Group();
  scene.add(masterGroup);

  // 1. LARGE LITHIUM BATTERY PACK
  const battery = new THREE.Group();
  const navyMat = new THREE.MeshStandardMaterial({
    color: 0x073b78,
    metalness: 0.65,
    roughness: 0.3,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x041d42,
    metalness: 0.7,
    roughness: 0.35,
  });
  const tealGlowMat = new THREE.MeshStandardMaterial({
    color: 0x13b7b0,
    emissive: 0x13b7b0,
    emissiveIntensity: 0.9,
    roughness: 0.2,
  });
  const electricGlowMat = new THREE.MeshStandardMaterial({
    color: 0x0877d9,
    emissive: 0x0877d9,
    emissiveIntensity: 0.55,
    metalness: 0.4,
    roughness: 0.25,
  });
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    metalness: 0.95,
    roughness: 0.18,
  });

  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(2.7, 1.5, 1.25), navyMat);
  battery.add(mainBody);

  const topPlate = new THREE.Mesh(new THREE.BoxGeometry(2.78, 0.14, 1.32), darkMetalMat);
  topPlate.position.y = 0.78;
  battery.add(topPlate);

  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.14, 1.35), darkMetalMat);
  basePlate.position.y = -0.78;
  battery.add(basePlate);

  const glowStripe = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.11, 1.29), tealGlowMat);
  glowStripe.position.y = 0.28;
  battery.add(glowStripe);

  // Cooling ribs
  for (let i = -3; i <= 3; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 1.28), electricGlowMat);
    rib.position.set(i * 0.32, -0.18, 0);
    battery.add(rib);
  }

  // Terminals + charge LEDs
  [-0.85, 0.85].forEach((x) => {
    const terminal = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.28, 16), silverMat);
    terminal.position.set(x, 0.96, 0);
    battery.add(terminal);
  });
  for (let i = 0; i < 4; i++) {
    const led = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 0.04), tealGlowMat);
    led.position.set(-0.3 + i * 0.2, 0.52, 0.64);
    battery.add(led);
  }

  battery.position.set(0, 0.15, 0);
  masterGroup.add(battery);

  // 2. FLOATING CYLINDRICAL BATTERY CELLS
  const cells = [];
  const cellCount = isMobile ? 5 : 8;
  for (let i = 0; i < cellCount; i++) {
    const cellGroup = new THREE.Group();
    const cyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.85, isMobile ? 12 : 20),
      electricGlowMat
    );
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.08, 12), silverMat);
    cap.position.y = 0.45;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.168, 0.168, 0.1, 16), tealGlowMat);
    band.position.y = 0.22;
    cellGroup.add(cyl, cap, band);

    const angle = (i / cellCount) * Math.PI * 2;
    const radius = 2.45;
    cellGroup.position.set(
      Math.cos(angle) * radius,
      Math.sin(angle * 2) * 0.55,
      Math.sin(angle) * radius * 0.72
    );
    cellGroup.userData = {
      baseY: cellGroup.position.y,
      angle,
      radius,
      speed: 0.7 + (i % 3) * 0.25,
    };
    masterGroup.add(cellGroup);
    cells.push(cellGroup);
  }

  // 3. STYLIZED 3D ELECTRIC SCOOTER
  const scooter = new THREE.Group();
  const wheelGeo = new THREE.TorusGeometry(0.28, 0.08, 10, 22);
  const wheelFront = new THREE.Mesh(wheelGeo, darkMetalMat);
  wheelFront.position.set(0.62, -0.32, 0);
  const wheelRear = new THREE.Mesh(wheelGeo, darkMetalMat);
  wheelRear.position.set(-0.62, -0.32, 0);
  const deck = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.14, 0.34), tealGlowMat);
  deck.position.set(0, -0.22, 0);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 1.05, 12), silverMat);
  stem.position.set(0.52, 0.28, 0);
  stem.rotation.z = 0.22;
  const handlebar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.52, 10), tealGlowMat);
  handlebar.rotation.x = Math.PI / 2;
  handlebar.position.set(0.42, 0.78, 0);
  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.14, 0.28), navyMat);
  seat.position.set(-0.36, 0.18, 0);
  const seatPost = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.36, 0.24), electricGlowMat);
  seatPost.position.set(-0.42, -0.02, 0);
  scooter.add(wheelFront, wheelRear, deck, stem, handlebar, seat, seatPost);
  scooter.position.set(-2.35, -1.05, 1.05);
  scooter.scale.setScalar(0.88);
  masterGroup.add(scooter);

  // 4. STYLIZED 3D E-RICKSHAW
  const rickshaw = new THREE.Group();
  const rWheelFront = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 18), darkMetalMat);
  rWheelFront.position.set(0.7, -0.38, 0);
  const rWheelBackL = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 18), darkMetalMat);
  rWheelBackL.position.set(-0.55, -0.38, 0.42);
  const rWheelBackR = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.07, 8, 18), darkMetalMat);
  rWheelBackR.position.set(-0.55, -0.38, -0.42);
  const rBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.85), navyMat);
  rBase.position.set(-0.05, -0.22, 0);
  const rCabin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.55, 0.82), electricGlowMat);
  rCabin.position.set(-0.32, 0.12, 0);
  const rRoof = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.08, 0.88), tealGlowMat);
  rRoof.position.set(-0.15, 0.82, 0);
  [
    [0.35, 0.4, 0.38],
    [0.35, 0.4, -0.38],
    [-0.72, 0.4, 0.38],
    [-0.72, 0.4, -0.38],
  ].forEach(([px, py, pz]) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), silverMat);
    pillar.position.set(px, py, pz);
    rickshaw.add(pillar);
  });
  rickshaw.add(rWheelFront, rWheelBackL, rWheelBackR, rBase, rCabin, rRoof);
  rickshaw.position.set(2.3, -1.0, 0.95);
  rickshaw.scale.setScalar(0.84);
  masterGroup.add(rickshaw);

  // 5. ENERGY RINGS
  const rings = [];
  [2.15, 2.75].forEach((radius, idx) => {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.025, 10, isMobile ? 60 : 96),
      new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0x13b7b0 : 0x0877d9,
        transparent: true,
        opacity: 0.72,
      })
    );
    ring.rotation.x = Math.PI / (idx === 0 ? 2.3 : 2.6);
    ring.rotation.y = idx === 0 ? 0.25 : -0.25;
    ring.position.y = 0.12;
    masterGroup.add(ring);
    rings.push(ring);
  });

  // 6. FLOATING ENERGY PARTICLES
  const particleCount = prefersReduce ? 30 : isMobile ? 75 : 170;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 14;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({
    color: 0x4de6df,
    size: 0.055,
    transparent: true,
    opacity: 0.85,
  });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  // Slide focus state
  let targetGroupRotY = 0;
  window.setHero3DSlide = function (index) {
    const angles = [0, 0.45, -0.45];
    targetGroupRotY = angles[index % angles.length] || 0;
  };

  // Mouse parallax
  let mx = 0;
  let my = 0;
  window.addEventListener(
    "mousemove",
    (e) => {
      mx = (e.clientX / window.innerWidth - 0.5) * 2;
      my = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // Animation loop
  const clock = new THREE.Clock();
  let rafId = null;

  function animate() {
    rafId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    if (!prefersReduce) {
      battery.rotation.y = Math.sin(t * 0.45) * 0.28;
      battery.rotation.x = Math.sin(t * 0.28) * 0.06;
      battery.position.y = 0.15 + Math.sin(t * 1.1) * 0.08;

      cells.forEach((c, idx) => {
        const a = c.userData.angle + t * 0.22;
        c.position.x = Math.cos(a) * c.userData.radius;
        c.position.z = Math.sin(a) * c.userData.radius * 0.72;
        c.position.y = c.userData.baseY + Math.sin(t * c.userData.speed + idx) * 0.18;
        c.rotation.y += 0.014;
      });

      scooter.position.y = -1.05 + Math.sin(t * 1.3) * 0.08;
      scooter.rotation.y = 0.35 + Math.sin(t * 0.5) * 0.18;

      rickshaw.position.y = -1.0 + Math.cos(t * 1.2) * 0.08;
      rickshaw.rotation.y = -0.4 + Math.cos(t * 0.5) * 0.18;

      rings.forEach((r, i) => {
        r.rotation.z += 0.006 * (i === 0 ? 1 : -1.3);
      });

      particles.rotation.y = t * 0.03;
      glowLight.intensity = 1.6 + Math.sin(t * 2.2) * 0.35;
    }

    masterGroup.rotation.y += (targetGroupRotY - masterGroup.rotation.y) * 0.04;
    camera.position.x += (mx * 0.55 - camera.position.x) * 0.05;
    camera.position.y += (1.1 + my * -0.35 - camera.position.y) * 0.05;
    camera.lookAt(0, 0.05, 0);

    renderer.render(scene, camera);
  }

  animate();

  // Resize handler
  window.addEventListener("resize", () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Pause rendering when tab is hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      animate();
    }
  });
})();
