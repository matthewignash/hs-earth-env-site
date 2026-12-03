/* The feedback loop exemplar: four parts in a ring, a verb on every arrow, and a sign test the student
   runs one arrow at a time. The loop itself is in loop-data.mjs. */
import { nodes, arrows, walk, result } from './loop-data.mjs';
import { addButton } from './stage.mjs';

const RADIUS = 3.2;
const mark = (direction, times) => ' ' + (direction > 0 ? '▲' : '▼').repeat(times);

function spot(THREE, i) {
  const angle = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
  return new THREE.Vector3(Math.cos(angle) * RADIUS, 0, Math.sin(angle) * RADIUS);
}

function addNode(stage, i) {
  const { THREE, world } = stage;
  const slab = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 1.2), new THREE.MeshStandardMaterial({ color: stage.color('--primary') }));
  slab.position.copy(spot(THREE, i));
  world.add(slab);
  return stage.label(nodes[i], slab, 0.75);
}

function addArrow(stage, arrow) {
  const { THREE, world } = stage;
  const from = spot(THREE, arrow.from);
  const to = spot(THREE, arrow.to);
  const curve = new THREE.QuadraticBezierCurve3(from, from.clone().add(to).multiplyScalar(0.72), to);
  const path = new THREE.CatmullRomCurve3([0.26, 0.4, 0.5, 0.6, 0.74].map(t => curve.getPoint(t)));
  const material = new THREE.MeshStandardMaterial({ color: stage.color('--ink-quiet') });
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 16), material);
  head.position.copy(path.getPoint(1));
  head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), path.getTangent(1));
  const middle = new THREE.Object3D();
  middle.position.copy(path.getPoint(0.5));
  world.add(new THREE.Mesh(new THREE.TubeGeometry(path, 24, 0.07, 8), material), head, middle);
  return { material, verb: stage.label(arrow.verb, middle, 0) };
}

function statusFor(step) {
  if (step < 0) return 'Press "Next arrow" to run the sign test.';
  if (step >= arrows.length) return result;
  return 'Arrow ' + (step + 1) + ' of ' + arrows.length + '. ' + arrows[step].say;
}

function show(parts, step, stage) {
  const moved = walk(arrows);
  parts.names.forEach((el, i) => { el.textContent = nodes[i] + (i === 0 && step >= 0 ? mark(1, 1) : ''); });
  arrows.forEach((arrow, k) => {
    const current = k === step;
    if (k <= step) parts.names[arrow.to].textContent = nodes[arrow.to] + mark(moved[k], arrow.to === 0 ? 2 : 1);
    parts.links[k].material.color.copy(stage.color(current ? '--spine-concepts' : '--ink-quiet'));
    parts.links[k].verb.classList.toggle('is-current', current);
  });
  parts.status.textContent = statusFor(step);
  const done = step >= arrows.length;
  if (done && document.activeElement === parts.next) parts.again.focus();
  parts.next.disabled = done;
  stage.render();
}

export function mount(box, stage) {
  let step = -1;
  stage.world.rotation.x = 0.62;
  stage.world.scale.setScalar(0.88);
  const parts = {
    names: nodes.map((name, i) => addNode(stage, i)),
    links: arrows.map(arrow => addArrow(stage, arrow)),
    status: box.querySelector('.model-status'),
    next: addButton(box, 'Next arrow', () => { step += 1; show(parts, step, stage); })
  };
  parts.next.classList.add('is-main');
  parts.again = addButton(box, 'Start again', () => { step = -1; show(parts, step, stage); });
  show(parts, step, stage);
}
