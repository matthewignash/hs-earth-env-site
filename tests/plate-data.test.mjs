import test from "node:test";
import assert from "node:assert/strict";
import { settings } from "../src/assets/models/plate-data.mjs";

test("five settings in order", () => {
  assert.deepEqual(settings.map(s => s.id), ["convergent", "divergent", "transform", "hotspot", "intraplate"]);
});
test("convergent plates move toward each other", () => {
  const s = settings[0];
  assert.ok(s.a[0] * s.b[0] < 0 && s.a[0] > 0);
});
test("divergent plates move apart", () => {
  const s = settings[1];
  assert.ok(s.a[0] < 0 && s.b[0] > 0);
});
test("transform plates slide past", () => {
  const s = settings[2];
  assert.ok(s.a[2] * s.b[2] < 0 && s.a[0] === 0 && s.b[0] === 0);
});
test("every setting names where the energy or magma comes from", () => {
  settings.forEach(s => assert.ok(s.label.length > 0 && s.source.length > 0 && s.hazards.length > 0 && s.say.length > 0));
});
test("no real names", () => {
  const text = JSON.stringify(settings);
  ["Pacific", "Indian", "Eurasian", "Japan", "Sumatra", "Hawaii", "Iceland"].forEach(n => assert.ok(!text.includes(n)));
});
