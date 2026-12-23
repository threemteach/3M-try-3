import * as THREE from "three";
import { OBJLoader } from "three/addons/loaders/OBJLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const clamp = THREE.MathUtils.clamp;
const damp = THREE.MathUtils.damp;
const ease = (value: number) => {
  const t = clamp(value, 0, 1);
  return t * t * t * (t * (t * 6 - 15) + 10);
};

export async function createLogoScene(
  host: HTMLElement,
  signal: AbortSignal,
  portalHost: HTMLElement,
  onUpdate?: (progress: number, portalRadius: number) => void,
) {
  const response = await fetch("/models/logo.obj", { signal });
  if (!response.ok) throw new Error("Logo model unavailable");
  const source = await response.text();
  signal.throwIfAborted();

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .95;
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, .02, 100);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, .04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();

  const material = new THREE.MeshPhysicalMaterial({
    color: 0x69518c, metalness: .45, roughness: .27,
    clearcoat: .65, clearcoatRoughness: .2, transparent: true,
  });
  const model = new OBJLoader().parse(source);
  const bounds = new THREE.Box3().setFromObject(model);
  const center = bounds.getCenter(new THREE.Vector3());
  const scale = 6.4 / bounds.getSize(new THREE.Vector3()).x;
  const assembly = new THREE.Group();
  const pieces: { mesh: THREE.Mesh; origin: THREE.Vector3; radius: number; front: number }[] = [];
  model.traverse(child => {
    if (!(child instanceof THREE.Mesh)) return;
    const previous = Array.isArray(child.material) ? child.material : [child.material];
    previous.forEach(value => value.dispose());
    child.geometry.computeBoundingBox();
    const pivot = child.geometry.boundingBox!.getCenter(new THREE.Vector3());
    child.geometry.translate(-pivot.x, -pivot.y, -pivot.z);
    child.geometry.scale(scale, scale, scale);
    child.position.copy(pivot.sub(center).multiplyScalar(scale));
    child.material = material;
    const origin = child.position.clone();
    child.geometry.computeBoundingBox();
    const box = child.geometry.boundingBox!;
    const size = box.getSize(new THREE.Vector3());
    pieces.push({ mesh: child, origin, radius: Math.min(size.x, size.y) / 2, front: box.max.z });
  });
  pieces.forEach(({ mesh }) => assembly.add(mesh));
  scene.add(assembly);
  scene.add(new THREE.HemisphereLight(0xeae1ff, 0x57406f, .8));
  const light = new THREE.DirectionalLight(0xffffff, 2.5);
  light.position.set(-3, 5, 8);
  scene.add(light);
  const rim = new THREE.DirectionalLight(0xbba2ff, 3);
  rim.position.set(4, 1, -3);
  scene.add(rim);

  let targetProgress = 0;
  let smoothProgress = 0;
  let baseDistance = 13.5;
  let elapsed = 0;
  let lastTime = 0;
  let rafId = 0;
  let isVisible = true;
  const pointerTarget = { x: 0, y: 0 };
  const pointer = { x: 0, y: 0 };

  // The smallest part is the circular dot in the supplied OBJ, not an invented portal.
  const dot = [...pieces].sort((a, b) => a.radius - b.radius)[0];

  // Symmetric choreography: '3' (left) and 'M' (right) part to opposite sides while the dot stays anchored.
  const motions = pieces.map(piece => {
    const isDot = piece === dot;
    if (isDot) {
      return {
        piece,
        isDot: true,
        travel: new THREE.Vector3(0, 0, 0),
        bend: new THREE.Vector3(0, 0, 0),
        spin: new THREE.Vector3(0, 0, 0),
        delay: 0,
        phase: 0,
      };
    }

    const side = piece.origin.x < 0 ? -1 : 1; // -1 for '3' (left), +1 for 'M' (right)
    // Move M (+X, +Y, -Z) and rotate (+X, +Y, +Z) so its bottom-right leg lifts cleanly away from the dot.
    const travel = side > 0
      ? new THREE.Vector3(4.2, 0.85, -1.25)
      : new THREE.Vector3(-4.2, 0.25, -1.25);
    const bend = side > 0
      ? new THREE.Vector3(0.35, 0.45, -0.3)
      : new THREE.Vector3(-0.35, -0.25, -0.3);
    const spin = side > 0
      ? new THREE.Vector3(0.18, 0.38, 0.22)
      : new THREE.Vector3(-0.18, -0.38, -0.22);
    const delay = side < 0 ? 0 : 0.015;
    const phase = side < 0 ? 0.8 : 2.4;
    return { piece, isDot: false, travel, bend, spin, delay, phase };
  });

  const target = new THREE.Vector3();
  const projected = new THREE.Vector3();
  const edge = new THREE.Vector3();
  const focus = new THREE.Vector3();

  const render = () => {
    const aim = ease(smoothProgress / .42);
    const zoom = ease((smoothProgress - .12) / .88);
    const idleWeight = 1 - ease(smoothProgress / .55);

    for (const { piece, isDot, travel, bend, spin, delay } of motions) {
      if (isDot) {
        piece.mesh.position.copy(piece.origin);
        piece.mesh.rotation.set(0, 0, 0);
        continue;
      }
      const t = ease((smoothProgress - delay) / (.72 - delay));
      const arc = Math.sin(Math.PI * t);
      piece.mesh.position
        .copy(piece.origin)
        .addScaledVector(travel, t)
        .addScaledVector(bend, Math.sin(2 * Math.PI * t) * arc);
      piece.mesh.rotation.set(spin.x * t, spin.y * t, spin.z * t);
    }

    assembly.position.set(
      pointer.x * 0.08 * (1 - aim),
      Math.sin(elapsed * 1.1) * 0.085 * idleWeight - pointer.y * 0.06 * (1 - aim),
      0,
    );
    assembly.rotation.set(
      .14 * (1 - aim) + Math.sin(elapsed * 0.7) * 0.026 * idleWeight - pointer.y * 0.11 * (1 - aim),
      -.32 * (1 - aim) + Math.cos(elapsed * 0.55) * 0.042 * idleWeight + pointer.x * 0.16 * (1 - aim),
      Math.sin(elapsed * 0.45) * 0.014 * idleWeight - pointer.x * 0.025 * (1 - aim),
    );
    assembly.updateMatrixWorld(true);

    rim.position.x = 4 + Math.sin(elapsed * 0.65 + smoothProgress * 3.2) * 1.4;
    target.set(0, 0, dot.front).applyMatrix4(dot.mesh.matrixWorld);
    const distance = baseDistance * Math.pow(.065 / baseDistance, zoom);
    camera.position.set(
      target.x * aim + pointer.x * 0.18 * (1 - aim),
      target.y * aim - pointer.y * 0.14 * (1 - aim),
      target.z + distance,
    );
    focus.set(camera.position.x, camera.position.y, target.z);
    camera.lookAt(focus);
    camera.rotateZ(Math.sin(Math.PI * zoom) * 0.032);
    camera.updateMatrixWorld(true);

    projected.copy(target).project(camera);
    edge.set(dot.radius * .72, 0, dot.front).applyMatrix4(dot.mesh.matrixWorld).project(camera);
    const x = (projected.x * .5 + .5) * host.clientWidth;
    const y = (-projected.y * .5 + .5) * host.clientHeight;
    const opening = ease((smoothProgress - .42) / .2);
    const radius = Math.min(
      Math.hypot(host.clientWidth, host.clientHeight) * 2,
      Math.abs(edge.x - projected.x) * .5 * host.clientWidth * opening,
    );
    portalHost.style.setProperty("--portal-x", `${x}px`);
    portalHost.style.setProperty("--portal-y", `${y}px`);
    portalHost.style.setProperty("--portal-radius", `${radius}px`);
    material.opacity = 1 - ease((smoothProgress - .97) / .03);
    renderer.render(scene, camera);
    host.dataset.progress = smoothProgress.toFixed(3);
    onUpdate?.(smoothProgress, radius);
  };

  const tick = (now: number) => {
    rafId = 0;
    if (!isVisible || document.hidden) return;
    const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0.016;
    lastTime = now;
    elapsed += dt;

    smoothProgress = damp(smoothProgress, targetProgress, 8.5, dt);
    if (Math.abs(targetProgress - smoothProgress) < 0.0004) smoothProgress = targetProgress;

    pointer.x = damp(pointer.x, pointerTarget.x, 4.5, dt);
    pointer.y = damp(pointer.y, pointerTarget.y, 4.5, dt);

    render();
    rafId = requestAnimationFrame(tick);
  };

  const startLoop = () => {
    if (rafId || !isVisible || document.hidden) return;
    lastTime = 0;
    rafId = requestAnimationFrame(tick);
  };

  const stopLoop = () => {
    if (!rafId) return;
    cancelAnimationFrame(rafId);
    rafId = 0;
  };

  const onPointerMove = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const width = window.innerWidth || 1;
    const height = window.innerHeight || 1;
    pointerTarget.x = clamp((event.clientX / width) * 2 - 1, -1, 1);
    pointerTarget.y = clamp((event.clientY / height) * 2 - 1, -1, 1);
  };

  const onPointerLeave = () => {
    pointerTarget.x = 0;
    pointerTarget.y = 0;
  };

  const onVisibilityChange = () => {
    if (document.hidden) stopLoop();
    else startLoop();
  };

  const resize = () => {
    const width = host.clientWidth;
    const height = host.clientHeight;
    if (!width || !height) return;
    camera.aspect = width / height;
    const vertical = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    baseDistance = Math.max(13.5, 7.8 / (vertical * camera.aspect));
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  };

  host.append(renderer.domElement);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible) startLoop();
      else stopLoop();
    },
    { rootMargin: "200px" },
  );
  visibilityObserver.observe(portalHost);
  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerleave", onPointerLeave);
  document.addEventListener("visibilitychange", onVisibilityChange);

  resize();
  startLoop();

  return {
    setProgress(value: number, immediate = false) {
      targetProgress = clamp(value, 0, 1);
      if (immediate) {
        smoothProgress = targetProgress;
        render();
      } else if (!rafId && isVisible && !document.hidden) {
        startLoop();
      }
    },
    dispose() {
      stopLoop();
      observer.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      pieces.forEach(({ mesh }) => mesh.geometry.dispose());
      material.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
