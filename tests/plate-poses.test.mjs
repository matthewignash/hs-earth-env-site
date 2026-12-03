import test from "node:test";
import assert from "node:assert/strict";
import { Group } from "three";
import { poses } from "../src/assets/models/plate-poses.mjs";
import { settings } from "../src/assets/models/plate-data.mjs";

const blocks = () => ({ a: new Group(), b: new Group(), ridge: new Group(), newVolcano: new Group() });

test("every setting has a pose", () => {
  settings.forEach(s => assert.equal(typeof poses[s.id], "function"));
});
test("at the start Plate A is on the left and Plate B is on the right", () => {
  settings.forEach(s => {
    const p = blocks();
    poses[s.id](p, 0);
    assert.ok(p.a.position.x < -1 && p.b.position.x > 1, s.id);
  });
});
test("each plate moves the way its arrow points", () => {
  settings.filter(s => !s.single).forEach(s => {
    const start = blocks(), end = blocks();
    poses[s.id](start, 0);
    poses[s.id](end, 1);
    [["a", s.a], ["b", s.b]].forEach(([plate, direction]) => {
      const moved = end[plate].position.clone().sub(start[plate].position);
      assert.ok(moved.x * direction[0] + moved.z * direction[2] > 0, s.id + " " + plate);
    });
  });
});
test("in subduction Plate B ends lower than Plate A", () => {
  const p = blocks();
  poses.convergent(p, 1);
  assert.ok(p.b.position.y < p.a.position.y);
});
