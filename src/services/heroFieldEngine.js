import * as THREE from 'three';

/**
 * Restrained Three.js ambient particle depth for the hero.
 * Neutral monochrome/slate tones with subtle pointer parallax.
 */
export function createHeroFieldEngine(canvas, getTheme) {
  if (!canvas) return { destroy() {}, syncTheme() {} };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    return { destroy() {}, syncTheme() {} };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  const particleCount = 90;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = Math.sin(i * 73.1) * 0.5 * 22;
    positions[i * 3 + 1] = Math.cos(i * 41.9) * 0.5 * 10;
    positions[i * 3 + 2] = ((i % 10) - 5) * 0.8;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({ size: 0.05, transparent: true, opacity: 0.28, color: 0xa1a1aa });
  const points = new THREE.Points(pGeo, pMat);
  scene.add(points);

  function syncTheme() {
    const isLight = getTheme() === 'light';
    pMat.color.setHex(isLight ? 0x52525b : 0xa1a1aa);
    pMat.opacity = isLight ? 0.22 : 0.28;
  }
  syncTheme();

  let targetX = 0;
  let targetY = 0;
  function handlePointerMove(e) {
    targetX = e.clientX / window.innerWidth - 0.5;
    targetY = e.clientY / window.innerHeight - 0.5;
  }
  window.addEventListener('pointermove', handlePointerMove, { passive: true });

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || 520;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  let rafId = 0;
  let t = 0;
  function render() {
    if (!prefersReducedMotion) {
      t += 0.003;
      points.rotation.y = t * 0.08 + targetX * 0.12;
      points.rotation.x = targetY * 0.08;
      rafId = requestAnimationFrame(render);
    }
    renderer.render(scene, camera);
  }
  render();

  return {
    syncTheme,
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    },
  };
}
