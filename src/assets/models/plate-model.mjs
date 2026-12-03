/* The generic plate model: Plate A and Plate B over the mantle, in five settings. The facts are in
   plate-data.mjs and the motion is in plate-poses.mjs. */
import { settings } from './plate-data.mjs';
import { poses } from './plate-poses.mjs';
import { addButton } from './stage.mjs';

const ease = t => t * t * (3 - 2 * t);
const shown = { convergent: ['melt', 'arcVolcano'], divergent: ['ridge'], transform: [], hotspot: ['plume', 'oldVolcano', 'newVolcano'], intraplate: [] };
const markAt = { convergent: [0.4, -0.3, 1.6], divergent: [0, 0, 1.6], transform: [0, 0, 1.6], hotspot: [0, -1.2, 1.7], intraplate: [0, 0, 1.6] };

function solid(stage, geometry, token, at) {
  const mesh = new stage.THREE.Mesh(geometry, new stage.THREE.MeshStandardMaterial({ color: stage.color(token) }));
  mesh.position.set(at[0], at[1], at[2]);
  return mesh;
}

function addPlate(stage, name, token) {
  const { THREE, world } = stage;
  const plate = new THREE.Group();
  const arrow = new THREE.Group();
  arrow.add(solid(stage, new THREE.BoxGeometry(1, 0.1, 0.1), '--ink', [0, 0, 0]));
  const tip = solid(stage, new THREE.ConeGeometry(0.2, 0.45, 12), '--ink', [0.7, 0, 0]);
  tip.rotation.z = -Math.PI / 2;
  arrow.add(tip);
  arrow.position.y = 0.75;
  const slab = solid(stage, new THREE.BoxGeometry(4, 0.6, 3), token, [0, 0, 0]);
  plate.add(slab, arrow);
  world.add(plate);
  return { plate, arrow, slab, label: stage.label(name, plate, 1.5) };
}

function addExtras(stage, a, b) {
  const { THREE, world } = stage;
  const extras = {
    melt: solid(stage, new THREE.SphereGeometry(0.4, 20, 12), '--spine-do', [-1.1, -1, 0]),
    ridge: solid(stage, new THREE.BoxGeometry(1, 0.7, 3), '--spine-do', [0, -0.05, 0]),
    plume: solid(stage, new THREE.CylinderGeometry(0.35, 0.6, 1.6, 20), '--spine-do', [0, -1.1, 0]),
    newVolcano: solid(stage, new THREE.ConeGeometry(0.5, 0.7, 20), '--spine-do', [0, 0.6, 0]),
    arcVolcano: solid(stage, new THREE.ConeGeometry(0.5, 0.7, 20), '--spine-do', [0.9, 0.65, 0]),
    oldVolcano: solid(stage, new THREE.ConeGeometry(0.5, 0.7, 20), '--ink-quiet', [-1.9, 0.65, 0])
  };
  world.add(extras.melt, extras.ridge, extras.plume, extras.newVolcano);
  a.add(extras.arcVolcano);
  b.add(extras.oldVolcano);
  return extras;
}

function build(stage) {
  const { THREE, world } = stage;
  const a = addPlate(stage, 'Plate A', '--primary');
  const b = addPlate(stage, 'Plate B', '--spine-concepts');
  const mantle = solid(stage, new THREE.BoxGeometry(9, 1.4, 3.2), '--spine-reflect', [0, -1.3, 0]);
  Object.assign(mantle.material, { transparent: true, opacity: 0.55, depthWrite: false });
  const marker = new THREE.Object3D();
  world.add(mantle, marker);
  world.scale.setScalar(0.85);
  world.rotation.y = -0.45;
  stage.label('mantle', mantle, -0.9);
  const parts = { a: a.plate, b: b.plate, arrows: [a.arrow, b.arrow], bSlab: b.slab, bLabel: b.label, marker, mark: stage.label('', marker, 0.4) };
  return Object.assign(parts, addExtras(stage, a.plate, b.plate));
}

function pointArrow(THREE, arrow, direction) {
  const along = new THREE.Vector3(direction[0], direction[1], direction[2]);
  arrow.visible = along.length() > 0;
  if (arrow.visible) arrow.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), along.normalize());
}

function pose(parts, setting, t) {
  [parts.a, parts.b].forEach(plate => { plate.position.set(0, 0, 0); plate.rotation.set(0, 0, 0); });
  poses[setting.id](parts, ease(t));
}

function choose(parts, setting, stage, box) {
  Object.keys(shown).flatMap(id => shown[id]).forEach(name => { parts[name].visible = shown[setting.id].includes(name); });
  pointArrow(stage.THREE, parts.arrows[0], setting.a);
  pointArrow(stage.THREE, parts.arrows[1], setting.b);
  parts.bLabel.hidden = !!setting.single;
  parts.bSlab.material.color.copy(stage.color(setting.single ? '--primary' : '--spine-concepts'));
  parts.arrows[1].visible = parts.arrows[1].visible && !setting.single;
  parts.marker.position.fromArray(markAt[setting.id]);
  parts.mark.textContent = setting.mark;
  box.querySelector('.model-status').textContent = setting.say + ' ' + setting.source + ' Hazards: ' + setting.hazards;
  pose(parts, setting, 0);
  stage.render();
}

export function mount(box, stage) {
  const parts = build(stage);
  let current = settings[0];
  const buttons = settings.map(setting => addButton(box, setting.label, () => pick(setting)));
  function pick(setting) {
    current = setting;
    buttons.forEach((button, i) => button.setAttribute('aria-pressed', settings[i] === setting ? 'true' : 'false'));
    stage.play(0, () => {});
    choose(parts, setting, stage, box);
  }
  addButton(box, 'Play', () => stage.play(3, t => pose(parts, current, t))).classList.add('is-main');
  pick(current);
}
