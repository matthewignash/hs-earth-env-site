# Claude Code prompt C49: end of Semester 1 audit fixes

Written Wed 9 Dec 2026. Nothing on the site has been changed. The findings behind every step are in `audit-2026-12-09.md`, in this folder (`docs/c49/`).

How to use this: open Claude Code in `hs-earth-env-site/` and paste one part per session, everything from its PART line to the next PART line. Edit the DECISION lines first.

**Three parts, three deadlines.**

- **Part A, before Wed 6 Jan (Unit 4 Block 1, A rotation).** Site-wide stale text, the AI Documentation wording, small template bugs, and all of Unit 4.
- **Part B, Unit 5 before Tue 16 Feb, Unit 6 before Fri 19 Mar.** Same pattern as Unit 4. Can run as two sessions (B1 and B2).
- **Part C, any time before June.** Make the site ready for next year: one settings file for teacher names and the year, a new-year setup guide, and the 2026-27 as-run record.

**Rulings already made (9 Dec), do not reopen:**

- Keep **K/U, T/T, C** on every page this spring. Do not add the four pilot criteria anywhere on the site.
- Keep **both versions of Units 2 and 3**. Do not delete or rewrite the full-length (not taught) pages beyond the stale lines listed here.
- Units 4 to 6 get **one shared task and a reading**, the same shape as Units 2 and 3. Videos come later, block by block.

**DECISION lines (edit before pasting):**

- DECISION 1, AI Documentation rule: `returned as incomplete, not scored until the documentation arrives, no strand capped` (the Rubric page's wording). Change only if you want the K/U cap back.
- DECISION 2, late and missing work text for How to Submit: `PASTE THE HS POLICY WORDING HERE, OR WRITE: "Late and missing work follows the AISC High School policy. Talk to Ms. Jayanthi/Mr. Matt before the due date if you know you will miss it."`
- DECISION 3, defense count: `remove the number` (say "most units end with you presenting or defending your work in front of an audience").

**Do outside Claude Code:**

- Partner links: paste each Flint and BoodleBox link into the partner page's `flintUrl` / `boodleboxUrl`. Climate Modeler and Policy Aide by 6 Jan, Skeptic and Source Evaluator at the same time, Hydrologist and Stakeholder Voice by 16 Feb, Urban Planner and Equity & Resilience by 30 Mar.
- Confirm the Earth Week date. The site has Unit 6 Block 9 on Thu 15 Apr (A) / Fri 16 Apr (B).
- Decide Unit 7 and the last five weeks (21 Apr to 28 May). Not in this prompt.
- Ask Ms. Jayanthi for her Semester 1 dates if you want them in the as-run record.

---

PART A STARTS

# Task C49, Part A: site-wide fixes and Unit 4 (ship before Wed 6 Jan)

You are working in `hs-earth-env-site/`. Read `HANDOFF.md`, `CLAUDE.md` and `scripts/check.mjs` before you touch anything. Do not modify `CLAUDE.md`. Update `BUILD_PROGRESS.md` at the end.

## Ground rules

- Branch `c49a-semester-2-ready` from `main`. One commit per step. Run `npm run build` after each step; the gate in `scripts/check.mjs` must pass, and do not weaken a gate rule.
- Verify against the built HTML in `_site/`, not the source.
- House style from `HANDOFF.md`: no em dashes, American spelling, "Ms. Jayanthi/Mr. Matt", never "tomorrow" or "tonight", student pages never name a section letter. Plain, functional wording: no slang and no branded labels for techniques.
- Keep K/U, T/T, C everywhere. Do not touch rubric bands or descriptors except where a step says so.
- Do not delete any page. Not-taught pages stay built at their URLs.
- Dates come from the rotation data and `asRun.json`. Never type a date into a page.

## Step 1: template bugs that show on many pages

1. `src/_includes/partials/reflect.njk` line 11: "Link posted in August" shows on 61 block pages. Replace with "Link posted in Google Classroom", matching `submit-link.njk`.
2. `src/_includes/layouts/block-page.njk` line 26: the standards strip "Where this runs" prints `U{{ t.unit }} B{{ t.block }}`, so Unit 1 Block 2b shows as "U1 B2.5" on 19 pages. Print `blockLabel` when the page has one, as `notebook-cue.njk` already does.
3. `src/_includes/partials/unit-schedule.njk`: when a row has a `session` (Units 2 and 3), the table still has "A rotation" and "B rotation" headers over one merged cell, and the note under it says "Your section follows one rotation, A or B". When any row in the table is a session row, use a single "When" column header and drop the rotation note. Keep the A/B layout for every other unit.
4. Unit 2 calendar: Block 1 is listed as Thu 19 Nov, but its first session was R0 (Tue 17 Nov). Make the calendar row use the earliest session that lists the page, and report which pages changed.

Check in `_site/`: `grep -rl "Link posted in August" _site` and `grep -rl "B2.5" _site` both return nothing.

## Step 2: Semester 1 stale text

Each item is the file, the stale text, and what to write instead.

1. `src/index.njk` line 42, AI Partners card: "The five starter partners: Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice." Write: "One partner page per AI partner, grouped by the unit that uses it."
2. `src/units/index.njk` line 23, Unit 3 card: drop ", defended at a gallery walk". End at "one poster".
3. `src/_data/standardsCatalog.json` line 197: "cause and effect on the poster, and the defense (K/U)" becomes "cause and effect on the poster (K/U)".
4. `src/units/unit-3/block-1.njk` (Take-home 1): it still has a `bellRinger` ("start here while attendance happens") although it is done at home. Do what the 15 Nov replan did for Blocks 2 and 3: turn the same prompt into a "Predict first" callout above the task, and remove the bell ringer.
5. `src/foundations/eal/index.njk` line 43: "for the Semester 1 poster and its defense" becomes "for the Semester 1 poster".
6. `src/foundations/eal/u3.njk`: line 16 "make a poster about one real event and defend it" becomes "make a poster about one real event". Line 125, the activity using "U3 Defense Panel role-cards": rewrite as a partner activity that uses the poster instead ("Explain your event's plate boundary to a partner using at least 5 terms from this list. Your partner checks: did you use the terms precisely?").
7. `src/foundations/how-the-year-fits-together.njk` line 47, Thread 3: "Unit 3 is where it becomes the whole task: a fixed budget, real hazards, and three iterations." Rewrite so it is true in both versions of the year: "In the full-length Unit 3 it becomes the whole task: a fixed budget, real hazards, and three iterations. Unit 6 applies the same reasoning to a neighborhood." Line 100: "Units 5 and 6 are taught" becomes "Units 5 and 6 are built".
8. `src/foundations/for-parents.njk` line 112: remove "a gallery walk for the plate tectonics poster" and "a Regional Planning Board for the land plan"; add "a public Earth Week activity for the neighborhood plan". Apply DECISION 3 to "Eight times across the year".
9. Apply DECISION 3 wherever the year is promised as eight defenses: `foundations/welcome.njk` (section "The eight defenses" and the list that includes "a Regional Planning Board"), `foundations/class-expectations.njk` ("Eight units, eight defenses"), `foundations/how-the-year-fits-together.njk` ("The eight defenses are not a fifth thread ... one per unit"), `foundations/index.njk` (Welcome card), `foundations/defending-your-work.njk` (lines 15, 24 and 175: replace "Regional Planning Board" and "Planning Board" with the Unit 6 public presentation). Keep each page's argument; change only the count and the Unit 6 audience. Report every line you change.
10. `src/student-hub/how-to-submit.njk`:
    - Add a Goldilocks Report row (Unit 1 summative) to the by-assessment table, between the Source Dossier and the Landscape Reading. Format and alternatives from `units/unit-1/assessment-goldilocks-report.njk`; When: "Report due Block 9. NASA Committee pitch Block 10."
    - Line 72: "time conflict with the defense day" becomes "time conflict with a presentation day".
    - Lines 77 onward: replace the "Policy TBD" callout with DECISION 2.
    - Line 87: "when you need to OPVL a source" becomes "when you need to complete an OPVL for a source".
11. `src/units/unit-1/block-8.njk` lines 32 and 33: "at least four sources cited (one of which is the NASA Exoplanet Archive)" becomes "at least three sources cited, one of which can be your AI source", matching the Goldilocks page and the printed Final Submission Checklist. In `assessment-goldilocks-report.njk`, "Step 3a: OPVL your 3 sources ... in your dossier" becomes "Step 3a: Complete an OPVL for your 3 sources ... in your report".

## Step 3: AI partners pages

1. `src/ai-partners/index.njk` line 8: rewrite the opening paragraph. Today it says "The four starter partners cover ... reasoning about engineering trade-offs, and rehearsing defenses." Describe the partners by unit, in unit order, and add one sentence: "The Plate Tectonics Tutor, the Engineering Coach and the Defense Practice Partner belong to the full-length Unit 3 and are not in use this year." Move those three to the end of the list under a small heading "Full-length Unit 3 partners".
2. On those three partner pages, add the existing `partials/not-run-banner.njk` (or the same wording) so the page says it is not in use this year.
3. Every partner page with no launch link shows "Launch [name]: links coming soon. Ask Ms. Jayanthi/Mr. Matt for access." Change the empty state to "Your class's link is posted in Google Classroom." Do not invent links. When `flintUrl` or `boodleboxUrl` is filled, the page must show the button exactly as the Field Geologist page does now.
4. `src/foundations/how-to-use-ai-partners.njk`: line 13 "The five starter partners" becomes a pointer to the AI Partners page. Rebuild the "When to reach for a partner" table around partners in use this year: Source Evaluator, Skeptic, Systems Diagrammer, then the unit partners (Climate Modeler, Policy Aide, Hydrologist, Stakeholder Voice, Urban Planner, Equity & Resilience), then "A general AI". Remove the Plate Tectonics Tutor, Engineering Coach and Defense Practice rows. "Need to OPVL a source" becomes "Need to complete an OPVL for a source".

## Step 4: one AI Documentation rule everywhere

Apply DECISION 1. The rule as written on `foundations/the-rubric.njk`, `student-hub/rubric-quick-reference.njk`, `student-hub/ai-documentation-template.njk` and `units/unit-0/assessment-source-dossier.njk` is the reference.

- `src/units/unit-4/assessment-chennai-climate-brief.njk` line 130 ("the K/U-AI-Doc band scores 1-2 Limited") and line 167 ("The K/U cap at 3-4 for missing or trivial AI Documentation"): rewrite both to the reference rule.
- Check `units/unit-5/index.njk` line 119, `units/unit-6/index.njk` line 121, `units/unit-5/assessment-water-stakeholders.njk` line 120, `units/unit-6/assessment-sustainable-neighborhood-plan.njk` line 84, and the Unit 2 and Unit 3 assessment pages, and make the wording match.
- Search the whole `src/` for "cap", "capped", "caps at", "1-2 Limited" near "AI Doc" and report every hit and what you did.
- `units/unit-0/assessment-source-dossier.njk` line 166 says "See The Rubric for the full bands and the two gates above", but no other line on the page uses the word "gate". Find what the two gates were meant to be; if only the AI Documentation rule is on the page, change the sentence to name it.

## Step 5: Reference pages

1. `src/reference/index.njk`: remove build language. Glossary: "Single-concept entries, and the Lovelock word bank from Unit 0." Case Study Library: "Nine events, each with sources and what AI often gets wrong." Simulator Hub: "The Habitability Zone Calculator (Unit 1) and the Tectonic City Builder (full-length Unit 3), plus the simulators planned for later units."
2. `src/reference/simulator-hub/index.njk`:
    - Add the Habitability Zone Calculator under "Available now", linking to `/units/unit-1/habitability-zone-calculator/`, with a one-line description taken from that page.
    - Line 32: "Unit 6: Sustainable Land Planner. Lay out a 100 km² region balancing agriculture..." becomes the Land Allocation Optimizer as the Unit 6 pages describe it (a grid of a Chennai area scored on the seven urban objectives). Use the same name the Unit 6 pages use.
    - The closing line pointing to the Engineering Coach and the Plate Tectonics Tutor: point to the Systems Diagrammer instead, or remove it.
3. `src/reference/glossary/index.njk`: ten Unit 3 terms are "Coming soon". Students were just quizzed on them. Either write the ten entries using `reference/glossary/liquefaction.njk` as the template and the definitions already on `foundations/eal/u3.njk`, or, if that is more than this session can do well, change "Coming soon" to "Definition in the Unit 3 vocabulary list" with a link to `/foundations/eal/u3/`. Report which you did.

## Step 6: Unit 4 (12 blocks)

Unit 4 Block 1 is Wed 6 Jan (A) / Thu 7 Jan (B).

1. **Landing page, `units/unit-4/index.njk`.** Line 29: remove the comparison with Unit 2's defense ("vs. U2's 3 + 2"); Unit 2 had no presentation this year. Line 31: "The Policy Panel defense in Block 12 is the third defense in the year-long defense arc" becomes a sentence without a count. "the third major Brief-shaped deliverable" stays.
2. **Concepts and Do, Blocks 1 to 12.** Convert every block to the Unit 2 and 3 shape:
    - Concepts: one Read card with a real, checked reading, plus the "Everyone does this" group (partner card, vocabulary support) as now. No Watch card until a video exists. Use whichever instruction stem the gate accepts for a single Read card; do not use "Pick one: the reading or the video", which the gate (C10) reserves for a Read card plus a local video.
    - Do: one `task`, one `support`, one `extend`, using the strongest existing path (usually Path A or B) as the task, the peer-help path as the support, and the stretch path as the extend. The four-path board goes.
    - Keep every block's Story, learning intention, success criteria, Show, exit ticket, notebook cue and Reflect unless a step below says otherwise.
3. **The 18 "TBD:" cards in Unit 4.** For each, find a real source and replace the card. Order of preference: the open textbook already used in Unit 2 (Earle, *Physical Geology*, 2nd ed.) where it covers the topic; NASA Climate, NOAA Climate.gov, IPCC AR6 Summary for Policymakers and its FAQs; IMD; sources already listed for Unit 4 in `reference/library.njk`. Open every URL and check it says what the card claims. If a TBD is a Watch card (an animation or video), remove it for now and list it in `BUILD_PROGRESS.md` under "Unit 4 videos to make". If a TBD is a whole-class or in-class activity, keep it in the grid as a live card with real logistics. If you cannot find a source you trust for a card, leave a visible placeholder and list it. Log every new external source in `MEDIA_REVIEW.md` with the date checked.
4. **Block 1 learning intention.** The learning intention and success criteria are about Chennai climate trends and questions, but the block is the greenhouse effect and an energy-balance diagram, and its standards strip says so. Rewrite the learning intention and three success criteria so they match the energy-balance task and the Chennai exit ticket. Do not change the Story or the exit ticket.
5. Check `units/unit-4/assessment-chennai-climate-brief.njk` for any line that assumes the choice board or four paths, and fix it.

## Step 7: Unit 6 and site-mechanics text that students see now

1. `src/units/unit-6/index.njk` line 18: the build-status banner ("Fully built ... placeholders ... Scheduling is left date-free on purpose while Earth Week timing is confirmed") is showing to students, and the page does show dates. Remove the banner. Move its content into `BUILD_PROGRESS.md`.
2. `src/foundations/how-to-use-this-site.njk`: line 36 "Do. Today's work. A choice board, usually 4 options" and line 57 "A Do line always begins 'All four paths end the same'". Rewrite both to describe the one-task shape (a task everyone does, with support if you are stuck and an extend if you finish), and say that some older pages still show a choice of paths.
3. `src/student-hub/index.njk`: remove the "Choice Board Templates: Coming soon" card. Keep `student-hub/choice-board-templates.njk` built, but add the not-run banner.

## Step 8: style sweep

- Em dashes on student pages: `units/unit-0/readings/model-comparison.njk` (8) and `src/_data/earthPlanetSlides.json` (13). Replace each with a comma, colon, period or a restructured sentence. Do not touch the simulators in `src/assets/simulators/`; they are synced from sibling projects.
- `grep -rn "OPVL'd\|OPVL a \|to OPVL\|the OPVL move" src` and change each to "complete an OPVL for".

## Step 9: verify and record

Build and gate pass. Then report the output of each:

- `grep -rl "TBD" _site/units/unit-4` → expect only pages you listed as still open.
- `grep -rlE "Link posted in August|B2\.5|gallery walk|Policy TBD|five starter partners|four starter partners|Fully built" _site` → expect nothing.
- `grep -rli "choose one path" _site/units/unit-4` → expect nothing.
- `grep -rn "—" _site --include=*.html | grep -v assets/simulators | wc -l` → expect 0.
- The Unit 2 and Unit 3 landing calendars show one "When" column.
- This Week still lists Unit 4 Block 1 on Wed Jan 6 (A) and Thu Jan 7 (B).

Update `BUILD_PROGRESS.md`. Fix its header too: it says C48 is "not pushed, not deployed", but `main` and `origin/main` both contain C48 and the later commit "Remove AI tutor and partner links from Unit 3", which is not recorded. Add an entry for that commit, then this one. Replace "U0–U6 complete" with an honest count of open placeholders per unit.

Do not push. Stop and report.

PART A ENDS

---

PART B STARTS

# Task C49, Part B: Units 5 and 6 (Unit 5 before Tue 16 Feb, Unit 6 before Fri 19 Mar)

Same ground rules as Part A. Branch `c49b-u5-u6` from `main` after Part A is merged. Read the Part A entry in `BUILD_PROGRESS.md` first and use the same pattern.

## Step 1: Unit 5 (9 blocks)

1. Blocks 2 to 9: convert the four-path board to one `task`, one `support`, one `extend`, as in Part A Step 6.
2. Replace the 17 "TBD:" cards using the Part A Step 3 rules. Preferred sources: Earle, *Physical Geology*, chapter 13 (streams) and chapter 14 (groundwater); USGS Water Science School; the Cauvery Water Management Authority; sources listed for Unit 5 in `reference/library.njk`. The Block 2 water-budget task should use a real Chennai-area example; if you cannot find checkable monthly data, keep the task with clearly labeled teacher-provided numbers and list it.
3. Blocks 2 to 9 have no bell ringer; every other unit does. Add one per block in the same format as Block 1, matched to the block's content.
4. Keep the section switcher on the landing page and Block 7 (B7 BoodleBox, A3 and B6 Flint) exactly as it is.

## Step 2: Unit 6 (10 blocks)

1. Blocks 1 to 10: convert the four-path board, replace the 20 "TBD:" cards, and add bell ringers, as above.
2. The area data cards are still placeholders. Do not invent data for real Chennai wards. Where a card needs numbers, use sources you can open and check (Census 2011 ward tables, Greater Chennai Corporation and CMDA documents, OpenStreetMap-based access counts) and cite them; otherwise leave the card as a labeled placeholder and list it.
3. Block 4: the Land Allocation Optimizer is not built. Make the paper grid and scoring table the task, not a fallback, and say the simulator may come later.
4. Bring Foundations in line with the urban Unit 6:
    - `foundations/eal/u6.njk`: the page still teaches the old unit ("design a 100 km² Sustainable Land Plan", a 10×10 farm grid). Rewrite the introduction, the term list and the activity for the 15-minute neighborhood, using the vocabulary in the Unit 6 blocks (mixed-use, green-blue space, heat island, displacement, informal settlement, catchment, trade-off).
    - `foundations/eal/index.njk` line 55, `foundations/eal/teacher-guide.njk` line 227 section, `foundations/eal/vocabulary.njk` line 934, `foundations/the-rubric.njk` line 121: "Sustainable Land Plan" becomes "Sustainable Neighborhood Plan", with descriptions to match.
    - `reference/library.njk`: the Unit 6 section points to Western Ghats and Tamil Nadu agriculture. Replace with urban sources (GCC, CMDA Master Plan, IPCC AR6 WG2 cities chapter, Chennai heat and flood sources already in the library) and check each.

## Step 3: verify and record

Same checks as Part A Step 9, for `unit-5` and `unit-6`, plus `grep -rn "100 km\|Sustainable Land Plan\|Regional Planning" _site --include=*.html` → expect only the not-taught Unit 6 archive material, if any. Update `BUILD_PROGRESS.md`. Do not push.

PART B ENDS

---

PART C STARTS

# Task C49, Part C: ready for next year

Same ground rules. Branch `c49c-next-year` from `main`. This part is so the next teacher can reuse the site without editing 67 files.

## Step 1: one settings file

1. Create `src/_data/site.json` with at least: `schoolYear` ("2026-27"), `teachersLine` ("Ms. Jayanthi/Mr. Matt", the form used in running text), and the per-teacher labels that `lib/as-run.js` and `sessionLabel` print ("Mr. Matt's class", "Ms. Jayanthi's classes").
2. Replace every literal "Ms. Jayanthi/Mr. Matt" in `src/` (67 files) with the setting. For strings inside JSON data files, which cannot hold template code, use a token (for example `{teachers}`) and a filter that fills it, or render them through a template; choose one approach and use it everywhere.
3. Replace literal "2026-27" and year-specific "this year" in banners and the Standards Map with `schoolYear`, where the sentence is about this school year.
4. The rendered site must be identical in wording after this step. Prove it: build before and after, extract the text of every page, and diff. Report any difference.
5. After the step, `grep -rn "Jayanthi" src` may hit only `site.json`, `sections.json`, and the `jayanthiA` / `jayanthiB` keys in `asRun.json`.

## Step 2: new-year setup guide

Write `docs/NEW_YEAR_SETUP.md`, in plain steps for a teacher who has not used Eleventy:

- Edit `site.json` and `sections.json` (teachers, sections, platform per section).
- Rebuild `rotationDates.json` from the new year's waterfall master, and read the 2026-27 `amendments` notes first (closures, extra work days, Discover India Week has no HS classes).
- Reset `ROTATION_SLIPS` in `.eleventy.js` to empty.
- Decide Units 2 and 3: short or full-length. Explain how `notRun` and `asRun.json` switch a page between them, and what to change for each choice.
- Clear `asRun.json` sessions for the new year.
- `classroomLinks.json` keys, and the partner `flintUrl` / `boodleboxUrl` fields.
- Year-specific sentences to check, with file and line: the Unit 1 landing note about Discover India Week, the Unit 5 section switcher, the Unit 2 Field Geologist "Flint only" note.
- Recheck external links (the event research page was last checked 23 Nov 2026) and the media credits.
- Videos live in `src/assets/video/` and need no school account.

## Step 3: the 2026-27 as-run record

Copy section 3 of `docs/c49/audit-2026-12-09.md` into `docs/as-run-2026-27.md`, and add from the repo anything it misses: the `ROTATION_SLIPS` entries and why, the `asRun.json` sessions R0 to R7, and the C44 to C48 changes. This is the input for the UbD rewrite. It is not a student page; do not link it from the site.

## Step 4: verify and record

Build and gate pass; the text diff from Step 1 is empty or explained. Update `BUILD_PROGRESS.md`. Do not push.

PART C ENDS
