/* Shared 3D stage for the model boxes on the One Event page. A model adds its shapes to `world`.
   The picture is drawn only when something changes. Colors come from the site's role tokens. */
import * as THREE from '/assets/vendor/three/three.min.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const color = token => new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(token).trim());

function makeRenderer(view) {
  try {
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    view.appendChild(renderer.domElement);
    return renderer;
  } catch (e) {
    return null;
  }
}

function makeWorld(scene) {
  const world = new THREE.Group();
  const sun = new THREE.DirectionalLight('white', 2.2);
  sun.position.set(4, 8, 6);
  scene.add(world, sun, new THREE.AmbientLight('white', 1.4));
  return world;
}

function placeLabels(labels, camera, view) {
  const at = new THREE.Vector3();
  labels.forEach(({ el, target, lift }) => {
    target.getWorldPosition(at);
    at.y += lift;
    at.project(camera);
    const half = el.offsetWidth / 2 + 4;
    const x = (at.x + 1) / 2 * view.clientWidth;
    el.style.left = Math.max(half, Math.min(view.clientWidth - half, x)) + 'px';
    el.style.top = (1 - at.y) * 50 + '%';
  });
}

function fitToView(view, renderer, camera, render) {
  new ResizeObserver(() => {
    if (!view.clientWidth) return;
    renderer.setSize(view.clientWidth, view.clientHeight, false);
    camera.aspect = view.clientWidth / view.clientHeight;
    camera.updateProjectionMatrix();
    render();
  }).observe(view);
}

function turnByDrag(view, world, render) {
  let lastX = null;
  view.addEventListener('pointerdown', e => { lastX = e.clientX; view.setPointerCapture(e.pointerId); });
  ['pointerup', 'pointercancel'].forEach(type => view.addEventListener(type, () => { lastX = null; }));
  view.addEventListener('pointermove', e => {
    if (lastX === null) return;
    world.rotation.y += (e.clientX - lastX) * 0.01;
    lastX = e.clientX;
    render();
  });
}

export function addButton(box, text, onClick) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'model-button';
  button.textContent = text;
  button.addEventListener('click', onClick);
  box.querySelector('.model-controls').appendChild(button);
  return button;
}

function makePlayer(render) {
  let current = 0;
  return function play(seconds, draw) {
    const mine = ++current;
    const start = performance.now();
    if (reducedMotion) { draw(1); render(); return; }
    (function frame(now) {
      if (mine !== current) return;
      const t = Math.min((now - start) / (seconds * 1000), 1);
      draw(t);
      render();
      if (t < 1) requestAnimationFrame(frame);
    })(start);
  };
}

function makeLabeller(view, labels) {
  return function label(text, target, lift) {
    const el = document.createElement('span');
    el.className = 'model-label';
    el.textContent = text;
    view.appendChild(el);
    labels.push({ el, target, lift: lift || 0 });
    return el;
  };
}

export function createStage(box) {
  const view = box.querySelector('.model-view');
  const renderer = makeRenderer(view);
  if (!renderer) return null;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 4 / 3, 0.1, 100);
  camera.position.set(0, 5.5, 9.5);
  camera.lookAt(0, 0, 0);
  const world = makeWorld(scene);
  const labels = [];
  const render = () => { renderer.render(scene, camera); placeLabels(labels, camera, view); };
  fitToView(view, renderer, camera, render);
  turnByDrag(view, world, render);
  const turn = by => () => { world.rotation.y += by; render(); };
  addButton(box, 'Turn left', turn(-0.4));
  addButton(box, 'Turn right', turn(0.4));
  return { THREE, world, render, color, play: makePlayer(render), label: makeLabeller(view, labels) };
}
