import test from "node:test";
import assert from "node:assert/strict";
import asRun from "../lib/as-run.js";

test("a page's calendar row uses the earliest session that lists it", () => {
  assert.equal(asRun.firstSessionFor("/units/unit-2/block-1/"), "R0");
  assert.equal(asRun.firstSessionFor("/units/unit-2/block-2/"), "R1");
  assert.equal(asRun.firstSessionFor("/units/unit-3/block-1/"), "R5");
});

test("a page no session lists has no first session", () => {
  assert.equal(asRun.firstSessionFor("/units/unit-4/block-1/"), undefined);
});
