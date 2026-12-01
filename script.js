/**
 * Jayanta Portfolio — Hamish Williams (hamishw.com) 1:1 Engine
 * Three.js 3D Displacement Sphere, Cycling DecoderText Animation & 3D Mockup Parallax
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // 2. Setup Official Google Antigravity Interactive Vector-Field Particle Background
  initAntigravityCanvas();

  // 3. Three.js Sphere (Disabled in favor of clean Google Antigravity interactive canvas)
  // initDisplacementSphere();

  // 4. Setup The Signature Hamish Cycling Discipline DecoderText Animation (+ Animator -> + Developer)
  initDisciplineDecoderAnimation();

  // 5. Setup Scroll Decoder Text on Section Headings
  initScrollDecoderAnimation();

  // 6. Setup 3D Device Perspective Parallax on Hover
  initDevice3DParallax();

  // 7. Setup Theme Toggle (Dark / Light)
  initThemeToggle();

  // 8. Navigation & Live Clock
  initNavigation();
  initLiveClock();

  // 9. Interactive Fullscreen CV Modal
  initCvModal();

  // 10. Scroll Progress, Reveal Animations & Copy Toast
  initScrollProgress();
  initScrollReveal();
  initCopyToClipboard();

  // 11. Advanced Modules: 73+ Live Client Vault, Case Brief Modal, Ctrl+K Command Palette & Desktop Cursor
  initProjectVault();
  initCaseBriefModal();
  initCommandPalette();
  initCustomCursor();
});

/* ===================================================================
   1. Three.js WebGL Interactive Displacement Sphere
   =================================================================== */
function initDisplacementSphere() {
  const canvas = document.getElementById('webgl-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    45,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.z = 5.8;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Lighting setup for Hamish iridescent cyan / emerald aesthetic
  const ambientLight = new THREE.AmbientLight(0x0c0c0c, 3.2);
  scene.add(ambientLight);

  const cyanLight = new THREE.PointLight(0x00F0FF, 3.8, 50);
  cyanLight.position.set(4, 3, 4);
  scene.add(cyanLight);

  const neonGreenLight = new THREE.PointLight(0x00E599, 3.0, 50);
  neonGreenLight.position.set(-4, -2, 3);
  scene.add(neonGreenLight);

  const purpleBacklight = new THREE.PointLight(0xA855F7, 2.2, 50);
  purpleBacklight.position.set(0, 4, -4);
  scene.add(purpleBacklight);

  // Sphere Geometry
  const radius = 1.65;
  const geometry = new THREE.IcosahedronGeometry(radius, 40);

  // Cache original vertex positions for displacement calculations
  const positionAttribute = geometry.attributes.position;
  const originalPositions = new Float32Array(positionAttribute.array);

  // High-End Metallic Physical Material
  const material = new THREE.MeshPhysicalMaterial({
    color: 0x111111,
    roughness: 0.18,
    metalness: 0.45,
    clearcoat: 0.9,
    clearcoatRoughness: 0.1,
    reflectivity: 0.95,
  });

  const sphere = new THREE.Mesh(geometry, material);
  // Positioned slightly to right on desktop matching Hamish's hero layout
  sphere.position.set(window.innerWidth > 1024 ? 1.6 : 0, 0, 0);
  scene.add(sphere);

  // Mouse Interaction Variables
  let mouseX = 0;
  let mouseY = 0;
  let targetX = 0;
  let targetY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  // Procedural noise approximation using multi-frequency harmonic waves
  function noise(x, y, z, time) {
    return (
      Math.sin(x * 1.6 + time * 1.3) * Math.cos(y * 1.6 + time * 0.9) * 0.5 +
      Math.sin(y * 2.3 - time * 1.5) * Math.cos(z * 2.3 + time * 1.2) * 0.3 +
      Math.sin(z * 3.2 + time * 1.8) * Math.cos(x * 3.2 - time * 1.4) * 0.2
    );
  }

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime() * 0.75;

    // Smooth inertia tracking
    targetX += (mouseX - targetX) * 0.05;
    targetY += (mouseY - targetY) * 0.05;

    sphere.rotation.y = time * 0.18 + targetX * 0.6;
    sphere.rotation.x = targetY * 0.4;

    // Point lights follow cursor smoothly
    cyanLight.position.x = 4 + targetX * 2.5;
    cyanLight.position.y = 3 + targetY * 2.5;

    // Morph vertices along normals using procedural noise
    const positions = geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      const ox = originalPositions[i];
      const oy = originalPositions[i + 1];
      const oz = originalPositions[i + 2];

      const length = Math.sqrt(ox * ox + oy * oy + oz * oz);
      const nx = ox / length;
      const ny = oy / length;
      const nz = oz / length;

      const displacement = noise(nx, ny, nz, time) * 0.38;
      const newRadius = radius + displacement;

      positions[i] = nx * newRadius;
      positions[i + 1] = ny * newRadius;
      positions[i + 2] = nz * newRadius;
    }

    geometry.attributes.position.needsUpdate = true;
    geometry.computeVertexNormals();

    renderer.render(scene, camera);
  }

  animate();

  // Resize Handler
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    sphere.position.set(window.innerWidth > 1024 ? 1.6 : 0, 0, 0);
  });
}

/* ===================================================================
   2. Signature Discipline Cycling DecoderText Animation (+ Animator -> + Developer)
   =================================================================== */
function initDisciplineDecoderAnimation() {
  const textEl = document.getElementById('discipline-text');
  if (!textEl) return;

  const DISCIPLINES = ['Shopify Developer', 'Web Designer', 'Frontend Dev', 'UI/UX Specialist', 'Liquid Expert'];
  // Slim ASCII/hex glyphs prevent wide character jitter and mobile horizontal overflow
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/_+#*';

  let currentIndex = 0;

  function scrambleToWord(targetWord) {
    let iteration = 0;
    const maxIterations = targetWord.length * 2.6;

    clearInterval(textEl._scrambleInterval);

    textEl._scrambleInterval = setInterval(() => {
      textEl.textContent = targetWord
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration / 2.6) {
            return targetWord[index];
          }
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      if (iteration >= maxIterations) {
        textEl.textContent = targetWord;
        clearInterval(textEl._scrambleInterval);
      }

      iteration += 1;
    }, 45); // Slower, relaxed scramble transition
  }

  // Initial scramble on load
  setTimeout(() => {
    scrambleToWord(DISCIPLINES[0]);
  }, 600);

  // Cycle every 4.8 seconds (slower, comfortably readable)
  setInterval(() => {
    currentIndex = (currentIndex + 1) % DISCIPLINES.length;
    scrambleToWord(DISCIPLINES[currentIndex]);
  }, 4800);
}

/* ===================================================================
   3. Scroll Decoder Animation on Headings
   =================================================================== */
function initScrollDecoderAnimation() {
  const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_+#*';

  function decodeElement(element) {
    const targetText = element.getAttribute('data-text') || element.textContent;
    let iteration = 0;
    const maxIterations = targetText.length * 2;

    clearInterval(element._decodeInterval);

    element._decodeInterval = setInterval(() => {
      element.textContent = targetText
        .split('')
        .map((char, index) => {
          if (char === ' ') return ' ';
          if (index < iteration / 2) {
            return targetText[index];
          }
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      if (iteration >= maxIterations) {
        element.textContent = targetText;
        clearInterval(element._decodeInterval);
      }

      iteration += 1;
    }, 25);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        decodeElement(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.decoder-heading').forEach(el => observer.observe(el));
}

/* ===================================================================
   4. 3D Perspective Device Mockup Parallax
   =================================================================== */
function initDevice3DParallax() {
  const containers = document.querySelectorAll('.perspective-container');

  containers.forEach(container => {
    const device = container.querySelector('.laptop-device, .phone-device');
    if (!device) return;

    container.addEventListener('mousemove', (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      const rotateY = (x / (rect.width / 2)) * 14;
      const rotateX = -(y / (rect.height / 2)) * 12;

      device.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.03)`;
    });

    container.addEventListener('mouseleave', () => {
      device.style.transform = '';
    });
  });
}

/* ===================================================================
   5. Theme Toggle Box (Dark / Light Mode with Persistence + Mobile Sync)
   =================================================================== */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle-btn');
  const mobileToggleBtn = document.getElementById('theme-toggle-btn-mobile');
  if (!toggleBtn && !mobileToggleBtn) return;

  const savedTheme = localStorage.getItem('jb-theme');
  let isDark = savedTheme ? savedTheme === 'dark' : true;

  function applyTheme(dark) {
    const iconHtml = dark
      ? '<span class="text-base text-white/90">☾</span>'
      : '<span class="text-base text-slate-900">☼</span>';

    if (dark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    if (toggleBtn) toggleBtn.innerHTML = iconHtml;
    if (mobileToggleBtn) mobileToggleBtn.innerHTML = iconHtml;

    if (typeof window._updateAntigravityTheme === 'function') {
      window._updateAntigravityTheme(dark);
    }
  }

  applyTheme(isDark);

  function handleToggle() {
    isDark = !isDark;
    localStorage.setItem('jb-theme', isDark ? 'dark' : 'light');
    applyTheme(isDark);
  }

  if (toggleBtn) toggleBtn.addEventListener('click', handleToggle);
  if (mobileToggleBtn) mobileToggleBtn.addEventListener('click', handleToggle);
}

/* ===================================================================
   6. Navigation & Scroll Tracking
   =================================================================== */
function initNavigation() {
  const mobileToggle = document.getElementById('mobile-toggle-btn');
  const mobileClose = document.getElementById('mobile-close-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileItems = document.querySelectorAll('.mobile-item');
  const navLinks = document.querySelectorAll('.vertical-nav-item');
  const sections = document.querySelectorAll('section[id]');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      mobileDrawer.classList.toggle('open');
    });

    if (mobileClose) {
      mobileClose.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    }

    mobileItems.forEach(item => {
      item.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
      });
    });
  }

  // Active Section Spy
  window.addEventListener('scroll', () => {
    const scrollPos = window.pageYOffset + 240;

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, { passive: true });
}

/* ===================================================================
   7. Live Local Clock
   =================================================================== */
function initLiveClock() {
  const clockEl = document.getElementById('live-clock');
  if (!clockEl) return;

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    clockEl.textContent = `LOCAL // ${hours}:${minutes}:${seconds} IST`;
  }

  setInterval(updateClock, 1000);
  updateClock();
}

/* ===================================================================
   8. Official Google Antigravity (https://antigravity.google/oauth-callback)
   Exact WebGL Shader & Vector Field Simulation:
   - 12,500+ oriented rounded pill dashes (sdRoundBox GLSL)
   - Tangential vector-field streamlines aligned along field rotation (-angle + noiseAngle)
   - Dynamic cursor gravitational ring with harmonic radius pulsation
   - 3-stop Google gradient palette (Electric Blue, Coral Red, Sun Yellow)
   - Seamless all-hover cursor tracking across the entire screen
   =================================================================== */
function initAntigravityCanvas() {
  const canvas = document.getElementById('antigravity-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    40,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 3.1;

  const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  // Generate 3,200 refined particles (clean, spacious, non-hazy)
  const particleCount = 3200;
  const positions = new Float32Array(particleCount * 3);
  const seeds = new Float32Array(particleCount * 4);
  const gridSize = Math.ceil(Math.sqrt(particleCount));
  let pIdx = 0;

  for (let gy = 0; gy < gridSize && pIdx < particleCount; gy++) {
    for (let gx = 0; gx < gridSize && pIdx < particleCount; gx++) {
      const u = (gx / (gridSize - 1)) * 2.6 - 1.3;
      const v = (gy / (gridSize - 1)) * 2.6 - 1.3;
      const jx = u + (Math.random() - 0.5) * (2.6 / gridSize) * 0.95;
      const jy = v + (Math.random() - 0.5) * (2.6 / gridSize) * 0.95;

      positions[pIdx * 3 + 0] = jx;
      positions[pIdx * 3 + 1] = jy;
      positions[pIdx * 3 + 2] = 0;

      seeds[pIdx * 4 + 0] = Math.random();
      seeds[pIdx * 4 + 1] = Math.random();
      seeds[pIdx * 4 + 2] = Math.random();
      seeds[pIdx * 4 + 3] = Math.random();

      pIdx++;
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('seeds', new THREE.BufferAttribute(seeds, 4));

  // Simplex 3D Noise GLSL (exact Ian McEwan / Ashima Arts)
  const snoiseGLSL = `
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 permute(vec4 x) { return mod(((x*34.0)+1.0)*x, 289.0); }
    vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

    float snoise(vec3 v) {
      const vec2 C = vec2(1.0/6.0, 1.0/3.0);
      const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

      vec3 i  = floor(v + dot(v, C.yyy));
      vec3 x0 = v - i + dot(i, C.xxx);

      vec3 g = step(x0.yzx, x0.xyz);
      vec3 l = 1.0 - g;
      vec3 i1 = min(g.xyz, l.zxy);
      vec3 i2 = max(g.xyz, l.zxy);

      vec3 x1 = x0 - i1 + 1.0 * C.xxx;
      vec3 x2 = x0 - i2 + 2.0 * C.xxx;
      vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;

      i = mod(i, 289.0);
      vec4 p = permute(permute(permute(
                i.z + vec4(0.0, i1.z, i2.z, 1.0))
              + i.y + vec4(0.0, i1.y, i2.y, 1.0))
              + i.x + vec4(0.0, i1.x, i2.x, 1.0));

      float n_ = 1.0/7.0;
      vec3 ns = n_ * D.wyz - D.xzx;

      vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
      vec4 x_ = floor(j * ns.z);
      vec4 y_ = floor(j - 7.0 * x_);

      vec4 x = x_ * ns.x + ns.yyyy;
      vec4 y = y_ * ns.x + ns.yyyy;
      vec4 h = 1.0 - abs(x) - abs(y);

      vec4 b0 = vec4(x.xy, y.xy);
      vec4 b1 = vec4(x.zw, y.zw);

      vec4 s0 = floor(b0)*2.0 + 1.0;
      vec4 s1 = floor(b1)*2.0 + 1.0;
      vec4 sh = -step(h, vec4(0.0));

      vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
      vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

      vec3 p0 = vec3(a0.xy, h.x);
      vec3 p1 = vec3(a0.zw, h.y);
      vec3 p2 = vec3(a1.xy, h.z);
      vec3 p3 = vec3(a1.zw, h.w);

      vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
      p0 *= norm.x;
      p1 *= norm.y;
      p2 *= norm.z;
      p3 *= norm.w;

      vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
      m = m * m;
      return 42.0 * dot(m * m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
    }
  `;

  const vertexShader = `
    precision highp float;

    uniform float uTime;
    uniform vec2 uRingPos;
    uniform float uRingRadius;
    uniform float uRingWidth;
    uniform float uRingWidth2;
    uniform float uRingDisplacement;
    uniform float uParticleScale;
    uniform float uPixelRatio;

    attribute vec4 seeds;

    varying vec2 vLocalPos;
    varying float vScale;
    varying float vVelocity;

    ${snoiseGLSL}

    void main() {
        vec2 refPos = position.xy;
        float time = uTime * 0.5;

        // Multi-frequency procedural noise displacement
        float noise1 = snoise(vec3(refPos.xy * 4.0 + vec2(88.494, 32.4397), time * 0.35));
        float noise2 = snoise(vec3(refPos.xy * 4.0 + vec2(50.904, 120.947), time * 0.35));
        float noise3 = snoise(vec3(refPos.xy * 20.0 + vec2(18.4924, 72.9744), time * 0.5));
        float noise4 = snoise(vec3(refPos.xy * 20.0 + vec2(50.904, 120.947), time * 0.5));

        vec2 disp = vec2(noise1, noise2) * 0.03;
        disp += vec2(noise3, noise4) * 0.005;

        float dist = distance(refPos.xy, uRingPos);
        float noise0 = snoise(vec3(refPos.xy * 0.2 + vec2(18.4924, 72.9744), time * 0.5));
        float dist1 = distance(refPos.xy + (noise0 * 0.005), uRingPos);

        // Ring effect calculation (active wave / ripple around mouse cursor)
        float t = smoothstep(uRingRadius - (uRingWidth * 2.0), uRingRadius, dist) - smoothstep(uRingRadius, uRingRadius + uRingWidth, dist1);
        float t2 = smoothstep(uRingRadius - (uRingWidth2 * 2.0), uRingRadius, dist) - smoothstep(uRingRadius, uRingRadius + uRingWidth2, dist1);
        float t3 = smoothstep(uRingRadius + uRingWidth2, uRingRadius, dist);

        t = pow(max(0.0, t), 2.0);
        t2 = pow(max(0.0, t2), 3.0);
        t += t2 * 2.5;
        t += t3 * 0.35;
        t += snoise(vec3(refPos.xy * 25.0 + vec2(11.4924, 12.9744), time * 0.5)) * t3 * 0.4;

        // Interactive cursor proximity falloff: keeps distant areas clean and non-hazy
        float cursorDistFalloff = 1.0 - smoothstep(0.0, 0.9, dist);
        t *= (0.35 + cursorDistFalloff * 0.65);

        // Very faint ambient noise (airy, subtle, non-hazy)
        float nS = snoise(vec3(refPos.xy * 1.5 + vec2(18.4924, 72.9744), time * 0.25));
        float ambient = pow((nS + 1.0) * 0.5, 3.0) * 0.05;

        disp.x += sin((refPos.x * 20.0) + (time * 4.0)) * 0.015 * clamp(dist, 0.0, 1.0);
        disp.y += cos((refPos.y * 20.0) + (time * 3.0)) * 0.015 * clamp(dist, 0.0, 1.0);

        // Displacement away from ring center
        vec2 ringDisp = -(uRingPos - (refPos + disp)) * pow(t2, 0.75) * uRingDisplacement;
        vec2 finalPos = refPos + disp + (ringDisp * 0.35);

        vLocalPos = finalPos;
        vScale = clamp(t + ambient, 0.0, 1.4);
        vVelocity = clamp(t * 0.9, 0.0, 1.0);

        vec4 viewSpace = modelViewMatrix * vec4(vec3(finalPos, 0.0), 1.0);
        gl_Position = projectionMatrix * viewSpace;

        // Refined dash sprite size (clean, non-hazy)
        gl_PointSize = max(3.5, (3.5 + vScale * 7.0) * (uPixelRatio * 0.5) * uParticleScale);
    }
  `;

  const fragmentShader = `
    precision highp float;

    varying vec2 vLocalPos;
    varying float vScale;
    varying float vVelocity;

    uniform vec3 uColor1;
    uniform vec3 uColor2;
    uniform vec3 uColor3;

    uniform vec2 uRingPos;
    uniform float uAlpha;
    uniform float uTime;
    uniform int uColorScheme;

    ${snoiseGLSL}

    // Signed Distance Field for Rounded Box (Pill)
    float sdRoundBox( in vec2 p, in vec2 b, in vec4 r ) {
        r.xy = (p.x > 0.0) ? r.xy : r.zw;
        r.x  = (p.y > 0.0) ? r.x  : r.y;
        vec2 q = abs(p) - b + r.x;
        return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r.x;
    }

    vec2 rotate(vec2 v, float a) {
        float s = sin(a);
        float c = cos(a);
        mat2 m = mat2(c, s, -s, c);
        return m * v;
    }

    void main() {
        float noiseAngle = snoise(vec3(vLocalPos * 10.0 + vec2(18.4924, 72.9744), uTime * 0.85));
        float noiseColor = snoise(vec3(vLocalPos * 2.0 + vec2(74.664, 91.556), uTime * 0.5));
        noiseColor = (noiseColor + 1.0) * 0.5;

        // Vector field streamline angle relative to ring/mouse position
        float angle = atan(vLocalPos.y - uRingPos.y, vLocalPos.x - uRingPos.x);

        vec2 uv = gl_PointCoord.xy;
        uv -= vec2(0.5);
        uv.y *= -1.0;
        // Rotate pill tangentially along field lines
        uv = rotate(uv, -angle + (noiseAngle * 0.5));

        // Google 3-Color Gradient (Blue -> Red -> Yellow)
        float h = 0.8;
        float progress = smoothstep(0.0, 0.75, pow(noiseColor, 2.0));
        vec3 col = mix(mix(uColor1, uColor2, progress / h), mix(uColor2, uColor3, (progress - h) / (1.0 - h)), step(h, progress));
        vec3 color = col;

        // Rounded dash pill geometry (width 0.5, height 0.2, corner radius 0.25)
        float rounded = sdRoundBox(uv, vec2(0.5, 0.2), vec4(0.25));
        rounded = smoothstep(0.1, 0.0, rounded);

        // Airy, non-hazy transparency: subtle ambient background + brilliant interactive hover
        float ambientAlpha = 0.06;
        float interactiveAlpha = smoothstep(0.08, 0.45, vScale) * 0.94;
        float a = uAlpha * rounded * (ambientAlpha + interactiveAlpha);
        if (a < 0.012) {
            discard;
        }

        color = clamp(color, 0.0, 1.0);
        if (uColorScheme == 0) {
            // Dark mode subtle boost
            color = mix(color, color + vec3(0.12, 0.15, 0.28), clamp(vVelocity, 0.0, 1.0));
        }

        gl_FragColor = vec4(color, clamp(a, 0.0, 1.0));
    }
  `;

  // Colors: exact Google Antigravity palette (#2c64ed Blue, #f84242 Red, #ffcf03 Yellow)
  const isDark = document.documentElement.classList.contains('dark');
  const color1 = new THREE.Color('#2c64ed'); // Blue
  const color2 = new THREE.Color('#f84242'); // Red
  const color3 = new THREE.Color('#ffcf03'); // Yellow

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uRingPos: { value: new THREE.Vector2(0, 0) },
      uRingRadius: { value: 0.18 },
      uRingWidth: { value: 0.107 },
      uRingWidth2: { value: 0.05 },
      uRingDisplacement: { value: 0.12 },
      uParticleScale: { value: 0.9 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
      uColor1: { value: color1 },
      uColor2: { value: color2 },
      uColor3: { value: color3 },
      uAlpha: { value: 0.55 },
      uColorScheme: { value: isDark ? 0 : 1 },
    },
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });

  const mesh = new THREE.Points(geometry, material);
  mesh.scale.set(5, 5, 5);
  scene.add(mesh);

  // Smooth mouse / ring tracking
  const targetRingPos = new THREE.Vector2(0, 0);
  const ringPos = new THREE.Vector2(0, 0);

  function updateMouseWorld(clientX, clientY) {
    const nx = (clientX / window.innerWidth) * 2 - 1;
    const ny = -(clientY / window.innerHeight) * 2 + 1;

    const tanFov = Math.tan((camera.fov * Math.PI) / 360);
    const planeH = 2 * tanFov * camera.position.z;
    const planeW = planeH * camera.aspect;

    const worldX = (nx * planeW) * 0.5;
    const worldY = (ny * planeH) * 0.5;

    // Mesh is scaled by 5.0
    targetRingPos.x = worldX / 5.0;
    targetRingPos.y = worldY / 5.0;
  }

  // Global mouse event listener across the entire page (all hovers)
  window.addEventListener('mousemove', (e) => {
    updateMouseWorld(e.clientX, e.clientY);
  });

  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) {
      updateMouseWorld(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  // Expose theme updater for the theme toggle button
  window._updateAntigravityTheme = (dark) => {
    material.uniforms.uColorScheme.value = dark ? 0 : 1;
    material.uniforms.uColor1.value.set('#2c64ed');
    material.uniforms.uColor2.value.set('#f84242');
    material.uniforms.uColor3.value.set('#ffcf03');
  };

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
  });

  // Animation Loop
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);

    const time = clock.getElapsedTime();

    // Smooth inertia follow
    ringPos.x += (targetRingPos.x - ringPos.x) * 0.038;
    ringPos.y += (targetRingPos.y - ringPos.y) * 0.038;

    material.uniforms.uRingPos.value.copy(ringPos);
    material.uniforms.uTime.value = time;
    material.uniforms.uRingRadius.value = 0.18 + Math.sin(time * 1.0) * 0.03 + Math.cos(time * 3.0) * 0.02;

    renderer.render(scene, camera);
  }

  animate();
}

/* ===================================================================
   9. Interactive Fullscreen CV Modal Lightbox Controller
   =================================================================== */
function initCvModal() {
  const modal = document.getElementById('cv-modal');
  if (!modal) return;

  const openBtns = document.querySelectorAll('.trigger-cv-modal');
  const closeBtns = document.querySelectorAll('.close-cv-modal');

  function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      closeModal();
    });
  });

  // Close when clicking directly on backdrop
  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('cv-modal-backdrop')) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Expose globally for inline onclick
  window.openCvModal = openModal;
  window.closeCvModal = closeModal;
  window.printCvOnly = () => {
    const wasHidden = modal.classList.contains('hidden');
    if (wasHidden) openModal();
    setTimeout(() => {
      window.print();
    }, 150);
  };
}

/* ===================================================================
   10. Top Scroll Progress Bar
   =================================================================== */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${percent}%`;
  }, { passive: true });
}

/* ===================================================================
   11. Subtle Scroll Reveal Observer
   =================================================================== */
function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-on-scroll');
  if (!items.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(item => observer.observe(item));
}

/* ===================================================================
   12. One-Click Copy to Clipboard with Toast Feedback
   =================================================================== */
function initCopyToClipboard() {
  const toast = document.getElementById('copy-toast');
  const toastText = document.getElementById('copy-toast-text');
  const copyTriggers = document.querySelectorAll('[data-copy]');

  let toastTimer = null;

  function showToast(label) {
    if (!toast || !toastText) return;
    toastText.textContent = `Copied to clipboard: ${label}`;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  async function copyValue(val) {
    if (!val) return;
    try {
      await navigator.clipboard.writeText(val);
      showToast(val);
    } catch {
      const tmp = document.createElement('textarea');
      tmp.value = val;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
      showToast(val);
    }
  }

  window.copyValueToClipboard = copyValue;

  copyTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      copyValue(btn.getAttribute('data-copy'));
    });
  });
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ===================================================================
   13. Data-Driven Project Vault (All 73+ Verified Live Stores)
   =================================================================== */
function initProjectVault() {
  const grid = document.getElementById('vault-grid');
  const searchInput = document.getElementById('vault-search-input');
  const filterBar = document.getElementById('vault-filter-bar');
  const emptyState = document.getElementById('vault-empty');
  const loadMoreWrap = document.getElementById('vault-loadmore-wrap');
  const loadMoreBtn = document.getElementById('vault-loadmore-btn');
  const resetBtn = document.getElementById('vault-reset-btn');
  const totalCountEl = document.getElementById('vault-total-count');

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  if (!grid || !projects.length) return;

  if (totalCountEl) totalCountEl.textContent = String(projects.length);

  let activeFilter = 'all';
  let searchQuery = '';
  let showAll = false;
  const INITIAL_LIMIT = 9;

  function renderVault() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = projects.filter(p => {
      const matchesCat = activeFilter === 'all' || p.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.domain.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.year.includes(q)
      );
    });

    if (!filtered.length) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      if (loadMoreWrap) loadMoreWrap.classList.add('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    const isFilteredOrExpanded = showAll || q.length > 0 || activeFilter !== 'all';
    const visibleItems = isFilteredOrExpanded ? filtered : filtered.slice(0, INITIAL_LIMIT);

    grid.innerHTML = visibleItems.map((p, idx) => {
      const accentClass = idx % 2 === 0 ? 'text-hw-accent' : 'text-hw-neon';
      const hoverBorder = idx % 2 === 0 ? 'hover:border-hw-accent/40' : 'hover:border-hw-neon/40';
      return `
        <article class="min-w-0 p-6 rounded-2xl bg-white/[0.02] border border-white/10 ${hoverBorder} transition-all group flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between font-mono text-[10px] tracking-wider uppercase mb-3">
              <span class="${accentClass}">${escapeHtml(p.categoryLabel)}</span>
              <span class="px-2 py-0.5 rounded bg-white/[0.05] text-hw-muted">${escapeHtml(p.year)}</span>
            </div>
            <h4 class="text-lg font-bold text-white mb-2 group-hover:${accentClass} transition-colors line-clamp-1" title="${escapeHtml(p.name)}">
              ${escapeHtml(p.name)}
            </h4>
            <p class="font-mono text-xs text-hw-muted leading-relaxed mb-5 line-clamp-2">
              ${escapeHtml(p.desc)}
            </p>
          </div>
          <div class="pt-3.5 border-t border-white/10 flex items-center justify-between gap-2 font-mono text-[11px]">
            <button onclick="openCaseBrief('${escapeHtml(p.domain)}')" class="text-hw-muted hover:text-white transition-colors uppercase tracking-wider cursor-pointer">
              Case Brief
            </button>
            <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="${accentClass} hover:underline flex items-center gap-1 font-medium truncate max-w-[175px]">
              <span class="truncate">${escapeHtml(p.domain)}</span>
              <i data-lucide="external-link" class="w-3 h-3 shrink-0"></i>
            </a>
          </div>
        </article>
      `;
    }).join('');

    if (loadMoreWrap && loadMoreBtn) {
      if (q.length > 0 || activeFilter !== 'all' || filtered.length <= INITIAL_LIMIT) {
        loadMoreWrap.classList.add('hidden');
      } else {
        loadMoreWrap.classList.remove('hidden');
        const btnSpan = loadMoreBtn.querySelector('span');
        const btnIcon = loadMoreBtn.querySelector('i');
        if (showAll) {
          if (btnSpan) btnSpan.textContent = 'Show Compact View (Top 9)';
          if (btnIcon) btnIcon.setAttribute('data-lucide', 'chevron-up');
        } else {
          if (btnSpan) btnSpan.textContent = `Show All ${filtered.length} Verified Live Stores (+${filtered.length - INITIAL_LIMIT})`;
          if (btnIcon) btnIcon.setAttribute('data-lucide', 'chevron-down');
        }
      }
    }

    if (window.lucide && typeof lucide.createIcons === 'function') {
      lucide.createIcons();
    }
  }

  if (filterBar) {
    filterBar.querySelectorAll('[data-vault-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        filterBar.querySelectorAll('[data-vault-filter]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeFilter = btn.getAttribute('data-vault-filter') || 'all';
        renderVault();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderVault();
    });
  }

  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      showAll = !showAll;
      renderVault();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      searchQuery = '';
      activeFilter = 'all';
      if (searchInput) searchInput.value = '';
      if (filterBar) {
        filterBar.querySelectorAll('[data-vault-filter]').forEach(b => {
          b.classList.toggle('active', b.getAttribute('data-vault-filter') === 'all');
        });
      }
      renderVault();
    });
  }

  renderVault();
}

/* ===================================================================
   14. Interactive Case Brief Architecture Modal
   =================================================================== */
function initCaseBriefModal() {
  const modal = document.getElementById('case-brief-modal');
  if (!modal) return;

  const titleEl = document.getElementById('case-brief-title');
  const catEl = document.getElementById('case-brief-cat');
  const metaEl = document.getElementById('case-brief-meta');
  const descEl = document.getElementById('case-brief-desc');
  const bulletsEl = document.getElementById('case-brief-bullets');
  const stackEl = document.getElementById('case-brief-stack');
  const domainEl = document.getElementById('case-brief-domain');
  const linkEl = document.getElementById('case-brief-link');

  const deliverablesByCat = {
    wellness: [
      'High-converting mobile-first Shopify OS 2.0 storefront & AJAX slide cart drawer',
      'Subscription & bundle logic with clear nutrition/ingredient highlight sections',
      'Core Web Vitals speed optimization, semantic HTML & cross-browser QA'
    ],
    luxury: [
      'Editorial luxury UI converted pixel-for-pixel from Figma into modular Liquid sections',
      'Multi-collection mega navigation, advanced filtering & variant swatch matrices',
      'High-DPI product imagery optimization with seamless mobile checkout UX'
    ],
    fashion: [
      'Responsive lookbooks, custom colorway swatches & size-guide modal architecture',
      'Bespoke Liquid theme customization tailored to brand identity & typography',
      'Touch-friendly mobile product discovery & optimized asset loading'
    ],
    b2b: [
      'Structured commercial product catalog with spec tables & quotation workflows',
      'Clean responsive Bootstrap/SCSS grid architecture for desktop & tablet buyers',
      'Cross-browser validation, third-party Shopify app setup & SEO markup'
    ],
    home: [
      'Visual merchandising sections, custom gift/bundle personalization inputs',
      'Responsive card grids, mega menu hierarchy & smooth cart drawer interactions',
      'Performance-tuned media loading and conversion-focused PDP layout'
    ]
  };

  function openBrief(domain) {
    const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
    const proj = projects.find(p => p.domain === domain);
    if (!proj) return;

    if (titleEl) titleEl.textContent = proj.name;
    if (catEl) catEl.textContent = proj.categoryLabel;
    if (metaEl) metaEl.textContent = `${proj.year} // VERIFIED LIVE PRODUCTION`;
    if (descEl) descEl.textContent = proj.desc;
    if (domainEl) domainEl.textContent = proj.domain;
    if (linkEl) linkEl.setAttribute('href', proj.url);

    const bullets = deliverablesByCat[proj.category] || deliverablesByCat.home;
    if (bulletsEl) {
      bulletsEl.innerHTML = bullets.map(b => `<li class="flex items-start gap-2"><span class="text-hw-neon">▹</span><span>${escapeHtml(b)}</span></li>`).join('');
    }
    if (stackEl) {
      stackEl.innerHTML = (proj.stack || ['Shopify', 'Liquid', 'Responsive UI'])
        .map(s => `<span class="px-2.5 py-1 rounded bg-white/[0.05] border border-white/10 font-mono text-[10px] text-white">${escapeHtml(s)}</span>`)
        .join('');
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  }

  function closeBrief() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('case-backdrop')) {
      closeBrief();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closeBrief();
    }
  });

  window.openCaseBrief = openBrief;
  window.closeCaseBrief = closeBrief;
}

/* ===================================================================
   15. Developer Command Palette (Ctrl + K / Cmd + K)
   =================================================================== */
function initCommandPalette() {
  const modal = document.getElementById('command-palette');
  const triggerBtn = document.getElementById('cmd-trigger-btn');
  const input = document.getElementById('cmd-input');
  const resultsEl = document.getElementById('cmd-results');
  if (!modal || !input || !resultsEl) return;

  const quickActions = [
    { label: 'View Official Full CV', tag: 'ACTION', action: () => window.openCvModal && window.openCvModal() },
    { label: 'Save / Print CV as A4 PDF', tag: 'ACTION', action: () => window.printCvOnly && window.printCvOnly() },
    { label: 'Copy Email (jayantabarui26@gmail.com)', tag: 'COPY', action: () => window.copyValueToClipboard && window.copyValueToClipboard('jayantabarui26@gmail.com') },
    { label: 'Copy Phone (+91 6296314279)', tag: 'COPY', action: () => window.copyValueToClipboard && window.copyValueToClipboard('+91 6296314279') },
    { label: 'Toggle Dark / Light Theme', tag: 'THEME', action: () => document.getElementById('theme-toggle-btn')?.click() },
    { label: 'Message on WhatsApp', tag: 'LINK', action: () => window.open('https://wa.me/916296314279', '_blank', 'noopener,noreferrer') }
  ];

  function renderCommands(query = '') {
    const q = query.trim().toLowerCase();
    const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

    const matchedActions = quickActions.filter(a => !q || a.label.toLowerCase().includes(q));
    const matchedProjects = projects
      .filter(p => !q || p.name.toLowerCase().includes(q) || p.domain.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q))
      .slice(0, q ? 12 : 6);

    let html = '';

    if (matchedActions.length) {
      html += `<div class="px-3 py-1.5 text-[10px] uppercase tracking-widest text-hw-muted">Quick Actions</div>`;
      html += matchedActions.map((a, i) => `
        <button data-cmd-type="action" data-cmd-idx="${i}" class="cmd-row w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left text-gray-200 hover:bg-white/[0.08] hover:text-hw-accent transition-colors cursor-pointer">
          <span>${escapeHtml(a.label)}</span>
          <span class="text-[10px] px-2 py-0.5 rounded bg-white/[0.06] text-hw-muted">${escapeHtml(a.tag)}</span>
        </button>
      `).join('');
    }

    if (matchedProjects.length) {
      html += `<div class="px-3 pt-3 pb-1.5 text-[10px] uppercase tracking-widest text-hw-muted">Live Client Projects (${projects.length} Total)</div>`;
      html += matchedProjects.map(p => `
        <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer" class="cmd-row w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-200 hover:bg-white/[0.08] hover:text-hw-neon transition-colors">
          <div class="min-w-0 pr-3">
            <span class="font-semibold text-white">${escapeHtml(p.name)}</span>
            <span class="text-hw-muted ml-2">${escapeHtml(p.domain)}</span>
          </div>
          <span class="text-[10px] px-2 py-0.5 rounded bg-hw-neon/10 text-hw-neon shrink-0">${escapeHtml(p.year)} ↗</span>
        </a>
      `).join('');
    }

    if (!matchedActions.length && !matchedProjects.length) {
      html = `<div class="py-10 text-center text-hw-muted">No commands or stores found for "${escapeHtml(query)}".</div>`;
    }

    resultsEl.innerHTML = html;

    resultsEl.querySelectorAll('[data-cmd-type="action"]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-cmd-idx'), 10);
        const target = matchedActions[idx];
        closePalette();
        if (target && typeof target.action === 'function') target.action();
      });
    });
  }

  function openPalette() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    input.value = '';
    renderCommands('');
    setTimeout(() => input.focus(), 30);
    if (window.lucide && typeof lucide.createIcons === 'function') lucide.createIcons();
  }

  function closePalette() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  if (triggerBtn) triggerBtn.addEventListener('click', openPalette);
  const mobileTriggerBtn = document.getElementById('cmd-trigger-mobile');
  if (mobileTriggerBtn) mobileTriggerBtn.addEventListener('click', openPalette);

  input.addEventListener('input', (e) => renderCommands(e.target.value));

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.classList.contains('cmd-backdrop')) {
      closePalette();
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (modal.classList.contains('hidden')) openPalette();
      else closePalette();
    } else if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      closePalette();
    }
  });

  window.openCommandPalette = openPalette;
  window.closeCommandPalette = closePalette;
}

/* ===================================================================
   16. Desktop Custom Magnetic Cursor Ring
   =================================================================== */
function initCustomCursor() {
  const cursor = document.getElementById('custom-cursor');
  if (!cursor) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let mouseX = -100;
  let mouseY = -100;
  let curX = -100;
  let curY = -100;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.classList.add('cursor-visible');
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    cursor.classList.remove('cursor-visible');
  });

  document.addEventListener('mouseover', (e) => {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('.mockup-hover-target')) {
      cursor.classList.add('cursor-mockup');
      cursor.classList.remove('cursor-hover');
    } else if (target.closest('a, button, input, .project-filter-btn')) {
      cursor.classList.add('cursor-hover');
      cursor.classList.remove('cursor-mockup');
    } else {
      cursor.classList.remove('cursor-hover', 'cursor-mockup');
    }
  });

  function tick() {
    curX += (mouseX - curX) * 0.18;
    curY += (mouseY - curY) * 0.18;
    cursor.style.left = `${curX}px`;
    cursor.style.top = `${curY}px`;
    requestAnimationFrame(tick);
  }
  tick();
}

