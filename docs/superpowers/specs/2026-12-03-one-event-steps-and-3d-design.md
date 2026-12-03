# One Event page: step tabs, loop exemplar, plate model

Design as approved in conversation, 3 Dec 2026. Page: `src/units/unit-3/assessment-one-event-one-boundary.njk`.

## Intent

Students have two work blocks (Mon 7 and Wed 9 Dec) to build the Semester 1 Final poster. The page should show them each step as something to tick off, show what a finished feedback loop looks like for the stretch, and give them a model to turn while they learn the plate settings.

## Goals

- Seven step tabs, each with what to do, when it happens in class, and tick boxes that the device remembers.
- A 3D feedback loop exemplar in the stretch box that follows the Unit 1 conventions: boxes, a verb on every arrow, a loop that closes, the sign test.
- A 3D block model in the Cause step for five settings: convergent, divergent, transform, hotspot, inside a plate.

## Non-goals

- No change to the rubric, the task wording or the dates.
- No 3D on any other page.

## Anti-goals

- The exemplar must not answer the stretch. It uses the Arctic sea ice loop from Unit 1, not a hazard loop. (Claude's pick; Matt did not object.)
- The plate model must not draw a student's scored diagram. Plates are "Plate A" and "Plate B", with no real names or events. (Matt's decision.)

## Approaches

1. **Tabs, exemplar and model on the One Event page (chosen).** Reuses the tab pattern from Choose Your Event and the tick-box pattern from block pages. Three.js loads only on this page.
2. Separate pages for the exemplar and the model, linked from the task. Rejected: students would leave the task page to find them.
3. Static SVG instead of 3D. Rejected: Matt asked for Three.js.

## How it is built (Claude's calls)

- Tabs: a generalized copy of the `event-tabs.js` behavior. Without JavaScript every step shows in order.
- Tick boxes: saved in `localStorage` on the device, like the block-page learning panel.
- Three.js: vendored into `src/assets/vendor/`, loaded as a module only when a 3D box scrolls into view.
- Each 3D box has a text description and works by keyboard buttons, so nothing depends on dragging. With no WebGL the text and a note remain.
- Motion respects `prefers-reduced-motion`.
- Order of work: tabs first, because they are useful before Monday. Then the 3D pieces.

## Left to the builder

Colors and sizes, taken from the site's CSS variables. Exact wording of each tick box, taken from the existing page text and the poster template.
