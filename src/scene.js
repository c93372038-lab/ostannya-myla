import * as THREE from 'three';
import { siGlovo } from 'simple-icons';

const BRAND_COLORS = {
  bolt: new THREE.Color('#34D186'),
  glovo: new THREE.Color('#FFC244'),
};

const WHITE = new THREE.Color('#ffffff');
const UP = new THREE.Vector3(0, 1, 0);

/**
 * Starts the fixed background scene. Returns false when WebGL is unavailable
 * so the page can fall back to a static layout.
 */
export function initCourierScene(canvas, { onBrandChange } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch (err) {
    console.warn('WebGL unavailable, 3D background disabled', err);
    return false;
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  const CAM_DIST = 7.2;
  camera.position.set(0, 1.35, CAM_DIST);
  camera.lookAt(0, 0.85, 0);

  // ---------- lighting: dim front fill + strong coloured back lights = silhouette ----------
  scene.add(new THREE.HemisphereLight(0x9aa4b5, 0x050505, 0.35));
  const key = new THREE.DirectionalLight(0xffffff, 0.55);
  key.position.set(2.5, 4, 5);
  scene.add(key);
  const rimL = new THREE.DirectionalLight(0xffffff, 3.2);
  rimL.position.set(-4, 2.5, -4);
  const rimR = new THREE.DirectionalLight(0xffffff, 2.6);
  rimR.position.set(4, 1.5, -4);
  scene.add(rimL, rimR);

  // Shared rim colour uniform -> fresnel edge glow on every silhouette material
  const rimUniform = { value: BRAND_COLORS.bolt.clone() };
  function silhouetteMat(color, roughness = 0.55, metalness = 0.15) {
    const m = new THREE.MeshStandardMaterial({ color, roughness, metalness });
    m.onBeforeCompile = (shader) => {
      shader.uniforms.uRim = rimUniform;
      shader.fragmentShader = 'uniform vec3 uRim;\n' + shader.fragmentShader.replace(
        '#include <dithering_fragment>',
        `float fresnelTerm = 1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0);
         gl_FragColor.rgb += uRim * pow(fresnelTerm, 3.0) * 1.4;
         #include <dithering_fragment>`
      );
    };
    return m;
  }

  const matBody = silhouetteMat('#17191d', 0.5, 0.2);
  const matCloth = silhouetteMat('#121316', 0.85, 0.0);
  const matMetal = silhouetteMat('#0d0e10', 0.35, 0.7);
  const matTire = silhouetteMat('#070708', 0.9, 0.0);
  const matVisor = silhouetteMat('#050608', 0.1, 0.9);
  const matAccent = new THREE.MeshStandardMaterial({ color: BRAND_COLORS.bolt.clone(), roughness: 0.4, emissive: BRAND_COLORS.bolt.clone(), emissiveIntensity: 0.25 });
  const matLamp = new THREE.MeshBasicMaterial({ color: '#fff4d6' });

  function mesh(geo, mat, pos, rot) {
    const m = new THREE.Mesh(geo, mat);
    if (pos) m.position.set(pos[0], pos[1], pos[2]);
    if (rot) m.rotation.set(rot[0], rot[1], rot[2]);
    return m;
  }

  function limb(a, b, r, mat) {
    const A = new THREE.Vector3(...a);
    const B = new THREE.Vector3(...b);
    const dir = B.clone().sub(A);
    const len = Math.max(0.001, dir.length());
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 12), mat);
    m.position.copy(A).add(B).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(UP, dir.normalize());
    return m;
  }

  // ---------- courier model (forward = +Z) ----------
  const courier = new THREE.Group();

  // Wheels: tire + hub + spokes inside a group that spins around X
  const wheels = [];
  function makeWheel(z) {
    const g = new THREE.Group();
    g.position.set(0, 0.28, z);
    g.add(mesh(new THREE.TorusGeometry(0.21, 0.075, 14, 40), matTire, null, [0, Math.PI / 2, 0]));
    g.add(mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 20), matMetal, null, [0, 0, Math.PI / 2]));
    for (let i = 0; i < 5; i++) {
      const spoke = mesh(new THREE.BoxGeometry(0.03, 0.36, 0.035), matMetal);
      spoke.rotation.x = (i / 5) * Math.PI;
      g.add(spoke);
    }
    wheels.push(g);
    courier.add(g);
  }
  makeWheel(0.68);
  makeWheel(-0.6);

  // Scooter body
  const rearBody = mesh(new THREE.CapsuleGeometry(0.24, 0.5, 6, 16), matBody, [0, 0.56, -0.36], [Math.PI / 2, 0, 0]);
  rearBody.scale.set(0.85, 1, 1);
  courier.add(rearBody);
  courier.add(mesh(new THREE.BoxGeometry(0.34, 0.07, 0.56), matBody, [0, 0.36, 0.12]));
  courier.add(mesh(new THREE.BoxGeometry(0.42, 0.7, 0.08), matBody, [0, 0.72, 0.47], [-0.22, 0, 0]));
  courier.add(mesh(new THREE.BoxGeometry(0.3, 0.09, 0.55), matCloth, [0, 0.83, -0.32]));
  courier.add(limb([0, 0.3, 0.68], [0, 1.15, 0.52], 0.035, matMetal));
  courier.add(limb([-0.34, 1.17, 0.5], [0.34, 1.17, 0.5], 0.026, matMetal));
  courier.add(mesh(new THREE.SphereGeometry(0.07, 16, 12), matLamp, [0, 1.06, 0.6]));
  courier.add(mesh(new THREE.BoxGeometry(0.1, 0.05, 0.05), matLamp, [0, 0.62, -0.88]));

  // Rider legs
  for (const s of [-1, 1]) {
    courier.add(limb([s * 0.11, 0.93, -0.28], [s * 0.16, 0.98, 0.12], 0.075, matCloth));
    courier.add(limb([s * 0.16, 0.98, 0.12], [s * 0.15, 0.46, 0.2], 0.062, matCloth));
    courier.add(mesh(new THREE.BoxGeometry(0.11, 0.08, 0.24), matBody, [s * 0.15, 0.43, 0.25]));
  }
  const pelvis = mesh(new THREE.SphereGeometry(0.17, 18, 14), matCloth, [0, 0.95, -0.3]);
  pelvis.scale.set(1.2, 0.8, 1);
  courier.add(pelvis);

  // Torso group leans forward; head, helmet and thermal box are children
  const torso = new THREE.Group();
  torso.position.set(0, 0.95, -0.3);
  torso.rotation.x = 0.32;
  const chest = mesh(new THREE.CapsuleGeometry(0.19, 0.32, 6, 16), matCloth, [0, 0.3, 0]);
  chest.scale.set(1.15, 1, 0.85);
  torso.add(chest);
  torso.add(mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.14, 12), matCloth, [0, 0.66, 0.02]));
  const helmet = mesh(new THREE.SphereGeometry(0.155, 24, 18), matBody, [0, 0.84, 0.04]);
  helmet.scale.set(1, 0.95, 1.1);
  torso.add(helmet);
  torso.add(mesh(new THREE.TorusGeometry(0.158, 0.012, 8, 40), matAccent, [0, 0.845, 0.04], [0, Math.PI / 2, 0]));
  torso.add(mesh(new THREE.BoxGeometry(0.22, 0.07, 0.06), matVisor, [0, 0.83, 0.19]));

  // Thermal delivery box with brand logo on back + sides
  const logoTextures = { bolt: makeLogoTexture('bolt'), glovo: makeLogoTexture('glovo') };
  const matBoxLogo = new THREE.MeshStandardMaterial({ color: BRAND_COLORS.bolt.clone(), map: logoTextures.bolt, roughness: 0.45, emissive: BRAND_COLORS.bolt.clone(), emissiveIntensity: 0.12 });
  const matBoxPlain = new THREE.MeshStandardMaterial({ color: BRAND_COLORS.bolt.clone(), roughness: 0.45, emissive: BRAND_COLORS.bolt.clone(), emissiveIntensity: 0.12 });
  // BoxGeometry face order: +x, -x, +y, -y, +z, -z
  const box = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.48, 0.36), [matBoxLogo, matBoxLogo, matBoxPlain, matBoxPlain, matBoxPlain, matBoxLogo]);
  box.position.set(0, 0.4, -0.37);
  torso.add(box);
  for (const s of [-1, 1]) torso.add(mesh(new THREE.BoxGeometry(0.05, 0.42, 0.04), matBody, [s * 0.13, 0.38, 0.14]));
  courier.add(torso);

  // Arms (world-space points computed from the torso lean)
  for (const s of [-1, 1]) {
    courier.add(limb([s * 0.22, 1.445, -0.135], [s * 0.31, 1.2, 0.12], 0.058, matCloth));
    courier.add(limb([s * 0.31, 1.2, 0.12], [s * 0.33, 1.17, 0.47], 0.05, matCloth));
  }

  // Centre the model around its own middle so it spins in place
  courier.position.set(0, 0, 0);
  const pivot = new THREE.Group();
  courier.position.z = -0.04;
  pivot.add(courier);
  scene.add(pivot);

  // ---------- floor glow, contact shadow, orbit rings ----------
  const glowTex = radialTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)');
  const glow = mesh(new THREE.PlaneGeometry(4.2, 4.2), new THREE.MeshBasicMaterial({ map: glowTex, color: BRAND_COLORS.bolt.clone(), transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false }), [0, 0.002, 0], [-Math.PI / 2, 0, 0]);
  const shadow = mesh(new THREE.PlaneGeometry(2.2, 1.3), new THREE.MeshBasicMaterial({ map: radialTexture('rgba(0,0,0,0.85)', 'rgba(0,0,0,0)'), transparent: true, depthWrite: false }), [0, 0.004, 0], [-Math.PI / 2, 0, 0]);
  pivot.add(glow, shadow);

  const ringMat = new THREE.MeshBasicMaterial({ color: BRAND_COLORS.bolt.clone(), transparent: true, opacity: 0.22 });
  const ring1 = mesh(new THREE.TorusGeometry(1.55, 0.005, 6, 128), ringMat, [0, 0.9, 0], [Math.PI / 2.3, 0, 0]);
  const ring2 = mesh(new THREE.TorusGeometry(1.85, 0.004, 6, 128), ringMat, [0, 0.9, 0], [Math.PI / 1.8, 0.3, 0]);
  pivot.add(ring1, ring2);

  // ---------- scroll + section tracking ----------
  const sections = Array.from(document.querySelectorAll('[data-scene]'));
  const state = {
    progress: 0,
    rotY: -0.9,
    targetX: 0.55,
    brand: 'bolt',
    accent: BRAND_COLORS.bolt.clone(),
  };
  const BASE_YAW = -0.9;

  function readScroll() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    state.progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    const mid = window.innerHeight * 0.5;
    let active = sections[0];
    for (const s of sections) {
      const r = s.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= mid) { active = s; break; }
    }
    if (active) {
      state.targetX = parseFloat(active.dataset.x || '0');
      const brand = active.dataset.brand === 'glovo' ? 'glovo' : 'bolt';
      if (brand !== state.brand) {
        state.brand = brand;
        matBoxLogo.map = logoTextures[brand];
        matBoxLogo.needsUpdate = true;
        if (onBrandChange) onBrandChange(brand);
      }
    }
  }
  let scrollQueued = false;
  function onScroll() {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      scrollQueued = false;
      readScroll();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  let viewHalfW = 2;
  let isNarrow = false;
  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    isNarrow = w / Math.max(h, 1) < 0.9;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 1.75));
    renderer.setSize(w, h, false);
    camera.aspect = w / Math.max(h, 1);
    camera.fov = isNarrow ? 40 : 32;
    camera.updateProjectionMatrix();
    viewHalfW = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * CAM_DIST * camera.aspect;
    pivot.scale.setScalar(isNarrow ? 0.85 : 1);
    readScroll();
  }
  window.addEventListener('resize', resize);
  resize();

  // ---------- render loop with visibility & context-loss handling ----------
  const clock = new THREE.Clock();
  let prevRot = state.rotY;
  let time = 0;
  let rafId = 0;
  let paused = document.hidden;
  let contextLost = false;

  function frame() {
    rafId = 0;
    if (paused || contextLost) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    time += dt;
    const k = 1 - Math.exp(-dt * 6);

    // Two full turns across the whole page, smoothed
    const targetRot = BASE_YAW + state.progress * Math.PI * 4;
    state.rotY += (targetRot - state.rotY) * k;
    pivot.rotation.y = state.rotY;

    // Wheels roll with rotation speed (scroll velocity) plus a slow idle roll
    const spin = (state.rotY - prevRot) * 6 + (reduceMotion ? 0 : dt * 1.2);
    prevRot = state.rotY;
    for (const wGroup of wheels) wGroup.rotation.x += spin;

    // Side-to-side placement opposite the text column
    const tx = isNarrow ? 0 : state.targetX * viewHalfW * 0.68;
    pivot.position.x += (tx - pivot.position.x) * k;
    pivot.position.y = isNarrow ? -0.25 : 0;
    if (!reduceMotion) courier.position.y = Math.sin(time * 2.2) * 0.012;

    // Accent colour cross-fade (no per-frame Color allocation)
    state.accent.lerp(BRAND_COLORS[state.brand], k);
    rimUniform.value.copy(state.accent);
    rimL.color.copy(state.accent);
    rimR.color.copy(state.accent).lerp(WHITE, 0.5);
    matAccent.color.copy(state.accent);
    matAccent.emissive.copy(state.accent);
    matBoxLogo.color.copy(state.accent);
    matBoxLogo.emissive.copy(state.accent);
    matBoxPlain.color.copy(state.accent);
    matBoxPlain.emissive.copy(state.accent);
    glow.material.color.copy(state.accent);
    ringMat.color.copy(state.accent);

    ring1.rotation.z = -state.rotY * 0.5;
    ring2.rotation.z = state.rotY * 0.35 + time * (reduceMotion ? 0 : 0.05);

    renderer.render(scene, camera);
    rafId = requestAnimationFrame(frame);
  }

  function startLoop() {
    if (!rafId && !paused && !contextLost) {
      clock.getDelta();
      rafId = requestAnimationFrame(frame);
    }
  }

  document.addEventListener('visibilitychange', () => {
    paused = document.hidden;
    if (paused && rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    } else {
      startLoop();
    }
  });

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    startLoop();
  });

  startLoop();
  return true;
}

function radialTexture(inner, outer) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// White canvas with a dark logo: multiplied by the material colour, it becomes
// a brand-coloured box with a dark mark, so colour cross-fades stay smooth.
function makeLogoTexture(brand) {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const g = c.getContext('2d');
  g.fillStyle = '#ffffff';
  g.fillRect(0, 0, 512, 512);
  g.fillStyle = '#121212';
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  if (brand === 'bolt') {
    g.font = '900 190px "Arial Black", "Helvetica Neue", Arial, sans-serif';
    g.fillText('Bolt', 256, 280);
    g.font = '700 80px "Helvetica Neue", Arial, sans-serif';
    g.fillText('Food', 256, 380);
  } else {
    const p = new Path2D(siGlovo.path);
    g.save();
    g.translate(256 - 9 * 12, 70);
    g.scale(9, 9);
    g.fill(p);
    g.restore();
    g.font = '800 100px "Helvetica Neue", Arial, sans-serif';
    g.fillText('glovo', 256, 420);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
