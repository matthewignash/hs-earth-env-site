/* Where the blocks of the plate model sit in each setting, for a time t from 0 (start) to 1 (end).
   p.a and p.b are Plate A and Plate B. Both start at the origin with no tilt before a pose runs. */
export const poses = {
  convergent(p, t) { p.a.position.x = -2.05 + 0.3 * t; p.b.position.set(2.05 - 1.2 * t, -2 * Math.sin(0.4 * t), 0); p.b.rotation.z = 0.4 * t; },
  divergent(p, t) { p.a.position.x = -2.05 - 0.7 * t; p.b.position.x = 2.05 + 0.7 * t; p.ridge.scale.x = 0.2 + 1.5 * t; },
  transform(p, t) { p.a.position.set(-2.05, 0, 0.9 * t); p.b.position.set(2.05, 0, -0.9 * t); },
  hotspot(p, t) { p.a.position.x = -2 + 1.3 * t; p.b.position.x = 2 + 1.3 * t; p.newVolcano.scale.setScalar(0.01 + t); },
  intraplate(p, t) { p.a.position.x = -2; p.b.position.set(2, -0.22 * t, 0.3 * t); }
};
