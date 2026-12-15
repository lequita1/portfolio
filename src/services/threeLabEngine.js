import * as THREE from 'three';
import * as CANNON from 'cannon-es';

/**
 * Interactive 3D & Physics Lab engine combining Three.js + cannon-es.
 * Supports switching 3D geometries, perspective floor grid, wireframe toggle, particles, and gravity.
 */
export function createThreeLabEngine(canvas, initialConfig) {
  if (!canvas) {
    return { updateConfig() {}, resetCamera() {}, pulsePhysics() {}, destroy() {} };
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  } catch {
    return { updateConfig() {}, resetCamera() {}, pulsePhysics() {}, destroy() {} };
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.45, 6.4);

  const ambient = new THREE.AmbientLight(0xffffff, 0.78);
  const keyLight = new THREE.DirectionalLight(0xe4e4e7, 2.1);
  keyLight.position.set(4, 5, 5);
  const rimLight = new THREE.PointLight(0x8fb4d8, 2.0, 18);
  rimLight.position.set(-4, -2, 3);
  scene.add(ambient, keyLight, rimLight);

  // Subtle floor perspective grid for gravity bounces
  const gridHelper = new THREE.GridHelper(10, 14, 0x3f3f46, 0x27272a);
  gridHelper.position.y = -1.75;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.45;
  scene.add(gridHelper);

  const rig = new THREE.Group();
  scene.add(rig);

  // Three switchable shapes
  const geometries = {
    octahedron: new THREE.OctahedronGeometry(1.18, 0),
    icosahedron: new THREE.IcosahedronGeometry(1.16, 0),
    torusKnot: new THREE.TorusKnotGeometry(0.76, 0.24, 96, 16),
  };

  const coreMat = new THREE.MeshStandardMaterial({
    color: 0x18181b,
    metalness: 0.65,
    roughness: 0.26,
    transparent: true,
    opacity: 0.88,
  });
  const wireMat = new THREE.MeshBasicMaterial({
    color: 0x8fb4d8,
    wireframe: true,
    transparent: true,
    opacity: 0.78,
  });

  const initialShape = geometries[initialConfig.shape] || geometries.octahedron;
  const coreMesh = new THREE.Mesh(initialShape, coreMat);
  const wireMesh = new THREE.Mesh(initialShape, wireMat);
  wireMesh.scale.setScalar(1.03);
  rig.add(coreMesh, wireMesh);

  const orbitRingGeo = new THREE.TorusGeometry(2.05, 0.012, 12, 96);
  const orbitRingMat = new THREE.MeshBasicMaterial({
    color: 0xa1a1aa,
    transparent: true,
    opacity: 0.24,
  });
  const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
  orbitRing.rotation.set(1.18, 0.25, 0);
  rig.add(orbitRing);

  const world = new CANNON.World();
  world.gravity.set(0, initialConfig.gravityOn ? -9.81 : 0, 0);

  const floorBody = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
  floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  floorBody.position.set(0, -1.75, 0);
  world.addBody(floorBody);

  const centerCollider = new CANNON.Body({ mass: 0, shape: new CANNON.Sphere(1.15) });
  world.addBody(centerCollider);

  const ballCount = 8;
  const ballGeo = new THREE.SphereGeometry(0.11, 16, 16);
  const ballPalette = [0xf4f4f5, 0x8fb4d8, 0xd4d4d8, 0x71717a];
  const balls = [];

  for (let i = 0; i < ballCount; i++) {
    const angle = (i / ballCount) * Math.PI * 2;
    const radius = 1.85 + (i % 3) * 0.26;
    const body = new CANNON.Body({
      mass: 0.6,
      shape: new CANNON.Sphere(0.11),
      position: new CANNON.Vec3(Math.cos(angle) * radius, ((i % 3) - 1) * 0.45, Math.sin(angle) * radius),
      linearDamping: 0.12,
    });
    world.addBody(body);

    const mat = new THREE.MeshStandardMaterial({
      color: ballPalette[i % ballPalette.length],
      metalness: 0.45,
      roughness: 0.25,
    });
    const mesh = new THREE.Mesh(ballGeo, mat);
    scene.add(mesh);
    balls.push({ body, mesh, mat, angle, radius });
  }

  const maxDust = 240;
  const dustPos = new Float32Array(maxDust * 3);
  for (let i = 0; i < maxDust; i++) {
    dustPos[i * 3] = Math.sin(i * 31.7) * 0.5 * 9;
    dustPos[i * 3 + 1] = Math.cos(i * 19.3) * 0.5 * 5;
    dustPos[i * 3 + 2] = Math.sin(i * 11.1) * 0.5 * 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  dustGeo.setDrawRange(0, initialConfig.particleCount);
  const dustMat = new THREE.PointsMaterial({ size: 0.038, color: 0xa1a1aa, transparent: true, opacity: 0.48 });
  const dust = new THREE.Points(dustGeo, dustMat);
  scene.add(dust);

  let config = { ...initialConfig };
  let rotX = 0.32;
  let rotY = 0.55;
  let velX = 0;
  let velY = 0.004;
  let dragging = false;
  let lastX = 0;
  let lastY = 0;

  function onPointerDown(e) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture?.(e.pointerId);
  }
  function onPointerMove(e) {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velY = dx * 0.008;
    velX = dy * 0.008;
    rotY += velY;
    rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
  }
  function onPointerUp(e) {
    dragging = false;
    canvas.releasePointerCapture?.(e.pointerId);
  }
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  function resize() {
    const w = canvas.clientWidth || 420;
    const h = canvas.clientHeight || 260;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  resize();

  function pulsePhysics() {
    balls.forEach((b, idx) => {
      const a = b.angle + idx * 0.3;
      b.body.wakeUp();
      b.body.velocity.set(Math.cos(a) * 1.4, 2.4 + (idx % 3) * 0.6, Math.sin(a) * 1.4);
    });
  }

  function updateConfig(next) {
    const prevGravity = config.gravityOn;
    const prevShape = config.shape;
    config = { ...config, ...next };

    if (config.shape && config.shape !== prevShape && geometries[config.shape]) {
      coreMesh.geometry = geometries[config.shape];
      wireMesh.geometry = geometries[config.shape];
    }

    wireMesh.visible = config.wireframe;
    coreMat.opacity = config.wireframe ? 0.72 : 0.96;
    dustGeo.setDrawRange(0, config.particleCount);
    world.gravity.set(0, config.gravityOn ? -9.81 : 0, 0);
    if (prevGravity !== config.gravityOn) {
      pulsePhysics();
    }
  }

  function resetCamera() {
    rotX = 0.32;
    rotY = 0.55;
    velX = 0;
    velY = 0.004;
    balls.forEach((b, i) => {
      b.body.position.set(Math.cos(b.angle) * b.radius, ((i % 3) - 1) * 0.45, Math.sin(b.angle) * b.radius);
      b.body.velocity.set(0, 0, 0);
    });
  }

  let rafId = 0;
  let elapsed = 0;
  function tick() {
    elapsed += 0.016;
    if (!dragging) {
      velX *= 0.94;
      velY = velY * 0.95 + (prefersReducedMotion ? 0 : 0.004 * 0.05);
      rotX = Math.max(-1.2, Math.min(1.2, rotX + velX));
      rotY += velY;
    }
    rig.rotation.x = rotX;
    rig.rotation.y = rotY;
    orbitRing.rotation.z = elapsed * 0.25;
    dust.rotation.y = elapsed * 0.05;

    balls.forEach((b, idx) => {
      const pos = b.body.position;
      if (!config.gravityOn) {
        const targetAngle = b.angle + elapsed * 0.55;
        const tx = Math.cos(targetAngle) * b.radius;
        const ty = Math.sin(elapsed * 0.9 + idx) * 0.55;
        const tz = Math.sin(targetAngle) * b.radius;
        b.body.velocity.x += (tx - pos.x) * 0.14;
        b.body.velocity.y += (ty - pos.y) * 0.14;
        b.body.velocity.z += (tz - pos.z) * 0.14;
      } else {
        if (pos.y < -1.55) {
          b.body.velocity.y = Math.abs(b.body.velocity.y) * 0.72 + 0.6;
        }
        const distXZ = Math.hypot(pos.x, pos.z);
        if (distXZ > 2.4) {
          b.body.velocity.x -= pos.x * 0.2;
          b.body.velocity.z -= pos.z * 0.2;
        }
      }
    });

    world.step(1 / 60);
    balls.forEach((b) => {
      b.mesh.position.set(b.body.position.x, b.body.position.y, b.body.position.z);
    });

    renderer.render(scene, camera);
    if (!prefersReducedMotion || dragging) {
      rafId = requestAnimationFrame(tick);
    }
  }
  tick();

  return {
    updateConfig,
    resetCamera,
    pulsePhysics,
    destroy() {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
      Object.values(geometries).forEach((g) => g.dispose());
      coreMat.dispose();
      wireMat.dispose();
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      gridHelper.geometry.dispose();
      gridHelper.material.dispose();
      ballGeo.dispose();
      balls.forEach((b) => b.mat.dispose());
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
    },
  };
}
