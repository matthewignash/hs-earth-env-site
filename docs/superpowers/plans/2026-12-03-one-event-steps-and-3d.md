# One Event Step Tabs and 3D Models Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the One Event page seven step tabs with saved tick boxes, a 3D feedback loop exemplar and a generic 3D plate model.

**Architecture:** The tabs reuse `src/assets/event-tabs.js` unchanged, because it already works on any `[data-event-tabs]` root. Tick boxes get one small script that saves to `localStorage`. Three.js is vendored and imported only when a `[data-model]` box scrolls into view. Loop and plate facts live in two pure data modules that are tested with `node --test`.

**Tech Stack:** Eleventy 3, Nunjucks, plain ES modules, Three.js (vendored, no addons), Node's built-in test runner.

**Spec:** `docs/superpowers/specs/2026-12-03-one-event-steps-and-3d-design.md`

## Global Constraints

- Branch `c48-u3-two-block`. Commit after each task. Do not push: Matt decides when it goes live.
- Plates are "Plate A" and "Plate B" only. No real plate, place or event names in the plate model.
- The loop exemplar is the Arctic sea ice loop from Unit 1. No hazard loop.
- Student-facing copy: no em dashes, short plain sentences (EAL readers), nothing that names a section letter, trial or pilot.
- No raw hex outside `:root`. 3D colors are read from CSS role tokens with `getComputedStyle`.
- Font sizes use the site's scale classes or `--fs-*` tokens only.
- Functions 25 lines max, files 300 lines max, 8 imports max, nesting 3 levels max.
- Every control is a real `<button>` or `<input>`, reachable by keyboard, at least 44px tall.
- `npm run build` must pass after every task.
- Site `CLAUDE.md` section 10 says "No animation libraries". Three.js is added at Matt's request for this page only. Record that as a dated amendment in `BUILD_PROGRESS.md`, not in `CLAUDE.md`.

## Review Focus

1. No WebGL (old Chromebook, blocked GPU): the box keeps its text description and shows "3D is not available on this device." No error, no empty box.
2. JavaScript off: all seven steps show in order with their tick boxes, and both model boxes show their text descriptions.
3. `localStorage` blocked (private mode): ticking still works for the visit and nothing throws.
4. 375px width: the tab row wraps, the canvas fits the column, no sideways scroll.
5. `prefers-reduced-motion`: nothing moves until the student presses a button, and each press moves one step.

## File Structure

| File | Job |
|---|---|
| `src/units/unit-3/assessment-one-event-one-boundary.njk` | Page. Steps become tab panels; two model boxes added |
| `src/_data/oneEventSteps.json` | The seven steps: id, tab label, when, body HTML, tick box lines |
| `src/assets/step-checklist.js` | Save and restore tick boxes; show "n of m done" on each tab |
| `src/assets/one-event.css` | Styles for tick boxes, model boxes and model buttons |
| `src/assets/models/loop-data.mjs` | Arctic loop nodes and arrows; `loopSign(arrows)` |
| `src/assets/models/plate-data.mjs` | The five settings as data |
| `src/assets/models/stage.mjs` | Shared scene, camera, renderer, resize, drag-to-turn |
| `src/assets/models/loop-model.mjs` | Draws the loop and runs the sign test |
| `src/assets/models/plate-model.mjs` | Draws one setting and animates plate motion |
| `src/assets/models/load.js` | Finds `[data-model]`, waits until visible, imports the right module |
| `src/assets/vendor/three/` | `three.module.min.js` and `three.core.min.js`, copied from `node_modules` |
| `tests/loop-data.test.mjs`, `tests/plate-data.test.mjs` | Data and sign logic tests |

---

### Task 1: Step tabs with tick boxes

**Files:**
- Create: `src/_data/oneEventSteps.json`, `src/assets/step-checklist.js`, `src/assets/one-event.css`
- Modify: `src/units/unit-3/assessment-one-event-one-boundary.njk`, `package.json`

**Interfaces:**
- Produces: tab panel ids `step-choose`, `step-evidence`, `step-where`, `step-cause`, `step-effect`, `step-solutions`, `step-submit`. Task 4 places the plate model inside `step-cause`.
- Produces: `<input type="checkbox" class="step-check" data-step="<id>" data-i="<n>">` and storage key `one-event-steps`.

- [ ] **Step 1:** Write `oneEventSteps.json`. Move the existing Step 1 to 3 text, the three "What happens in each class" callouts and the "Before you submit" lines into the seven steps. Each step has `when` as a session code (`R5`, `R6` or `R7`) and three to five `checks`. Do not change any wording that states a rule, a date or a requirement. The nine event cards stay in `step-choose`. The stretch callout stays outside the tabs, after them.
- [ ] **Step 2:** In the page, replace those sections with one `<div class="event-tabs" data-event-tabs>` block that loops over `oneEventSteps`, using the same `role="tablist"` (with `hidden`) and `role="tabpanel"` markup as `event-research.njk`. Load `/assets/event-tabs.js`, `/assets/step-checklist.js` and `/assets/one-event.css`.
- [ ] **Step 3:** Implement `step-checklist.js`: restore ticks on load, save on change, and write "n of m" into a `<span class="step-count">` inside each tab button. Wrap every `localStorage` call in `try`.
- [ ] **Step 4:** Add `"test": "node --test tests/"` to `package.json` scripts.
- [ ] **Step 5: Verify.** `npm run build` passes. In the browser: seven tabs; arrow keys move between them; `#step-cause` in the address opens Cause; a tick survives a reload; with scripts disabled all seven panels show; at 375px `document.documentElement.scrollWidth <= innerWidth`.
- [ ] **Step 6:** Commit: `C48 step tabs: seven steps with saved tick boxes on the One Event page`

### Task 2: Three.js, the stage and the loader

**Files:**
- Create: `src/assets/vendor/three/*`, `src/assets/models/stage.mjs`, `src/assets/models/load.js`
- Modify: `package.json`, `src/assets/one-event.css`

**Interfaces:**
- Produces: `createStage(box: HTMLElement): { THREE, scene, camera, renderer, render(): void, onFrame(fn: (seconds: number) => void): void, color(token: string): THREE.Color, reducedMotion: boolean } | null`. Returns `null` with no WebGL.
- Produces: box markup `<div class="model-box" data-model="loop|plates"><div class="model-view"></div><div class="model-controls"></div><p class="model-status" aria-live="polite"></p><div class="model-text">…</div></div>`. Each model module exports `mount(box, stage)`.

- [ ] **Step 1:** `npm install --save-dev three`. Add script `"sync-three": "mkdir -p src/assets/vendor/three && cp node_modules/three/build/three.module.min.js node_modules/three/build/three.core.min.js src/assets/vendor/three/"` and run it. Commit the two vendored files.
- [ ] **Step 2:** Implement `createStage`. Canvas fills `.model-view` at 4:3, resizes with a `ResizeObserver`, turns left and right on pointer drag, and renders on demand (no loop when nothing is moving). `color("--primary")` reads the token from `:root`.
- [ ] **Step 3:** Implement `load.js` (plain script, `defer`): for each `[data-model]`, an `IntersectionObserver` imports `./stage.mjs` and `./<name>-model.mjs` once the box is near the viewport, then calls `mount`. If `createStage` returns `null`, set `.model-status` to "3D is not available on this device." and stop.
- [ ] **Step 4: Verify.** `npm run build` passes and the two vendor files are in `_site/assets/vendor/three/`.
- [ ] **Step 5:** Commit: `C48 3D base: vendored Three.js, shared stage and lazy loader`

### Task 3: Loop exemplar

**Files:**
- Create: `src/assets/models/loop-data.mjs`, `src/assets/models/loop-model.mjs`, `tests/loop-data.test.mjs`
- Modify: the page (stretch callout), `src/assets/one-event.css`

**Interfaces:**
- Consumes: `createStage`, box markup (Task 2).
- Produces: `nodes: string[]`, `arrows: { from: number, to: number, verb: string, sign: 1 | -1, say: string }[]`, `loopSign(arrows): 1 | -1`.

- [ ] **Step 1: Write the failing tests.**

```js
import test from "node:test";
import assert from "node:assert/strict";
import { nodes, arrows, loopSign } from "../src/assets/models/loop-data.mjs";

test("the loop closes", () => {
  arrows.forEach((a, i) => assert.equal(a.to, arrows[(i + 1) % arrows.length].from));
});
test("every arrow has a verb", () => arrows.forEach(a => assert.ok(a.verb.length > 0)));
test("two opposite arrows make a reinforcing loop", () => {
  assert.equal(loopSign([{ sign: -1 }, { sign: -1 }]), 1);
});
test("one opposite arrow makes a balancing loop", () => {
  assert.equal(loopSign([{ sign: 1 }, { sign: -1 }, { sign: 1 }]), -1);
});
test("the Arctic loop is reinforcing", () => assert.equal(loopSign(arrows), 1));
```

- [ ] **Step 2:** Run `npm test`. Expected: fails, module not found.
- [ ] **Step 3:** Write `loop-data.mjs`. Read `src/units/unit-1/systems-gallery.njk` and `reading-build-a-systems-diagram.njk` first and use their component names, verbs and sign test wording for the Arctic sea ice loop. `say` is the one sentence shown when that arrow is the current step.
- [ ] **Step 4:** Run `npm test`. Expected: 5 pass.
- [ ] **Step 5:** Implement `loop-model.mjs`: one box per node in a ring, a curved arrow per link, labels as HTML positioned over the canvas. Buttons "Next arrow" and "Start again". Each press highlights one arrow and writes its `say` into `.model-status`; after the last arrow the status gives the sign test result and names the loop type in the Unit 1 words.
- [ ] **Step 6:** Add the box to the stretch callout under a line "An example from Unit 1. Your loop will be about your event." The `.model-text` fallback is the same loop as an ordered list, one line per arrow.
- [ ] **Step 7: Verify.** `npm run build` passes. In the browser: pressing "Next arrow" through the loop shows each sentence, then the result; no console errors; with scripts disabled the ordered list shows.
- [ ] **Step 8:** Commit: `C48 loop exemplar: Arctic sea ice loop with a step-by-step sign test`

### Task 4: Generic plate model

**Files:**
- Create: `src/assets/models/plate-data.mjs`, `src/assets/models/plate-model.mjs`, `tests/plate-data.test.mjs`
- Modify: `src/_data/oneEventSteps.json` (Cause step), `src/assets/one-event.css`

**Interfaces:**
- Consumes: `createStage`, box markup (Task 2); panel `step-cause` (Task 1).
- Produces: `settings: { id, label, a: [x, y, z], b: [x, y, z], source: string, hazards: string, say: string }[]`, where `a` and `b` are unit motion directions for Plate A and Plate B.

- [ ] **Step 1: Write the failing tests.**

```js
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
  settings.forEach(s => assert.ok(s.source.length > 0 && s.say.length > 0));
});
test("no real names", () => {
  const text = JSON.stringify(settings);
  ["Pacific", "Indian", "Eurasian", "Japan", "Sumatra", "Hawaii", "Iceland"].forEach(n => assert.ok(!text.includes(n)));
});
```

- [ ] **Step 2:** Run `npm test`. Expected: the new file fails, module not found.
- [ ] **Step 3:** Write `plate-data.mjs`. Plate A sits on the left (negative x). Wording comes from Take-home 1 (`src/units/unit-3/block-1.njk`) and uses the quiz terms: subduction, trench, mid-ocean ridge, fault, magma, hotspot.
- [ ] **Step 4:** Run `npm test`. Expected: all pass.
- [ ] **Step 5:** Implement `plate-model.mjs`: two labeled blocks over a mantle layer, a row of five setting buttons (`aria-pressed`), a "Play" button that moves the plates along `a` and `b` for three seconds and then stops, and an arrow on each plate. Convergent tilts Plate B down under Plate A; hotspot keeps both plates as one moving plate over a fixed plume; intraplate shows one plate with a fault inside it. `.model-status` shows the setting's `say`, `source` and `hazards`.
- [ ] **Step 6:** Add the box to the Cause step under the line "Turn this model to see each setting. It shows Plate A and Plate B, not your event. Your diagram must show your plates." The `.model-text` fallback lists the five settings, one sentence each.
- [ ] **Step 7: Verify.** `npm run build` and `npm test` pass. In the browser: each of the five buttons changes the model and the status text; Play moves and stops; with reduced motion emulated, Play jumps to the end position; at 375px no sideways scroll; no console errors.
- [ ] **Step 8:** Record the work and the Three.js amendment in `BUILD_PROGRESS.md`.
- [ ] **Step 9:** Commit: `C48 plate model: five generic settings with Plate A and Plate B`
