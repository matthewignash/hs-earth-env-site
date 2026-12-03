import test from "node:test";
import assert from "node:assert/strict";
import { nodes, arrows, walk, loopSign } from "../src/assets/models/loop-data.mjs";

test("the loop closes", () => {
  arrows.forEach((a, i) => assert.equal(a.to, arrows[(i + 1) % arrows.length].from));
});
test("every arrow joins two named parts and has a verb", () => {
  arrows.forEach(a => assert.ok(nodes[a.from] && nodes[a.to] && a.verb.length > 0 && a.say.length > 0));
});
test("two opposite arrows make a positive loop", () => {
  assert.equal(loopSign([{ sign: -1 }, { sign: -1 }]), 1);
});
test("one opposite arrow makes a negative loop", () => {
  assert.equal(loopSign([{ sign: 1 }, { sign: -1 }, { sign: 1 }]), -1);
});
test("a push up on warmer air comes back up", () => {
  assert.deepEqual(walk(arrows), [-1, 1, 1, 1]);
  assert.equal(loopSign(arrows), 1);
});
