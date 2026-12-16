# Build Progress — `hs-earth-env-site`

> **Purpose:** Living status doc. Tells you (and future Claude Code sessions) what's built, what's stubbed, what to build next, and in what order. The charter is in `CLAUDE.md` — do NOT modify that. Update this file at the end of each build session.

**Last updated:** 2026-12-16 (C51, the ice age to now graph on Unit 4 Block 4, merged into `main` from branch `c51-u4-b4-ice-age-graph`, pushed and live. `main` contains C49 Parts A and B, C50 and C51. Unit 7 is not built.)

### 2026-12-16: C51, Unit 4 Block 4, the ice age to now graph (branch `c51-u4-b4-ice-age-graph`, merged into `main` and pushed on 2026-12-16)

Unit 4 Block 4 gains one linked source, Railsback's "Temperatures from the Last Glacial Maximum to the future", and a short pair task that reads it as a source to evaluate. The graph opens at its source. No copy of the image or the PDF is in this repo. No new submission and no new checkpoint.

**DECISION values used.** DECISION 1: `Concepts card plus a short pair task before Build it`. DECISION 2: `update`.

**Step 1, Look card** (`units/unit-4/block-4.njk`). A third Concepts card, "Look (about 8 min, with a partner)", between the Read card and "Build it", with the same `entry-card kind-read` markup as the NOAA card. "Build it" went from about 25 to about 20 minutes. The instruction line now reads "Start with the Read: it is the record behind the block. Then look at the long view with a partner, and add people to the model you built in Block 3." The gate passes: the line still opens with "Start with the Read" and uses no number word.

**Step 2a, pair task.** A new `callout task`, "First, with a partner: how fast is fast?", before "The task: Add the human arrows": five questions, the WMO link for "where are we now", and the line tying questions 4 and 5 to Limitation and Value, linked to the OPVL page. One support line added under "If you want support". Step 2b was not used.

**Step 3, Story.** One sentence added about the longer view. `(~1.2°C warming)` became `(about 1.4 °C above the 1850 to 1900 average in 2025, by the World Meteorological Organization's count)`. The WMO figure is 1.44 °C.

**Every `1.2°C` or `1.2 °C` hit in `src/units/unit-4/`.** One was the warming figure, on Block 4, now changed. The other four are on `location-cards.njk` and are monthly temperatures, not the warming figure, so they stay: lines 29 and 51 (Chennai, January low 21.2 °C) and lines 34 and 132 (Tokyo, January low 1.2 °C). No other page in the unit states the amount of warming as 1.2.

**Step 4, front matter.** One success criterion added at the end: "I can compare how fast Earth warmed after the last ice age with how fast it is warming now." The target bar on the page now counts six.

**Step 5, library and key words.** `reference/library.njk`: the graph is the last entry under U4, in the same Origin, Purpose, Value, Limitations format, link only. `foundations/eal/u4.njk`: neither "Last Glacial Maximum" nor "Holocene" was on the page, so both were added, each with a one-line definition marked "Translation coming" and a sentence stem to fill the table's third column. The page's count went from 22 to 24 terms. Nothing was added to `ealTerms.js` or to the five-language vocabulary page.

**External links, each opened in a browser on 2026-12-16** (logged in `MEDIA_REVIEW.md` under "U4 Block 4 graph (C51)").
- `https://railsback.org/FQS/FQS22katoFutureTemps03.pdf`: resolves, and the title and content match the card.
- `https://wmo.int/media/press-release/wmo-confirms-2025-was-one-of-warmest-years-record`: resolves, dated 14 January 2026, gives 1.44 °C above the 1850 to 1900 average. WMO has not published a 2026 statement yet, so the 2025 one is linked.

**Step 6, verified against `_site/`.** `npm run build` passes the gate and `npm test` passes (17 tests). On `_site/units/unit-4/block-4/`: the Railsback link goes to `railsback.org` with `target="_blank" rel="noopener"`; no `<img>` points at that domain; no Railsback file is under `_site/assets/`; no em dash; no "tomorrow" or "tonight". At 375 px the page does not scroll sideways. None of the teacher notes (expected readings, the list of the graph's problems) is on the site.

**Merged and live.** Fast-forwarded into `main` and pushed on 2026-12-16. The live Block 4 page, the Unit 4 key words page and the library were fetched after the deploy and serve the new content.

**Still to do outside this repo.** The optional note to the author; telling Ms. Jayanthi the block gains this task, since the A3 co-planning sheet lists Block 4 as unchanged; swapping in the WMO 2026 figure if it is out before Block 4.

### 2026-12-13: C50, Unit 4 rebuild around Built for the Climate (branch `c50-u4-built-for-the-climate`, merged into `main`)

Unit 4 now ends with **Built for the Climate** and runs five **Heat Lab** stations. The Chennai Climate Brief and the Policy Panel are retired. Content came from the C50 payload (five files, kept outside this repo). Decisions applied: Policy Aide marked not in use; Block 8 tipping points are a short reading only; checkpoints get written feedback, not a band.

**Step 1, landing.** `units/unit-4/index.njk`: new tagline, anchor question and prose; twelve block cards; a Heat Lab section (five station cards, class data sheet line on key `u4-classdata`); assessment cards for Built for the Climate and the location cards; partners are the Climate Modeler (Blocks 5 to 7), the Source Evaluator and the Skeptic. The debatable guiding question was reworded for a building design.

**Step 2, assessment page.** New `units/unit-4/assessment-built-for-the-climate.njk`: key dates from the rotation data (Blocks 5, 7, 11, 12), the six parts, formats, gallery walk, AI rules, three strand rubrics with the verbatim strand definitions, planning template, final checklist. Submit id `u4-summative`. New `assets/built-for-the-climate.css` (write-in lines, blank table cells, print rules) and `assets/print-button.js`: the button prints the planning template and checklist on their own. The checklist reuses `step-checks.njk` and `step-checklist.js`, so ticks are saved on the device.

**Step 3, location cards.** New `units/unit-4/location-cards.njk`: how to use, the at-a-glance table, eight cards under four climate headings, pitching a place, sources with the check date (13 Dec 2026, a citation date, not a schedule date).

**Step 4, Climate Brief retired.** `assessment-chennai-climate-brief.njk` still builds, with `notRun: true` and the banner "Not used this year. Unit 4 ends with Built for the Climate." `not-run-banner.njk` gained an optional `notRunNote` / `notRunLink` for pages retired for a reason other than the full-length unit. The Block 7 Chennai Climate Action Plan placeholder card is removed.

**Steps 5 to 11, blocks.**
- **Block 2:** Heat Lab Station 1, the Campus Heat Survey, Checkpoint 1 (`scheduleTag`, so it shows in Coming up). Read card: NASA "Climate and Earth's Energy Budget". The three-planet task and the 280/420/560 ppm Show box are gone.
- **Block 3:** Breath in the Ocean added before the carbon cycle task; the task gains the atmosphere-to-ocean arrow. Payload question 4 (the same arrow) moved into the task so it is asked once.
- **Block 5:** launch of Built for the Climate and the location cards; Station 2 (Insulation) in the background; the Policy Aide card is gone.
- **Block 7:** choose the place, find one projection (IPCC Interactive Atlas or the regional fact sheets), draw the site plan. Checkpoint 2, submit id `u4-b7`.
- **Block 8:** Heat Lab A, Stations 3 and 4. Tipping points is one Read card with the ice-albedo link to Block 2; the feedback-loop diagram is now the extension.
- **Block 9:** Heat Lab B, Station 5, then the five-ways sort (stays cool, slows heat, stores heat; adaptation, mitigation or both; which ones the place needs).
- **Block 10:** design work day: the design table, the sentence frame, the class data Summary tab.
- **Block 11:** draft and peer feedback, Checkpoint 3, submit id `u4-b11`.
- **Block 12:** gallery walk, final submission (`u4-summative`), unit reflection.
- New partial `partials/heat-lab-rules.njk` (fair test, logging, sentence frame, safety) is included in Blocks 5, 8 and 9.

**Choices made where the prompt and payload were silent.** Each is easy to reverse.
- Block 5 had no scenario task on the C49 page (its task was the top-three challenge list). A short one was written from the block's own success criteria: compare a low and a high scenario on Figure SPM.8 panel (a), then say why each is a projection. The top-three list became "three places from the location cards".
- Rubrics are laid out as four band columns to match the other assessment pages. The payload has them as band rows; the wording is unchanged.
- The data-sheet dropdown line says "choose your class", not "pick your section", and tabs other than Surfaces are named by station number, because the payload does not give the tab names.
- Checkpoint 1's last line is "one sentence of advice for Chennai" (the payload names the Greater Chennai Corporation).
- The AI literacy pieces from the old Blocks 10 and 11 were kept and reworded: the ten-minute division-of-labour plan (Manage 1, Manage 3) in Block 10, the Revision Trail (Create 3) and the plan follow-up in Block 11. Remove them if the pilot no longer needs them in Unit 4.
- Standards tags: Blocks 9 to 12 are now HS-ETS1-3 (with SEP-6 on Block 10 and SEP-7 on Blocks 11 and 12). HS-ESS3-6 is no longer tagged on any Unit 4 block and was taken off the Unit 4 row of the standards map.
- New bell ringers for Blocks 2 (the payload's prediction), 7, 8, 10, 11 and 12. Block 9 keeps the two billboards.
- Blocks 2, 8, 9 and 12 list no AI partner (`aiPartners: []`), which still shows the "every AI use gets documented" box, as on Unit 1 Block 2b.

**Step 12, every other page.** Files changed:
- Unit 4 kept blocks: `block-1.njk` (next label, rubric link), `block-4.njk` (next label, rubric link), `block-6.njk` (prev and next labels, Story, extension, rubric link). Blocks 1, 3 and 6 vocabulary cards no longer say "15 terms".
- `units/index.njk` (Unit 4 card).
- `foundations/how-the-year-fits-together.njk` (Unit 4 conceptual statements: the third reworded, a fourth added on heat and climate).
- `foundations/how-this-class-works.njk` (FourThought row: Unit 4 removed, since the Block 9 to 10 FourThought prewriting went with the Brief; first taught is now Unit 5, planned).
- `foundations/the-rubric.njk` (per-assessment table row).
- `foundations/for-parents.njk` (three sentences).
- `foundations/class-expectations.njk`, `welcome.njk`, `defending-your-work.njk` (two lists), `peer-review.njk`: "Policy Panel" replaced by the gallery walk in the lists of formats.
- `foundations/how-to-use-ai-partners.njk` (Policy Aide row removed).
- `foundations/standards-map.njk` (Unit 4 row).
- `foundations/eal/index.njk`, `eal/u4.njk`, `eal/vocabulary.njk`, `eal/teacher-guide.njk` (two table cells and the Unit 4 paragraph).
- `units/unit-1/assessment-goldilocks-report.njk`, `units/unit-1/block-10.njk` (the list of later defenses; it also named a U3 Engineering Defense and a U6 Planning Board, both removed).
- `units/unit-5/index.njk`, `unit-5/block-3.njk` (the stretch path now cross-references the IPCC Asia fact sheet), `unit-5/block-8.njk`, `unit-5/block-9.njk`.
- `units/unit-6/block-10.njk` (two lines).
- `ai-partners/index.njk` (Policy Aide moved to "Partners not in use this year"), `climate-modeler.njk` (Blocks 5 to 7, reading projections), `policy-aide.njk` (not-in-use callout), `the-skeptic.njk`, `defense-practice-partner.njk`, `engineering-coach.njk` (its Unit 4 mention).
- `reference/library.njk` (four Value lines).
- `_data/standardsCatalog.json`: `assessedAt` and `onTrack` for HS-ESS2-4, HS-ESS2-6, HS-ESS3-5, HS-ESS3-6 and HS-ETS1-3 (assessed in Unit 4 by Built for the Climate, parts 4 and 5); Manage 3 names the Built for the Climate plan; the HS-ESS3-6 help link is the Climate Modeler, not the Policy Aide.

**EAL.** `eal/u4.njk` has 22 terms: policy brief removed; albedo, insulation, thermal mass, evaporation, humidity, shading and trade-off added; projection, scenario, adaptation and mitigation kept. **Translation coming (not machine-translated), six terms on `eal/vocabulary.njk`:** albedo, insulation, thermal mass, evaporation, humidity, shading. Trade-off already has translations in the Unit 6 list, and the Unit 4 section links to it. The policy brief entry was removed from the vocabulary page.

**Step 13, data.** `classroomLinks.json`: `u4-classdata` and `u4-summative` added, empty. `u4-b7` and `u4-b11` already existed. `u4-brief`, `u4-b9-fourthought` and `u4-b12` are kept and no longer used by any page. `videos.json` unchanged.

Unit 4 videos to make, by the new block topics:
- B1: greenhouse mechanism (which gases, natural vs enhanced).
- B2: how to use the IR thermometer, and what albedo is.
- B3: fast and slow carbon cycles.
- B4: the Mauna Loa CO2 record and who Keeling was.
- B5: what the IPCC is, the five SSP scenarios, the confidence words.
- B7: why regional climate differs from the global average; how to find a region in the Interactive Atlas.
- B8: tipping points (ice sheets, AMOC, Amazon, permafrost).
- B9: mitigation and adaptation, with building examples.

**External links checked (logged in `MEDIA_REVIEW.md`, "U4 rebuild (C50)").** NASA Climate and Earth's Energy Budget (new, Block 2); IPCC WGI Interactive Atlas and the IPCC fact sheets index (new, Block 7, opened in a browser); the eight Wikipedia climate pages on the location cards (200). Kept links re-checked: Figure SPM.8, the Asia fact sheet, UCAR tipping points, NASA mitigation and adaptation. No link failed.

**Step 14, checks on `_site/`.** `npm run build` passes the gate (63 Concepts sections); no gate rule was changed. `npm test`: 17 pass. "climate brief" or "policy panel" in `units/unit-4`: only the retired assessment page. "TBD": none. Em dashes: none. No typed schedule dates in any Unit 4 source file. Block cards: Block 2 is A: Fri Jan 8, B: Mon Jan 11; Block 12 is A: Thu Feb 11, B: Fri Feb 12. No broken internal links on the Unit 4 pages. Block 2, the assessment page and the cards page at 375 px: no sideways scroll, and wide tables scroll inside their own box.

**Review pass (independent read of the built pages against the payload).** Payload numbers, steps, safety lines, tables and rubric text matched; no teacher-only text or section codes found. Fixed afterwards:
- `foundations/defending-your-work.njk`, `foundations/class-expectations.njk`, `units/unit-5/block-9.njk`: the gallery walk is no longer listed as a defense format (Unit 4 says it is not a test).
- Unit 4 landing: the Station 1 card no longer gives away the Block 2 prediction; the Block 8 card title matches the page ("Windows, Shading and Thermal Mass").
- Block 6: "That distinction will appear on the rubric" replaced; the new rubric does not name projection versus prediction.
- Block 5: the shared station rules and safety box now come before Station 2, as in Blocks 8 and 9.
- Retired Climate Brief banner no longer says "Not used this year" twice.
- American spelling on changed lines: practicing, councilor, division-of-labor.

**Merge with C49 Part B.** `main` had gained C49 Part B (Units 5 and 6) after this branch was cut. Eight files overlapped. In each, the C49 Part B text was kept and the Unit 4 wording was applied to it: `foundations/eal/teacher-guide.njk`, `foundations/for-parents.njk`, `units/unit-5/index.njk`, `units/unit-5/block-3.njk` (the extension now compares a source with the IPCC Asia fact sheet from Unit 4 Block 7, since there is no Climate Brief to compare with), `units/unit-5/block-9.njk` (compares the Roundtable with the Unit 1 NASA Committee only), `units/unit-6/block-10.njk`, and the two record files.

**Left open.**
- Block 2 Checkpoint 1 asks for "advice for Chennai"; the payload says "advice to the Greater Chennai Corporation". Change it back if the named audience matters.
- Blocks 11 and 12 carry the SEP-7 tag, whose year-wide catalog text says "Assessed: Every defense (C strand)". It reads oddly beside a gallery walk that is not scored as a defense.
- Block 1 and the landing card say Earth with no atmosphere would be about -18 °C; the Block 2 albedo table (from the payload) says about -19.
- `foundations/welcome.njk` and `foundations/for-parents.njk` list the gallery walk among the ways units end with "presenting or defending". Left, since a gallery walk is presenting.
- Outside this repo: share the class data sheet and post its link; paste the Climate Modeler `flintUrl` / `boodleboxUrl` before Block 5; share the one-slide poster template; the Revision Trail template and feedback cards for Blocks 11 and 12.
- The class data sheet's tab names are not on the site except "Surfaces" and "Summary". If the tabs are named differently from "Station 2", "Station 3", edit Blocks 5 and 8.
- Blocks 1, 3 and 4 still list the Climate Modeler as an available partner and Block 3's extension still points to it, though the landing page says Blocks 5 to 7. Left as built in C49.
- HS-ESS3-4 (secondary in the unit plan) and HS-PS3-4 (touched) are not in `standardsCatalog.json`, so they are not tagged.
- The Defense Practice Partner page (not in use) still quotes its opening message, which names a U4 policy reviewer.
- Six EAL terms need translations (listed above).
- The IPCC Interactive Atlas was opened but not driven; try it on a student account before Block 7.
- The print button was checked for presence only; the printed sheet was not measured on paper.

### 2026-12-10: C49 Part B, Units 5 and 6 (branch `c49b-u5-u6`, 4 commits, merged and deployed)

Task: `docs/c49/prompt-c49.md`, Part B. Run in a cloud session. Same pattern as Part A Step 6: one reading, one task, support and extension; sources opened and read before linking, and logged in `MEDIA_REVIEW.md` ("U5 reading pass", "U6 reading pass").

**What limited this session.** The cloud environment's network allowlist had to be widened by hand, and only seven hosts were added: opentextbc.ca, usgs.gov, epa.gov, ipcc.ch, science.nasa.gov, cwma.gov.in, chennaicorporation.gov.in. USGS timed out on every page and the Cauvery authority's site refused the connection. A second request (Central Ground Water Board, Central Pollution Control Board, The Hindu, CMDA, Census of India, C40, Climate.gov) was not applied. So every card that needed an Indian government, news or census source is a labeled placeholder, listed below. Nothing was linked without being read. `npm ci` needs `--replace-registry-host=registry.npmmirror.com` in a cloud session, because `package-lock.json` points at a mirror the session cannot reach; the lockfile was not changed.

**Step 1, Unit 5.**
- Blocks 2 to 9: the four-path board is gone. Each block has one `task`, one `support`, one `extend`, and a bell ringer in Block 1's format. A "Vocabulary support" card (the U5 pre-teach) is in an "Everyone does this" group on each.
- All 17 "TBD:" cards are replaced. Real readings: Earle 13.2 (B2), Earle 14.1 and a NASA Earth Observatory article on the June 2019 shortage (B3), US EPA on point and nonpoint pollution (B4). Whole-class activities are live cards with logistics (B2 trace a basin, B3 walkthrough, B4 read the table, B5 sort the claims, B6 case study and worked example, B8 predict the challenges, B9 tables and order).
- Block 7: the Watch card is removed and the instruction line no longer mentions it. The section switcher card, and the switcher on the landing page, are unchanged. The BoodleBox-only "Boodle Build progress" path is now a BoodleBox-only paragraph in the extension, same wording.
- Outside the list, fixed because they were stale: Block 9 said "Fourth defense of the year", compared the Roundtable with a Unit 2 share-out that did not happen, and previewed the old Unit 6 (mangroves, plantations, a negotiation defense); the landing page said "fourth major deliverable" and "fourth defense"; Block 1 said "No choice board". Block 9's bell ringer does not use the old card's claim that Murray-Darling allocations "shifted three times in 20 years", which was not checked.

Unit 5 videos to make (Watch cards removed):
- B1: reservoirs and residence times (the card is still a placeholder on the page, and Step 3 of the block still says "Watch the primer"; Block 1 was outside this task).
- B2: a watershed traced end to end, ideally the Cooum.
- B3: aquifer types, recharge, cone of depression, saltwater intrusion.
- B4: the six water-quality parameters on one annotated dataset.
- B5: the four water-rights frameworks, one allocation example each.
- B7: stakeholder analysis on one fully mapped Cauvery stakeholder.
- B8: a clip of a real multi-stakeholder negotiation.

Unit 5, still open (each is a labeled placeholder card that says "Posted in Google Classroom", so the material has to be there before the block):
- **B2 water-budget data sheet.** No checkable monthly data for a Chennai-area watershed was found (Chennai Metro Water could not be opened). The task uses a teacher-made sheet and says on the page that the numbers are practice numbers, not measurements. The sheet has to be written. The block's Story still says the Cooum and Adyar are "typically in deficit through the dry months"; that sentence was already there and was not sourced.
- **B3 news article** for the three-source OPVL set. The government source is the NASA article (real link); the AI source is made live on the class AI platform. The Central Ground Water Board and The Hindu could not be opened.
- **B4 river water-quality table** (DO, BOD, pH, TDS, coliforms, turbidity) for a Chennai-area river. It must be real data; CPCB and TNPCB could not be opened. Also needed in the room: the set of about 12 pollution examples for sorting.
- **B6 Cauvery primer.** The Cauvery Water Management Authority's site could not be reached, so no allocation figures were added anywhere.
- B7: the Stakeholder Voice card keeps its existing "Placeholder" tag, untouched with the switcher. Its Show asks for 6 map fields while Block 6 and the handout use 7; left as found.
- The Hydrologist and Stakeholder Voice still have no launch links (paste `flintUrl` before 16 Feb).

**Step 2, Unit 6.**
- Blocks 1 to 10: one `task`, one `support`, one `extend`, a bell ringer each, and the vocabulary card on Blocks 1 to 9. All 20 "TBD:" cards are replaced. Real readings: US EPA on heat islands, Earle 14.3 "Impermeable Surfaces" and a NASA article on the December 2015 rain (B2); one paragraph of the IPCC AR6 WG2 cities chapter (B7).
- **Area data cards (B3): still a labeled placeholder.** No ward data was invented. Census 2011, CMDA and OpenStreetMap could not be opened, and the city corporation's ward pages returned no figures. The card says every number must name its source, and the task tells students to label estimates as estimates.
- **Block 4: the paper grid and scoring table are the task.** Two 10 by 10 grids (the area now, then the redesign) and a seven-row table scored by counting squares. **The counting rules were written in this session and are new**: they are simple stand-ins, said to be so on the page, and want a teacher's read before Block 4. The Story, the landing card and the assessment page now say the simulator may come later.
- Also "Posted in Google Classroom" placeholders, because the assessment page says they live there: the optimization worksheet (B5, the block's anchor) and the worked-example plan (B6). B8's consent steps are explained in class; the page links the assessment's formats section.
- Outside the list: Block 9 said "the fifth defense of the year".
- Foundations: `eal/u6.njk` rewritten for the 15-minute neighborhood (20 terms, new introduction, grid-sketch activity, no first-person voice). "Sustainable Land Plan" is "Sustainable Neighborhood Plan" on `eal/index.njk`, `eal/teacher-guide.njk` (heading, paragraph and two table cells), `eal/vocabulary.njk` (two example sentences), `the-rubric.njk`, and `for-parents.njk` (not on the list).
- Library: the Unit 6 section's nine forest, biodiversity and ecology entries are replaced by six urban entries. Five were opened; the CMDA Master Plan is listed without a link and says it was not opened. Three cross-cutting lines that pointed to Unit 6 for Western Ghats and forests were trimmed.

Unit 6 videos to make (Watch cards removed):
- B1: the 15-minute neighborhood, framed for a fast-growing city.
- B2: the five urban systems, with density against permeable land as the example.
- B3: how to read an area data card.
- B4: multi-objective optimization and the Pareto frontier on a two-objective example.
- B5: a hidden trade-off statement beside an explicit one (the pair is now in the block's support callout).
- B7: displacement and informal settlements in Chennai.
- B8: public pieces that keep the trade-off visible beside ones that do not.
- B9: a sample public station. There is no earlier class to record; make one after this year's Earth Week, with permission.

Unit 6, still open:
- The translations page (`eal/vocabulary.njk`, U6 section) still lists the old unit's 12 terms (biosphere, trophic level, agroforestry and so on). The new urban terms are not translated; the U6 pre-teach page says so. Translations were not machine-written here.
- The Block 1 and 2 Stories' account of the eris and Pallikaranai has no checked source.
- **"Hard cap" wording.** The landing page and Block 5 say that hiding the trade-off is "a hard cap" on the Thinking and Transfer score. `HANDOFF.md` says no strand caps anywhere. It is rubric wording, so it was left for a decision.
- Block 10 and its preview describe Unit 7 as decided. Not touched.
- The assessment page still carries a "Working handout" note that students can see.
- Earth Week date still unconfirmed. Urban Planner and Equity & Resilience still have no launch links.

**Step 3, checks on `_site/`.** "TBD" in `units/unit-5` and `units/unit-6`: none. The stale-phrase list: none. "choose one path" in Units 5 and 6: none. Em dashes outside the simulators: 0. `100 km|Sustainable Land Plan|Regional Planning`: one hit, the lithosphere definition ("~100 km thick") in the vocabulary reference, which is Unit 3. This Week still lists Unit 4 Block 1 on Jan 6 (A) and Jan 7 (B). Unit 5 Blocks 2 and 3, Unit 6 Blocks 2 and 4, the U6 pre-teach and the library checked at 375 px, and Unit 5 Block 7 at 1100 px: no sideways scroll. `npm test`: 17 pass.

**Open placeholders by unit (count of "TBD" in block pages).** U0: 2. U1: 4. U2: 7, all on the not-taught Blocks 5 to 9. U3: 1, on a not-taught page. U4: 0, plus one labeled card. U5: 0, plus four labeled cards and the Block 1 Watch card. U6: 0, plus three labeled cards. Also 1 each on the Liquefaction and Tōhoku pages. No block in Units 4 to 6 uses the four-path board.

### 2026-12-09: C49 Part A, end of Semester 1 audit fixes (branch `c49a-semester-2-ready`, 10 commits, not pushed)

Task and findings: `docs/c49/prompt-c49.md` and `docs/c49/audit-2026-12-09.md` (repo copies; a few teacher-only lines were left out because this repo is public). Decisions applied: AI Documentation rule as on the Rubric page; late work follows the AISC High School policy; the defense count is removed.

**Step 0, cloud sessions.** The audit and the prompt are in `docs/c49/`. `HANDOFF.md` has a "Running in a cloud session" section. Parts B and C can run from a clone once this branch is on GitHub.

**Step 1, templates.**
- `reflect.njk`: "Link posted in August" is now "Link posted in Google Classroom" (61 pages).
- Standards strip prints `blockLabel` (`standardsTrail` and `lensTrail` in `.eleventy.js`): "U1 B2.5" is now "U1 B2b" (19 pages).
- `unit-schedule.njk`: when any row has a session, one "When" column and no rotation note. Units 2 and 3 only.
- Calendar rows use the earliest session that lists the page (`firstSessionFor` in `lib/as-run.js`, tested in `tests/as-run.test.mjs`). **One row changed:** Unit 2 Block 1, Thu Nov 19 to Tue Nov 17. Unit 2 Blocks 2 to 4 and Unit 3 Blocks 1 to 3 are unchanged.

**Step 2, stale text.** All eleven items done. Lines changed for the defense count (DECISION 3):
- `welcome.njk`: paragraph "Two." ("eight times" to "many times", "By the eighth" to "By the end of the year"); heading "The eight defenses" to "The defenses"; the paragraph under it (one major assessment per unit, most units end with presenting or defending, "a Regional Planning Board" to "a public Earth Week presentation"); "By the eighth defense" to "By the last defense of the year".
- `class-expectations.njk`: heading "Eight units, eight defenses" to "Eight units, and the defenses"; the sentence under it.
- `how-the-year-fits-together.njk`: Thread 3 cell; "The eight defenses are not a fifth thread" paragraph; "Units 5 and 6 are taught" to "are built".
- `foundations/index.njk`: Welcome card.
- `defending-your-work.njk`: the short version callout, the "So when we design" paragraph, the rehearsal callout (Planning Board to the public Earth Week presentation), and two "eight defenses" / "eight chances" sentences near the end.
- `for-parents.njk`: section 4 opening, plus three more "eight" sentences (lines 22, 26 and 114 before the edit).
- `the-rubric.njk`: "The eight defenses" to "The defenses".
- Also fixed, outside the list: `404.njk` ("The five starter partners"), the Goldilocks page's list of later defenses (it named a U3 Engineering Defense and a U6 Planning Board).
- Unit 3 Take-home 1: the bell ringer is now a "Predict first" callout, following Block 2. Block 3 never had one and was left alone.
- How to Submit: Goldilocks row added; "Policy TBD" replaced.

**Step 3, AI partners.** Index rewritten by unit; the three full-length Unit 3 partners sit under their own heading and each page carries a "Not in use this year" callout. Empty launch state is "Your class's link is posted in Google Classroom" (one edit in `partner-launch.njk`, 12 pages). How to Use AI Partners: table rebuilt around partners in use.

**Step 4, one AI Documentation rule.** Reference wording: returned as incomplete, not scored until the documentation arrives, no strand capped. Every hit of the search and what was done:
- `unit-4/assessment-chennai-climate-brief.njk` (two lines): rewritten.
- `unit-1/assessment-goldilocks-report.njk` ("K/U-AI-Doc band scores 1-2 Limited"): rewritten.
- `unit-2/assessment-landscape-reading-full.njk` (two lines, not-taught page): rewritten.
- `unit-4/block-10.njk` ("still-open caps"): reworded.
- Unit 5 and Unit 6 landing and assessment pages, short Landscape Reading, One Event: already matched, unchanged.
- "1-2 Limited" in rubric table headers (Units 2 and 3): band names, unchanged.
- `unit-0/assessment-source-dossier.njk`: "the two gates above" now names the AI Documentation requirement. Only one rule is on that page; the second "gate" was the old strand cap.

**Step 5, Reference.** Index and Simulator Hub wording fixed; Habitability Zone Calculator listed. **Glossary: the entries were written.** There were nine "Coming soon" terms, not ten. They are now pages built from `src/_data/glossaryTerms.json` through `reference/glossary/term.njk`: subduction, megathrust, pyroclastic flow, lahar, magnitude vs. intensity, VEI, lithosphere / asthenosphere, transform fault, hotspot. Numbers in the examples are from memory of standard sources and were not opened one by one; worth a read by a teacher before students rely on them.

**Step 6, Unit 4.** All 12 blocks are now one reading, one task, support and extension. No "TBD" and no choice board remain in Unit 4. Block 1 learning intention and success criteria rewritten to match the energy-balance task. Sources are logged in `MEDIA_REVIEW.md` ("U4 reading pass").

Unit 4 videos to make (Watch cards removed):
- B1: greenhouse mechanism (which gases, natural vs enhanced).
- B3: fast and slow carbon cycles.
- B4: the Mauna Loa CO2 record and who Keeling was.
- B5: what the IPCC is, the five SSP scenarios, the confidence words.
- B7: why regional climate differs from the global average, with a South Asia example.
- B8: tipping points (ice sheets, AMOC, Amazon, permafrost).
- B9: adaptation case studies from three cities.
- B11 and B12: a sample 4-minute pitch. There is no earlier class to record; make one after this year's panel, with permission.

Unit 4, still open:
- ~~B7 Chennai Climate Action Plan excerpt (visible placeholder card).~~ Removed in C50; no longer needed.
- B2: the original Path A (Earth at 280, 420 and 560 ppm) needed an absorption lookup table that has no checked source. The task is now the no-atmosphere temperature of Earth, Venus and Mars from the NASA fact sheets. The block's learning intention still mentions "different GHG concentrations".
- B4: the human flux numbers (about 10, 1 to 2, 0.4, 1 to 2 GtC a year) were already on the page and are given in class; not re-sourced.
- B9: the city's own list of adaptation priorities is not on the page, for the same reason as B7.
- B6: the Climate.gov models page uses RCP scenario names; the block page says so.
- Climate Modeler and Policy Aide still have no launch links (paste `flintUrl` before 6 Jan).

**Step 7.** The Unit 6 build banner is removed from the landing page. Its content, for the record: all ten blocks are deep; the Sustainable Neighborhood Plan handout is complete with rubric and standards; both AI partners have full specs; still placeholders are the exact Chennai areas with their data cards and the Land Allocation Optimizer; the public artifact goes out through a student takeover of the school Instagram account; the Earth Week date (Block 9, Thu 15 Apr A / Fri 16 Apr B on the site) is not confirmed against the school calendar. How to Use This Site describes the one-task shape. The Choice Board Templates card is gone from the Student Hub; the page still builds with a "Not in use this year" callout.

**Step 8.** Em dashes: 13 removed from `model-comparison.njk`, 17 from `earthPlanetSlides.json`. OPVL as a verb: replaced in 17 files, including headings and paths the prompt's grep did not list (Unit 0 Blocks 4 and 5, the Source Dossier, Unit 1 readings, Unit 2 Block 5, Unit 4 and 5 blocks).

**Step 9, checks on `_site/`.** "TBD" in `units/unit-4`: none. The stale-phrase list: none. "choose one path" in Unit 4: none. Em dashes outside the simulators: 0. Unit 2 and Unit 3 calendars show one "When" column. This Week lists Unit 4 Block 1 on Wed Jan 6 (A) and Thu Jan 7 (B). Unit 4 Block 1 checked at 375 px: no sideways scroll. `npm test`: 17 pass.

**Open placeholders by unit (count of "TBD" in block pages).** U0: 2. U1: 4. U2: 7, all on the not-taught Blocks 5 to 9. U3: 1, on a not-taught page. U4: 0, plus the one labeled Chennai plan card. U5: 20. U6: 20. Also 1 each on the Liquefaction and Tōhoku pages. Units 5 and 6 still use the four-path board (Part B).

### 2026-12-03: Remove AI tutor and partner links from Unit 3 (commit `88b3610`, on `main`, pushed, live)

Unit 3 is taught without AI tutors or AI resources in 2026-27. Students may still use AI on the final, with AI Documentation. Partner pills and partner links came off the Unit 3 block pages (a `withoutPartners` filter in `.eleventy.js` and the block-page layout), the Plate Tectonics Tutor page and the AI Partners index were noted as not in use for Unit 3, and the Unit 3 EAL page and standards catalog lost their partner references. This entry was missing from the log until C49.

### 2026-12-03: One Event step tabs and 3D models (C48; merged to `main`, pushed, live)

Design: `docs/superpowers/specs/2026-12-03-one-event-steps-and-3d-design.md`. Plan: `docs/superpowers/plans/2026-12-03-one-event-steps-and-3d.md`.

- **Amendment to `CLAUDE.md` section 10 ("No animation libraries").** Three.js is used on the One Event page only, at Matt's request. It is vendored at `src/assets/vendor/three/three.min.js` (731 KB, about 190 KB compressed), rebuilt with `npm run sync-three`, and downloaded only when a model box scrolls into view.
- **Step tabs.** Steps 1 to 3, "What happens in each class" and "Before you submit" are now seven tabs (Choose, Evidence, Where, Cause, Effect, Solutions, Submit) driven by `src/_data/oneEventSteps.json` and the existing `event-tabs.js`. Tick boxes are saved on the device by `step-checklist.js` (key `one-event-steps`). Without JavaScript every step shows in order.
- **Loop exemplar** (stretch box). The Arctic sea ice loop from Unit 1 Block 2b, stepped one arrow at a time with the "I pushed" sign test. Data in `models/loop-data.mjs`.
- **Plate model** (Cause tab). Plate A and Plate B in five settings. No real plates, places or events. Data in `models/plate-data.mjs`, motion in `models/plate-poses.mjs`.
- **Tests.** `npm test` runs `tests/*.test.mjs` with Node's test runner (new script).
- **New dev dependencies:** `three`, `esbuild` (used only by `sync-three`).

### 2026-12-03: Two-block sequence (branch `c48-u3-two-block`, committed, not pushed, not deployed)

Source: `Nov-Dec 2026 Replan (U2 and U3)/7 - Two-Block Sequence 3 to 9 Dec.md`. The three mini checkpoints are gone. The vocabulary quiz is on paper.

- **One Event page.** "When things happen" lists R5 (task introduced, events ranked), R6 (paper quiz, hand-drawn diagram), R7 (poster). "Three mini checkpoints" is replaced by "What happens in each class", with homework after R5 and R6. Step 1 confirms events in Google Classroom. Step 3 names the one-slide poster template (`s1-poster-template`, empty key) and says the R6 photo is the diagram scored for K/U, with a hand-drawn "revised" redraw allowed. Before you submit matches the template's second slide. Rubric lines no longer mention mini checkpoint 2.
- **`classroomLinks.json`.** Removed `u3-vocab-quiz`, `u3-mini1`, `u3-mini2`. Added `u3-diagram-photo` and `s1-poster-template`, both empty.
- **`asRun.json`.** R5 is a Landscape Reading work day with a 10-minute introduction to the final. R6 milestone is "Vocabulary quiz and plate diagram". R7 has no mini checkpoint.
- **Landscape Reading page and How to Submit.** "in the first 20 minutes of class" is now "in class". How to Submit poster format is "one slide, built in the poster template".
- **Not decided, left as is:** the feedback loop stretch stays on the page.

### 2026-11-24: C47 Part B (branch `c47b-u3-mini-checkpoints`, not pushed, not deployed)

The Semester 1 Final has three mini checkpoints and no defense, in every section. Decisions applied: vocabulary quiz on R6 (Mon 7 Dec), first 15 minutes; R8 (Fri 11 Dec) removed from `asRun.json`; Ms. Jayanthi's sections have no defense either.

- **Step 1, `asRun.json`.** R5 adds the three Take-home pages and mini checkpoint 1 to `u3`; its milestone stays "Landscape Reading due" (one milestone per session). R6 is the vocabulary quiz and mini checkpoint 2 (hand-drawn diagram in class). R7 is mini checkpoint 3 and the poster submitted in class. R8 is gone; no page references it.
- **Step 2, One Event page.** Tagline ends "One poster, submitted in class." "When things happen" lists R5, R6, R7. Your task drops the defense. Step 3 adds "Your plate diagram is drawn by hand, in class, on Mon Dec 7 (Mr. Matt's class)"; the parenthesis follows the block-page header pattern, because `sessionDate` is Mr. Matt's date only. New "Three mini checkpoints" section after Step 3: checkpoints 1 and 2 have submit links `u3-mini1` and `u3-mini2` (new, empty keys in `classroomLinks.json`); checkpoint 3 is a partner check in the room with nothing to submit. Step 4 (Defend your poster) removed. Using AI drops "practice your defense". Before you submit drops the three "I don't know" answers. Rubric lead now says the poster is scored with the vocabulary quiz and the mini checkpoint 2 diagram (both K/U); K/U row 4, T/T row 4 and C row 3 deleted. **Extension:** the Vocabulary quiz section was still dated R5 with "15 minutes"; it now reads R6, "in the first 15 minutes of class" (DECISION 1).
- **Step 3, other pages.** Unit 3 landing: tagline ends "one real event, one poster"; the One Event card drops the gallery walk and is dated R7; the Rubric card says "applied here to the poster". How to Submit: "Poster: submitted in class, R7". **Extension:** the How to Submit format cell also said "defended in 4 minutes at a gallery walk"; now "One poster, A3 or A2, printed or digital".
- **Search for defense, defend, gallery** in `src/units/unit-3/`, `eventResearch.json` and How to Submit. Left alone: Take-home 2 part 2 ("some hazards have no engineering defense") and three `eventResearch.json` lines about sea defenses, which are about hazards, not the poster. Not in the current plan, reported only: legacy Blocks 5, 6 and 8 to 12, the Engineering Portfolio, the Hazard Profile and the Tectonic City Builder page all describe the old 5-minute defense; How to Submit line 60 links the Portfolio "+ Final Defense", and line 72 mentions "the defense day" in the general alternative-format note.
- **Step 4.** Build and gate pass. This Week: Dec 3 (Landscape Reading due, Unit 3 launch, Take-homes, mini checkpoint 1), Dec 7 (quiz, mini checkpoint 2), Dec 9 (mini checkpoint 3, poster); no Dec 11 entry. Unit 3 Take-home headers stay Thu Dec 3. No page shows "date TBC".

### 2026-11-24: C47 Part A (branch `c47a-u2-finish`, not pushed, not deployed)

The Landscape Reading finishes over three classes, one main job each: R3 (Wed 25 Nov, sub) drafting and Checkpoint 2, R4 (Tue 1 Dec) work day and Checkpoint 3, R5 (Thu 3 Dec) submission in the first 20 minutes, then the Unit 3 launch. No Unit 3 work before R5. The rivers and coasts checkpoint is dropped. Checkpoint 1 moves to R2, where it was sat on paper. Plan: `Nov-Dec 2026 Replan (U2 and U3)/6 - Revised Sequence 25 Nov to 9 Dec`.

- **Step 1, `asRun.json`.** R1 to R5 rewritten as specified: R1 loses its milestone; R2 carries Checkpoint 1; R3 and R4 are Landscape Reading only, with Checkpoints 2 and 3 as milestones; R5 carries the Landscape Reading and the Unit 3 launch (One Event page and Choose your event). The R5 "Vocabulary quiz" milestone is gone until Part B places the quiz. **Extension:** the Unit 3 Take-home headers took their dates from their own `asRun` frontmatter (Block 1 `home: R3, inClass: R4`; Blocks 2 and 3 `home: R4, inClass: R5`), not from the session lists, so they still showed Nov 25 and Dec 1. All three are now `asRun: { inClass: R5 }` and show Thu Dec 3. Part B may want `home`/`inClass` split again once R6 is settled.
- **Step 2, Landscape Reading page.** "When things happen" lists R1 to R5. Due line: R5, first 20 minutes, no presentation. The old Checkpoint 3 callout became two: Checkpoint 2 (draft, R3, `u2-cp2`) and Checkpoint 3 (source page, R4, `u2-cp3`). Peer check moved to R5, "In class, before you submit". The Checkpoint 3 text says "Ms. Jayanthi/Mr. Matt reads your source page" (the prompt said "Mr. Matt"; house style wins).
- **Step 3, Unit 2 landing and blocks.** Block 2 card drops Checkpoint 1; Block 3 card (first on R2) gains "Checkpoint 1 (on paper)"; Block 4 card drops Checkpoint 2; the Landscape Reading card says "Checkpoints 2 and 3 are drafts of the Reading itself" and is dated R5. The sequence table is built from `asRun`, so it now reads Checkpoint 1 Mon Nov 23, Checkpoint 2 Wed Nov 25, Checkpoint 3 Tue Dec 1. Block 4's "Checkpoint 2: Rivers and Coasts" callout is removed. Block 2's Checkpoint 1 callout is dated R2 and says "Sat on paper in class".
- **Step 4, other pages.** How to Submit: Landscape Reading due R5, "in the first 20 minutes of class". Unit 3 landing: Take-home 1 and Choose your event cards dated R5. **Extension:** the Field Geologist page said it is used "until you submit it (R4)"; now R5. Home's next-class card reads `asRun`: Wednesday is drafting only, and "Choose your event" appears only under Thu Dec 3.
- **Step 5.** Build and gate pass. Left for Part B: the One Event page still lists "Vocabulary quiz and task launch" on R5 and the R6 to R8 gallery-walk timeline; How to Submit still names the gallery walk on R8; the One Event card on the Unit 3 landing is still dated R8.

### 2026-11-23: C46 (branch `c46-event-research`, not pushed, not deployed)

New page "Choose Your Event: Starting Research" at `/units/unit-3/event-research/`, for students choosing their One Event, One Plate Boundary event in session R3 (Wed 25 Nov). One tab per Case Study Library event plus "How to choose": checked starting sources, three research questions tied to the poster parts, and one caution. Content and markup were supplied in `../C46 Event Research Page/` and copied unchanged.

**New files**

- `src/_data/eventResearch.json`: the nine events, their sources and questions.
- `src/units/unit-3/event-research.njk`: the page. Without JavaScript the tab row stays hidden and all ten panels show in order under a "Jump to" list.
- `src/assets/event-tabs.js`: the tabs. Each tab sets the address to `#<slug>`, and loading `#<slug>` opens that tab.
- `src/assets/styles.css`: event tab styles appended after the class switcher block (role tokens and `--fs-*` only).
- `src/_data/classroomLinks.json`: new empty key `s1-event-choice`. Until it is filled the page shows "Event choice question (link posted in Google Classroom)".

**Links added**

- One Event page, Step 1: a paragraph pointing to the new page. Step 2, first item: "the Case Study Library card and the starting sources for your event". Step 1 still says Ms. Jayanthi/Mr. Matt confirm the event before students leave class.
- Unit 3 landing: a card "Choose your event: starting research" in the Assessment section, after the One Event card, dated R3.
- `asRun.json` R3: "Choose your event" added first in `u3.pages`, so it shows on This Week and in the Unit 3 schedule.

**Sources.** All 42 external links (41 on the event tabs, 1 on How to choose) were checked on 23 Nov 2026. Recheck them before next year.

### 2026-11-23: C45 (branch `c45-google-earth-b4`, not pushed, not deployed)

Block 4's "Read the harbor" task is replaced by a Google Earth observation task, for session R2 (Mon 23 Nov). Story, Concepts, learning intention, success criteria, Checkpoint 2, Location locked and Reflect are unchanged.

**The Google Earth project.** "EES Chennai Over Time (1985 to 2026)", set up by Mr. Matt on Mon 23 Nov. Shared view-only with AISC Staff and Students, so it opens only for AISC accounts. It has a Surface water layer and three markers in Map contents: Stop 1 (Chennai Port and Marina Beach coast), Stop 2 (Cooum River mouth) and Stop 3 (lakes and wetlands of south Chennai, on Pallikaranai Marsh). The page links the `@13.0913,80.2829` view URL, which opens on Stop 1 with the 31 Dec 1985 image showing. **Do not swap it for the Share-button link**, which opens zoomed out over Africa with historical imagery off. The link sits in the page, not in `classroomLinks.json`, because it is not a Classroom link.

**What changed**

- **Do (Phase 1).** New task callout "The task: Chennai from 1985 to now": open the project, close the popups, double-click Stop 1 then Stop 2, compare 1985 with the newest image, toggle Surface water, record two observations per stop. Prompts for each stop, a six-column observation table with four empty rows (plain `<table>`, styled by the existing `.block-section table` rule; it scrolls sideways below the mobile breakpoint), and a "Be a careful observer" list. Four observations, not six: R2 also carries Block 3 and Checkpoint 2.
- **Support callout.** "Using the tools" paragraph (timeline buttons, Surface water, ruler, search fallback), then the Sentinel-2 harbor figure moved from the top of Do, unchanged, under "Lost? This labeled image shows the same stretch of coast, north up." The longshore drift paragraph, Earle Figure 17.1.8 and the CK-12 line are unchanged.
- **Extend callout.** Stop 3 (Pallikaranai) is here, plus your own Landscape Reading location, plus the existing Mahabalipuram comparison.
- **Show (Phase 2).** Submission is "Your observation table and screenshots": four observations, two per stop, each with a screenshot showing the image date. Submit id `u2-b4` unchanged.

**Phase 3 sweep** (`Read the harbor`, `marked harbor image`, `harbor image`, `marked image`, `sand arrow`, `harbor walls`, plus every Block 4 mention in `unit-2/index.njk`, `asRun.json`, `how-to-submit.njk`, `this-week.njk`, `assessment-landscape-reading.njk`, `unitSpine.json`):

- `src/units/unit-2/index.njk:85`: "Task: read the harbor." became "Task: Chennai from 1985 to now." Changed.
- `src/_data/asRun.json` R2: `inClass` ("Rivers and coasts in Chennai. Location locked") and `due` ("Checkpoint 2, in class. Your location, with one reason") do not name the harbor task. Left alone.
- `src/assets/img/u2/CREDITS.md:28` and the captions `u2-b4-coasts.en.vtt:166`, `u2-kickoff-chennai-coast.en.vtt:31`: "harbor walls" in history and narration, not the task. Left alone.
- `how-to-submit.njk`, `this-week.njk`, `assessment-landscape-reading.njk`, `unitSpine.json`: no hits.

**Ms. Jayanthi's sections.** If they already did the old harbor task, its wording is no longer on the site. Nothing in the repo records her R2 date.

### 2026-11-19: C44 (branch `c44-field-geologist`, not pushed, not deployed)

Brief: `../Claude Code Prompt - U2 Field Geologist, Rock Age Fix and R1 Materials (C44).md`. Session R1 (Thu 19 Nov) assigned the short-form Landscape Reading, handed out the printed task sheet and the weathering and erosion note guide, and launched the Field Geologist on Flint.

**What changed**

- **Mahabalipuram rock correction (Phase 1, must ship before Block 4 on Mon 23 Nov).** The Unit 2 pages called the rocks "Cretaceous-age granites" and, on the full-length page, "~1300-million-year-old granites". They are Precambrian charnockite and granite gneiss. Fixed in `block-4.njk` (Story), `assessment-landscape-reading-full.njk` (locations table and the "Be specific" example) and `assessment-landscape-reading.njk` (locations table now says "Very old rock", matching the printed handout).
- **Field Geologist page (Phase 2).** Use window is now R1 to R4 via `sessionLabel`. New "Four things to know" list and a paragraph on the Location Data Cards, under the launch button. First example prompt replaced with the short-form Adyar prompt; second now says "I found a photo". Example exchange and closing documentation message unchanged. **Follow-up the same day:** the opening message now matches the Flint activity ("a photo, a map, satellite imagery, or just a description", no field photos) and the first paragraph says "photos" instead of "field photos". Unit 2 landing card adds "It cannot see your images: describe first."
- **Landscape Reading page (Phase 3).** Line under "When things happen" pointing to the printed copy and Classroom. Paragraph on the Location Data Cards after "You may propose another place". "Using AI" ends in a "Working with the Field Geologist" callout. **The "If you visit your location" section, with its Safety and Ethics list, is deleted:** no site visits this year. No other line on the page suggests visiting.
- **Blocks 1 and 2 (Phase 4).** Block 1 task names the printed note guide and where to find it; Block 2 Do opens with "Keep using the printed note guide from Block 1. Part 2 is erosion." `powerSeeds` unchanged.

**Phase 1 sweep** (`Cretaceous`, `Jurassic`, `1300-million`, `1300 million`, case-insensitive, outside `node_modules`, `_site` and `.git`): three hits, all about Mahabalipuram, all fixed.

- `src/units/unit-2/block-4.njk:42` (Cretaceous)
- `src/units/unit-2/assessment-landscape-reading-full.njk:90` (Cretaceous)
- `src/units/unit-2/assessment-landscape-reading-full.njk:115` (1300-million)
- No Unit 1 or Unit 3 geologic-time hits exist in the repo.

**Left alone, worth a look:** `block-9.njk:114` (a `notRun` page) says "what brought the granites to Mahabalipuram". Not a sweep hit and not an age claim, but "granites" is looser than "granite gneiss".

**`flintUrl` is set** (follow-up the same day) to the Flint activity link, so the page shows "Launch on Flint". `boodleboxUrl` is still empty: BoodleBox classes see only the Flint button.

### 2026-11-15: This Week, the Home "next block" card and the Coming Up strip (branch `replan-nov-dec-2026`)

Three things borrowed from the Grade 9 Biology and AP Chemistry sites, after a review of both.

- **One dated list drives all three.** `lib/schedule.js` builds the `scheduleEntries` collection: two entries per ordinary block (A rotation, B rotation, through the slips) and one per as-run session for Units 2 and 3. Nothing is typed. Sessions gained a `milestone` field in `asRun.json`.
- **`/this-week/`** (new, in the top nav). Every week of the year is in the page, so it is also the calendar and works without JavaScript. `assets/schedule.js` hides all but this week and next and adds a "Show the whole year" button. The calendar stub in Student Hub now points here.
- **Home "next block" card.** The next class for each group that meets within a week of the first one. Without JavaScript it is a link to This Week.
- **Coming Up strip** on every page, under the nav: the next three milestones with "in N days". Hidden without JavaScript. On a phone it shows the next one only.
- New files: `lib/schedule.js`, `src/this-week.njk`, `src/assets/schedule.js`, `src/assets/schedule.css`.

**Limits to know**

- "Today" is the reader's own device date, so the site does not need a rebuild each day.
- **Milestones are thin outside Units 2 and 3.** The strip reads `scheduleTag` on block pages, and only four blocks in the whole site have one. From January the strip stays empty until Units 4 to 6 get a `scheduleTag` on their assessment blocks.
- **No homework line for ordinary blocks.** Only the as-run sessions carry "what is due". Other blocks show their title and link.
- Ms. Jayanthi's classes appear in all three as soon as `jayanthiA` and `jayanthiB` are filled in `asRun.json`.

### 2026-11-15: Unit 2 and Unit 3 rebuilt as run in Nov-Dec 2026 (branch `replan-nov-dec-2026`, not pushed, not deployed)

Brief: `../Nov-Dec 2026 Replan (U2 and U3)/5 - Site Update Prompt (Claude Code).md`. **The copy saved on disk was built, not the older copy that was pasted into the session.** The two disagreed (two Unit 3 pages against three; two finished videos against eight). Matt chose the saved file.

**What changed**

- **Schedule (Phase 1).** `notRun: true` on U2 Blocks 5 to 9, U3 Blocks 4 to 12, the two old U3 assessment pages and the City Builder page. A `notRun` page leaves `teachingBlocks`, `unitSchedule` and `standardsBlocks`, still builds at its URL, shows a banner (`partials/not-run-banner.njk`) and shows no date and no notebook cue. `src/_data/asRun.json` holds sessions R0 to R8, each a meeting number read from the `b` column of `rotationDates.json` with no slips. `lib/as-run.js` turns a session code into a date or a label. The seven kept pages carry `asRun: { home, inClass }` frontmatter, and the block header, landing cards, unit calendar, unit span and notebook cue read it. One new `ROTATION_SLIPS` entry (`fromMeeting: 27, a: 7, b: 8`) puts U4 Block 1 on `A: Wed Jan 6 · B: Thu Jan 7`. The last built block (U6 Block 10) still has a date.
- **Read or watch, then one task (Phase 2).** U2 Blocks 1 to 4 and U3 Blocks 1 to 3: the Concepts grid holds one Read card and one Watch card, the four-choice board is gone, and Do is one `task`, one `support`, one `extend`. `partials/local-video.njk` plays a file from `src/_data/videos.json` with the browser's own player, captions on, no JavaScript. Eight videos, about 80 MB, are in `src/assets/video/`.
- **Checkpoints and the Landscape Reading (Phase 3).** Checkpoint callouts on U2 Block 2, U2 Block 4 and the Landscape Reading page (`u2-cp1` to `u2-cp3`). The Landscape Reading page is now the short form from file 3. The old page is `assessment-landscape-reading-full.njk`, `notRun`, linked once from the bottom of the new one. The pending text in `submit-link.njk` now reads "link posted in Google Classroom".
- **Semester 1 final (Phase 4).** New page `unit-3/assessment-one-event-one-boundary.njk` from file 4: task sheet, nine event cards, vocabulary quiz section, stretch, rubric.
- **Landings and cross-references (Phase 5).** Both unit landings rewritten with a sequence table built from `asRun.json`. Old blocks sit in one "full-length unit" disclosure. `standardsCatalog.json` reworded for nine standards.
- **Assets (Phase 6).** `src/assets/img/u2/CREDITS.md`, `src/assets/img/u3/CREDITS.md`, and a "U2 and U3 replan media" entry in `MEDIA_REVIEW.md`.

**New link ids, all empty in `classroomLinks.json`:** `u2-cp1`, `u2-cp2`, `u2-cp3`, `u3-t1-check`, `u3-t2-check`, `u3-vocab-quiz`, `s1-poster`.

**Extended beyond the brief, and why**

- **Gate rule C10.** The line "Pick one: the reading or the video" now fails the build unless the grid holds exactly one Read card and one `local-video` include. Without it the gate could not see the Watch card at all, because it is an include. Tested by deleting a video include: the build failed.
- **`asRun.inClass`, not `asRun`, is what templates test.** A page's `asRun` frontmatter and the `asRun.json` data file share a name, so a bare `{% if asRun %}` was true on every page in the site and replaced every block's dates. Caught on the first build.
- **`submit-link.njk` takes an optional `pending` label**, so a checkpoint or self-check does not read "Submit via Google Classroom".
- **Bell ringers removed from U3 Blocks 2 and 3.** Both pages are done at home and their class (R5) opens with the vocabulary quiz, so "start here while attendance happens" was untrue. The same prompts are now "Predict first" and "Recall first" callouts above the task.
- **U3 kept pages show their take-home label** through `blockLabel` ("Block 1 (Take-home 1)"), which also reaches the notebook cue.
- **U3 Block 3 gained `HS-ESS2-1`** when `HS-ETS1-1` came off, so the page still names the standard its content serves.
- **Unit 2 landing loads `block-page.css`** so the kickoff video card is styled there.
- **American spelling** on touched lines: harbour to harbor (U2 Block 4, one catalog entry).
- **Knock-on fixes:** `units/index.njk`, `foundations/standards-map.njk` (Unit 3 row), `foundations/the-rubric.njk`, `foundations/for-parents.njk`, `foundations/class-expectations.njk`, `foundations/eal/u3.njk`, `foundations/eal/index.njk`, `foundations/eal/teacher-guide.njk`, `student-hub/how-to-submit.njk` (U3 rows replaced, Landscape Reading row added), `ai-partners/field-geologist.njk`, `ai-partners/index.njk`, `ai-partners/engineering-coach.njk`, `ai-partners/plate-tectonics-tutor.njk`, `reference/index.njk`, `reference/library.njk`, `reference/simulator-hub/index.njk`, `reference/case-studies/tohoku-2011.njk`, `reference/glossary/liquefaction.njk`. Unit 2 landing: the Defense Practice Partner card is removed, because the short form has no share-out.

**Left alone on purpose**

- Worked examples that mention a "hazard profile" or an Engineering Portfolio defense: `ai-partners/defense-practice-partner.njk`, `foundations/ai-documentation-protocol.njk`, `foundations/defending-your-work.njk`, and two example sentences in `foundations/eal/vocabulary.njk`. They are examples of a move, not statements about this year.
- The Unit 3 anchor question and its Conceptual and Debatable guiding questions still speak about building and budgets. The source files give no replacement, so only the Factual question was trimmed.

**Missing from the source files, or needing Matt**

1. ~~Eight of the nine Case Study Library cards are not on the site.~~ **Built the same day.** `src/_data/caseStudies.json` holds the eight cards and `reference/case-studies/study.njk` paginates one page per entry. Text is lifted from "U3 Material: Case Study Library". The library index lists all nine, and the nine event cards on the poster page link to them.
   - Dropped from each card: "Used in U3 scenarios" (simulator), and the Engineering Portfolio wording in the OPVL and AI notes, which now names the poster.
   - **Kobe's setting needs a decision.** The card says "Transform: strike-slip on the Nojima Fault". File 4's event table says "Fault beneath a city, near a subduction zone". The page shows both under the label "Setting", and "near-fault transform earthquakes" became "near-fault strike-slip earthquakes".
   - Primary sources are names only, as in the card file. None has a link.
   - The Tōhoku page still carries a visible "Placeholder" photo callout and its simulator section. It was left as it was.
2. **Ms. Jayanthi's dates.** `jayanthiA` and `jayanthiB` are null on every session. Fill them with meeting numbers and every label changes.
3. **The two Cooum sources** have not been read by Matt. Both loaded.
4. **The Pallikaranai worked example** has no link on the site, so the new Landscape Reading page does not link it. It appears only in file 3's teacher notes.
5. **Credits file names a file that does not exist.** `site-assets/img/CREDITS-images.md` says `u2-r2-chennai-harbor-s2cloudless-2016.jpg`; the file is `u2-chennai-harbor-s2cloudless-2016.jpg`. The site uses the real name.
6. **Task sheets in files 3 and 4** type dates. The site computes them. The one that matters: the poster-week decision note about Fri Dec 4 in the older draft is moot, since R5 is Thu Dec 3 from the rotation.
7. **No person has watched the eight videos end to end on the site.** The browser check proves each loads at 1920 x 1080, plays, and shows its captions track.

### 2026-10-27: U2 textbook and resources pass (+ Earle figures for B1 and B4)

Matt chose Steven Earle's *Physical Geology*, 2nd ed. (BCcampus, CC BY 4.0) as the U2 textbook on 27 Oct, ahead of Block 1 (B Thu 29 Oct, A Fri 30 Oct). Sources, licences and verification are in `MEDIA_REVIEW.md` under "Confirmed: U2 textbook pass".

- **"Everyone does this" textbook card on every block, B1 to B7**, always first in the group:
  - B1 Earle 5.1 + 5.2
  - B2 Earle 5.3 + 15.2
  - B3 Earle 13.2, 13.3, 13.5
  - B4 Earle 17.1, 17.2, 17.3, 17.5
  - B5 Earle 5.4 + 5.6
  - B6 Earle 13.4 (optional, river locations)
  - B7 Earle 17.4

  B5, B6 and B7 had no required group, so they got one, using the U1 B2 markup.
- **New grid cards:**
  - B1: CK-12 Ch 9 easier reading, linked straight to section 9.1 Weathering, plus the OpenStax Chem 2e 14.2 stretch ("read only, do not upload to AI tools").
  - B2: CK-12 10.1, confirmed as "Water Erosion and Deposition" and linked straight to that section.
  - B4: CK-12 Waves lesson.
  - B5: NASA Earth Observatory 2015 floods source.

  Each block's instruction line gained one sentence naming the new cards, and the gate passes.
- **Earle figures fill the B1 and B4 Read placeholders.** These were the planned next step. Matt said to use the recommended figures:
  - B1: 5.1.5, honeycomb salt weathering. Mechanical weathering you can actually find on Chennai's coast, unlike frost wedging.
  - B1: 5.2.1, the same granite fresh and weathered. Chemical weathering on one rock.
  - B4: 17.1.8, swash and backwash, which shows longshore drift. Tied to the Chennai harbour breakwaters: Marina is wide to the south, the north shore erodes.

  All are "© Steven Earle. CC BY", saved in `assets/img/u2/` (opentextbc blocks scripted downloads, so they were downloaded through the browser), with a credit line on each figure linking to its section. The Read cards are real now; title and meta are unchanged. New `has-figures` class in `block-page.css`: the card spans the whole grid row and its figures sit side by side on desktop and stack on mobile. These two cards moved to the end of their grids so the full-width card does not leave a gap. B4's Read used to be a monsoon-storm quick-ref placeholder; that topic is still covered by the Watch placeholder and the Interact.
- **Knock-on:** B1 path D said "Use the vocabulary handout", but that handout was the Read placeholder now replaced. It now links the U2 vocabulary support page.
- **Unit landing:** "Unit textbook: Physical Geology (Earle)" is the first Resources card. New `.section-card .card-meta` rule for its meta line.
- **Library:** Earle entry with OPVL heads U2 Selected Sources.
- **Slug corrections from the prompt:** 17.2 is `17-2-landforms-and-coastal-erosion/` and 17.3 is `17-3-landforms-and-coastal-deposition/`; the "-of-" forms 404. Neither URL is linked directly (the B4 card links 17.1), but both are recorded for future cards.
- **Standards:** B3 and B4 are now `["HS-ESS2-5", "HS-ESS3-1"]`, and B9 is `["SEP-8", "HS-ESS3-1"]`. HS-ESS3-1's journey and `/foundations/standards-map/` now run U2 B3 · B4 · B5 · B9 before U3.
- **Open gap: SEP-3.** No U2 block runs an investigation yet, so SEP-3 is deliberately not tagged anywhere. Whether one should is a design decision still open with Jayanthi.

**Checked:**
- `npm run build` is green (gate + Eleventy).
- Every new card renders on B1 to B7, on the landing and in the library, at 1280 px and 390 px, with no horizontal scroll.
- The three figures load.
- All 14 new external links return 200. opentextbc and CK-12 were checked from the browser, because curl gets a Cloudflare 403 there.
- Zero em dashes in touched student files.

Screenshots: `docs/screenshots/u2-block-1-{desktop,mobile}.png` and `u2-block-4-{desktop,mobile}.png`. The mobile ones are a 390 px iframe capture, because headless Chrome will not lay out below about 500 px.

**Still open:**
- All other U2 placeholders: every Watch and Interact, the B2/B3 Reads, B7 Interact.
- The Down to Earth "Sea of plastic" article stays off every page until Matt has read it.

### 2026-10-06: U1 three checkpoints + October date slip

- **Dates.** Both sections finished Mars (U1 Block 3) before the October break. `ROTATION_SLIPS` in `.eleventy.js` shifts every meeting from 13 onward: A by 3 meetings, B by 1. U1 Block 4 is now A Wed Oct 7 / B Tue Oct 6, and Block 7 (first lock) is A Thu Oct 15 / B Wed Oct 14. All date filters read through `dayFor()`, so add another entry there for any future slip. `rotationDates.json` is untouched and stays the master calendar. **Every later unit moves too**, by 3 meetings on A and 1 on B.
- **Three checkpoints** replace C39's two. CP1 Earth vs Mars opens Block 4 (K/U + C, and it carries the feedback for the collected Block 2 diagrams). CP2 Transit and Source closes Block 5 (K/U + T/T). CP3 One Criterion, Three Planets closes Block 6 (all three strands, rehearses the Block 7 lock). The assessment page table now has three rows, and there are callouts on B2, B4, B5, B6 and B7.
- **`scheduleTag` frontmatter** on a block now feeds `row.assessment` in the unit calendar (B4 to B6 checkpoints, and "Component 1 locks" on B7).
- The checkpoints are Google Forms built by `Unit 1_ Earth and Universe/Checkpoints/EES-U1-Checkpoint-Collector/` (Apps Script). The site only links to Classroom.
- **Not changed:** the BoodleBox Part 1 due date (Oct 8) and Report due date (Oct 16) in the U1 BoodleBox/Flint guides. Both are now too early.






---

**Addendum 52 (2026-09-17): C43. U5 Block 1 rebuilt as a guided nine-step path with the WMO water-savings hook.**

`units/unit-5/block-1.njk` rewritten (Cowork session, checked and committed here). The block now targets fast/slow reservoirs and residence times instead of the Cauvery dispute; the four-path choice board is replaced by a nine-step `.step-list` (the U1 Block 2b pattern, ticks in `localStorage` under `steps:<path>`); the bell ringer quotes WMO Secretary-General Celeste Saulo's "savings account" line from the State of Global Water Resources 2025 report (published 17 Sep 2026); Concepts carries a residence-time table, a "reservoir" EAL callout and real link cards for the CNN story and the WMO report (see `MEDIA_REVIEW.md`). The Cauvery primer moved to Block 6, which is where the case is taught; the Cauvery basin diagram is an optional extension in Block 1. `units/unit-5/index.njk` card description updated to match.

**Checked on this side:** full `npm run build` green (check gate + Eleventy); nine `.step-check` inputs in the built page; bell ringer, learning panel and all five sections render in order at 1280 px and 390 px with no horizontal scroll (the table falls back to the existing `.block-section table` scroll rule on mobile); ticks persist across reload, "Clear my ticks" resets, progress line updates; both external URLs 200; the four internal links resolve; date label shows A: Fri Feb 26 / B: Wed Mar 3; step times sum to 76 min as the Do sub-line says; residence-time values match the standard reference table. Screenshots: `docs/screenshots/u5-block-1-desktop.png`, `docs/screenshots/u5-block-1-mobile.png`.

**Knock-on fixes:** Step 4 said "in the right column" after asking students to draw a left/right line (ambiguous for EAL readers); now "on the side where they belong". Block 6's worked-example note said "talk to him" with two named teachers; now "them". `foundations/eal/u5.njk` gains Reservoir and Residence time rows (tagline count corrected from 16 to 21; it was already 19).

**Still open:** the Block 1 Watch primer is a placeholder and needs a real video before 26 Feb 2027. The U5 multilingual table in `foundations/eal/vocabulary.njk` does not yet carry the two new terms. `ealTerms.js` has a U1 `reservoir` entry (element-cycle sense); a water-sense entry is only worth adding when a U5 page includes the key-terms partial. `ai-partners/the-hydrologist.njk` still says "used in Blocks 1–4", which remains true (Block 1 offers it as an extension). BoodleBox/Flint guides that list Block 1 activities live outside this repo and were not checked.

---

**Addendum 51 (2026-09-02): C42. The B rotation shifts one meeting later from meeting 8 on, because the B sections were given an extra Dossier work day on Mon 31 Aug. The A column is untouched.**

**GATE ASKED BEFORE RUNNING, because the prompt said to.** `rotationDates.json` has a **single B column shared by every B section**, and the site describes **three sections** across two rotations (see `ai-partners/stakeholder-voice.njk`: one section builds its own stakeholder bot, one uses pre-built tutors, one uses the paper pack). So at least one rotation carries more than one section, and if a co-taught B section had not taken the extra work day the shared column would have put wrong dates in front of those students. **Matthew confirmed every B section took it.** If that ever turns out to be false, the fix is not editing this file: it is per-section handling, which is a different data shape.

**THE CHANGE.** `src/_data/rotationDates.json` replaced wholesale with the supplied corrected file, md5-checked, not retyped. Verified rather than trusted before copying:

- Meetings 1 to 7 byte-identical.
- Meeting 8 onward: each meeting's `b`/`bLabel` takes the value that belonged to the meeting after it.
- Meeting 81 loses `b`/`bLabel`. B goes from 81 meetings to 80; the course schedules about 70.
- **A column byte-identical throughout**, checked programmatically across all 81 meetings.
- A second `amendments` entry now records this alongside the Addendum 45 A-shift. **Regenerating from `2026-2027 AB Waterfall Master.xlsx` reverts both silently unless the master is updated too.**

Target dates confirmed on the built site: U0 B7 now A Tue Sep 1 / B Wed Sep 2; U0 B6 unchanged at A Fri Aug 28 / B Thu Aug 27; U1 B1 A Thu Sep 3 / B Fri Sep 4; U1 B10 A Tue Oct 13 / B Fri Oct 16.

**THE TEACHING CONSEQUENCE, which the dates alone do not fix.** Discover India Week now lands at a different point in Unit 1 for each rotation, and the built calendar confirms it:

| | Last block before the break | First block after |
|---|---|---|
| A | Block 6, Fri 18 Sep | Block 7, Mon 5 Oct |
| B | Block 5, Thu 17 Sep | Block 6, Tue 6 Oct |

**The B rotation now has the better sequence.** Choosing an exoplanet in Block 6 and then losing it to a two and a half week gap was the weakest joint in the unit. B now runs Block 5 light curves, gap, then Blocks 6 and 7 back to back, arriving at the framework build with the choice fresh. The extra work day removed the problem by accident for one rotation.

**TASK 3'S PREMISE DID NOT HOLD, and nothing was invented to satisfy it.** C42 asked for a grep of the Unit 1 pages for "Discover India", "before the break", "two and a half weeks" and "write it down", and a rewrite of each occurrence to drop the block number. **There are no occurrences. The site has never mentioned the break anywhere**, in those words or any others (checked also for DIW, holiday, gap, "when we return"). The break is visible only as a date gap in the calendar. Block 6's Show section says "Locked choice + profile" and names no deadline relative to a break.

So there was nothing to make rotation-neutral. What was added is the one thing C42 asked for that was genuinely warranted: **a single line on the Unit 1 index** telling students the two rotations meet the break at different points and to check the calendar. It names no block, which is what the task wanted from the rewrites.

**ONE HARDCODED DATE FOUND, LEFT ALONE DELIBERATELY.** `foundations/class-notebook.njk:71` carries a static example of a notebook entry header: `A: Aug 14 | U0 B3 | AI as a Source + Documentation Protocol`. It uses no filter. **It is currently correct** (U0 B3 is meeting 4, A Fri Aug 14) and it is an A-rotation example, so this change does not touch it. It is flagged because it is the only place on the site outside the data file that holds a date, and it would rot silently if the A column ever moved again. Making it derive from `entryDates` is a small, separate job.

**Verified:** build clean; zero hits for "Aug 31" anywhere outside the data file; every other date string in the built site traces to `meetingDateLabel`, `entryDates`, `unitSpan` or `blockDateLabel`; the unit calendar renders for U0 through U6 with the right number of date cells; no Unit 1 page names a block for the break. No date was hand-edited, no block content changed, no task or assessment touched.

**Still describing the A shape, not fixed here:** the Unit 1 roadmap, the UbD pacing note and the slide deck all say the break falls between Blocks 6 and 7 and that Block 6 ends with students recording their choice. That is now half right. The roadmap is the one families read.

---

**Addendum 50 (2026-08-27): Concept-Based audit (Erickson, Lanning & French 2017). The course was concept-based in function and said so nowhere. Apparatus added for U0-U4 only.**

Full audit at `docs/CBTL-AUDIT.md`, which is the source of record. Also published as a private artifact for sharing.

**THE FINDING.** The course transfers by design: a habitability framework built from taught cases and applied to an untaught one, one analytical lens (OPVL) running U0 to U4 across six kinds of source at rising difficulty, GRASPS framing on every summative, every unit landing in a place-based Chennai task with an audience role. That is synergistic thinking and transfer in Erickson's sense. **What was missing was the apparatus, not the thinking.** Not one conceptual understanding was stated anywhere on the site; no guiding question was typed.

**SCOPE STOPS AT UNIT 4, and the reason is structural.** U0-U4 carry a learning intention, success criteria, a standards tag and a bell ringer on **every** block. **U5 and U6 carry none of those on any of their 19 blocks.** Auditing a unit's conceptual spine means reading what the unit states about its own purpose; those blocks state nothing. **U7 has no directory at all** while the home page advertises "All eight units". No conceptual understandings were drafted for U5-U7, and the audit says so rather than papering over it.

**THE THREAD SYSTEM WAS TWO HALVES THAT HAD NEVER MET.** Threads were cited by number four times site-wide, Thread 3 never, and Thread 4 under two different names (`unit-2` "Science-Policy-Public", `unit-4` "Climate Action"). **Then `foundations/welcome.njk` turned out to name all four in prose, without numbers**, and the order matches the numbering exactly, so **Thread 3 is engineering design** and always was.

**This corrected the plan mid-build.** Before finding the Welcome page, the approved plan proposed naming Thread 3 "Defense and Evidence-Based Argument". That was wrong. The eight defenses are the structure the threads are tested in, not a fifth thread, and the Welcome page does not make that mistake. All four unit-page citations now use Welcome's wording verbatim. **Do not renumber the threads:** the numbering and the Welcome order already agree.

**WHAT CHANGED, and it is deliberately small.** No unit title, task or assessment altered. No assessment added. **No block page touched at all.**

1. `units/unit-{0,1,2,3,4}/index.njk` - a second callout beside the existing Anchor question, carrying the unit's conceptual understanding and three questions labeled Factual / Conceptual / Debatable. The Anchor question is untouched.
2. `units/unit-{0,1,2,3,4}/assessment-*.njk` - one conceptual question in each defense section. **U4's Climate Brief has no defense heading**, so its question sits in the Policy Panel paragraph.
3. `foundations/how-the-year-fits-together.njk` - new page, linked from the Foundations "Start here" grid. **Named for students, not for the framework**: the audit is not on the site and students do not need the phrase "conceptual architecture" to use the page. Names the four threads, the course-level question and understanding, and the 15 understandings, with a warn callout stating that U5-U7 are not covered yet.
4. `assets/styles.css` - four new rules (`.cu-statement`, `.gq-label`, `.guiding-questions`, `.gq-type`). No existing rule touched.

**THINGS FOUND THAT ARE WORTH KNOWING.**

- **The course-level question already existed and appears exactly once**, in `unit-0/block-1.njk`'s Story section: *"How do you live well on a changing Earth?"* It is now on the Foundations page too.
- **A generalization was already written and buried.** `unit-6/block-10.njk`: *"real design has no win-everything answer, and honest work names what it gave up."* Erickson form almost exactly, functioning as a passing remark in a debrief.
- **The defense question banks are not in this repo.** The site references 6-category banks; they live in Classroom handouts. Adding a conceptual category to those banks is a separate job and a good one.
- **"Transfer" appears in 27 files but almost entirely as the T/T strand name.** No task on the site is described as a transfer task.
- **The Map dashboard covers U0 only.** `unitSpine.json` has one entry. Extending it is the highest-value remaining move for making the conceptual build visible.

**NOT DONE, ON PURPOSE.** No conceptual understandings for U5, U6 or U7. No restructuring. No renaming of any unit, task or assessment. The generalizations are drafts for teacher review, not settled curriculum.

**Browser-pane note for future sessions:** screenshots came back blank all session until `resize_window` set an explicit viewport. The pane was reporting `clientWidth` of 0, so every capture was of a zero-width page and every overflow check was meaningless. If screenshots look blank, set the viewport first.

---

**Addendum 49 (2026-08-27): C38. Three background readings as homework, seven new key terms, three broken links repaired, and an OpenStax licence claim that was legally wrong in four places.**

Run directly after C34, which it depends on. Note the running order for the record: **C37, then C39, then C34, then C38.** C39 was run before C38 because C38 had a prerequisite nobody had noticed.

**THE READINGS.** Three UbD knowledge items had no delivering page: the Big Bang and its evidence, stellar nucleosynthesis, and the geologic-time frame. Two NGSS performance expectations were tagged on blocks that did not teach them. The three supplied `.njk` files close that as **homework**, not class time, because ten blocks are already full:

- `reading-where-your-atoms-came-from.njk` for Block 1
- `reading-matter-must-move.njk` for Block 2
- `reading-how-we-know-how-old.njk` for Block 4

**Copied in byte for byte and md5-checked, not retyped or tidied.** They are adaptations of CC BY-NC-SA material and their attribution blocks are legally load-bearing. Each also ends by telling students that OpenStax asks their books not be uploaded into AI tools, that the request is not part of the licence, that it would be hard to enforce, and that we honor it anyway. **That paragraph is doing real work in an AI-literacy course and should not be trimmed.** It is also the best OPVL target the unit has: origin, purpose, value and limitation of a usage restriction, ending on why we comply when nobody would know.

The design also solves the practical problem: students never need the source PDFs, because these pages are our adaptation and ours to license. They can point an AI partner at them freely.

**THE SEVEN TERMS**, added to `_data/ealTerms.js` and to the U1 EAL page: biogeochemical-cycle, reservoir, nutrient, molecular-cloud, supernova, redshift, cosmic-microwave-background. **No `vocabAnchor` on any of them**, because none has a heading on the master vocabulary page yet and a pointer to a missing anchor is worse than no pointer. `transmission-spectroscopy` already sets that precedent. The file's order is reading order, not alphabetical, so they are appended grouped by the reading they come from.

**All seven chips were clicked, not grepped.** A `data-term` missing from `ealTerms.js` fails silently, rendering a chip that opens nothing. All seven open a populated panel.

**THE THREE BROKEN LINKS.** `reading-four-spheres`, `reading-how-far-is-far` and `reading-watching-shadows` each claim in their own tagline to link from a block, and no block linked them. Now they do, from Blocks 2, 4 and 5. Their own content is untouched.

**THE LICENCE.** `reference/library.njk` claimed plain CC-BY in four places. OpenStax *Astronomy 2e*, *Biology 2e* and *Concepts of Biology* are all **CC BY-NC-SA 4.0**, and ShareAlike binds our adaptations, which is why it matters rather than being a pedantic correction. All four fixed; zero `CC-BY` hits remain on any OpenStax entry. **The AI-training restriction quote is left exactly as it is**: it is quoted verbatim from OpenStax and is correct.

**NGSS ON BLOCK 1: C38'S INSTRUCTION WAS NOT FOLLOWED, DELIBERATELY.** Task 6 says to remove HS-ESS1-2 from block-1 "since Block 1's reading is about stellar nucleosynthesis (HS-ESS1-1, already tagged)". Both halves of that are wrong:

1. **HS-ESS1-1 was not tagged on block-1.** Block 1's only tag was `HS-ESS1-2 (prev.)`. Following Task 6 literally would have left block-1 with an empty `ngss` array.
2. **HS-ESS1-1 is the wrong standard anyway.** It is the Sun's life span and fusion in the Sun's core releasing energy. It is not stars building heavy elements.

The standard that actually matches "Where Your Atoms Came From" is **HS-ESS1-3**, "Communicate scientific ideas about the way stars, over their life cycle, produce elements", which was **absent from the catalog entirely**. It is now added and block-1 carries it. Block 4 keeps HS-ESS1-2, which its new homework reading genuinely delivers, exactly as Task 6 intended.

**THE SCOPE LINE, which matters and is easy to erode.** Unit 1 argues that life in a closed system requires matter to cycle, and that cycling requires a geologically live planet. **It names the five cycles and stops.** Unit 4 Block 3 does carbon with numbered reservoirs and fast and slow pathways; Unit 5 Block 1 does water with residence times. **Unit 1 makes the argument; those units do the accounting.** If a future edit puts a quantity into the Unit 1 cycles reading, it has almost certainly wandered into Unit 4. Checked: no residence times, gigatonnes or petagrams anywhere in the U1 readings.

Jayanthi asked for biogeochemical cycles in Unit 1 and was right to. Cycling is the mechanism behind the subsystem interactions Block 2 already teaches, and it hands students a habitability criterion **the assessment package deliberately does not suggest**: does this planet have a way to put matter back into circulation? A student who brings that criterion unprompted is doing exactly what the T/T 7-8 band rewards, which is why it stays off the Step 2 list.

**Unit index.** The three readings got their **own card** rather than joining the existing "Readings" card, because that card promises "text alternatives to the four Watch videos" and these are homework background, not alternatives.

**Still open, carried forward from the C38 brief:**

- **The UbD and the site are different units.** The UbD's Stage 3 pacing has Big Bang and solar-system formation as Blocks 2 and 3; the site has Earth-as-baseline and Mars. These readings cover the cosmology, but the UbD's pacing table still describes a unit that is not being taught. Document edit, not a site edit.
- **The nebular hypothesis** is still uncovered. UbD knowledge item 4; needs Astronomy 2e chapter 14.
- **Radial velocity** is named on Block 5 as the thing transits cannot do and is explained nowhere.

---

**Addendum 48 (2026-08-27): C34, finally shipped. Earth as a Planet exists, and the Lovelock carousel is now a reusable component instead of a one-page fixture.**

**C34 had never been run.** Its two data files had been sitting in the parent folder since 11 August and `/units/unit-1/reading-earth-as-a-planet/` did not exist, which is why C38 opens by telling you to run C34 first. Both files were copied in byte for byte (md5-checked against the originals), not retyped.

**THE REFACTOR.** The carousel used to live inline in `unit-0/readings/lovelock-1965.njk`, hard-wired to `getElementById("lovelock-slides")`. That caps a page at exactly one deck, and the new page needs three. Three new files:

- `_includes/partials/slide-carousel.njk` renders one deck.
- `_includes/partials/term-cards.njk` renders the hidden definition stack for whichever glossary is passed.
- `assets/slide-carousel.js` carries the behaviour and **binds to every `[data-carousel]` independently**.

`lovelock-1965.njk` went from 303 lines to 112 and is a pure refactor. **Verified by diffing the rendered HTML before and after**: the only changes are the added `data-carousel="lovelock"` attribute and the inline `<script>` becoming `<script src>`. Every other byte of markup is identical, including `id="lovelock-slides"`, which the partial reproduces from `carousel.id`.

**Things that had to be preserved and nearly were not:**

1. **Swipe.** The old carousel had touchstart/touchend handling with a 45px threshold. C34's spec for the extracted JS does not mention it. It is carried over and was tested by dispatching synthetic TouchEvents (Step 2 to Step 3 on a left swipe).
2. **The independent-index requirement.** C34 names the lazy failure explicitly, and it is real: one module-level `index` means Next on deck 2 advances deck 3. Each carousel gets its own closure. Tested: two Next clicks on `atmosphere` moved atmosphere from Step 1 to Step 3 and left `interior` and `impacts` on Step 1, each announcing its own deck in its own live region.
3. **The language selector must not render on the new page.** `earthPlanetGlossary.languages` is `{}`, so the partial's translation loop never runs, and the `<select>` markup stays on the Lovelock page rather than moving into a partial. Verified: 0 translation rows, no `#lang`, and the JS language handler no-ops when there is no select.
4. **The "Also in: course glossary" link is Lovelock-specific.** There is no U1 glossary page, so `term-cards.njk` renders it only when passed a `glossaryUrl`. Lovelock keeps its 30 links; the new page has none.

**CSS: five new rules, not the two C34 anticipated.** `.slide-cite` and `.slide-credit` are the two the prompt authorises. Three more were unavoidable, and no existing rule was touched:

- **`.udl-tag` could not be reused as written.** It is scoped `.choice .udl-tag` in `block-page.css`, so it does not reach a reading page at all, whatever stylesheets load. `.deck-extension-note .udl-tag` repeats its look where the Extension tag actually sits.
- `.table-caption` and `.license-box` had no existing equivalent. `.license-box` is the bordered box C34 asks for.

**Print behaviour, worth knowing before someone "fixes" it.** C34's verify line says print shows definitions expanded. The print stylesheet hides `.term-cards` entirely, so definitions reach print through the **word list**, which prints on its own page carrying all 34. That is pre-existing behaviour shared with Lovelock, and changing it would alter Lovelock's print output, which had to stay identical. Left alone deliberately.

**THE IMAGES.** All eight OpenStax figures downloaded successfully (HTTP 200, valid webp) into `assets/img/u1/`, with `CREDITS.md` beside them. The URLs carry a June 2026 archive version pin and will eventually rot, which is exactly why the files are in the repo rather than hot-linked. The credit line a student sees comes from the `imageCredit` field in the data file, so attribution travels with the slide; CREDITS.md exists so it cannot get separated from the files.

**STANDARDS.** C34 ends with a decision to confirm, and the answer was yes: **HS-ESS2-3 and HS-ESS2-7 both added** to `standardsCatalog.json`, with `block-2` and `block-3` retagged `["HS-ESS2-2", "HS-ESS2-3"]` and `block-7` `["HS-ESS1-1", "HS-ESS2-2", "HS-ESS2-7"]`. HS-ESS2-7 was absent from the entire course before this. **HS-ESS1-6 is deliberately unclaimed**: deck 3 is optional, and a standards map that counts optional extensions as coverage is a standards map that lies to you in March.

**SCOPE GUARDS, which are how this job goes wrong.** No plate tectonics (deck 3's one sentence on crustal recycling stays one sentence; Unit 3 owns it). No greenhouse or climate mechanism beyond the three-numbers callout; Unit 4 owns it. No weather-versus-climate. Nothing in Unit 0 touched beyond the mechanical refactor. Verified: `23 °C` appears exactly once site-wide, inside the three-numbers callout.

**Verified:** three carousels of 9, 9 and 7; Prev disabled at step 1 and Next disabled at step 9 with no wrapping after 20 clicks; Show all on one deck expands only that deck; arrow keys move only the focused carousel and do nothing from `document.body`; all 34 chips open a non-empty card; all 8 images load with alt text and a visible credit line; no console errors; no horizontal overflow. **JS-off degradation checked in the raw HTML on both pages: zero slides ship with `hidden`, every `slide-nav` does.** Lovelock re-tested feature by feature: 9 slides, nav, live region, Show all, word list of 30, 30 term cards with glossary links, 180 translation rows, and ja/zh/fr each switching 30 rows on.

**Note on screenshots:** the browser pane in this session would not repaint for screenshots, so every visual check was done through the DOM and computed styles instead (element dimensions, backgrounds, font sizes, overflow). Worth a human eye on the page.

---

**Addendum 47 (2026-08-27): C39. Communication is not a score for a student's English, and Unit 1 gets two feedback-only checkpoints before the first component locks. Grade weightings removed from all five units.**

**ORDER.** C39 landed before C38. C38 has not run in this repo. Nothing in C39 depended on it: the "Component due-date table" heading C39 anchors to already existed. If C38 touches the Goldilocks assessment page or the Unit 1 blocks, re-read them before editing rather than assuming the shape described here.

**THE COMMUNICATION CORRECTION.** The rubric page described C with the word "fluency" and reassured multilingual students that their English would not "drag down" the other strands. Read together those two say English is scored somewhere, and that the somewhere is C. It is not. C asks whether scientific reasoning reaches a reader: organization, precise scientific vocabulary, an argument someone outside the writer's head can follow. Not grammatical accuracy, not range of English vocabulary, not accent. An error that does not obscure meaning does not lower the band. The Drive pack was corrected first; this closes the site.

Three files, because the same framing had spread past the rubric page:

- `foundations/the-rubric.njk` - "oral defense fluency" becomes "whether an oral defense holds its audience", which is what the Strong C bullet under it already said. The EAL sentence is replaced by two paragraphs stating what C measures and what it does not, and why the strands are reported separately. **Spelling note: this file is American** (`summarizes`, `organization`, `defense`), so the supplied `organised` was set as `organized`. Do not "correct" it back.
- `foundations/for-parents.njk` - the same words, in the parent-facing strand table.
- `foundations/eal/index.njk` - the "drag down" sentence, on the page aimed at the students the framing most affects.

The FAQ "Does the lowest strand drag down the others?" is deliberately untouched. It answers a different question (strand independence) and it is correct.

**THE WORKED EXAMPLE, WHICH WAS THE WORST INSTANCE.** Section 1 of `the-rubric.njk` carries the two-student example that teaches what the strands mean, and it mapped English quality straight onto a C band: Student A had "very strong scientific content but **rough English**" and scored **C 4**; Student B had "**elegant English** but confused scientific content" and scored **C 7**. A multilingual student reading section 1 learned that rough English costs you a C band, three sections before the paragraph that now says it does not. Both sides are rewritten so neither student's C is about their English:

- **Student A** now has "very strong scientific content, but the argument arrives out of order and the reader has to reconstruct it", and needs "feedback on structuring an argument for a reader". C 4 is glossed **developing organization**.
- **Student B** now writes a paper "that is easy to follow from start to finish, but the scientific content is confused". C 7 is glossed **strong organization**.

The contrast the example exists to make, that one number cannot separate content from communication, is unchanged. Only the thing standing in for communication changed, from English quality to whether the reasoning reaches a reader.

**The band glosses went with it.** Five of the six rows in the profile-reading table below it, plus the equivalent line in `for-parents.njk`, glossed the C strand as "writing" ("developing writing", "strong writing", "decent writing"). To a student still building academic English, "writing" reads as English. All of them now say **communication**, which is what the strand is called and what it measures. Two sentences that leaned the same way were reworded with them: "Your writing is doing more work than your understanding right now" became "Your communication is doing more work", "your **prose** is letting through" became "your **structure** is letting through", and "The writing is masking that the underlying engagement is not there" became "The clear presentation is masking that".

**TWO PRE-LOCK CHECKPOINTS (U1).** The Goldilocks Report is ten components and the earliest locks at Block 7, so Blocks 1 to 6, half the unit, generated no assessed feedback. A new "Before anything is banded" section sits directly above the component due-date table with a two-row table (When / What you hand in / What comes back). Both checkpoints are **feedback only, no band**, so the component model is undisturbed.

`.callout.good` is the callout class used on the block pages: show-family pastel (`#e2efda` on a `#6b8e3d` border), and it was **unused anywhere on the site**, so it carries no prior meaning. `.callout.extend` was rejected on purpose: `styles.css` documents it as one of a named trio where it means "If you finish early".

**The exit tickets were reconciled, not just decorated.** Both blocks already collected what is materially the same artifact, and adding the callout alone would have left each page arguing with itself:

- **Block 2** asked for "at least one interaction arrow with a verb" where the checkpoint asks for three. The exit ticket and choice-board Path A both go to three, and the exit ticket gains the sentence on what puts buried matter back into circulation. Its `rubric-meta` already said "formative T/T practice: no scored band yet", which agrees with the checkpoint.
- **Block 5** collected a 3-sentence transit explanation and one Limitation, not an OPVL. The OPVL on one exoplanet source is folded into the same exit ticket so the page names one hand-in rather than appearing to want two.

**Block 7** gets the first-lock line on its existing Component 1 submission callout. It replaced the callout's old tail, "gives feedback + assigns a K/U band on this component before Block 8", which said the same thing less precisely. **Checked: "within 48 hours" and "before Block 8" are the same window.** Block 7 to Block 8 is two calendar days in both rotations (A Mon 5 Oct to Wed 7 Oct; B Tue 6 Oct to Thu 8 Oct).

**GRADE WEIGHTINGS: GONE FROM ALL FIVE UNITS.** C39 asked for these to be reported rather than propagated, and they were still live in six places. They contradict the syllabus line that AISC reads a body of evidence and does not average.

| File | What it said | What happened |
|---|---|---|
| `unit-1/assessment-goldilocks-report.njk` | Report 70 / Q&A 15 / formative 15 | Clause deleted; rubric-link sentence kept |
| `unit-1/block-10.njk` | "feeds the formative 15% bucket" | Now "is formative" |
| `unit-2/assessment-landscape-reading.njk` | 70 / 15 / 15 | Line deleted |
| `unit-4/assessment-chennai-climate-brief.njk` | 70 / 15 / 15 | Line deleted |
| `unit-5/assessment-water-stakeholders.njk` | 65 / 20 / 15 | **Replaced**, see below |
| `unit-6/assessment-sustainable-neighborhood-plan.njk` | 70 / 15 / 15 | **Replaced**, see below |

The split matters: **U1, U2 and U4 have a "Rolling-summative reminder" paragraph and a component due-date table**, so deleting the weighting line leaves the scoring model already stated. **U5 and U6 have neither.** A bare deletion there would have left the page silent on how it is scored, so both got a one-line replacement: "Each strand mark is read holistically from the whole body of evidence this assessment produces. There is no weighted average of parts." **U5 and U6 are the two units still lacking a component model on their assessment pages** and are the natural next candidates for the treatment U1, U2 and U4 already have.

Untouched, and not to be swept up by a future percentage grep: `foundations/eal/vocabulary.njk` and `unit-0/unu-report-key-points.njk` carry real-world statistics about electricity and data centres, and `unit-1/planet-gallery.njk` has a CSS `width: min(180px, 70%)`.

**NOT ADDED, ON PURPOSE.** "Has a mechanism to put matter back into circulation" is still absent from the student-facing criteria list in Step 2 of the Goldilocks assessment page, so a student who brings the cycling criterion at Block 7 is doing original work. Step 2 lists only the generic tests (specific, detectable, justified) and enumerates no suggested criteria. The Block 2 checkpoint asks for the cycling sentence deliberately; that is the seed, not the answer key.

**OPEN, FROM THE C39 BRIEF.** The nebular hypothesis is uncovered and was removed from the UbD knowledge list rather than left as an unmet claim; it needs Astronomy 2e chapter 14 to come back. Radial velocity is named on U1 Block 5 as the thing transits cannot do and is explained nowhere on the site.

---

**Addendum 46 (2026-08-27): C37: the Source Dossier is due at the START of Block 7, not at Block 6. Block 6 becomes a full work block. No calendar date moves.**

**The change.** Students get one more work block. The Unit 0 Source Dossier now comes in at the start of Block 7, in the same block as the defenses. Block 6 is a full work block plus the paired defense rehearsal. Unit 0 still ends at Block 7. **`rotationDates.json` is untouched**, and only what happens inside those two blocks moved.

**This supersedes Addendum 45's "Deadline still holds" paragraph**, which said the dossier is submitted at Block 6 either way and that a Fri 28 Aug Classroom close was therefore safe. It is not safe any more. Post-C37 the close date must sit on or after **Tue 1 Sep**, because:

| | Block 6 | Block 7 |
|---|---|---|
| A section | Fri 28 Aug | **Tue 1 Sep** |
| B section | Thu 27 Aug | **Mon 31 Aug** |

The C37 prompt assumed Block 7 was "28 or 31 August". It is not. **28 August is the A section's Block 6.** That is the post-Addendum-45 shift, and it is easy to get wrong twice. The site's hardcoded close date is now **Tuesday 1 September**, the later of the two Block 7 dates, so it covers both rotations. Anything set to 31 Aug locks the A section out on their own defense morning.

**Ten edit sites.** The C37 prompt named five. Four more turned up on the grep sweep, and one of the five (the map page) turned out to live in data rather than in the page.

1. `unit-0/assessment-source-dossier.njk`: key-dates callout rewritten. Also carries the Tue 1 Sep close date.
2. `unit-0/block-6.njk`: see below.
3. `unit-0/block-7.njk`: submission added at the top.
4. `_data/unitSpine.json`: **this is the map page.** `map.njk` is a two-line stub that includes `partials/unit-map.njk`; the Block 6 "Submission day" event lived in the spine data. Block 6's event is now "Last class time on the dossier" and no longer terminates in a submission; Block 7's carries the start-of-block due.
5. `unit-0/index.njk`: B6 card title and desc, B7 card desc, assessment card.
6. `unit-0/block-3.njk:133` **(extra)**: "(due Block 6)" in the AI Doc practice-run line.
7. `unit-0/block-4.njk:40` **(extra)**: the assessment introduction.
8. `unit-0/block-5.njk:23, :119` **(extra)**: next-link label, and "the dossier you'll submit in Block 6".
9. `student-hub/how-to-submit.njk:37` **(extra)**: the by-assessment-type table row.
10. `unit-0/block-7.njk:19`: prev-link label.

**Block 6 is retitled `Dossier Work Day 3 + Defense Rehearsal`** (short label "Block 6: Dossier Work Day 3 + Rehearsal"), continuing the Block 4 / Block 5 "Work Day" naming run. The notebook entry header picks this up on its own via `partials/notebook-cue.njk`; there was no second place to edit. Other Block 6 changes: first success criterion swapped from "I have submitted my Source Dossier" to a work-half criterion naming Limitations and synthesis; **T/T Thinking promoted from `preview` to `active`** alongside C, because half the block is now synthesis and Limitations work; Do-section timing retimed to 35 work / 30 rehearsal / 15 share, with the A-D choice board still governing the rehearsal half; new do-pastel `callout activity` at the top of the Do section, "Use this block on the thing you are avoiding", because the observed failure mode in a work block is polishing the section you already like.

**What Block 6 still collects.** It does not end in nothing. The Show section now takes the rehearsal peer-feedback note **plus a progress check**: one line naming which dossier section is still unfinished going into Block 7. That line exists to surface who needs finding before the defenses. The `u0-b6` Classroom slot is kept for it.

**Classroom slots.** Block 7's new top-of-block submission uses **`u0-dossier`**, which was already defined in `classroomLinks.json` and never wired to anything. It is the dossier assignment, distinct from `u0-b7` (the defense + AI Doc reflection). Block 6's old Show section had `u0-b6` doing double duty for both the dossier and the peer note; that is now clean.

**Left alone on purpose, do not "fix" these:** `block-4.njk:79` and `:137` say a thin topic "will not survive the synthesis in Block 6", and synthesis still happens at Block 6, both still true. The `u0-dossier-pipeline.svg` timeline reads "Blocks 6-7" as a range, still correct. Block 6's bell-ringer (the C36 hallucinated-citation card) carries no due date. The rubric page and every strand description are untouched.

**Outside the site.** The Google Classroom due date and the BoodleBox workspace deadline both need moving to **Tue 1 Sep** by hand. BoodleBox in particular: if it expires before a section's Block 7, students lose access to the AI conversations they are about to be questioned on.

---

**Addendum 45 (2026-08-21): Wed 26 Aug closure pushes the A rotation back one slot for the rest of the year; no teacher recordings claimed anywhere.**

**Rotation.** School is closed Wed 26 Aug 2026, which was the A slot for course meeting 7. `rotationDates.json` is amended: **the A column shifts one slot later from meeting 7 onward, and the B column is untouched.** So meeting 7 is now A Fri 28 Aug / B Thu 27 Aug, and meeting 8 is A Tue 1 Sep / B Mon 31 Aug.

Two consequences worth knowing before reading any date on the site:

1. **A and B have swapped order.** A used to meet one school day *before* B for the same meeting number. A now meets one school day *after* B. Every "A: … · B: …" label on the site reads later-then-earlier from meeting 7 on. That is correct, not a bug.
2. **The year drops from 82 meetings to 81.** The old file ended with an A-only slot (Fri 28 May 2027); the shift absorbs it, and meeting 81 now carries both columns. The course schedules roughly 70 meetings, so the lost slot was unused buffer.

The file carries an `amendments` array recording all of this. **Regenerating from `2026-2027 AB Waterfall Master.xlsx` will silently revert the shift** unless the master is updated too. The root copy at `../rotation-block-dates-2026-27.json` was amended identically and the two are byte-identical.

Everything downstream is derived, so nothing else needed editing: block-page headers, unit-landing cards, the unit schedule table and the notebook entry cues all recompute. Verified U0 Block 6 header and notebook cue both read Fri Aug 28 for A.

**Deadline still holds.** The Classroom assignment "S - Unit 0 Source Dossier" closes Fri 28 Aug. B hands in at Block 6 on Thu 27 Aug, a day early; A hands in at Block 6 on Fri 28 Aug, the close date itself. A's defenses (Block 7) move to Tue 1 Sep, after the close, which is fine because the dossier is submitted at Block 6 either way.

**Recordings.** Three U0 cards claimed a recording of Ms. Jayanthi/Mr. Ignash existed: block 2 "Recorded for replay", block 4 "Recorded for absent students", block 6 "Recorded for replay during rehearsal", plus block 2's Concepts line saying the Watch is "projected and recorded". **There are no such recordings.** All four claims are removed; the Watch cards themselves stay, now reading "Live only, so ask a classmate if you miss it." Two uses of the word survive on purpose: the dossier-pipeline SVG alt text ("recording what the AI did", meaning writing down) and block 7's "live recording", which is the student's own defense artifact rather than a teacher video.

---

**Addendum 44 (2026-08-19): C35 — topic list rebuilt and grouped, two topics retired, Source Evaluator pacing announced, teacher name standardised.**

**Topic table (assessment page).** The 8-row table under "Step 1" is replaced by three grouped tables under h3 headings: Chennai and Tamil Nadu (5 rows, with a muted intro line about untranslated local sources), India (4), Global (6). **15 rows, not 14** — the C35 prompt's header says 14 but its own tables list 15, and the tables are what was implemented. Lead sentence keeps its wording but now says "your teacher" rather than naming anyone.

**Retired, do not reinstate without re-reading why:**
- *Climate change attribution* — settled, invites the wrong argument. Replaced by the 2015 Chennai floods row, which is the contested version of the same science.
- *Vaccine safety (MMR/autism)* — settled science plus a disinformation campaign. A student picking it had to go find antivax content to satisfy the "potentially weaker source" requirement. **Reframed**, not deleted: the row now asks why the claim survived retraction, which keeps the source-evaluation work and drops the false balance. The weaker source becomes an artifact of spread rather than a competing scientific claim.
- *AI risk (existential)* — replaced by the AI data-centres row: same skill, checkable ground.
- *Evolution as accepted scientific theory* — removed. The contestation is religious, not scientific, and in an international school it asks students to OPVL sources classmates may hold as faith for very little science payoff.

**Guardrail section.** New h2 "What contested means here, and what it does not" sits directly above Step 1, with the warming-versus-flood-attribution contrast and a concepts-pastel "A good test" callout (can you name two people who both know the field and still disagree?). This exists because the first live run produced students treating settled science as a debate.

**Source Evaluator pacing.** A do-pastel callout, "It will move you along on purpose", now appears on `/ai-partners/the-source-evaluator/` and on U0 blocks 2, 3, 4 and 5 — every U0 block whose front matter links the partner. It explains the `[O 1/4]` … `[L 4/4]` markers and that the bot advances after ~3 exchanges on purpose. Evidence from the first run: every conversation spent the period on Origin and never reached Limitations, the letter the rubric weighs hardest. Without this note the markers read as a bug. Followed by a plain line: Drive links will not open for it, paste text or use the reading tool. **Placement note:** on blocks 3–5 it sits at the end of the Do section; on block 2 it sits in "Before next class", because that is where students actually open the tool for the first time.

**Teacher name.** "Mr. Matt" → "Mr. Ignash" across `src/`: **124 occurrences in 65 files**, not the one straggler C35 expected. C25 Task 6 asked for the same rename and evidently did not run. No "Mr. Matthew" variants existed, so the replace was safe; verified zero mangled names and zero remaining in the built site.

**Duplication resolved: the assessment page is canonical.** `units/unit-0/contested-topics.njk` (added the previous session) briefly carried a second copy of the same 15 topics. It is **deleted**. Step 1 on the assessment page now has `id="topics"`, and all three Block 4 links (the Concepts card and choices C and D) point at `/units/unit-0/assessment-source-dossier/#topics`. One list, one place, nothing to keep in sync.

What that page had and the brief does not: a per-topic "Start here" research pointer (which archive, which agency, which pair of sources to set against each other). Those still exist in the `U0 Source Dossier — Choosing Your Contested Topic.docx` handout that goes to Classroom, so students have them; they are just not on the site. If they are wanted on the site later, add them as a third column in the three tables rather than as a second page.

**Unchanged by design:** no BoodleBox or Flint URL anywhere (students reach the platform via Classroom, and the same page serves both trial arms); `/foundations/the-rubric/` untouched, since the rubric was transcribed verbatim into a Classroom-importable spreadsheet and editing one side starts the drift.

---

**Addendum 43 (2026-08-09): Block 1's orientation video is real, and it is linked rather than embedded.**

`units/unit-0/block-1.njk` Concepts: the "Watch (4 min)" placeholder is replaced with the actual recording, a Google Drive file. **Linked in a new tab, not embedded**, and that decision is the part worth recording.

**Why not an iframe.** Matthew confirmed the file is **restricted to AISC accounts**. This site is public and parents read it. A Drive `/preview` iframe on a public page renders a Google sign-in wall rather than a video for every parent and every signed-out visitor, which reads as a broken site rather than a protected file. Same reasoning that keeps the Lovelock reader linked rather than framed. The card carries "sign in with your school account" for the same reason that page does: without it, a student who hits the permission screen concludes the site is broken.

**The duration came off the card.** The placeholder guessed "4 min" and the real length is unknown, so the card reads just "Watch". A wrong duration is worse than none, because students use it to judge whether they have time before the bell. **If the length is confirmed later, put it back**, since every other Concepts card on the site shows one.

`partials/video-card.njk` was **not** used and **not** extended. It is hard-wired to YouTube in four places: the `i.ytimg.com` thumbnail, the `youtu.be` no-JS link, the `youtube-nocookie.com` embed, and the lightbox's watch-on-YouTube link. Teaching it a second provider for a single card was not worth it. If Drive videos become common, add a `provider` switch then rather than now.

**Verified.** Build clean, 156 files, Concepts gate passed. The card renders first in the grid with `target="_blank" rel="noopener"`, no longer carries the placeholder class, and adds **zero iframes** to the page. No em dashes, so Addendum 42's sweep stays clean. No horizontal overflow at 375px. The one placeholder left on Block 1 is the Mentimeter poll, which is still genuinely unbuilt.

---

**Addendum 42 (2026-08-09): every student-facing page loses its em dashes. 852 across 54 files.**

The course style rule is no em dashes in student-facing content, and HANDOFF had carried "Foundations, AI Partners, Reference, Student Hub were never swept" as an open item since the units were finished. Swept, and **the open item is closed.**

**Not one blunt substitution.** Colons where the dash introduced an explanation or a list, commas for parentheticals and continuations, full stops with capitalisation where both sides were independent clauses ("The failure is not the stumble. It is the script."), numeric ranges to "to", "see" pointers to commas, and dashes after terminal punctuation dropped entirely. Mix: 1,032 colons, 374 commas, 59 full stops across site and documents.

**Three defects were caught mid-pass and all three would have shipped.** Four `</strong> — <a href>` link patterns turned into an ellipsis because the interrupted-speech rule misfired; exactly one real interruption exists, in the stakeholder dialogue, and it keeps its ellipsis. **55 colons landed in sentences that already had one**, found by diffing the introduced colons against HEAD rather than by reading, then demoted to commas. And the Lovelock card's scissors rule, built from repeated dashes, came out as `: : : , , ,`; it is a hyphen rule now, as in the two generators.

**What was deliberately left.** 228 en dashes are numeric ranges, where an en dash is correct typography and `pp. 8-10` would be wrong rendered as "8 to 10". Seven en dashes doing separator or compound work were fixed. The three simulator pages under `assets/simulators/` are **synced from sibling repos** by `npm run sync-simulator`, so editing them here is undone on the next sync, and some of their dashes are legitimate null markers in data tables.

**Documents too, 631 across 26 files**, covering the `_Upload to Drive — Unit 0 (student-facing)` folder and its true mirrors in `Unit 0_ Foundations`. Teacher-facing material was excluded on purpose: the UbD, block plans, lesson plans and the 2021 archive are not covered by the rule and are written in Matthew's own voice. `make_se_card.js` was fixed at the generator, since its 30 dashes were all one scissors line.

**Formatting survived and this was verified, not assumed.** Replacements splice inside the individual run holding each dash rather than rewriting paragraphs. Checked against the git copy of a tracked document: paragraph, table, run, bold, italic, size and colour counts all identical.

**Found while sweeping, and it outlives this change. Four Foundations documents are stale against their Drive counterparts.** `OPVL + AI Documentation Protocol` differs by 30 lines and `The Rubric Explained` by 22. **The Foundations copies still name Gemini, Claude and ChatGPT directly, and still say "AI Documentation gate" where the Drive version says "requirement".** The Drive folder is what gets posted, so students get the right version, but anyone working from the Foundations folder is reading superseded wording. This predates the sweep and was not fixed here.

**Verified.** Build clean, 156 files. Zero em dashes in scope, zero double colons or stray punctuation outside JS ternaries, no horizontal overflow at 375, pages spot-checked in the browser.

---

**Addendum 41 (2026-08-09): Block 1 vocabulary becomes an activity on the page.**

Block 1 pointed at the 15-term EAL pre-teach and stopped there. **Six words now sit on the page, each with the moment in the block where it is actually used:** source, primary source, secondary source, OPVL, bias, disclosure (AI).

**The six come from what the block's work demands, not from the top of the fifteen.** `disclosure (AI)` earns its place because the bell ringer is now a disclosure activity. `bias` earns its place because the two-texts teacher key already flags "it might be biased" as a worthless Limitation, so the entry carries that warning inline and the payoff lands within the hour.

**Three steps, and only the first costs new time.** Guess the meanings in the Field Notebook, tick or star each word as it turns up, then write the six as Power Notes once the Class Notebook exists. **That last step fills a slot that already existed and was empty:** the Notebook setup asked for "today's first entry" without ever saying what belonged in it.

**The format maps exactly, which is the reason to do it here rather than anywhere else.** The word is a Power 1, the meaning in your own words is a Power 2 (a Power 2 *is* a definition), where you met it is a Power 3. Students rehearse Power Notes on six words they already know before Block 2 asks them to use it on a research paper. One rule on the page: the Power 2 must be in their own words, because the Power 3 line is what shows they were actually there.

Reuses `.callout.task` and `.power-example`, so no new CSS. **Block 1 is now at roughly 92 minutes against 80**, and where the overrun comes from is still Matthew's call, as recorded in Addendum 40.

---

**Addendum 40 (2026-08-09): the two-texts activity is restaged so the lesson its key claims is the lesson it actually teaches.**

**This closes the "Not fixed, and it is the deeper problem" paragraph in Addendum 39 by name.** Addendum 39 made the Part 1 question answerable; it could not make the activity teach what it says it teaches. Two defects remained, and neither could be fixed by wording. Text B's disclosure was printed under Text B, so B's status was settled before any judgment happened. And Text A read machine-like, so students pegged it as AI on style and were **right**, which disproves nothing. The only students the reveal surprised were the ones who had not read the fine print.

**Two changes, and they only work together.**

**1. The disclosure is staged.** The handout goes from two parts to four pages, printed as **two sheets**, sheet 2 handed out at the cue. Page 1 is both texts, clean, no statement on either. Page 2 is the judgment, now with a confidence line per text because both rows are open. Page 3 is new: **"What the authors said"**, showing Text A's silence as a visible object next to Text B's disclosure, captioned *"This is not a printing error. There was nothing to print."* Page 4 is the reveal. The gate is physical rather than a rule students have to honour on day one of the year.

**Page 3 question 3 is the hinge and the whole point:** *Text A's author said nothing. Does that tell you anything about whether AI was used?* Absence of disclosure is not evidence of absence of AI use, and a student who says so out loud has the lesson before page 4 gives it to them. The teacher key instructs running that round as talk and **refusing to answer it**; that instruction is load-bearing, not colour.

**2. Text A was rewritten to split the room**, 163 words to 209, deliberately ambiguous rather than obviously human. Removed: the "not X but Y" reframe opener, the clean tricolon, the "First… Second…" enumeration, and the summary bow. Added: Chennai's real **31.39 mm/hr** drain design intensity from the 1999 CPHEEO manual, "roughly 68 to 72" with the units dropped, and an unexplained 2015 aside. Deliberately **left** balanced: "Capacity is one half of it. The catchment is the other." That sentence is the AI-side handhold and it stays. Target split is about 60/40 toward AI, so a majority holds a position that is about to be destroyed and a substantial minority defends "person" on specificity and is destroyed too. **Do not tune this by adding typos or first person** — that swings it to obviously-human and kills the argument in the pair work. The single dial is the final sentence, and the generator carries a comment saying so.

**The 30-minute budget did not grow.** The extra stage is paid for by moving the last two written questions (`lost`, `line`) into the Reflection Journal, **where they already existed as fields**, so students had been answering them twice. The seed row moved from `ees-u0-b3-2` to `ees-u0-b1-2`, and `signal` was dropped from it because page 4 now asks that question on paper. `ees-u0-b3` is untouched and still anchors the Block 7 callback. This also resolves the "Both texts you read **today**" staleness Addendum 37 flagged.

**Site.** Neither text card carries a statement now, so the two cards differ in **nothing at all**, which strengthens the anti-tell measure rather than weakening it: nine computed properties compared, zero differences, identical 1052px rendered width at 1280 and no horizontal overflow at 375. The two statements sit in a closed `<details>` reusing the existing `power-seeds` pattern, no JS and no new CSS. Block 1's Do callout goes to 20 minutes, which corrects an existing understatement rather than spending new time: the old key already budgeted 21 minutes of post-bell-ringer work behind a label saying 15.

**The generator now emits four documents from one source of truth** and builds each page as a function, because handing the same `Paragraph` and `Table` instances to three `Document` constructors is not documented as supported by `docx`. New helper `pairBox` renders page 3 as three columns, two bordered cells with a border-free spacer, since two adjacent bordered cells draw a doubled hairline in Word. **The full packet keeps the original filename** so existing references stay valid.

**Verified.** Build clean, 156 files. Zero em dashes or en dashes in all four generated documents. Text A is 209 words. Page 1 of the printed packet carries no AI-use line; `pairBox` confirmed as 3 cells with the middle unbordered. Estimated vertical fill on the four student pages is 76 / 78 / 78 / 52 percent, so no page overflows, **though that is an analytical estimate and not a render**: open the packet in Word before printing. Spoiler grep on the built page returns one sanctioned hit; "weather reveals" is gone from Text A, so the old benign hit disappeared with it. Zero HTML comments. `ees-u0-b1-2` written to both the CSV and the workbook, both copies of each.

**Two hazards fixed outside the site.** `bellringers-extracted-u0-u2.json` still held the retired "two students hand in essays" hypothetical at `u0[0]`, and the bell-ringer prompt doc names that JSON as the authoritative VERBATIM source feeding site frontmatter, so **any future regeneration would have silently reverted Block 1's bell ringer to an activity that no longer runs.** Entry replaced and the prompt doc now carries a do-not-re-extract warning. And `U0 Lesson Plans (Co-Teacher Edition).docx` still called the bell ringer the "Two-essays AI hook", gave it 5 minutes, had no slot at all for the 20-minute segment, and omitted the handout from Materials. Rewritten, both copies.

**Outstanding, and it needs Matthew, not a build.** The Block 1 breakdown now **adds to 90, not 80.** Two rows were reclaimed to get that far: the 13-minute "UNU key-points + reel contrast, three source types" is gone because the site already says comparing source types is Block 2 and Block 1 does one source properly, and Watch went 7 to 5 to match the 4-minute video. The remaining **10 minutes have to come out of Do 2 (20 to 12) or Show (move the Mentimeter poll to Block 2)**. The document carries the note in bold at the top of the block; the decision was not made for him.

---

**Addendum 39 (2026-08-09): the two-texts Part 1 question was answerable without reading. Fixed.**

**"Which text do you think was written with AI?" had a free correct answer.** Text B carries `AI use: this text was drafted with an AI language model…` directly beneath it, so a student could answer "B, because it says so" without reading either text. The evidence line collapsed with it, since the statement is unarguable evidence, and so did the confidence line, since "certain" was the honest rating. The question also presupposed exactly one AI text, which is false.

**Part 1 Q1 is now a per-text grid**, not a pick-one:

```
For each text, decide: was this written by a person, or with AI?
    Text A:   person / AI / not sure
    Text B:   person / AI / not sure
```

Text B's row stays settled by its statement, which is correct and honest. **Text A becomes the only open judgment on the handout**, and it can only be made on the prose. Q2 is "What made you decide", Q3 is "How sure are you about Text A", and the partner question is "Did you mark Text A the same way".

**Changed in four places plus the teacher key**, so paper and screen ask the same question on the day: `block-1.njk` bell ringer, the two-texts page callout, `make_ai_disclosure_handout.js` (regenerated both docx), and the C32 prompt record. The teacher key's show-of-hands step now counts person and AI separately on each text rather than tallying A / B / both.

**The reveal can now deflate, and the teacher key says so.** A class that marks both texts AI has had nothing revealed. The key's fallback: go to Text B and ask what their ear said *before* they read the statement underneath.

**Not fixed, and it is the deeper problem.** The stated lesson is that style tells are unreliable, but the mechanism does not produce it. Text A reads machine-like and is AI, so students judge it right on style. The only students the reveal surprises are the ones who did not read Text B's disclosure. Making the lesson land would mean sequencing the ear judgment *before* the label is visible, which is a redesign of the handout, not a wording fix.

**Verified.** Build clean, 156 files. Both rendered pages carry the new wording; the two `.text-card` elements still compute to identical border, width, font-size and padding; zero HTML comments on the two-texts page; the only spoiler-grep hit is "weather **reveals**" inside Text A's own text. Student handout regenerated to all three copies (Unit 0 Foundations, Drive upload folder 3) and the teacher key to the teacher folder.

---

**Addendum 38 (2026-08-07): Blocks 2 and 3 stop pretending to be choice boards (C33).**

Both blocks presented their work as choice boards. **They were not choice boards.** Every route ended at the same artifact, so what looked like three or four choices was one task wearing several hats. In week one that costs attention and returns nothing, and some students take the stretch route because it sounds better and then drown.

Both Do sections are now **one task, an extension, and a support**, stacked as three callouts: "Everyone does this", "If you finish early", "If you are stuck". Headings become "Today's work". The A/B/C/D letters and the Default/Stretch/Practice tags are gone.

**Naming the routes honestly is the point, not just the tidying.** "If you are stuck: come to the help table" is a sentence a struggling student can act on. "Path C, Pairs, Practice" is not. Block 1 already said "No choice board today" and was left alone.

**New callout variants** in `styles.css`: `.callout.task` (concepts), `.callout.extend` (show), `.callout.support` (do). `.support` repeats `.activity`'s colours deliberately; `activity` marks a one-off task block, `support` marks the stuck route in this trio, and keeping the three names parallel matters more than avoiding two rules with the same values.

**Two Block 3 paths deleted outright.** *The Skeptic* fragmented the table share on the day students first meet the documentation habit, and it returns at Block 5 anyway. *Your own topic* was the only genuinely free choice on either block and also the one that broke the lesson: the block's value is every student evaluating an AI summary of **the same paper they read last block**, and a student on their own topic cannot make that comparison.

**Consequence handled, and it was the point of the change: `the-skeptic` is out of Block 3's front matter.** Leaving it would have kept the AI callout advertising a partner no task on the block uses, and would have kept implying the Skeptic must be live by 14 August, which is exactly the build pressure this removes. **`grep -rl the-skeptic src/units/unit-0/` now returns `block-5.njk` only**, and the rendered Block 3 page lists just the Source Evaluator.

**Two things preserved that the supplied wording would have dropped.** Block 2 keeps "Your own dossier sources get their OPVL in Block 4, not today", which was added in C32 when the student-found-article path was removed and answers the exact question that path existed to answer. And Block 3's "finish early" route keeps the C31 shape: **a second run of the identical prompt, not a comparison of two different models**, which is what makes it work on Flint as well as BoodleBox and keeps the block platform-symmetric for Engage 3 and Manage 1. Do not "improve" it back into a model comparison.

**Reading directions added to Block 2**, above the reading links, as a `callout task` headed "How to read Lovelock". **The supplied copy was written for a different page:** "Start on this page", "the nine steps above" and "three places, one order" are only true on the reading companion, where the nine-step carousel lives. Block 2 has no steps on it. Item 1 and the closing line were reworded to be true from Block 2; items 2 to 5 are verbatim. The language list was checked against `lovelockGlossary.json`: `ko ja zh fr es de` is exactly Korean, Japanese, Chinese, French, Spanish, German.

**Verified.** Build clean, 156 files. Zero occurrences of `choose one path`, `choice-board`, `choice-letter`, `udl-tag`, `Default` or `Stretch` in either block; the four `Practice` hits are the unit title "Scientific Practices" and were checked individually. Both headings read "Today's work". Three callouts each, in order, computing to the exact `--concepts` / `--show` / `--do` backgrounds with their matching spines, confirmed in the browser. Block 2 still carries its Learning Intention, the Block 4 pointer, the pre-teach vocabulary callout and the notebook cue; the directions render above the entry grid with five steps. `git diff --name-only src/units/` lists only these two blocks. No console errors, no horizontal overflow at 375px.

**Outstanding.** The two lesson-plan documents still describe Blocks 2 and 3 as choice boards in their timed breakdowns. They are teacher-facing so nothing breaks, but they now read as stale beside the site. Regenerating them is a separate job, offered and not assumed.

---

**Addendum 37 (2026-08-07): "Two texts, one topic" goes on the site (C32).**

New page at `/units/unit-0/readings/two-texts/` carrying both AI-disclosure texts in full. **Both texts are ours**, written for this activity, so unlike the Lovelock page there is no copyright constraint and the whole text ships.

**The page must never say that both texts were written with AI.** It says only that one carries an AI-use statement and one does not, which is true. The reveal happens in class, and the Reflection Journal prompt is what delivers it. **No spoiler in the copy, no teacher note, and no HTML comment carrying the answer**, because students read source when they are curious and one of them will. The page's single Nunjucks comment explains the styling rule and contains no answer; Nunjucks strips `{# #}` at build, so nothing reaches the browser either way. **Verified: zero HTML comments in the built page.**

**The two cards share one CSS class on purpose.** Any difference in border, width, type size or spacing between them would teach students to detect AI by spotting a CSS artefact. **This was measured, not read off the stylesheet:** 18 computed properties compared between the two cards plus their headings and body paragraphs, **zero differences**, identical rendered widths. The AI-use note on Text B is the only distinction. **Do not add a Text A or Text B variant.**

**Placement: the brief and the site disagreed, and Block 1 won.** The brief put the reading and the reveal at Block 3, with the reflection prompt reading "Both texts you read **today**". But Block 1 already runs this activity end to end from the printed handout: bell ringer for Part 1, then a Do activity carrying the partner discussion and the Part 2 reveal. Shipping both would have run the reveal twice, and the second one is not a reveal. **Matthew's call: Block 1 stays as it is; Block 3 becomes a re-read reference.** So the Block 3 card is reworded away from the brief's "Read both before class", which would be false for students who met the texts two blocks earlier. `block-1.njk` is untouched, confirmed by an empty diff.

**Both cards that link here are also spoiler-checked**, because a student browsing can reach Block 3 before Block 1.

**No reflect route on this page**, deliberately: no reflect callout, no submit button, no Classroom link. The reflection is delivered through the Reflection Journal like every other block reflection, and a second route would give students two places to answer.

**The brief's unit-index premise did not hold.** It said to add the page "alongside the other readings", but the Unit 0 index lists no readings at all; **the Lovelock reading companion is not on it either.** The two-texts card went into "Resources for this unit" as asked. Adding Lovelock is a one-line change that has not been assumed.

**Verified.** Build clean, 156 files, one new page. Spoiler greps over source and built output return only sanctioned hits: "Read **both** [texts]" in the specified lede, and "weather **reveals**" inside Text A's own specified wording. Text A has 4 paragraphs, Text B has 5 plus the AI-use note. Zero reflect, submit-link or Classroom references. No em dashes. No console errors. No horizontal overflow at 375px.

**Outside this repo, and it will be wrong on the day.** `Reflection Tool seed — AI disclosure prompt.xlsx` has `ees-u0-b3-2` reading "Both texts you read **today** were written with AI." With the activity at Block 1, students read them two blocks earlier and already have the reveal by Block 3. **Either the body needs rewording away from "today" and away from revealing something already revealed, or the prompt belongs at Block 1 as `ees-u0-b1-2`.** Note the seed file's own warning that Block 3's existing prompt is a callback anchor for `ees-u0-b7` and must not be retired.

---

**Addendum 36 (2026-08-07): Lovelock argument carousel (C31). Nine slides replace the close-reading path.**

`/units/unit-0/readings/lovelock-1965/` now walks the paper's argument in nine steps, one idea per screen with its vocabulary attached, for students reading well below the paper's level (roughly grade 14).

**It replaces the close-reading path rather than joining it.** Two accounts of the same argument on one page drift the moment either is edited. The ten-paragraph `glosses` array that lived inline in the template is gone with it.

**Copyright constraint held.** The page is public and carries none of Lovelock's text. Every slide is ours. The "Find it in the paper" lines quote at most eight opening words as wayfinding, which is what the close-reading path already did. Those lines are load-bearing: without them a summary quietly becomes a substitute and a student arrives at Block 2 having read about Lovelock without opening him.

**One source of truth for vocabulary.** `src/_data/lovelockSlides.json` holds the nine slides; each `terms` value matches a `term` in `lovelockGlossary.json` character for character, so definitions resolve from one place and cannot drift. **All ten verified against the glossary before the file was written.** The chips reuse the page's existing `button.term` + injected-card mechanism, so no new definition code was needed.

**The requirement that gets built wrong, and how it was checked.** Every slide ships in the DOM; JavaScript adds the `hidden` attribute to all but one. The lazy build renders one slide and swaps its contents in JS, which looks identical and fails completely when a script does not load on a school network. **Verified against the served HTML, which is exactly what a scriptless browser receives: 9 slides, 0 carrying `hidden`, while `slide-nav` and `slide-showall-row` do carry it** so no-JS shows the linear list with no broken controls. Do not swap this for a CSS-only `.is-active` rule.

Also confirmed by test rather than by reading the code: no timers anywhere; Previous disabled on slide 1 and Next on slide 9 with no wraparound; arrow keys move slides only when focus is inside the carousel, and an ArrowRight dispatched on `document.body` does nothing; the live region reads exactly "Step 3 of 9, His move"; focus lands on the new slide's heading, not the button; "Show all steps" stacks all nine in order from the same data and hides the nav.

**Print was tested in the state that matters, with the carousel collapsed.** Eight slides carry the `hidden` attribute and all nine still print, in order, because `.slides .slide[hidden] { display: block }` overrides it. Navigation and the toggle do not print. The word list prints after them on its own page, and since it now carries all 30 terms, every slide word prints with its definition by construction rather than by a filter that had to be checked.

**Slide 9 changes family on purpose**, do-family pastel and spine against the concepts treatment of slides 1 to 8, so the pivot from summary to task is visible rather than merely stated.

**Word lists collapsed from two to one, and the survivor is visible.** The first pass kept the 18-term list, which lived inside `.print-appendix` and was therefore print-only, leaving no browsable list on screen. Matthew asked for a visible one.

The list now carries **all 30 terms with definitions, on screen and in print**, with the **10 words the steps use tagged "in the steps"** and given the concepts spine. The 18-term filter was dropped because it selected on the `path` flag, which marked the close-reading path: **that section no longer exists, so the subset had become arbitrary and unexplainable to a student.** All 30 is also the only version that helps someone reading the actual PDF, where words the steps skip still turn up. The language selector and the AI-translation verification notice are untouched.

**`path` is now a data-only flag.** It still means "sits in the paragraphs that carry the argument", which is true and useful, but no page calls it a path any more. `word-bank.njk` had told students that N of the M terms "are on the close-reading path" and linked to the deleted section, and its per-term chip read "close-reading path"; both now say the argument-carrying wording, as does the glossary index card. **Zero occurrences of "close-reading path" remain in `src/` or the built site.**

**Consequential cleanup, not in the brief.** Both checkboxes in the controls bar, "Close-reading path" and "Plain-English gloss", existed only to control the deleted section and would have become dead controls on a page whose whole audience is students who find reading hard. Removed, along with their JS handlers and the stale lede line describing marked paragraphs. That orphaned a block of CSS: `.toggle-row`, `.toggle`, `.rail-path`, `.rail-step`, `.rail-locator`, `.gloss`, `.term-list`, `.term-row`, and `body.path-on .off-path`. **Confirmed zero usages across both pages that load `reading-page.css`** before deleting; the file went 487 to 419 lines.

**Not built, deliberately:** no audio or auto-read (device text-to-speech is better than anything here), no new images beyond the existing disequilibrium figure on slide 6, and nine slides rather than twelve.

**Verified.** Build clean, 155 files. `open or continuous reaction systems`, `salmon swimming upstream` and `Fischer-Tropsch` all absent from the built page. Nine slides, one `<h2>Word list</h2>`, no `toggle-path` or `toggle-gloss`. No console errors. No horizontal overflow at 375px; both nav buttons carry visible text labels and clear 40px tall.

---

**Addendum 35 (2026-08-07): "Mr. Ignash" renamed to "Mr. Matt" site-wide, and both teachers are always named together.**

Two standing rules changed at once. **Do not reintroduce "Mr. Ignash", and do not leave "Mr. Matt" standing alone.**

**The rename.** 122 occurrences across 65 files, one single form (`Mr. Ignash`), so it was a clean sweep with no variants to reconcile. There was no `Matthew Ignash`, no bare `Ignash`, and nothing in `_data/`. The `welcome.njk` signature keeps its deliberately different word order, now "Mr. Matt and Ms. Jayanthi", while inline pairings stay "Ms. Jayanthi/Mr. Matt". `HANDOFF.md` and `U6_BUILD_PLAN.md` both stated the old convention as an instruction to future sessions and have been corrected.

**Always both names.** Matthew's rule: a student has one teacher or the other, so a bare "Mr. Matt" reads as though Ms. Jayanthi's two sections do not exist. Of the 122 original occurrences, 119 were already paired. **One was not**, and it was a line written during C30: "Share it with Mr. Ignash, edit access, once", on the notebook setup page. Now "Ms. Jayanthi/Mr. Matt".

**Two first-person slips fixed on the same page**, same root cause. `class-notebook.njk` said "you never lose access to it while **I** look at it. It also means **I** can see it at any time." Written as though one person teaches the course. Now "while it is being read" and "your teacher can see it at any time". **Worth watching for: first-person voice is the version of this bug that a name grep will not catch.**

Block 1's notebook setup callout now says who hands the Field Notebook out, which is what prompted all of this.

**Verified.** Build clean, 155 files. Zero "Mr. Ignash" in `src/`. 123 "Mr. Matt", the extra one being the new Block 1 line. **Zero unpaired**, checked by scanning a 45-character window either side of every occurrence for "Ms. Jayanthi".

**Left alone deliberately:** `MEDIA_REVIEW.md` and `REVIEW.md` are historical review documents rather than active conventions, and earlier BUILD_PROGRESS addenda are a log of what happened at the time. Rewriting either would be falsifying a record.

**Outside the repo, still needs doing.** Four student-facing documents in `_Upload to Drive — Unit 0 (student-facing)/` still say Ignash, six occurrences: the **Syllabus 2026-27**, **Welcome to the Year**, the **U0 Unit Roadmap (for Google Classroom)**, and the **U0 Source Dossier Annotated Exemplar Set**. These are `.docx` files that go to students and families, so the site and the paperwork currently disagree.

---

**Addendum 34 (2026-08-07): Two notebooks, not one. Paper Field Notebook plus the Class Notebook Doc.**

Matthew: "We will hand out notebooks at the start of the class." That turned out to mean **physical notebooks in addition to the Google Doc**, which the C30 port had not accounted for. C30 deliberately ported G9's paper standard to digital and said so; this adds paper back alongside it, for different work.

**The split, and why.**

| Field Notebook (paper) | Class Notebook (Google Doc) |
|---|---|
| Handed out at the start of class, on the desk before laptops are open | Made once in Block 1, lasts all year |
| Bell ringers, Sketch-to-Stretch sketches | Power Notes, and the entry header that indexes the year |

The split is speed and pencils. A bell ringer runs during attendance, before machines are open. A sketch cannot be typed. Everything else is better typed because typed work is searchable.

**The C30 standard survives intact, because it already had the right shape.** Its audio rule was "the header line is always typed as Heading 2, the body underneath may be a recording." Paper slots into that same position as a third body format. **Every block still gets a typed entry header in the Doc**, with a line noting which Field Notebook pages belong to it. The index therefore still covers the whole year, including the blocks whose work was on paper. Section 5 of the setup page is now "Three ways to hold the body of an entry": typed, on paper, recorded.

**Naming.** "Field Notebook" for the paper one. It carries disciplinary weight in an Earth and Environmental course that does landscape reading and field photo analysis, and it avoids renaming "Class Notebook", which appears across roughly 70 files. The setup page is retitled **Your Two Notebooks**.

**What changed.** `foundations/class-notebook.njk` gains the which-one-when table, the paper setup line, the typed-header-covers-paper rule, and the three body formats; retitled. `foundations/index.njk` card and `foundations/how-this-class-works.njk` updated, the registry gaining a **Field Notebook** row and correcting the Bell ringer and Sketch-to-Stretch "what you produce" cells. `block-page.njk` bell-ringer line becomes **"Answer in your Field Notebook, dated."** on all 49 pages that render it. Five capture lines repointed to paper in `unit-1/block-2`, `unit-2/block-1`, `unit-3/block-1`, `unit-3/block-11`, `unit-4/block-1`, plus the Sketch-to-Stretch line in `notetaking.njk`. **The 13 "Notes go in your Class Notebook as a Power outline" lines are correct as they stand and were left alone**, because Power Notes are typed.

**Block 1 is the one place both appear together**, so its setup callout now names both and says which takes what, and its Concepts line sends today's notes to the Field Notebook to be moved into the Doc once it exists.

**The A4 print target changed from one side to two, and this was predicted.** Addendum 30 said "re-measure if the page gains content", and it gained a table and a section. Measured: the full page went to **351mm against 273mm** of printable height. Even at 7.5pt it was 305mm. Dropping sections 6 and 7 gave 309mm, still over; only cutting back to section 3 fit, at 234mm. **Matthew chose two sides with nothing hidden**, on the grounds that a student reading the paper copy should see what a student reading the screen sees. That removed the squeeze, so the print type relaxed from 8.5pt to 9pt, leading from 1.25 to 1.35, and the page margin from 12mm back to 15mm. Now **402mm across two 267mm pages, 1.51 pages, all eight sections and the table printed, 132mm spare.**

**Verified.** Build clean, 155 files. 49 pages say "Answer in your Field Notebook, dated"; zero still say "Answer in your Class Notebook". 13 Power Notes lines still point at the Doc; 4 sketch lines point at paper. No em dashes added to any copy. No horizontal overflow at 375px.

---

**Addendum 33 (2026-08-07): Block 1 bell ringer becomes the two-texts AI disclosure activity (C32).**

Source: `_Upload to Drive — Unit 0 (student-facing)/3 Assignment attachments/AI Disclosure — Two Texts (student handout).docx`. The old bell ringer was a thought experiment about two students handing in essays. The handout does the same teaching job with real texts and a real reveal, so the hypothetical is gone.

**The handout, briefly.** Two roughly 200-word texts on why a growing city floods more, both Chennai-anchored. One carries an AI-use statement, one does not. Part 1 is four silent minutes: which was AI-written, what specific feature made you think so, how sure are you. Then partners compare and build a list of reliable signs a human wrote something. Part 2 is gated behind a teacher cue and turns the list over.

**The constraint that shaped the whole change: the reveal is not on the site.** The handout says "Do not turn to the back until your teacher says so." This site is public and students are told to read block pages. **A block page that states the answer destroys the activity for anyone who reads ahead.** So the page describes the shape and never the answer, and Text A and Text B are not reproduced here either. Same principle as Addendum 28, where reflection prompts stayed in the tool, but with a sharper reason: there a second copy was a second source of truth, here it is a spoiler. **Do not "helpfully" add the reveal later.**

**Staging.** Bell ringer covers reading both texts plus Part 1, `minutes` 5 to 10, `tag` "Phenomenon hook" to "Source evaluation". The partner discussion, the cue, and Part 2 became a `.callout.activity` block in Do, placed **before** the OPVL walkthrough because it is the hook that motivates why source evaluation matters.

**Two ordering bugs found and fixed, both pre-existing.**

1. **Block 1 told students to write in a notebook that does not exist yet.** The bell ringer said "In your Class Notebook, write two or three sentences", but the Class Notebook is created in the 10-minute setup callout later in the same block. The layout's site-wide line, "Answer in your Class Notebook, under today's entry header", made it worse by repeating the instruction underneath. `block-page.njk` now renders that line only when a block does not opt out: `{% if bellRinger.notebook !== false %}`. **U0 B1 is the only page setting `notebook: false`**, verified as 50 pages with a bell ringer, 49 rendering the line, 1 opting out. Every other block is untouched.
2. **The Concepts section had the same problem**, ending "Notes go in your Class Notebook as a Power outline" while sitting above the setup callout. Reworded for Block 1 only: notes go on paper today and move in once the notebook exists, straight in from Block 2.

**The Do walkthrough trimmed from three sources to one.** Kept the AP News article, which is the Engage 5 pilot seed and must stay. Dropped the UNU report as a separate walkthrough step, keeping an inline link to `/units/unit-0/unu-report-key-points/` so Block 1 still points at it; that page also has three other inbound links so it was never at risk of orphaning. Dropped the TBD social-media placeholder.

**This is better sequencing, not just time.** Block 2 is titled "OPVL Across Source Types" and its entire job is comparing OPVL across a paper, a news article, and an AI output. Block 1 walking three source types was doing Block 2's work a block early. The page now says so explicitly: one source today, comparison in Block 2. The Do sub already read "Teacher-led whole-class activity. No choice board today" while using three-item choice-board markup, so the trim also makes the markup match the words. The single remaining source uses a bare `.choice` card, which is self-contained; no new CSS.

**Timing.** Bell ringer 10, activity about 15, one-source OPVL, notebook setup 10, exit ticket, reflect 3 to 5. Fits 80 minutes, which the three-source version did not once the handout was added.

**Out of scope, still needs doing before 10/11 August:** `_Upload to Drive — Unit 0 (student-facing)/POSTING CHECKLIST.md` lists Block 1 as `u0-b1` with **no attachment from folder 3**, even though this handout is the newest file in that folder. That checklist is outside this repo. **Without it the activity has no printed copy and the block does not work.**

**Verified.** Build clean, 155 files. No spoiler text on the page, checked by regex against the rendered body for "both texts", "neither was", "text A/B was AI", "actually AI", "AI-written", and "the answer is": zero hits. The handout's own wording is not reproduced. Bell ringer renders at 10 minutes with the notebook line correctly suppressed. The activity renders in the do pastel with the do spine, before the source card. One source card, titled "The source we OPVL together". No em dashes, no placeholders added. No horizontal overflow at 375px.

---

**Addendum 32 (2026-08-04): Orientation gets the day-one conversation, and the join code comes off the public site.**

**The join code is deliberately not on this site.** `units/unit-0/orientation.njk` card 3 was a placeholder reading "TBD: Google Classroom join code, class Drive folder, and AI platform sign-in steps." It is now real content and says the code is **on the board, not on the page**, with the reason given in student-facing terms: the site is public, so anything only for our class stays in the room. A line for absent students points them at the next class, since otherwise they have no route to the code. **Do not add a join code or a QR code to this repo later.** The same reasoning that keeps the Reflection Tool URL off the site (Addendum 28) applies here.

**The orientation video now has a payoff, and it is what opens the course.** Addendum 29 added a scale-of-the-universe video to the Concepts section with the framing line "we will talk about what it made you feel, not what it made you learn." The discussion that line promised is now the **first** thing in the Do section: "Where we live, and what we owe it", four questions in order, feeling first.

**It produces two artefacts, built together on chart paper**: the class **creed** (what this class commits to, for the course and for the environment) and the class **norms** (how we agree to work with each other so the creed is possible). The chart goes on the wall for the year and can be added to.

The old "Introductions and icebreaker" placeholder card was **removed rather than filled**. The video and this discussion are the opener, so the Do section now runs conversation, then syllabus, then Classroom. **No placeholders remain on this page.**

**Practical set-up is Google Classroom only.** The class AI platform is introduced the following week and the page says so, so students are not left wondering. The Drive folder came off this card too: Classroom creates it, and Block 1 is where students actually need it.

One connection made that was not requested: the creed and norms are linked to `foundations/class-expectations.njk`, framed as the half the class writes against the working agreement the teachers bring. Without it the site would carry two sets of behavioural agreements with no stated relationship. The Unit 4 and Unit 6 callback points for the creed are likewise a suggestion, not a specification.

---

**Addendum 31 (2026-08-04): AILit coverage pass, five tasks (C31).**

Standing constraint on this pass: **no learning intention and no success criterion was changed.** Verified against the diff, zero touched lines.

**AILit block coverage, before and after.** Counted from the `ailit:` front-matter array across all block pages, `HEAD` versus working tree:

| Competence | Before | After | Change |
|---|---|---|---|
| Engage 3 | 15 | 15 | unchanged |
| Engage 5 | 2 | 2 | unchanged |
| Create 3 | 5 | 5 | unchanged |
| Manage 1 | 8 | 8 | unchanged |
| Manage 3 | 1 | 2 | +1 (U3 B6, now also U4 B10) |
| Shape 2 | **0** | **1** | +1 (U3 B9) |

**Shape 2 had zero block coverage before this pass.** That was the real gap. Engage 5's count is unchanged because Task 2 lands on two Foundations/Student Hub pages rather than a block page; the competence is now taught, but no block page claims it, which is worth knowing if block-level tags are ever used as the coverage measure.

**All six competences have complete `standardsCatalog.json` entries** (`type`, `official`, `plain`, `assessedAt`, `onTrack`, `help`). **Nothing is missing**, so no catalog work was needed.

**What changed.**

- **Task 1, Manage 3.** The "What YOU contributed" field on both `student-hub/ai-documentation-template.njk` and `foundations/ai-documentation-protocol.njk` now ends with "Then name one part you deliberately kept for yourself, and say why that part." The existing field does more work; no field was added for it.
- **Task 2, Engage 5.** New seventh row, "Was it worth it?", on the **full** template on both pages. The mini version stays at three fields, which is what makes it the mini version.
- **Task 3.** `foundations/defending-your-work.njk` gains an "About how you worked" category with the two standing questions and the guaranteed-question note.
- **Task 4, Shape 2.** `units/unit-3/block-9.njk` is retagged from `ailit: []` to `["Shape 2"]` and gains the "Judging the partner, not the answer" activity (about 25 minutes) in the Do section.
- **Task 5, Manage 3.** `units/unit-4/block-10.njk` gains `"Manage 3"` and the "Ten minutes before you draft" callout at the **start** of the Do section. `units/unit-4/block-11.njk` gains one framing line pointing back at that plan. The reflection prompt itself was not touched; it lives in the tool.
- New reusable `.callout.activity` variant in `styles.css` (do-family pastel plus the do spine), following the existing `.callout.sketch-first` / `.callout.factstorm` pattern. Tasks 4 and 5a both needed it; `.callout.warn` carries the right colour but the wrong meaning.

**Two places where the brief did not match the repo.**

1. **There is no six-category question bank in `defending-your-work.njk`.** That page has *five question types* (Comprehension check, Evidence challenge, Position challenge, Hostile or trap, Clarification request). The six-category bank is a **Unit 1 Goldilocks artifact**, described in `units/unit-1/block-9.njk:41`, `units/unit-1/block-10.njk:82`, and Step 4 of the Goldilocks handout. Because the note says the question is asked at *every* defense this year, the course-wide page is the right home and is also the file the brief named, so it went there. **Section 2 now shows six subsections, not seven**, and the new one is deliberately not numbered as a "Type", because it is about process rather than content. If the Unit 1 bank should also carry it as a literal seventh category, that is three more files and has not been done.
2. **`units/unit-3/block-9.njk` has no teacher-notes area**, and no block template in this repo does. Per the brief's own instruction the teacher-facing note was omitted from the page. Recording it here so it is not lost: *"All three sections evaluate the same teacher-built partner here, on purpose. It is the common baseline the Unit 5 comparison is read against."* Note also that block-9 is still a Phase 6 stub; the new activity sits inside the stub's Do section and should be folded in properly when Unit 3 is built out.

**Verified.** Build clean, 155 files. Both AI-doc pages render seven fields; the mini renders three. `unit-3/block-9` tags Shape 2 and renders the activity. `unit-4/block-10` tags all three competences and renders the callout at the top of Do. `unit-4/block-11` renders the framing line. Zero learning intentions or success criteria changed.

---

**Addendum 30 (2026-08-03): Notebook standard ported from G9 Biology (C30).**

Source: `CLAUDE-CODE-NOTEBOOK-PORT.md`, in the G9 Bio Unit 1 folder. The point of the port is that a student who has Matthew for two courses meets the same skeleton and does not relearn it. Four rules, same substance across courses, different medium and different voice:

1. One notebook for the whole course, all year.
2. Every entry opens with the same header line: date, block, entry title.
3. **The site supplies the entry title. Students never invent one.** This is the load-bearing rule.
4. There is a running index and it stays current.

**G9 is paper; E&E is a Google Doc.** Page numbering, ruled TOC columns, and "bottom outer corner" were deliberately not ported. Digital equivalents: header line styled Heading 2, Insert → Table of contents (linked, self-updating), View → Show outline.

**The live G9 pages could not be fetched** (network egress blocked in the build environment: `SSL_ERROR_SYSCALL` to vercel, `Socket is closed` on WebFetch). Read the source instead at `NGSS Science Standards/g9-bio-site`, working tree clean and HEAD `fa7c94e` == `origin/main`, so source equals deployed. G9 is a hand-rolled Python generator, not Eleventy; only the format and the discipline transfer.

**The entry header format**, and two deliberate deviations from G9:

```
A: Jan 28 | U4 B5 | IPCC AR6 Deep Dive
B: Feb 2 | U4 B5 | IPCC AR6 Deep Dive
```

- **`U4 B5`, not `B5`.** Block numbers restart every unit here, so there are seven Block 3s. `U0 B3` was already this site's convention.
- **Two labelled lines.** G9 pins one date per student with a four-section picker. E&E has none, and every date on this site already renders as an A/B pair because the rotations meet on different days.

Date format matches G9 exactly: abbreviated month, space, unpadded day.

**What was built.**

- `.eleventy.js` — new `entryDates` filter. Strips the weekday off the existing `aLabel`/`bLabel` rather than re-parsing the ISO field, so entry headers and page headers read the same string and cannot drift. **No date is typed into any lesson file**; block number stays canonical and dates stay derived.
- `src/_includes/partials/notebook-cue.njk` — **new**. Re-derives its own meeting number via `collections.teachingBlocks | courseDay(unit, block)`, because the layout's `courseDayNumber` is not in scope inside `{{ content | safe }}`.
- `src/assets/block-page.css` — `.notebook-cue` + `.entry-header`, on the Do-family pastel and spine.
- **66 block files swept**, cue appended to the end of the Do section.
- `src/foundations/class-notebook.njk` — **new** setup page, plus `src/assets/notebook-print.css` and `.entry-header-demo` in `styles.css`.
- Wired in: card under "Skills for this class" in `foundations/index.njk`; the Class Notebook row in the routines registry now links to it (it was the only routine row with no link) and its description carries the entry-title rule.

**Entry titles: 46 use the page `title` unchanged, 20 are overridden** via a new `notebookEntry:` front-matter field. Rule applied: drop scheduling suffixes (Assigned / Due / Submitted), drop structural prefixes (`Phenomenon Launch:`, `Work Day N:`), drop question marks, trim enumerations past roughly 45 characters. **These 20 are the ones worth reviewing**, since they are wording choices rather than mechanism: U0 B4, U0 B5, U1 B1, U1 B3, U1 B4, U1 B9, U2 B5, U3 B5, U3 B8, U4 B5, U4 B6, U4 B7, U4 B9, U4 B10, U5 B5, U5 B9, U6 B1, U6 B2, U6 B7, U6 B8. Examples: "IPCC AR6 Deep Dive + Chennai Climate Brief Assigned" → "IPCC AR6 Deep Dive"; "Stakeholders Map + Position Paper Submitted + Stakeholder Roundtable + Unit Close" → "Stakeholder Roundtable and Unit Close".

**Coverage is 66 of 69 block pages, by design.** `unit-3/block-{10,11,12}.njk` have **no Do section at all** — they are thin defense-day and Phase 6 stubs carrying only a Show section. Adding a Do section purely to host a cue would restructure the template, which the port doc forbids. They get the cue when they are built out. `unit-0/orientation.njk` is also excluded: the notebook does not exist until Block 1 creates it.

**Conflicts resolved** (the port doc asked for these to be surfaced rather than silently absorbed):

| Conflict | Resolution |
|---|---|
| `notetaking.njk` argued the opposite: §10 "we do not ask you to produce notes that follow any particular format", §11 "resist the temptation to build a complicated system", §8 "we will not collect your notebook for grading" | Reconciled in place. §10 and §11 keep their argument, now explicitly aimed at tagging schemes and note apps, with a paragraph drawing the line: the notebook is a container, not a format for your thinking, and Docs maintains the index so there is nothing to keep up. §8 becomes checked-not-collected, which is also G9's phrasing. |
| U0 B1 named two different first entries (success criterion said "one expectation for my year", the callout said "today's Power Notes on the orientation video") | Success criterion is now "written my first entry in it". The callout stops restating setup and points at the Foundations page. |
| Two audio conventions: `Notebook audio` raw-audio subfolder vs "voice memo with auto-transcription" (U3, student-hub) | Distinguished, not merged. The Class Notebook path is a typed Heading 2 header with the recording linked underneath. **U3's engineering journal is a separate named artifact and was left alone.** |
| `block-page.njk:78` told students to date a bell-ringer entry separately | Now "Answer in your Class Notebook, under today's entry header." One entry per block, one index row per block. |
| No print infrastructure existed outside `reading-page.css`, which Foundations pages do not load | Built `notebook-print.css`, scoped to the setup page. |

**The voice path is integrated rather than footnoted**, which was an explicit requirement: the header line is always typed as Heading 2, the body underneath may be a linked recording. That is what keeps an audio note-taker in the index like everyone else, which is the entire point of the standard.

**Verified.** Build clean, 155 files. Zero dates in any lesson file. All 66 cues render inside a `block-section do`. Entry-header dates match each page's own `.block-dates` span exactly, checked on three pages spanning the year: U0 B3 (meeting 4) `Aug 14` / `Aug 17`, U4 B5 (meeting 44) `Jan 28` / `Feb 2`, U6 B2 (meeting 62) `Mar 30` / `Apr 5`. No unresolved `{{ }}` and no `undefined` in any built page.

**The A-only guard is real and will fire.** Meeting 82 has no `bLabel`, and 69 blocks occupy meetings 2 through 70, so U7's twelve blocks land on 71 through 82: **U7's last block is meeting 82 and will render an A line only.** Confirmed by running the filter directly against `rotationDates.json` for meetings 4, 44, 62, 82, and 999.

**Superseded by Addendum 34: the page is now two sides of A4, not one.** The prediction below turned out to be the right one. Left in place because the measuring method is still the method.

**Print took three passes and is worth recording.** Single column ran to 406mm against 267mm of printable A4, a page and a half. Two columns plus a 12mm page margin and tighter leading brings it to 263mm of 273mm: one side, all seven sections, about 10mm of headroom. Measured by lifting the rules out of `@media print`, constraining the body to the printable width, and reading `scrollHeight` — not by reading the CSS and hoping. The headroom is around 4%, so a substituted font on another machine could still push it over; re-measure if the page gains content.

No horizontal scroll at 375px on either the setup page or a block page carrying the cue. No console errors.

---

**Addendum 29 (2026-08-03): Orientation gets a video card (C29).**

`units/unit-0/orientation.njk`, Concepts section: a scale-of-the-universe video is now the first card in the existing entry-grid, with a framing line above the grid. The card uses `partials/video-card.njk` via the standard `{% set video = {...} %}` + include, exactly as `unit-1/block-1.njk` does. **No new embed code was written** — the partial already handles the lightbox, the nocookie player, and the no-JS fallback.

- `id: BOIMytFxVrU`, `cardTitle: "Watch (3:33)"`. Duration confirmed from the video itself (`lengthSeconds: 213`), not guessed.
- `meta: "Wisdom Land · YouTube"` — **channel name only, deliberately.** Other video cards carry provenance claims ("Real link · AMNH 2009 · data-driven rendering"). This one has not earned one: it is an anonymous aggregator video with no stated sources for its numbers. Do not add a credibility descriptor to it later.
- Framing line above the grid: *"No notes needed for this one. Watch it the way you would watch anything: we will talk about what it made you feel, not what it made you learn."*

**The Block 4 callback was skipped.** The C29 prompt offered an optional Task 3: a do-family callout in `unit-0/block-4.njk` asking students to run a two-minute mental OPVL on this video as "the first source you ever saw in this class". Matthew declined it on 2026-08-03. `block-4.njk` is untouched.

Because that callout was the only thing that brought the video back, two clauses in the supplied wording were trimmed rather than shipped as dangling promises: the blurb's *"We will come back to this video later in the unit and look at it a second way"* and the framing line's *"It comes back later."* Everything else is verbatim. **If a callback is ever added, those two clauses should come back with it.**

**Bug found and fixed: the video lightbox was not stopping playback on close.** Found while verifying the new card; it was pre-existing and affected every video card on the site.

The partial's teardown hung off `lightbox.addEventListener('close', ...)`. **WebKit never fires the dialog `close` event** — verified by attaching a listener to a freshly created, otherwise untouched `<dialog>` and calling `showModal()` then `close()`: `dialog.open` flips to false, no event is dispatched. So `frameBox.replaceChildren()` never ran, the iframe survived inside the hidden dialog, and audio kept playing after a student closed the overlay. Reproduced on `unit-1/block-1`, which predates this change, so it was the partial and not the new card. This mattered most on Safari and iPad, which is a real share of student devices.

Fix: a `closeLightbox()` that clears `frameBox` and then closes, called directly from every close path (close button, backdrop click, and a `keydown` Escape handler). **No dialog event is relied on anywhere.** Verified on both video cards: after each of the three close paths the dialog is closed and the iframe count is zero, reopening still works, and the "Prefer text?" inner link still navigates instead of opening the lightbox.

If a third video card is ever added, nothing extra is needed; the script is guarded by `window.__videoCardInit` and binds once per page.

**Verified.** Build clean, 154 files. `grep "youtube-nocookie"` returns only `partials/video-card.njk:48`. Thumbnail loads (480×360 from `i.ytimg.com`). Lightbox opens with `https://www.youtube-nocookie.com/embed/BOIMytFxVrU?autoplay=1`. No-JS fallback is the thumbnail anchor to `https://youtu.be/BOIMytFxVrU` with `target="_blank" rel="noopener"`. At 375px the card is 303px wide with no horizontal overflow.

---

**Addendum 28 (2026-08-02): Reflect section hands off to Google Classroom (C28).**

The Reflection Tool is a separate, domain-restricted Google Apps Script deployment. Decision of 2026-08-01: **the site does not carry that tool's URL.** Block pages point students at one persistent Google Classroom Material named "Reflection Journal", which carries the link. The tool's URL therefore lives in exactly one place and can be redeployed without touching this repo.

**The prompt for this task assumed the reflect section rendered in `layouts/block-page.njk`. It does not.** There is no phase loop anywhere in this repo; the layout drops the page body in wholesale with `{{ content | safe }}`. Every Reflect section was hand-authored HTML in its own block file, 63 of them. The work became: one new partial, then a sweep.

**What was built.**

- `src/_data/classroomLinks.json` — new key `"reflection-journal": ""`, first in the file. It is a persistent Material, not a per-block assignment. Still empty; fill it in August with the rest.
- `src/_includes/partials/reflect.njk` — **new**, modeled on `submit-link.njk`. Renders the callout, then either an "Open Reflection Journal" button (`target="_blank" rel="noopener"`) or, when the key is empty, the muted `Link posted in August` pill. A separate partial rather than reuse, because `submit-link.njk` hardcodes its own fallback text and ignores `submit.text` in the unset branch.
- `src/assets/block-page.css` — `.reflect-input` removed, `.reflect-callout` + `.reflect-note` added. The callout claims `--reflect` (#f5e6d9), which had been defined in `styles.css` since the start and consumed nowhere, plus the `--spine-reflect` left edge. Shape mirrors `.submission-callout`.
- **61 block files swept**, U0 through U6. Fixed lede on every one: *"Three to five minutes. Your answer is saved to your reflection journal, where you can read back everything you have written this year."* Closing note verbatim on every one: *"Sign in with your school account. Your teacher can see what you write here."*
- `src/foundations/how-this-class-works.njk` — the routines row is now **Reflect**, not "Reflection Journal": *one question before you leave, answered in the Reflection Journal tool via Google Classroom · U0 B1 · Every block · Your saved reflection, and your own archive of the year*.

**The prompt text is gone from the site, on purpose.** Every `<strong>Prompt:</strong>` line and its `___` stems were deleted. The prompt lives in the tool's Sheet, where it is edited; a second copy here would drift the first time one is reworded. Matthew confirmed this trade on 2026-08-02. **The lesson-plan documents still carry the prompts** — nothing was lost from planning materials, but you will no longer see them when planning from the site.

Block-specific framing lines survived where they carried a callback, a forward reference, a unit-close signal, or the stance the answer should take ("Bookends the Block 1 reflection", "No grade", "The disagreement is the point"). Pure-timing lines the new lede already covers ("Two sentences. Three minutes.") were dropped. 51 blocks kept a second line; 10 render lede-only, which is the intended minimal result.

**Excluded from the sweep, deliberately:** `units/unit-0/orientation.njk` (its Reflect is verbal, before anything is set up; it keeps its spoken prompt and was moved off the deleted `.reflect-input` onto `.reflect-callout`) and `units/unit-3/block-12.njk` (a Phase 6 stub that borrows the `reflect` class).

**Collateral rename: the Google Doc is now the Class Notebook.** The tool owns the name "Reflection Journal", so U0 B1 could no longer tell students to write reflections into a Doc that never receives any. The Doc is now `Class Notebook - [your name] - E&ES` and holds bell ringers, Power Notes, and sketches; its first entry is the orientation-video Power Notes, not the Reflect prompt. Touched: `unit-0/block-1.njk` (success criterion + the setup callout), `layouts/block-page.njk` (the bell-ringer line, site-wide), `_data/unitSpine.json` (U0 `produces`), the registry (Bell ringer / Power Notes / Sketch-to-Stretch "produces" cells, plus a new Class Notebook row), `foundations/notetaking.njk`, and 18 block files that said "your journal" for the student's own notes. **U3's "engineering journal" is a separate named artifact and was left alone**, as were all journalism references.

**Do not build any of this** (listed so it is not added later by accident):

- no tool URL anywhere in the repo;
- no iframe of the tool;
- no student name, email, or section in any URL;
- no completion state ("8 of 10 reflections done") — needs authenticated cross-origin reads, and duplicates the archive the tool already gives the student;
- no proxy of the tool through a Vercel function — it would run as one identity and attribute every response to the proxy owner.

**Open item, carried from the C28 review: catch-up has no route.** One persistent Classroom link always lands a student on whatever block is currently open. A student who missed U1 B7 has no way to reach that prompt: the tool's archive shows what they *have* written, not what they haven't, and the deep-link form (`?unit=1&block=7`) was going to be the site's job. **The fix is tool-side, not site-side** — a "blocks you have not answered yet" list on the student's Today view, which is useful however students arrive. That is a change in the Reflection-Tool project. Until it exists, catching up means sending a deep link by hand: fine for an occasional absence, bad if it becomes routine.

**Verified.** Build clean, 154 files. `grep "macros/s/"` returns nothing. `grep "script.google.com"` returns **only** the two pre-existing Lovelock reader lines in `unit-0/readings/lovelock-1965.njk` (open item 5 in HANDOFF; the C28 verify line as written would have flagged these, which is why the check is scoped to "no second one"). No `reflect-input` anywhere. 61 pages render the callout, the closing note, and `Link posted in August`; zero empty `href`. Temporarily setting the key to a dummy URL flipped all 61 to the button with `target="_blank" rel="noopener"` and zero pending pills; reverted before commit. At 375px the callout fits with no horizontal overflow, and the pending pill renders muted (#eeeeee on #4f4f4f), matching every other unset Classroom link on the site.

---

**Addendum 27 (2026-07-31): Foundations alignment pass.**

**Platform names (Task 1).** `opvl-framework.njk`: the AI-source heading and the general-vs-specific question no longer name products. `ai-documentation-protocol.njk`: the template's examples are now "Source Evaluator (Flint)" / "Skeptic (BoodleBox)" / "Plate Tectonics Tutor (BoodleBox)" with the instruction to name the partner and the platform; the strong example runs on the Skeptic and the Tutor; the weak example says "the class platform".

*Task 1 report, named tools still in `src/foundations/`* (reported, not changed, per the task):

| File | Line | Tool | What it is |
|---|---|---|---|
| `how-to-use-ai-partners.njk` | 35 | Gemini, Claude, ChatGPT | Routing table row: when to use a course partner vs. a general AI |
| `how-to-use-ai-partners.njk` | 43 | Gemini | "…or general Gemini for two hours, you fill out the template" |
| `eal/vocabulary.njk` | 166 | Gemini, Claude | Sentence-stem example for talking about your AI Documentation |
| `eal/teacher-guide.njk` | 45, 195 | ChatGPT, Claude | Teacher-facing worked scenarios, not student instructions |

The first three are student-facing and are the ones worth doing next. Note the pass instruction said to report these while the verify line asked for zero site-wide; reporting was the explicit instruction, so they stand.

**Banned phrase (Task 2).** "low stakes" / "low-stakes" removed from `ai-documentation-protocol.njk` and both places in `defending-your-work.njk`. A fourth instance in `student-hub/ai-documentation-template.njk` was outside the listed three and was also cleared, since the phrase is a course-language rule rather than a per-page one. **Zero remain in `src/`.**

**The AI Documentation rule (Task 3) — scope was larger than two pages.** The rule is now: undocumented work is returned as incomplete and is not scored until the documentation arrives; **no strand is capped**. `the-rubric.njk` §5 is retitled, the K/U cap is replaced, the T/T gate and its heading are deleted, and the deck and §9 wording follow. `foundations/index.njk` card updated.

The old gate language also lived on **14 further pages**, so leaving them would have had the site contradict itself about a grading rule. All AI-Documentation gate statements were therefore brought into line: `foundations/for-parents.njk` (the parent-facing statement of the same rule), `student-hub/rubric-quick-reference.njk`, `student-hub/ai-documentation-template.njk`, `student-hub/index.njk`, `student-hub/how-to-submit.njk`, `units/unit-0/{assessment-source-dossier, index, block-3, block-5, exemplar-source-dossier}`, `units/unit-1/{block-8, habitability-zone-calculator}`, `units/unit-5/{block-3, index, assessment-water-stakeholders}`, `units/unit-6/{index, assessment-sustainable-neighborhood-plan}`, and `_data/standardsCatalog.json`.

**Deliberately NOT changed: the other gates.** These are separate assessment-design decisions that Task 3 did not cover, and removing them would change U5 and U6 pedagogy:

| Gate | Where | Still says |
|---|---|---|
| Trade-off naming (T/T) | `unit-6/assessment-sustainable-neighborhood-plan.njk:81`, `unit-6/block-5.njk` | hiding trade-offs caps T/T at 3–4 |
| Voice-match (T/T) | `unit-5/assessment-water-stakeholders.njk:121`, `unit-5/index.njk:119` | caps T/T |
| Stakeholder specificity (K/U) | `unit-5/assessment-water-stakeholders.njk:122`, `unit-5/block-6.njk:90` | caps K/U |
| U4's three gates | `unit-4/block-10.njk:64` | recommendations specificity, policy voice, AI doc |
| U2 band-capped watch-outs | `unit-2/block-8.njk:115` | unchanged |

**RESOLVED same day: the no-cap decision applies course-wide.** Every strand cap is gone from U1, U2, U4, U5 and U6 as well. What used to be stated as a ceiling is now stated as what the strand reads for, which is what the band descriptors already say: voice-match, stakeholder specificity, trade-off naming, quantification, generic recommendations, undifferentiated projections, the exoplanet analysis, policy/audience voice and the negotiation move all now say the work "sits in the lower/middle bands" rather than capping anything. The "gates" framing is retired with it: the U5 and U6 callouts are now "things the strands are looking for", and U4's and U2's are "what each strand reads for". **`grep` for cap phrasing now returns zero across `src/`.** AI Documentation keeps its own distinct rule: not scored until it arrives, still no cap.

**The two "five moves" (Task 4).** The response taxonomy keeps the name ("5. The five moves we teach"). The ACKNOWLEDGE / RESTATE / ANSWER / CITE / CHECK sequence is now **the answer pattern**: section retitled, its callout retitled, its anchor changed `#five-moves` → `#answer-pattern`, and both inbound links updated (`how-this-class-works.njk` registry row, `unit-0/block-6.njk`). *Task 4 report, remaining matches:* `standardsCatalog.json:282` ("In Q&A you use the five moves") refers to the response taxonomy, which keeps the name; the asset filename `assets/img/u0/u0-five-moves.svg` is unchanged because it is not user-visible, and its alt text reads "Five-step strip", not "five moves". **No visible text calls the answer pattern the five moves.**

**Teacher names (Task 5).** `welcome.njk` signs off "Mr. Ignash and Ms. Jayanthi". 121 further occurrences of "Mr. Matt" across 64 files became "Mr. Ignash", leaving the inline pairing as "Ms. Jayanthi/Mr. Ignash". Note the ordering now differs between the welcome signature (Ignash first, as instructed) and the inline pairings (Jayanthi first, from the previous pass).

**Task 6 decision: repointed, did not move content.** The claim that the three topics are missing from Class Expectations does not hold: they are all there, just spread across three sections with no anchors, which is why the pointer felt broken. §1 "AI is required, not optional" covers what is expected; §2.3 covers the disclosure principle ("It does not punish AI use; it makes AI use legitimate"); §4 "…you suspect you used AI in a way that crossed the line" covers what to do at the boundary. Anchors were added (`#ai-encouraged`, `#ai-disclosure`, `#ai-over-the-line`) and the closing sentence now links to each directly. Moving the content would have duplicated a policy statement onto two pages, which is exactly the drift this session has spent its time removing.

---

---

**Addendum 26 (2026-07-30): Unit 0 consistency pass.** Site reconciled against the course documents.

**Platform language (Task 1).** The course runs **one AI platform per class**: Flint for two sections, BoodleBox for one. Students never use Gemini, ChatGPT or NotebookLM. Every instruction in Unit 0 that named a tool now says "the class AI platform" (or "your class AI platform"). Changed: B3's live demo prompt, B3 Path A, B3 Path B, B5 Path A title and body, B5 Path B, and the assessment page's Step 2 AI-source bullet. Both "compare two AIs" paths became **two separate conversations on the class platform**, which is what a single-platform class can actually do. Also neutralised B5's bell-ringer weak-example quote, which named a tool students do not have; the example stays vague, which was its whole point.

**Two Unit 0 hits deliberately left** on `units/unit-0/unu-report-key-points.njk`, because they are source fidelity rather than instruction:
- **line 36** paraphrases a UNU-INWEH finding cited to p. 9 (energy cost of a chatbot-style query). Rewording a cited claim would misstate the source.
- **line 45** is a **direct quotation of the UN report's own AI disclosure**, naming the tool it used. The callout's entire teaching point is that the UN named its tool and stated the cost, and that is the disclosure behaviour students are asked to copy in Block 3. Neutralising it would make the quoted disclosure vaguer than the behaviour being praised.

`units/unit-0/exemplar-source-dossier.njk` also still names a model, correctly: the AI Documentation Protocol **requires** naming tool and version, and the exemplar already says "via the class platform". Neutralising it would model the exact vagueness the K/U gate penalises.

**Task 1d: named-tool hits outside Unit 0 (reported, not changed).** 35 total across `src/`; the 27 outside Unit 0:

| File | Lines | Tools | Nature |
|---|---|---|---|
| `foundations/ai-documentation-protocol.njk` | 36, 52, 54, 56, 60 | Gemini, Claude, ChatGPT | Worked examples of filled templates. Naming tool + version is the protocol's own requirement, so these need rewriting *as examples*, not find-and-replace. |
| `foundations/opvl-framework.njk` | 95, 98 | Gemini, Claude, ChatGPT | The "AI source" OPVL reference section and a general-vs-domain-specific contrast. |
| `foundations/how-to-use-ai-partners.njk` | 35, 43 | Gemini, Claude, ChatGPT | Routing table: when to use a course partner vs. a general AI. |
| `foundations/eal/vocabulary.njk` | 166 | Gemini, Claude | Sentence-stem example for talking about AI Documentation. |
| `foundations/eal/teacher-guide.njk` | 45, 195 | ChatGPT, Claude | Teacher-facing, not student-facing. Lower priority. |
| `student-hub/ai-documentation-template.njk` | 27, 66 | Gemini, Claude | The template's own worked examples of the "tool + version" field. |
| `ai-partners/the-source-evaluator.njk` | 27 | Gemini | Sample student prompt. |
| `reference/library.njk` | 219–257, 562 | all four | A **tool catalogue** with OPVL entries per tool. Naming tools is the page's purpose; treat separately. |
| `units/unit-1/exemplar-goldilocks.njk` | 99 | Claude | Exemplar's own AI Documentation, same rationale as U0's exemplar. |

**Recommended order when this is picked up:** `student-hub/ai-documentation-template.njk` and `foundations/ai-documentation-protocol.njk` first (students copy those examples directly), then `how-to-use-ai-partners.njk` and `opvl-framework.njk`, then EAL. `reference/library.njk` is a catalogue and may be correct as-is.

**Block 2 is graded (Task 2).** The page said it was not part of the dossier grade "yet"; every course document says it is the unit's one **graded formative**. The documents are right. The Show line and the rubric line now say so, and the map already read "Graded formative: KU + TT bands returned before Block 4", so it was left alone. Site and map now agree.

**Task 3: no-op, recorded so the next audit does not re-flag it.** Block 2's success criteria differ between the site and the lesson-plan documents. **The site wording is the better one and stays**; the documents will be regenerated to match. Nothing was changed.

**Block 4 no longer contradicts itself (Task 4).** It claimed "No formal submission… (no Classroom submission)" while printing a Classroom submit link underneath. There is a Classroom assignment, feedback only. The Show line now says what to submit and that it carries no bands; the submit link stays.

**Documents named as Classroom carries them (Task 5).** B4's "4-point checklist" is now the **OPVL Peer-Check Card**; B6's rehearsal guide is the **Defense Observation Guide** (placeholder styling removed, since the document exists); B6's submission adds the **Dossier Assembly Checklist** as the cover sheet.

**Teacher names (Task 6, then revised same day).** The pass first standardised on "Mr. Ignash"; on review the site now reads **"Ms. Jayanthi/Mr. Matt"**, Ms. Jayanthi named first. 122 occurrences across 65 files: 121 inline pairings joined with a slash, plus the parent-letter signature in `foundations/for-parents.njk`, which keeps its "and" ("Ms. Jayanthi and Mr. Matt"). Note this now differs from the course documents, which use "Mr. Ignash"; the site is the intentional exception.

**Defense throughput (Task 7).** B7 said "~10-12 students perform live"; the lesson plan says 8–10, which is what fits the block. Now "8–10 students defend live; the rest use an alternative format."

**First-year honesty (Task 8).** B7 offered a placeholder sample defense "from a prior cohort". This is the course's first year, so it can never be filled. Replaced with a line saying there is no previous class and that this year's recordings become next year's example. Placeholder styling removed.

---

---

**Addendum 25 (2026-07-30): the Concepts section now says what students should do. SUPERSEDES Addendum 5.**

Addendum 5's `<h2>Ways in</h2>` convention is **retired**. The heading on all 62 Concepts sections (61 blocks plus `unit-0/orientation.njk`) is now **`<h2>Before you start the work</h2>`**, and the eyebrow was changed from `"Ways in"` to `"Concepts"` in `block-page.css`, restoring the family parallel with STORY / DO / SHOW / REFLECT. Addendum 5's **count-free rule still stands**.

**The four openings.** Every instruction line now begins with exactly one of these, so the mode is readable at a glance, then one clause naming what the material is:

| Opening | Means |
|---|---|
| `Pick one` | the grid cards are interchangeable routes to the same material |
| `Start with the {Watch\|Read\|Interact\|Make}` | that card is the day's anchor and everyone does it |
| `Use all of these` | nothing here substitutes for anything else |
| `Keep these open` (or `Keep this open`) | a reference shelf, not a menu |

Distribution after the pass: **Start with 45, Keep open 11, Pick one 4, Use all 2.** Worth knowing: the site had been describing itself as a menu, but only 4 of 62 blocks are genuinely a free choice. Most days have an anchor, and previously the page did not say so.

**"Everyone does this."** Cards that are never part of the choice now sit in a separate `.entry-required` group **below** the grid (22 cards across 18 files). The test: *a card is required if it points at a durable Foundations, Reference, or AI-partner page and asks you to consult it; it is a way in if it asks you to do a specific thing today.* That moved every `Vocabulary support` and `Meet your new partner` card, plus U3's OPVL/rubric "Read" cards. **Live-activity cards deliberately stay in the grid** and become the named anchor instead, because in blocks like U2 B7 the live demo *is* the day and burying it below the choices would hide it. This split is what makes the instruction line checkable: the line describes only what is left in the grid.

**The build now refuses copy that contradicts its cards.** `scripts/check-concepts.mjs`, wired into `npm run build` (and `npm run check:concepts`). It parses each Concepts section, splits grid from required group, and enforces: one instruction line opening with a known stem; no live-activity card inside a `Pick one` grid; `Start with the X` resolves to a real grid card; no anchoring on a placeholder that has no logistics in its meta; no always-required card left in the grid; count-free; no em dashes; and none of the Do section's vocabulary ("paths", "end the same"), which keeps the two similar-looking grids distinct. Verified to exit non-zero on a broken line and on a `Pick one` that lies about a live card.

**Factual fixes made en route.** U4 B10's Watch was marked `.placeholder` though its meta reads "Whole-class, projected. The day's anchor"; it is a scheduled live demo, now marked `.live-activity` to match the identical card in U2 B7. U1 B6's line pointed at data the student had not reached; it now says the candidate table is *below*. U3's "All three cover the same content" was false in all four blocks (4 to 5 cards, non-substitutable); those now describe what is actually in the grid.

**Two judgement calls worth knowing.** (1) A `.placeholder` anchor is allowed when its meta describes logistics ("Pairs · the day's anchor activity"), because the tag means the handout is unbuilt, not that the lesson is imaginary; the checker only rejects anchors whose meta is empty or still says "to be recorded". This is a softening of the rule first drafted in the plan, made after reading the metas. (2) The Power Notes output is named only on the 14 blocks that already carry seeds, matching the deliberate design that seeds fade after U2.

**Convention for U7 and any new block:** heading `Before you start the work`; instruction line opens with one of the four stems and is true of the grid only; anything always-required goes in the "Everyone does this" group. `npm run build` will enforce it.

---

---

## SESSION HANDOFF — 2026-07-07 (read this first)

**Addendum 24 (2026-07-30): Lovelock reading companion (U0 B2) — apparatus built; full-text hosting is an OPEN DECISION.**
- **Data**: `src/_data/lovelockGlossary.json` (copied from `../Unit 0_ Foundations/lovelock-eal-glossary.json`). 30 terms, 18 on the close-reading path, 8 with notes, 2 with translator flags (`phenomenological`, `sterile`), six languages (ko/ja/zh/fr/es/de). **All translations AI-generated and unverified**; the file's own `translationStatus` says so.
- **Page**: `src/units/unit-0/readings/lovelock-1965.njk` → `/units/unit-0/readings/lovelock-1965/`, plus `src/assets/reading-page.css`. Built and verified: the citation + "PDF is in Classroom" callout, the verbatim unverified-translations banner, a language selector persisted in `localStorage` (default `none`), the verbatim path lede, both toggles (Close-reading path default OFF, Plain-English gloss default ON), the "Read this for Origin and Purpose" group (five items incl. the OCR-error note framed as an Origin clue), the ten path paragraphs as short quoted locators each with its verbatim gloss, a 30-term tap-for-definition word list, 30 definition cards (plain + note + selected-language translation + unverified/verified marker + flag tint + course-glossary link), and a print appendix of the 18 path terms.
- **Verification support**: cards read optional per-language `verifiedBy` / `verifiedDate` from the JSON. When present for the selected language the "unverified" chip is replaced by "verified by {name}, {date}" and the warning tint drops to the SHOW-family green. **No editing UI** — verification is a JSON edit, by design. Currently 0 of 180 translation rows are verified, so every card shows the chip.
- **Print**: dimming is forced back to full opacity, controls/banner/cards are hidden, glosses print expanded, path items avoid breaking, and the appendix prints on its own page with translations omitted.
- **OPEN DECISION — the paper's full text is NOT on the page.** The prompt asked for the complete text of Lovelock (1965), *Nature* 207(4997), 568–570. That work is still in copyright (Springer Nature), and this site is **public** (public GitHub repo, public Vercel URL). Reproducing an entire copyrighted article at a world-readable URL is republication rather than classroom use, and it contradicts this repo's own standing determination in `MEDIA_REVIEW.md` ("Materials (Google Classroom, not the public site) … Public site carries framing + citations + a 'materials in Classroom' pointer only"). The page is therefore built as a **companion**: it keys every path paragraph to the PDF by its opening words, so it is usable open beside the Classroom PDF. **Consequence to know**: the term-marking filter (`markGlossaryTerms`, in `.eleventy.js`) works and is wired, but the glosses are deliberately plain English and contain none of the 30 technical terms, so in-text marks currently appear only in the word list. If the text is ever legitimately added to the page, the filter marks it with no further work. Routes forward, in order of ease: (1) leave as built; (2) clear public posting with the AISC librarian or a Springer Nature permissions request, then add the text; (3) quote the ten path paragraphs as excerpts-with-commentary rather than the whole article.
- **DECIDED (2026-07-30)**: route (1). The article and its adaptive version are Classroom artifacts; the site references them. Alongside the site page there is now a **standalone reading companion artifact** (self-contained single-file HTML, published to a private claude.ai artifact URL) that Matthew links from Classroom. It carries the same content as the site page (the verbatim banner and lede, the ten locator-plus-gloss steps, all 30 terms with six-language cards, unverified/verified chips, translator flags, both toggles, print appendix) with no site nav and no external requests, and it stores the language choice under its own `localStorage` key (`lovelock-companion-lang`). It contains no text from the paper. **If the glossary JSON changes, the artifact does not update itself** — it embeds a snapshot of the data, so republish it after editing `src/_data/lovelockGlossary.json` (source template kept alongside the build script in the session scratchpad; regenerate by injecting the JSON at the `/*GLOSSARY_DATA*/` marker).
- **Split view (final shape, 2026-07-30)**: the reading page is now two panes. Left is a Google Drive PDF viewer pointed at the school-shared copy of the article; right is the support rail (ten locator-plus-gloss steps, the Origin/Purpose five with the OCR-error note, the 30-word tap-for-definition list, language selector, both toggles). **One line of setup**: paste the Drive file ID into `driveFileId` in the page's frontmatter. Until then the page renders an explicit "Not connected yet" panel instead of a broken frame. The site only frames the file, so **Drive still enforces access** and the sharing setting stays school-only; a non-school visitor to the public page sees Drive's own access wall. Print hides the frame (a framed PDF prints from Drive, not through us) and keeps the rail plus the word appendix. **Known limits, not bugs**: because the paper sits inside a PDF frame we cannot mark glossary terms inside its text or scroll-sync the gloss to the reader's position, so the rail is keyed by each paragraph's opening words instead; and Drive iframes require a signed-in school account, with third-party-cookie and framing behaviour varying by browser, which is why the fallback "open it in a new tab" link is always present. This was **not** testable against the real file (no file ID yet), so confirm the frame loads for a student account before class.
- **OCR-error note reworded (2026-07-30, supplied final)**: the rail paragraph no longer names the two misread words. It now says the scanned PDF contains a couple of obvious scanner misreads, that the class reading tool corrects them back to the 1965 printed text, and that the fact of reading a machine's copy still belongs in the student's Origin. **Neither misread word appears anywhere in `src/`, the built site, or this file** (grep-verified); keep it that way when editing this section. Note the copy asserts that the reading tool corrects them, so that has to stay true of whichever tool students actually open.
- **Interactive reader embedded (2026-07-30)**: the left pane now frames Matthew's Apps Script web app (restricted to the school domain) via `readerUrl` in the page frontmatter, replacing the Drive PDF viewer. **Header check on the deployment**: a signed-out request 302s to Google sign-in, and that sign-in page returns `X-Frame-Options: DENY`, so Google will not render its login inside any iframe. A signed-out reader therefore sees an empty frame with no prompt of its own. The `/exec` response also carries `frame-ancestors 'self'`, so framing needs the script to opt in with `.setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL)`. The embed was tried and **failed in the browser exactly as the headers predicted** ("script.google.com refused to connect"), so the iframe is gone: the page now **links** to the reader with a "Start here" launch card that opens it in a new window, and the split layout is retired in favour of a single support column. Do not reintroduce an iframe for this URL. The deployment URL is now on a public page; it is not a credential, since Google enforces the domain restriction, but it does make the deployment ID public.
- **Word bank on the site** (added same day): `src/reference/glossary/u0-lovelock-1965.njk` → `/reference/glossary/u0-lovelock-1965/`, generated from the same JSON by the reusable `partials/word-bank.njk`. All 30 terms as anchored entries (`#term-<slug>`), each tagged with its provenance (**Unit 0 · Block 2**, plus a "close-reading path" tag on the 18) and carrying the plain definition, note, translator flag, all six translations in a table with per-language verification status, and a link back to the reading companion. Path entries take the concepts spine; off-path entries a neutral one. The glossary index gained a card for it, and the reading companion's 30 "Also in: course glossary" links now deep-link to the matching anchor (all 30 verified to resolve). Deliberately **not** 30 separate one-page entries: the existing glossary is one deep page per concept (liquefaction), and 30 thin vocabulary pages would dilute that. **To add a later reading's word bank**: add its glossary JSON to `_data` and a stub page setting `bank`, `bankUnit`, `bankBlock`, `bankReadingUrl`; the include needs no changes.

**Addendum 23 (2026-07-30): Unit map dashboard — U0 built, pattern reusable.** A single page that answers "what is today's work for?" by putting the summative at the top and every block underneath it with the piece it feeds.
- **Spine data**: `src/_data/unitSpine.json`, keyed `u0`, `u1`, … Each unit entry holds a `summative` block (title, strands, component list) and one row per block with `produces`, `feeds`, `event`, and optional `highlight: true`. **U0 is the only entry — do not scaffold empty entries for other units.** Crucially the spine does **not** duplicate learning intentions, dates, titles, or URLs; those are joined live from each block page's frontmatter and from `rotationDates.json`, so the map cannot drift from the block pages. Verified by temporarily editing U0 B3's `learningIntention` and confirming the map changed on rebuild (then reverted; `git diff` on that file is empty).
- **Reusable include**: `_includes/partials/unit-map.njk`. A stub page sets only `mapUnit` (number) and `mapUnitName`, then includes it; the include derives the spine (`unitSpine["u" ~ mapUnit]`), the date span (same `unitSpan` computation the unit landings use), each block's page URL and learning intention (new `blockByNumber` filter), and each block's dates (`blockDateLabel`). It no-ops safely if a unit has no spine entry. **To add U1's map later: add a `u1` spine entry plus a 15-line stub page. Nothing in the include changes.**
- **Page**: `src/units/unit-0/map.njk` → `/units/unit-0/map/`. Accent-dark header band reading "Unit 0: Foundations · The Map" plus the real span (Thu Aug 6 – Mon Aug 31), the summative panel in the learning-panel treatment (1.5px accent border on `--panel-bg`) with the component list as chips, then seven block rows: linked block number · A/B dates · learning intention (italic, from frontmatter) · produces · `→ feeds` · muted event line. **Block 2's row carries the DO-family pastel with its event line bold**, machine-verified (`#fff4d9` background, `--spine-do` spine, font-weight 700 vs 400 on the others). Block 5 has an empty `event`, so no event line renders.
- **Entry links** (`.map-link-card`): near the top of the U0 landing ("The Map: every block, and what it feeds") and at the top of the Source Dossier assessment page ("See how each block feeds this assessment → The Map").
- **Em dashes**: the supplied spine strings, page titles, and link text arrived with em dashes. Per the site-wide rule (Addendum 20 and confirmed again this session) every word was kept verbatim and only the punctuation was changed to colons, semicolons, commas, or a period. The two verbatim sentences (the summative note and the foot line) are otherwise unaltered.

**Addendum 22 (2026-07-30): Orientation day, per-unit calendars, dates on block cards; course shifted one meeting.**
- **Course shifted down one meeting.** Rotation meeting 1 (Thu Aug 6 / Fri Aug 7) is orientation, syllabus, and icebreakers, so **U0 Block 1 is now meeting 2** (Mon Aug 10 / Tue Aug 11). Controlled by a single constant, `FIRST_BLOCK_MEETING = 2` in `.eleventy.js` — change that one number to shift the whole year; the block headers, the card dates, the unit calendars, and the unit spans all read it. Blocks now occupy meetings 2–70 of 82.
- **Orientation page**: `src/units/unit-0/orientation.njk` → `/units/unit-0/orientation/`. Uses the normal block-page layout but declares `courseMeeting: 1` and `scheduleLabel: Orientation` **instead of a `block` number**, which deliberately keeps it out of the `teachingBlocks` collection so it cannot consume a block slot or shift dates. The layout now handles a numberless day: `<h1>` drops the "Block N:" prefix and the meta reads "Unit 0 · Orientation". Wired both ways (U0 B1 gained a `prev` link; orientation's `next` is B1) and given a card on the U0 landing. **Content is deliberately partial**: the icebreaker and the practical set-up (Classroom join code, Drive folder, AI platform sign-in) are `.placeholder` cards per the Hybrid convention — Matthew swaps in the real specifics before the first day. The syllabus-walkthrough card and the four Foundations links are real.
- **Per-unit calendar** (`_includes/partials/unit-schedule.njk`, injected by `base.njk` on unit landings only): a compact `<details open>` table, one row per meeting — Block | A rotation | B rotation — with each label linking to its page. Generated from the new `unitSchedule` collection, so it is never hand-maintained. Orientation appears as U0's first row. Scoped by URL, so it does not appear on `/units/`, block pages, or Foundations.
- **Dates on block cards**: each unit landing's block card now carries a generated `A: … · B: …` line (`blockDateLabel` filter). The one-line call was inserted per card, so titles and hand-written descriptions were untouched. Cross-reference cards that point at another unit's block (U1's Lovelock/Thompson resource card → U0 B2) deliberately carry **no** date line — a date there would read as a Unit 1 meeting.
- **Shared formatter**: `meetingDateLabel` is the single source for the "A: … · B: …" string used by headers, cards, and the calendar; `unitSpan` now reads the same `unitSchedule` rows the table renders, so the header span can never contradict the table (U0 now spans Thu Aug 6 – Mon Aug 31, orientation included).

**Ready to wire, not yet wired — formative/summative highlighting.** The calendar supports it already: give a `unitSchedule` row an `assessment` field and it picks up `.is-assessment` (SHOW-family green) plus a `.schedule-tag` chip, both styled in `styles.css`. What is missing is the data — the assessment dates are not locked. When they are, the cheapest path is a per-block frontmatter key (e.g. `assessment: "Dossier due"`) surfaced in the `unitSchedule` collection mapper, plus a task link. Do not invent these dates; they change the calendar students plan around.

**New unit → course-day ranges** (69 blocks at meetings 2–70; 12 meetings of headroom left for U7):

| Unit | Blocks | Course meetings | Calendar span |
|---|---|---|---|
| U0 | Orientation + 7 | 1–8 | Thu Aug 6 – Mon Aug 31 |
| U1 | 10 | 9–18 | Tue Sep 1 – Wed Oct 14 |
| U2 | 9 | 19–27 | Tue Oct 13 – Fri Nov 13 |
| U3 | 12 | 28–39 | Thu Nov 12 – Wed Jan 13 |
| U4 | 12 | 40–51 | Tue Jan 12 – Tue Feb 23 |
| U5 | 9 | 52–60 | Mon Feb 22 – Mon Mar 29 |
| U6 | 10 | 61–70 | Thu Mar 25 – Wed Apr 28 |

Unit spans still overlap by a meeting or two — that remains correct for a waterfall rotation (see Addendum 21). Note also that the calendar's accent border does **not** violate Addendum 20's "learning panel is the only full-bordered element" rule: that rule is scoped to block pages, and the calendar lives on unit landings, which have no learning panel.

**Addendum 21 (2026-07-30): Real calendar dates on block pages — computed course-day index.** Block pages now show their actual A/B rotation dates instead of the synthetic week·day label.
- **Data**: `src/_data/rotationDates.json` (copied from `../rotation-block-dates-2026-27.json`). 82 course meetings; `n` = meeting number, `a`/`b` = ISO dates and `aLabel`/`bLabel` = display strings for the A- and B-rotation sections. **Entry 82 has no `b`** — the year has one more A day than B days.
- **Index (`.eleventy.js`)**: new `teachingBlocks` collection = pages with `layout: layouts/block-page.njk` plus `unit` and `block` (so unit landings, assessment pages, exemplars, readings, and foundations pages are excluded). Sorted unit-ascending then block-ascending; **a page's position in that collection IS its course meeting number**. Nothing is hand-written into frontmatter, so adding or deleting a block file reshuffles every downstream date on the next build (verified: a temporary U0 B8 pushed U1 B1 from Fri Aug 28 → Tue Sep 1 and U6 B10 from Wed Apr 21 → Fri Apr 23; test file removed).
- **Filters added**: `courseDay(unit, block)` → meeting number (0 if absent) · `rotationDay(n)` → the data entry or `{}` · `unitLandingNumber(url)` → unit number only for `/units/unit-N/` · `unitSpan(unit, days)` → the "first aLabel – last bLabel" string (falls back to `aLabel` when the last meeting has no `b`, i.e. day 82).
- **Header line** (`_includes/layouts/block-page.njk`): the `Week X, Day Y` span is replaced by `A: <aLabel> · B: <bLabel>`, same muted `.meta` styling, minutes suffix kept. Missing values render **`date TBC`** rather than breaking the build (verified for day 82's absent `b`, an index past the data, and an unfound block).
- **Unit spans** (`_includes/layouts/base.njk` + `.unit-span` style): one line under the unit title on landing pages only — `Runs <first> – <last>`. Added in the shared layout rather than duplicated across seven index files; scoping verified (absent from `/units/`, block pages, assessment pages, foundations, home).
- **Week/day frontmatter left in place** on all 69 blocks per instruction (other tooling references it); this was a display change only. Only one template ever rendered it.

**Unit → course-day ranges** (69 teaching blocks; 82 meetings in the data, so **13 days of headroom** for U7):

| Unit | Blocks | Course days | Calendar span | ISO |
|---|---|---|---|---|
| U0 | 7 | 1–7 | Thu Aug 6 – Thu Aug 27 | 2026-08-06 → 2026-08-27 |
| U1 | 10 | 8–17 | Fri Aug 28 – Mon Oct 12 | 2026-08-28 → 2026-10-12 |
| U2 | 9 | 18–26 | Fri Oct 9 – Wed Nov 11 | 2026-10-09 → 2026-11-11 |
| U3 | 12 | 27–38 | Tue Nov 10 – Mon Jan 11 | 2026-11-10 → 2027-01-11 |
| U4 | 12 | 39–50 | Fri Jan 8 – Fri Feb 19 | 2027-01-08 → 2027-02-19 |
| U5 | 9 | 51–59 | Thu Feb 18 – Wed Mar 24 | 2027-02-18 → 2027-03-24 |
| U6 | 10 | 60–69 | Tue Mar 23 – Mon Apr 26 | 2027-03-23 → 2027-04-26 |

**Note on overlapping spans:** consecutive unit spans overlap by a day or two (U1 ends Mon Oct 12 but U2 starts Fri Oct 9). That is a real property of a waterfall A/B rotation, not a bug — the B section reaches a unit's last block *after* the A section has already started the next unit. Don't "fix" it by clamping the ranges.

**Addendum 20 (2026-07-28): Site-wide visual sharpening pass — spines, eyebrows, panel border, dark header band.** CSS-only (`styles.css` + `block-page.css`; zero content/template edits — eyebrows are generated with `::before` from the section family class, and the old `.section-tag` pills are retired via `display: none`). What changed:
- **Tokens added** to `:root`: `--spine-*` + `--deep-*` per rhythm family, `--panel-bg: #eef2fa`, `--divider: #e3e1da`. Also fixed a pre-existing bug: `--good` was referenced by `.submission-callout` and `.callout.good` but never defined; now `--good: #e2efda`.
- **Rhythm sections**: 4px saturated left spine, square corners on the spined edge, `h2` in the family's `--deep-*` color, eyebrow label above the heading (STORY / WAYS IN / DO / SHOW / REFLECT — rendered via `text-transform: uppercase`). The old 1px full card border is retired on rhythm sections and the bell ringer so the learning panel is the page's only full-bordered element (interpretation note: the AI callout keeps its amber full border — it belongs to the AI system, not the rhythm system — and nested cards/nav chrome are unchanged). Bell ringer styled as the **do** family (spine + deep head text): it's a task, not a story.
- **Learning panel**: `1.5px solid var(--accent)` full border on `--panel-bg`, left-spine removed; sticky reference bar's bottom border now `1.5px solid var(--accent)` so the two read as one system.
- **Dividers**: 1px `--divider` line centered in 2.5rem between rhythm sections (margin-collapse gives exactly 2.5rem).
- **Header band**: `.page-header` now `--accent-dark` (#1f3864) with white h1/tagline; meta and strand-chip label lightened for the dark bg.

**Orange-exclusivity audit (Addendum 20).** Every orange/amber occurrence in CSS + templates (simulators excluded — separate apps):

| Location | Value | Verdict |
|---|---|---|
| `.topnav .ai-btn` (+ hover) | `--ai-orange` / `--ai-orange-hover` | AI touchpoint — allowed |
| `.partner-launch` (+ hover) | `--ai-orange` / `--ai-orange-hover` | AI touchpoint — allowed |
| `.ai-callout` family (border `#e0b870`, text `#8b6914`, pill border `#d4a460`, hover `#b58832`) | darker ambers | AI touchpoint — allowed |
| `.std-chip.ailit` (`#fdf0dc` / `#8a5a12`) | pale amber | AILit standards chips = AI-literacy UI — allowed |
| `.skip-link:focus` outline | was `--ai-orange` | **CHANGED** → `--spine-do` (non-AI element; no rhythm family, so the sanctioned ochre token) |
| `.home-hero` radial glow | was `rgba(245,166,35,.18)` | **CHANGED** → `rgba(201,146,18,.18)` (spine-do ochre; decorative, non-AI) |
| `.callout.warn` (`#b58832` on `#fff4d9`) | muted amber | not ai-orange; generic warning callout — left as is |
| `.block-section.do .section-tag` (`#8b6914`) | — | rule deleted (pills retired) |

**Contrast check (Addendum 20).** Computed WCAG ratios; body-size threshold 4.5:1, eyebrow threshold 3:1 (per spec):

| Pairing | Ratio | Result |
|---|---|---|
| deep-story `#3d2e66` on white / story pastel | 11.79 / 9.34 | pass |
| deep-concepts `#173a63` on white / concepts pastel | 11.53 / 9.15 | pass |
| deep-do `#5c4508` on white / do pastel | 9.09 / 8.31 | pass |
| deep-show `#2f4a1c` on white / show pastel | 9.92 / 8.31 | pass |
| deep-reflect `#6e3a14` on white / reflect pastel | 9.22 / 7.55 | pass |
| white on accent-dark `#1f3864` (header) | 11.62 | pass |
| meta text (80% white) on accent-dark | 7.49 | pass |
| ink on `--panel-bg` (learning panel) | 15.20 | pass |
| accent on `--panel-bg` (lp-tag) | 6.71 | pass |
| spine-story eyebrow on white | 4.97 | pass |
| spine-concepts eyebrow on white | 4.87 | pass |
| **spine-do eyebrow on white** | spec value `#c99212` = 2.76 → **darkened to `#b58310` = 3.38** | pass after fix |
| spine-show eyebrow on white | 3.07 | pass |
| spine-reflect eyebrow on white | 3.56 | pass |

The darkened `--spine-do` stays far duller than `--ai-orange #f5a623` — the brightness gap that keeps AI chips unmistakable is preserved (do not brighten it). Verified live on U0 B1 (computed styles: spines, eyebrows, deep headings, panel border, sticky border, dark header, divider) and statically on U1 B5 / U2 B3 / U3 B1 / U4 B1 (all five family sections + learning panel + bell ringer + shared stylesheet present). Build clean: 150 pages.

**Addendum 19 (2026-07-17): FourThought + hook-rotation convention + the U5 parking file.**
- **FourThought** joins the registry: "Routine in depth" section (`#fourthought`, supplied-final) after Factstorming + table row (first taught U4 B9; U5 Position Paper planned). Placed: **U4 B9** end-of-Do assigned-task callout (bring to Block 10; submit via new `classroomLinks` key `u4-b9-fourthought`) + **U4 B10** Story line ("four quadrants become four sections"). Note: the FourThought template itself is Classroom-only — not yet written; add to the U4 materials build queue.
- **Bell-ringer hook-rotation convention** added to the conventions list in this file's session-handoff section (CLAUDE.md stays charter-only per its own header). **Tag-distribution audit (U0–U4, 50 bell ringers) — Matthew's retrofit-review data:**

| Tag | Count | Four-style mapping |
|---|---|---|
| Phenomenon hook | 13 | mixed |
| Data interpretation | 11 | Understanding |
| Vocabulary recall | 7 | Mastery |
| Prior-knowledge probe | 7 | Mastery |
| Retrieval (U3's tag) | 6 | Mastery |
| Prediction check | 6 | mixed |

Reading: Mastery ≈ 20, Understanding ≈ 11, mixed 19, **explicit Self-Expressive 0, explicit Interpersonal 0** — the skew the convention exists to correct. U5–U7 authoring (and any retrofit) should land ≥1 of each per unit.
- **`../Unit 5_ Hydrosphere/U5 Pass Planning Notes.md` created** (course folder, not src/): consolidates every U5-parked decision — structural pass pending (pilot trial unit, protect review bandwidth), NO Power-Note seeds (fade completes), Sketch-to-Stretch groundwater placement, the Associations stakeholder variant for Roundtable prep, Revision Trail + Division-of-Labour Plan both MEASURED here, Shape 2 bot-evaluation protocol still to build, hook-rotation requirement, and the skipped-tools decision log (K-W-L, Context Connections, Think of a Time).

**Addendum 18 (2026-07-17): Factstorming — third routine lands, with the AI-comparison signature.** The registry page gained its first "Routine in depth" mini-section (`#factstorming`, supplied-final wording — including the Brainstorming-sibling pointer to U3/U6) plus the table row after Sketch-to-Stretch (linked to the anchor; U1 B10 marked "informal first run" since the named routine is taught properly at U2 B2). **Placements** (new `.callout.factstorm`, CONCEPTS pastel + accent border): U2 B2 Do-top (four-agents harvest) · U3 B5 Do-top (earthquake/eruption roster before the jigsaw) · U1 B10 above the phase list as pre-defense warm-up (submission phase verified undisplaced) · **U2 B3 the signature three-round AI-comparison version** (room storms → class AI platform storms → three comparisons incl. "what was the AI actually FOR here?") — platform-neutral language throughout, consistent with the F1 rules. Grep-verified no block carries both a Sketch-first and a Factstorm callout. All four positions machine-verified in the built output.

**Addendum 17 (2026-07-17): Sketch-to-Stretch — the second pencil move lands.** New §6 on `foundations/notetaking.njk` (anchor `#sketch-to-stretch`, supplied-final wording; §§6–10 renumbered 7–11; single source line for both tools added at the page foot — Sparks 1982 + Thoughtful Education Press 2001). "Sketch vs. diagram" one-liner added to the U0 EAL page (standalone line, same pattern as Power Notes — the 15-term table stays 15). **Placements** (new `.callout.sketch-first` variant, STORY pastel + purple accent): U1 B2 Do-top (before the convention teaches the diagram; + one Story sentence "you'll draw twice today") · U2 B1 Do-top (weathering-vs-erosion) · U3 B1 Do-top (why plates move) · **U4 B1 draw-twice** (Sketch #1 at Do-top sealed in the journal; Sketch #2 appended to the Reflect prompt with the side-by-side move). **U5 deliberately untouched** — its groundwater placement ("draw where rain goes after it lands") lives only in the registry row as "planned · wired during the U5 pass." Registry: Sketch-to-Stretch row added after Power Notes, linked to its anchor. All five placements position-verified in the built output; unit-5 diff confirmed empty.

**Addendum 16 (2026-07-17): Power Notes layer + Course Routines registry (TWO NEW STUDENT-FACING SYSTEMS).**
- **Power Notes section** (supplied-final wording) inserted as §5 of `foundations/notetaking.njk` (anchor `#power-notes`; old §5–9 renumbered 6–10). The worked example (Mars reading, powers 1–4) renders as an indented `.power-example` block — browser-verified indents at 22/44/66px. "Power Notes" one-liner added to the U0 EAL page **after** the 15-term table (as a standalone line, deliberately NOT a 16th row — every EAL card site-wide says "15 terms"). ⚠ Two flags: (1) §9 ("we do not ask you to produce notes that follow any particular format") now sits in tension with §5's "this class uses one capture format" — supplied wording kept both places, Matthew to reconcile; (2) **the Notetaking & Notemaking docx in the course folder is now BEHIND the site page** — back-sync needed, same situation as the U2 Block Plans docx.
- **Seeded strips**: new `partials/power-seeds.njk` — a collapsible `<details>` strip (DO-pastel, one line collapsed) rendered from `powerSeeds` frontmatter, placed under the "Ways in" sub-line on 14 blocks (U0 B1–B3, U1 B1–B7, U2 B1–B4 with the deliberate partial fade) and under the Reading-time line on the four U1 readings. Blocks not listed have no strip (workshop/defense omissions deliberate; U3+ unseeded by design). **Convention note: the spec's 📝 emoji was dropped per the site-wide no-emoji rule.** Launch wiring: U0 B1's journal callout names Power Notes as the journal's second kind of writing (first set = orientation video); U0 B2's Story notes the pre-read scaffold follows the Power Notes shape [that sentence house-drafted]. Placement machine-verified on all 18 pages (an initial greedy-regex insertion put some strips in the wrong section — caught in browser QA, repaired, re-verified).
- **`/foundations/how-this-class-works/`** — the Course Routines registry: 14 routines × (what it is · first taught · where it runs · what you produce), names linked to home pages/anchors where they exist. Cards added to the Foundations index (Start here) and the U0 index resources grid; one routine line added to U0 B1's Story. All linked targets verified present in the build.

**Addendum 15 (2026-07-17): U4 structural pass — learning layer, standards, partner intros, scaffold, media guard.**

*A — Learning layer, with the content-match mapping (docx = U4 Block Plans, 10 sets; site = 12 blocks).* **Matched (docx set → site block, SC + bell ringer verbatim):** d1 Phenomenon launch → **B1** (site B1's LI is d1's composite) · d3 IPCC/SSP → **B5** · d5 Challenge cards → **B7** (⚠ partial: d5's SC cover the choose/lock move but not B7's LI clause about 2 sources + OPVL — Matthew may want a 4th SC) · d6 Mitigation-vs-adaptation → **B9** (its billboard bell ringer is already narrated in B9's Story prose — same activity, frontmatter is the official opener, body left per the U1 reconciliation rule) · d7 Brief drafting → **B10** · d8 Panel prep → **B11** · d9 Policy Panel → **B12**. **Orphaned docx sets (not forced, for Matthew):** d2 Greenhouse mechanism + GHGs (the site splits this content differently — B1 carries the launch LI under a greenhouse title, B2 is the energy-balance math; d2's SC fit neither LI) · d4 Climate Data Reference exploration (no site block is that day — AND the material "U4 Material — Brief Template + Climate Data Reference.docx" is referenced by zero cards; the two facts go together — candidate future block/card) · d10 Unit reflection (the site's 12-block arc ends at the panel; B12's LI absorbs a reflect clause). **Drafted (SC decomposed from LI + house-style bell ringers — FLAGGED, not from any docx): B2, B3, B4, B6, B8** — note this deviates from the prompt's "expect ~2 unmatched in B8–B12": the drafting/panel run matched cleanly; it's the science blocks the docx never covered (its arc is 10 blocks vs. the site's 12).

*B — Standards (v1, Matthew reviews).* Applied as supplied: B1/B2 [HS-ESS2-4] · B3 [HS-ESS2-6] · B4 [HS-ESS2-4, HS-ESS2-6] · B5/B6/B7 [HS-ESS3-5] · B8 [HS-ESS2-4] · B9 [HS-ESS3-6, HS-ETS1-3] · B10 [HS-ESS3-6, SEP-6] · B11/B12 [HS-ESS3-6, SEP-7]. AILit: B4 [Engage 5] · B5/B6 [Engage 3] · B10/B11 [Create 3, Manage 1]. **UbD cross-check:** the UbD's NGSS set = {HS-ESS2-2, HS-ESS2-4, HS-ESS2-6, HS-ESS3-5, HS-ESS3-6, HS-ETS1-3, SEP-2/4/5/6/7/8} — a superset of the assessment page's claimed set; the two extras are **HS-ESS2-2** (feedback loops — B8 would be its natural home if Matthew wants it tagged) and **SEP-5**; no contradictions with the applied mapping. Catalog extended with HS-ESS2-4 / HS-ESS2-6 / HS-ESS3-5 / HS-ESS3-6 (**PE texts from memory — verify against nextgenscience.org**); map-page U3 + U4 table rows now link to sections (all their codes are catalog-backed after the U3/U4 passes).

*C — Partner introductions.* Climate Modeler debuts in B1 (Story sentence + "Meet your new partner" card); Policy Aide in B5 (same treatment). **B12 did NOT reference the Defense Practice Partner in its body** (frontmatter only) — one Story line added offering last-rehearsal support [ADDITION, house-drafted].

*D — EAL.* Vocabulary-support cards (→ `/foundations/eal/u4/`) on B1, B2, B3, B6.

*E — Scaffold.* All 12 raw submit anchors → classroomLinks partial; keys `u4-b1`…`u4-b12` + `u4-brief` added (`u4-b4-footprint` kept; the parallel U3 session's `u3-*` keys preserved). **10 live-activity conversions:** B1 Interact (paired energy-balance diagrams) · B2 Watch (Stefan-Boltzmann board derivation) · B3 Interact (carbon-cycle diagram build) · B4 Interact (perturb your B3 model) · B5 Interact (whole-class OPVL on an AR6 SPM figure) · B6 Watch (live IPCC-figure walkthrough) · B7 Interact (Chennai projection figures, whole-class OPVL) · B8 Interact (ice-albedo board work) · B9 Interact (billboard sort) · B10 Interact (peer-feedback protocol). Materials named: B5 choice A now names the **Adaptation Challenge Cards** deck (printed + in Classroom); B10's Story marks the **Heat Mortality worked example** printed + in Classroom. **Revision Trail third rep added to B11's Show** ("Third run — U5 measures this; by now it should feel routine") [ADDITION — flag, mirrors U1/U2 B8].

*F — Media guard + the U4 build queue (18 placeholders remain of the original 28; none filled with unverified media — zero Dhaka/Heatscapes references placed).* Remaining, verbatim slots: **B1** Watch greenhouse-mechanism animation · **B1** Read greenhouse vocab handout · **B2** Read solar-constant/albedo lookup tables · **B3** Watch fast-vs-slow cycles animation · **B3** Read reservoir + flux quantification handout · **B4** Watch Keeling curve story · **B4** Read IPCC AR6 attribution excerpt · **B5** Watch IPCC structure + SSP primer · **B6** Read climate-model glossary · **B6** Interact curated unfamiliar-figure set · **B7** Watch why-regional-differs ← **"Three Degrees Warmer" Dhaka segment fills this when Matthew's verification watch clears (MEDIA_REVIEW: B7 primary; B4/B12 secondary)** · **B7** Read GCC Climate Action Plan excerpt · **B8** Watch tipping-points primer · **B9** Watch 3-city adaptation cases ← **"Urban Heatscapes E1" fills this when confirmed (MEDIA_REVIEW: B9 primary)** · **B9** Read adaptation-vs-mitigation glossary + GCC priorities · **B10** Watch Heat-Mortality live demo (left placeholder per the B7/B9/B10-untouched instruction; note: it's actually a live-demo candidate for `.live-activity` — MEDIA_REVIEW targets B7/B9, not B10 — convert on Matthew's nod) · **B11** Watch prior-cohort pitch (first-year ghost) · **B12** Watch prior-cohort replay (first-year ghost).

**Addendum 14 (2026-07-17): U3 structural pass — learning layer, standards, partners, EAL, scaffold (THE MOST AUTHORED PASS YET — four flag-lists below are the review queue).** All 12 U3 blocks now carry the full learning layer (LI/SC/bell ringer/standards/partners in frontmatter); both assessment pages carry Standards paragraphs; 4 raw submit anchors converted + 15 classroomLinks keys added (u3-b1…u3-b12, u3-b6-plan, u3-hazard-profile, u3-portfolio); catalog grew 15→23 entries. Build clean (149 files); all 12 blocks verified rendering bell ringer + panel + chips; "Manage 3" (uncataloged) confirmed rendering the graceful map-link fallback on B6.

- **⚠ FLAG-LIST 1 — drafted LIs (8) + ALL SC (36).** B1/B2/B3/B5 LIs migrated verbatim from their on-page choice-intros (bodies now echo `{{ learningIntention }}`). **Claude-drafted LIs: B4, B6, B7, B8, B9, B10, B11, B12** (B4 also lacked one — 8 drafted, not the expected 9; the UbD pacing table has activities but NO per-block LI statements). B4/B6/B9/B10 are completion-style per the U2 B6/B8 precedent. **All 36 SC (3 per block, including the four migrated-LI blocks) are Claude-drafted** — decomposition-only, completion-style fragments where the LI is.
- **⚠ FLAG-LIST 2 — bell ringers ×12, ALL Claude-drafted** (no U3 Block Plans docx exists). Tags: B1 phenomenon hook (epicenter-map lines) · B2 prediction (Tōhoku vs. San Andreas tsunami) · B3 retrieval (four boundary types) · B4 prediction (first-solo-sim score band) · B5 retrieval (Tōhoku three lines) · B6 prediction (hardest of three scenarios) · B7 data interpretation (82-vs-41 same-budget gap) · B8 retrieval (Sumatra-Andaman engineering failure) · B9 prediction (final score + single change) · B10 retrieval (five defense slides) · B11/B12 defense-day settlers. Priority read for Matthew's edit pass.
- **⚠ FLAG-LIST 3 — standards mapping v1 + catalog + MISMATCH.** UbD wins: primary HS-ESS2-1, HS-ESS3-1, HS-ETS1-3, **HS-ETS1-4** (not in the task's expected list); secondary HS-ESS1-5, HS-ETS1-1, HS-ETS1-2, **HS-ESS3-3** (also unexpected); SEPs 2/5/6/7. **HS-ESS2-3 (expected by the task) is NOT claimed by the UbD → not tagged anywhere, its supplied catalog entry NOT added.** HS-ETS1-1 IS claimed → added. 8 catalog additions (HS-ESS1-5, HS-ETS1-1/2/3/4, HS-ESS3-3, SEP-2, SEP-5) — **PE texts from memory/as-supplied; verify against nextgenscience.org.** Per-block v1 mapping: B1 ESS2-1+ESS1-5 · B2 ESS2-1+ESS3-1 · B3 ESS3-1+ETS1-1 · B4 ETS1-4+SEP-5 · B5 ESS3-1+SEP-6 · B6 ETS1-2+ETS1-4+AILit "Manage 3" · B7 ETS1-2+ETS1-4 · B8 SEP-6+ESS3-1 · B9 ETS1-3+ETS1-4 · B10 ETS1-3+SEP-7 · B11 SEP-7+ETS1-3 · B12 SEP-7. Assessment paragraphs: Hazard Profile = ESS2-1+ESS3-1 primary / ESS1-5 secondary / SEP-2+6; Portfolio = ETS1-3+ETS1-4 primary / ETS1-1+ETS1-2+ESS3-3 secondary / SEP-2+5+6+7. "Manage 3" is not yet in the catalog — add an entry or it stays a plain map-link chip.
- **⚠ FLAG-LIST 4 — decisions + context + build queue.** (a) **B7/B8 "introduced" context:** B7 introduces the Comparative Reflection *template*, B8 the Final Defense *format* — templates, not partners; no action taken. (b) **Live-activity conversions ×3:** B1 Do choice A (printed world-map paired plotting), B3 Do choice A (physical tech-card sort), B5 Concepts Interact (jigsaw protocol walkthrough). (c) **U3 build queue — 7 placeholders remain:** B1 Watch (interior video) · B1 Interact (cross-section interactive) · B1 choice B (digital plotting file) · B3 Watch (volcanism video) · B3 Interact (tech-card interactive) · B3 choice B (drag-and-drop) · B5 Watch (case-study-reading video). (d) **Yokohama worked-example docx exists in `../Unit 3_ Assessment Support/` but is referenced NOWHERE on the site** — Matthew decides placement. B6/B7 scaffold references now name the U3 Student Scaffolds packet. (e) **[DECISION — override by moving it] Manage 3 rehearsal lives in B6:** Story sentence + "Division-of-Labour Plan (with Iteration #1)" submission callout (id `u3-b6-plan`) added to B6's new Show section; Matthew builds the plan template next so it exists in Classroom before anyone clicks. (f) Partners: Engineering Coach added to B3/B6/B7/B9/B10 + intro (Story sentence + Meet-your-new-partner card) in B3; Plate Tectonics Tutor extended to B1/B4/B5/B8 + intro in B1; B2's "Source Evaluator" label normalized to "The Source Evaluator"; both partner pages checked — already on the dual-launch, no-system-prompt pattern, nothing to extract. (g) EAL "Vocabulary support" cards → `/foundations/eal/u3/` on B1/B2/B3/B5.

**Addendum 13 (2026-07-17): The standards catalog + tap-to-expand chips + map-page deep sections (NEW SITE FEATURE).**
- **`src/_data/standardsCatalog.json` (v1 — ⚠ PE texts await Matthew's verification against nextgenscience.org):** 15 entries (7 NGSS PEs verbatim-as-supplied, 4 SEPs, 4 AILit paraphrases) each with `type / official / plain / assessedAt / onTrack / help[]`. Classroom-only helps (Light-Curve Decode, Pallikaranai example, Feedback Loops handout) carry `url: null` and render unlinked.
- **Chips are now tap-to-expand** (`.eleventy.js` gained a `standardsBlocks` collection + `standardsTrail`/`baseStandardId` filters; macros in `layouts/block-page.njk`): tap → in-place panel with plain (bold) → official (quoted, muted, "In brief:" prefix on AILit) → **"Where this runs:" auto-generated from frontmatter** (every tagged block, course order, current page marked "← you are here") → Assessed → On track → help links. One panel at a time, tap-again/Esc closes, button semantics + aria-expanded — all browser-verified on U1 B7 (HS-ESS2-2's trail = U1 B2·B3·B7, matching a frontmatter grep exactly; the trail regenerates from frontmatter at build). `HS-ESS1-2 (prev.)` normalizes to its catalog entry (suffix stripped for lookup, shown on the chip). Catalog-missing ids fall back to a plain chip linking the map page.
- **`/foundations/standards-map/` deep sections:** per-standard anchored sections (same catalog fields + the appearance trail), unit-table codes now link to their sections (catalog-backed codes only — U3–U7 codes and secondary codes without entries stay plain text), NGSS Lead States 2013 attribution + AILit framework citation once at the page foot.

**Addendum 12 (2026-07-17): U2 SC gap closed + bell-ringer reconciliation — the Addendum 8/9/11 flags are all resolved.**
- **U2 SC filled (supplied-final wording, drafted from each block's LI — NOT from the Block Plans docx, which remains the stale arc):** B1, B3–B8 each got three SC; with B2+B9 (transcribed earlier) all nine U2 blocks now have full checklists. The Addendum 8 "pending Matthew's call" is closed via this route. Block-8 caveat check: its LI's closing requirement IS the peer-feedback note, so SC #2 matches as supplied — no adjustment needed (nuance: LI says one suggestion *per strand*, SC says "at least one strand"; supplied wording kept).
- **U0 B1 SC recomposed** (supplied-final): the three-item composite covering both of the block's jobs (course launch: four threads · first OPVL: the four letters · journal setup + one expectation) replaces the docx trio — closes the Addendum 11 emphasis note.
- **U0 B7 bell ringer**: the "(Migrated from the original Block 5…)" planning note trimmed from the rendered frontmatter; `bellringers-extracted-u0-u2.json` deliberately unchanged as the archival record.
- **U2 B3/B4 bell ringers REPLACED — these two are NOT from the Block Plans docx** (the docx versions belonged to the old arc's rock-layers blocks): B3 is now the Cooum two-headlines phenomenon hook, B4 the Marina/1881-harbour prediction check (Claude-drafted, Matthew-approved wording; update the docx if it ever gets re-synced to the site arc).
- **U1 bell-ringer duplications reconciled**: B1's ringer now links the Four Planets gallery ("that page IS this bell ringer"; Interact card + Do step untouched — they run the full activity); B5's ringer names the printed Light-Curve Decode handout as itself; **B10's redundant "Bell ringer — two JWST spectra" Concepts card removed**, its two NASA spectrum links folded into the ringer text (the Do choice 1 reference to "the JWST spectrum prompt on screen" still reads correctly). U0 B5 ruled NOT a duplicate (ringer = solo first-look at two templates; warm-up = paired S/V marking of the printed entry) — resolved, nothing changed.

**Addendum 11 (2026-07-17): The Learning Panel + sticky reference bar (NEW SITE FEATURE) — LI/SC move to frontmatter, U0–U2.**

*Data migration (single source of truth).* All 26 U0–U2 block pages now carry `learningIntention: "…"` and `successCriteria: […]` in frontmatter (script-migrated, text verbatim). Sources: U1/U2 pages' own choice-intro markup; **U0's SC extracted from the U0 Block Plans docx** (all 7 blocks present, green band, verbatim minus the checkbox glyph — no gaps to flag; note U0 B1's docx SC lean "course launch / 4 threads / scholar expectations" while the site B1 LI is OPVL-focused — same class day, different emphasis, review if wanted). **U2 B1 + B3–B8 have empty `successCriteria` arrays** — that's the Addendum 8 docx-arc gap, still pending Matthew's decision; the panel skips the checklist on those pages. The Do section's choice-intro is now one data-driven line ("Learning Intention: {{ learningIntention }}"); all hardcoded LI text and `ul.success-criteria` lists removed (SC render in the panel only).

*The Learning Panel* (`layouts/block-page.njk`, between bell ringer and the AI callout/Story): "Today we are learning" tag + the LI large; "I can — tick as you go (for you, not for marks)" checklist — real accessible checkboxes, state in localStorage keyed `sc:<path>` + index, small reset button; standards chips at the foot (NGSS pills accent-light, AILit pills low-saturation orange) + "full course map →". **The chips supersede Addendum 9's standards footer, which is removed.**

*The sticky reference bar*: when the panel scrolls out of view, a slim fixed bar appears below the (sticky) top nav — LI ellipsis-truncated + live "n/m ✓" counter + chevron dropdown containing the same checklist (same stored state, both sets synced). IntersectionObserver-driven, JS inline in the layout (~60 lines), no transitions (trivially reduced-motion-safe), narrow screens show "Today's target ▾" + counter only. Browser-verified: ticks persist across reload, reset clears, counter matches panel state, bar hides when the panel is in view.

*Consistency sweep*: the five SC self-rating Reflect prompts (U0 B6, U1 B2/B4/B7, U2 B2) now end their rating sentence with "— check your ticks at the top of the page." No other prompt wording touched (U1 B9's reflect is partner-review, not SC-rating — left alone).

**Addendum 10 (2026-07-17): Pallikaranai 1988/2018 image lands in the U2 B1 bell ringer.** The bell-ringer box gained optional `image`/`imageAlt`/`imageCredit` frontmatter fields (rendered as a compact `content-figure` between text and journal line, max-width 640px). First use: Raj Bhagat Palanichamy's Google Earth Timelapse comparison of Pallikaranai Marsh (1988 vs. 2018), supplied by Matthew, downscaled to `src/assets/img/u2/u2-pallikaranai-1988-2018.jpg` with creator + Google Earth/Landsat attribution in the caption (details + the "1965 aerial photo" text-mismatch flag in `MEDIA_REVIEW.md`).

**Addendum 9 (2026-07-17): Bell ringers + standards layer, U0–U2 (TWO NEW SITE FEATURES) + the Standards Map page.**

*Feature 1 — bell ringers.* `layouts/block-page.njk` now renders a compact `bellRinger` frontmatter box (`{tag, minutes, text}`) as the first content element, above the AI callout and Story — DO-pastel tint, uppercase "Bell ringer — start here (while attendance happens)" head, muted tag·minutes meta, fixed closing line "Answer in your Reflection Journal — dated." CSS in `block-page.css`. All 26 U0–U2 blocks populated from `../bellringers-extracted-u0-u2.json` in block order, **text verbatim** (machine-verified: all 26 rendered texts match the JSON exactly; only `<br>` joins + bold "Task:" added). **Duplication notes for Matthew (rule c — nothing deleted):** U1 B1's bell ringer (four unlabeled planets) IS the Four Planets No Labels gallery activity already in B1's Interact card + Do step 1 · U1 B5's (30-day light curve, three dips) is the same object as choice A's printed Light-Curve Decode handout · U1 B10's (JWST spectrum) duplicates the existing "Watch (bell ringer)" spectrum card (the known case) · U0 B5's (two AI Doc templates side-by-side) is a near-duplicate of B5's new Interact S/V mark-up warm-up. U0 B1's poll was checked — different activity, no conflict. **Also flagged:** U0 B7's text ends "(Migrated from the original Block 5 — fits the defense day directly.)" — a planning note kept verbatim per instruction; trim candidate. U2 B3/B4 bell ringers carry the Addendum 8 docx-arc looseness (rock-layer cross-section under Rivers; "from last block…rock layers" under Coasts) — kept verbatim; review alongside the SC decision.

*Feature 2 — standards layer (MAPPING IS v1 — Matthew reviews against the UbD docs).* Block pages render a muted one-line `standards` footer ("This block builds — NGSS: … | AI Literacy (OECD AILit): … · full course map") linking the new **`/foundations/standards-map/`** page (NGSS-by-unit + AILit-by-unit tables, both frameworks cited, no pilot/platform/research mention — curriculum only). All 26 U0–U2 blocks tagged per the supplied v1 mapping; empty halves render nothing (e.g., U1 B9/B10 show AILit only). **U3's map row was pulled from the U3 UbD docx** (primary HS-ESS2-1, HS-ESS3-1, HS-ETS1-3, HS-ETS1-4; secondary HS-ESS1-5, HS-ETS1-1/2, HS-ESS3-3) because — contrary to the instruction's assumption — U3's assessment pages carry no Standards row at all (open cleanup: add one, U4/U5/U6 all have it). U7 marked "in development." Standards Map card added to the Foundations index (Core frameworks) and the Reference index.

**Addendum 8 (2026-07-17): U2 structural pass (audit pass 1) — done, with one big finding and two decisions applied for Matthew's review.**

*⚠ THE FINDING — SC transcription mostly blocked: the Block Plans docx is a different U2 arc.* `../Unit 2_ Surface Processes/U2 Block Plans — LI + SC + Bell Ringers + Reflections.docx` (May 23) describes a 9-block arc (phenomenon launch → W/E/D trio → stratigraphy → watershed/monsoon → location cards → biography drafting → Field Geologist work → share-out prep → share-out) that does NOT match the site's built arc (weathering → erosion → rivers → coasts → Chennai+assigned → photo/map work day → worked example+OPVL → drafting+peer feedback → submitted+share-out). Same stale-docx situation as U0's block plans (see the 5→7 sync entry below). The site borrowed the docx's bell-ringer/reflection *styles* per block number (B1's reflect is docx-B1's verbatim), but the SC content diverges block-by-block. Per the "do not invent criteria" instruction, SC were added ONLY where faithful: **B2** (transcribed from its own Reflect's inline enumeration — the four-agents triplet; this also closes the Reflect's "rate yourself on each SC" reference) and **B9** (docx B9 matches the site B9 LI clause-for-clause; "biography"→"Landscape Reading" is the only edit). **B1, B3–B8 have NO SC lists — pending Matthew's call:** either update the docx to the site arc, or authorize U1-style derivation from LI clause structure + Reflect prompts (the U1 precedent in this file). B4/B8's "self-assessment vs. SC"-style reflects don't enumerate SC, so they couldn't be lifted the way B2's was.

*The two audit decisions applied (override on review if wrong):* (1) assessment AI-Doc section's "K/U cap at 3-4" → **"scores 1-2 Limited (the work isn't there to evaluate)"** (now consistent with the warn callout + B8; U0/U1 precedent); (2) propose-your-own-location deadline standardized to **"by Block 5"** (B5 Path D's "before Block 6" fixed; assessment already said Block 5; B5's Reflect "before Block 6's location lock" left alone — the lock is a B6 event, consistent).

*Everything else shipped:* Field Geologist finally introduced (B1 Story paragraph + "Meet your new partner" entry-card); Defense Practice Partner added to the unit index's partner cards; EAL Vocabulary-support cards on B1–B4 (→ `/foundations/eal/u2/`); live-activity conversions B6 Interact (peer-check projection) + B7 Watch (30-min live demo, "Recorded for replay" kept); **all nine U2 submit anchors converted from raw `href="#"` to the classroomLinks partial** — keys `u2-b1`…`u2-b9` + `u2-landscape` added to `classroomLinks.json` (empty, fill in August); B6 Path A names the Biography Template + Annotation Guide (printed + in Classroom); B7 Story notes the Pallikaranai doc is printed + in Classroom with a site version coming; **Revision Trail wired** — first run announced in U1 B8's Show ("feedback, not a grade"), second run in U2 B8's Show ("by Unit 5 this is habit"); template is Classroom-only by design.

**Addendum 7 (2026-07-15): U4 B4 gets the AI-footprint physics + the U0 AP-article callback lands.** The Engage-5 seed planted in U0 B1 (see the AP entry in `MEDIA_REVIEW.md`) pays off in U4 B4 (Human Acceleration + Warming Signal), all wording supplied-final: (1) Story paragraph connecting the week-one AP/UNU OPVL to one-way-flux physics ("448 TWh… low-carbon electricity is not automatically low-water or low-land"); (2) fourth Concepts card "Read — the numbers from week one" linking `/units/unit-0/unu-report-key-points/` (grid now exactly 4 cards — at the limit, not over); (3) second Show submission-callout **"The Footprint Decision" (assigned B4, due B5)** — one-page estimation task, printed + Classroom, wired through the submit-link partial with new `classroomLinks.json` key `u4-b4-footprint` (empty → renders the August fallback; fill in August with the rest); (4) Reflect gained the will-this-change-anything line ("'No' with a reason is a legitimate answer"); (5) U4 B9 Story: data centers added to the Chennai adaptation picture (cooling draws on the shared stressed water system) at the end of the GCC-levers paragraph — the natural spot, since B9's Story had no other demand-side passage. Note: the B4 exit-ticket callout still uses the old hardcoded `href="#"` submit link — only the new Footprint callout uses the partial; converting U4's other submit links to the partial remains an open cleanup.

**Addendum 6 (2026-07-15): U0 seven-task pass — live-activity tag (NEW SITE COMPONENT) + B1 journal setup + five smaller fills.** (1) **`.live-activity`** added to `block-page.css`: solid 2px accent border, accent-light background, white-on-accent "Live in class" tag — for cards describing live class activities that were mislabeled "Placeholder." Converted five cards (B2 Interact consensus+vocab-check; B3 Watch live-OPVL-demo + Interact side-by-side; B4 Watch; B5 Watch), dropping completed-description "TBD:" prefixes. **Use `.live-activity` for future in-class-activity cards; `.placeholder` now strictly means "asset missing."** Still placeholder on purpose: B1 orientation video + poll + social-post choice, B2's Watch model-OPVL card (not on the conversion list — flagged as a candidate), B6/B7 recording-dependent cards. (2) EAL "Vocabulary support" cards (→ `/foundations/eal/u0/`) added to B1 + B3, matching the U1 pattern. (3) B2 Read card's Classroom line renamed the scaffold plainly ("a guided walk through the paper — use it" + "If the paper feels hard, that's expected"). (4) B3 Story gained the transcript-transparency paragraph ("AI use is visible by design. Work as if your process will be read, because it will be."). (5) B1 Do section gained the "Set up your Reflection Journal (10 min, today)" callout after the choice board/energy chart. (6) B5 Reflect gained the Manage-1 seed line ("name one step of your dossier where you chose NOT to use AI"). (7) B4 + B5 Interact warm-ups made real as plain cards (B4: AP-excerpt-vs-UNU-page pair OPVL sprint; B5: mark-each-field S/V on a printed sample AI Doc entry — handout is `U0-B5 Sample AI Doc Entry — Mark It Up.docx` in the course folder, teacher key inside, content deliberately NOT on the site). Browser-verified: live-activity renders distinctly from placeholder; journal callout + EAL cards render; no "TBD:" left in B2–B5.

**Addendum 5 (2026-07-15): Concepts header stops counting — "Ways in" site-wide.** Card counts vary by block, so the header no longer counts them. 60 h2s across all unit block pages (U0–U6) renamed: 53× "Three ways in" + 6× "Two ways in" → "Ways in"; U3 B2's variant → "Ways in — pick the one that works for you". 38 Concepts sub-lines de-counted ("Three entry points…" → "Entry points…", each sub-line's remaining per-block text preserved exactly). Also updated the matching site-structure description in `foundations/how-to-use-this-site.njk` ("Concepts. Ways in — watch, read, interact."). U5 B3's aquifer paragraph ("recharged only through specific entry points") deliberately untouched — different meaning. Grep-verified: no numbered "ways in" and no "Three/Two entry points" anywhere in src/ or the built site. **Convention going forward (incl. U7): new block pages use `<h2>Ways in</h2>` and count-free sub-lines.**

**Addendum 4 (2026-07-15): U0 student-read voice pass (Part A) applied to blocks 1–7.** All B1–B7 rewrites from `../Unit 0_ Foundations/U0 Student-Read Pass — Findings + Rewrites (2026-07-06).md` applied verbatim (20 replacements: B2 got the heavy 7-item rewrite; B1/B3–B7 the light ones — "fail fast," "hand-wave," "operationalizes," "converge on the same artifact," "goes through the same gate," "reviewed asynchronously," "Conferencing with," "built to detect" all gone from U0), plus **F2**: B1's Story now names the two course questions as two levels — the year's (*How do you live well on a changing Earth?*) and this unit's (*How do scientists know what they know — and how should we know what we know?*), one sentence each; OPVL paragraph kept. Internal links preserved inside rewritten passages (B2's Tomorrow→B3, Unit 1→U1 B1). **NOT done (deliberate):** the F1 platform-language fixes (Gemini/Claude references in B3/B5 Do boards + assessment Step 2) — those are the findings doc's PART B, blocked on the Flint "Research Assistant" activity existing; the doc has the final Part B prompt ready. Two out-of-scope "built to detect" instances remain (`unit-3/assessment-engineering-portfolio.njk:78`, `student-hub/ai-documentation-template.njk:55`) — candidates for the same voice treatment when those pages get a pass. Grep-verified clean across `src/units/unit-0/`; build clean.

**Addendum 3 (2026-07-15): U0 instructional graphics + `.content-figure` — SITE CONVENTION for content images.** Five SVGs (from `../Unit 0_ Foundations/site-images/`, SVGs only — the sibling PNGs stay out of the repo) copied to `src/assets/img/u0/` and placed at 11 spots with `<figure class="content-figure">` + final alt text: **u0-opvl-quadrant** (the signature graphic — opvl-framework top w/ caption, U0 B1 Do between choice-intro and board, exemplar-source-dossier after the how-to-read callout), **u0-energy-chart** (U0 B1 Do after the choice board + unu-report-key-points between the two lists, both captioned "check every part against the source"), **u0-disequilibrium** (U0 B2 Story after the Lovelock intro w/ caption; U1 B5 Story end, uncaptioned — the Thompson callback), **u0-dossier-pipeline** (assessment-source-dossier after "Why you're doing this" + U0 B4 Do top, both captioned "find where you are today"), **u0-five-moves** (defending-your-work at the `#five-moves` anchor above the text version; U0 B6 Story w/ caption). New shared CSS in styles.css: `.content-figure` (max-width 720px, centered, small muted figcaption) — **use this class for any future content image on any page type**; the older `.prose figure` rules still add the border on prose pages. Verified at 375px (figures scale, no horizontal scroll, placeholder cards untouched — B1's choice-3 placeholder intact).

**Addendum 2 (2026-07-07): lesson-return links — SITE CONVENTION for supporting pages.** Supporting pages (readings, exemplars, gallery, report excerpts) were one-way doors out of the lesson. Now any page can declare its lesson home(s) in frontmatter — `returnTo: [{ url, label }, ...]` — and `layouts/base.njk` renders a slim "← Back to …" line above the content and a "Done here? Back to the lesson:" chip box below it. CSS: `.lesson-return` / `.lesson-return-bottom` in styles.css. Applied to all 8 current supporting pages: unu-report-key-points (→U0 B1), the four U1 readings (→ their blocks; how-far-is-far → B1+B4), both exemplars (→ their blocks + assessment), planet-gallery (→U1 B1, frontmatter-only — body untouched). **Give every future supporting page a `returnTo`.**

**Addendum (2026-07-07, later):** **UNU report key-points page shipped** — `units/unit-0/unu-report-key-points.njk` ("The UN Report Behind the Headline"): supplied-final selected key points from the UNU-INWEH report behind the U0 B1 AP launch article, with the report's own AI-image disclosure highlighted in a callout (sets up Block 3), three bring-to-class OPVL questions, full citation + free-PDF link, reproduced under the report's educational redistribution terms (verified PDF p. 4). Wired: B1 Do choice 2 (was the "textbook page" placeholder — now the real primary-source card; choices 1 and 3 untouched, choice 3 still awaiting Matthew's social-post selection); Resources Library entry `#unu-inweh-environmental-cost-of-ai` (section 1, full OPVL block — 98 entries now); MEDIA_REVIEW note under the AP entry.

Repo state: **clean, fully pushed and deployed.** `git status` shows only an untracked `.deltest` (ignore/harmless). `main` and `origin/main` are in sync (0/0 ahead-behind). Live site is current with `main` at every point below — each commit was pushed and spot-checked live on Vercel (`https://hs-earth-env-site.vercel.app`) before moving to the next task.

**What shipped since the 2026-06-11 entry (still below, kept for history), newest first:**

1. **U0 B1 AP article placement** (2026-07-07) — the Do board's choice 1 ("A news article on a contested topic") is real: Seth Borenstein's AP News piece on AI/data-center environmental footprint (June 2026, verified 2026-07-06 against the saved PDF — see the new Confirmed entry in `MEDIA_REVIEW.md` for figures, OPVL teaching veins, and cautions). Placeholder markup removed; article title links out (`rel="noopener"`); **link-only by design — never host the AP text/PDF (copyright); the printed ~400-word excerpt is a classroom handout.** Choices 2–3 (textbook page, social media post) remain placeholders on purpose. Source handoff: `../Unit 0_ Foundations/U0 B1 — AP Article Handoff.md`.
2. **Units page cleanup** (`226b73a`, `c3b2d40`) — removed the developer-facing "Build status" callout and matching leftover language from Unit 1's card; renamed the "Current Unit" nav item (top nav, footer, home card, 404 card, How-to-use-this-site page) to **"Course Units"** since it links to `/units/` which lists all eight units, not just the current one. Reason: this page is shared with students/parents/teachers and shouldn't carry internal build metadata or a misleading label.
3. **Platform accuracy + system-prompt removal** (`b3663da`) — `foundations/for-parents.njk`'s AI paragraph now describes the real model (one school-approved platform per section: 2× Flint, 1× BoodleBox; named partners are characters inside that single platform). Seven partner pages (climate-modeler, policy-aide, stakeholder-voice, the-hydrologist, urban-planner, equity-resilience-partner, field-geologist) had their internal "System prompt (copy-paste-ready)" sections **removed from the site** and **extracted verbatim to `../partner-system-prompts-extracted.md`** (course folder, NOT in src/ — teacher-side only, source of truth until merged into spec docx files). Pages restructured to match the U1 partner-page pattern (see `ai-partners/planet-hunter.njk` as reference: intro → dual launch buttons → How to use this partner → Opening message → Example exchange table → Watch out for → documentation blockquote). The Resources Library (`reference/library.njk`) is the ONE place still allowed to name NotebookLM/Gemini Gems/"System prompt" — it's a reviewed OPVL-tagged catalog, not a platform claim; it has one clarifying sentence pointing students back to their section's actual platform.
4. **EAL tap-to-define key terms** (`c67ef4e`) — new site-wide component: bolded key terms on the U1 readings are tappable, opening an in-place panel (definition + sentence stem + link to the exact term in the 5-language vocabulary reference) instead of sending the reader away. Data lives in `src/_data/ealTerms.js`; partial is `partials/key-terms.njk`; 113 anchor ids were added across `foundations/eal/vocabulary.njk` (all units) to support the deep-linking. **This is now the site convention for vocabulary — apply the same pattern when other units/pages get key terms.**
5. **U1 Readings + Resources Library** (`949415f`) — four full reading pages (`reading-how-far-is-far`, `reading-four-spheres`, `reading-mars-lost-air`, `reading-watching-shadows`) giving the Watch/Read choice real content parity in U1 Blocks 1–5, plus `reference/library.njk`, a 97-entry OPVL-tagged curated source/tool library converted from the docx `Resources Library (Earth & Env, with OPVL tags).docx`. Cross-linked from the readings' Sources sections.
6. **U0/U1 exemplar pages + U0 defense kit** (`aefe935`, `f9eb4ee`, `fa82b69`) — `units/unit-0/exemplar-source-dossier.njk` (annotated worked example) and `units/unit-1/exemplar-goldilocks.njk` (Goldilocks Report exemplar), plus the 5-move answer pattern + strong/weak pair added to `foundations/defending-your-work.njk` from the U0 defense kit docx.

**Open loose ends for the next session:**
- **U7 (Energy & Sustainability)** is still not built — no folder yet, landing card says "Coming soon." This is the next big build when picked back up (see "Next" line further down for the sourced docx set).
- **`partner-system-prompts-extracted.md`** (course folder, sibling to `hs-earth-env-site/`) holds the 7 extracted system prompts — these still need to be merged into the permanent partner spec docx files at some point; right now they only live in that one extraction file + Matthew's memory of the original docs.
- Four **U1 Watch-card slots (Blocks 6–9)** are still pending teacher-recorded video (placeholders remain, on purpose).
- The **U0 defense model-exchange video** (script lives in the defense kit docx) hasn't been filmed/linked yet — B6/B7 Watch cards are waiting on that recording.
- If asked to touch AI-partner pages again, use the **planet-hunter.njk / systems-diagrammer.njk pattern** (dual launch buttons via `partials/partner-launch.njk`, no system prompts on the page, no emojis — site convention).
- **Site conventions established this era, apply going forward:** no emojis anywhere (typographic labels only — see the de-emoji BUILD_PROGRESS entry below for the full rationale); one AI platform per class section (Flint ×2, BoodleBox ×1) — never describe multiple named AI *products* as available to a single class; EAL key-terms component for any new key vocabulary; dual Flint/BoodleBox launch buttons on any new/edited partner page. **Bell-ringer authoring convention (added 2026-07):** rotate hook styles across a unit's bell ringers using the four-style taxonomy — Mastery (recall what you know), Understanding (examine data, extract principles), Self-Expressive (metaphor, "what if"), Interpersonal (feelings, lived experience). Existing tags map roughly: Retrieval→Mastery, Data interpretation→Understanding, Phenomenon hook/Prediction check→mixed. The current set skews Mastery/Understanding; when drafting bell ringers for U5–U7 (or revising earlier ones), include at least one Self-Expressive and one Interpersonal hook per unit. Source: Thoughtful Education Press (2001), Hooks & Bridges.

---

## TL;DR — pick up here (previous entry, 2026-06-11)

**SITE CONVENTION (2026-06-11): no emojis anywhere in student-facing pages.** The site uses typographic labels instead — uppercase small-caps kickers (section tags, submission/AI labels), left-border callouts whose titles carry meaning in words, entry cards led by their bold title. Emojis read as AI-generated and screen readers announce them ("pushpin", "warning sign"). Do NOT reintroduce them in new blocks/units. Typographic symbols are fine: → ← ✕ · ≠ − ×. Exception (tracked follow-up): the three simulator apps under `src/assets/simulators/` still use in-game emoji icons — they're standalone artifacts synced from the simulator projects; de-emoji them at the source project if desired.

**Platform accuracy + system prompts off student pages (2026-06-13)** — Two fixes.
1. `foundations/for-parents.njk`: the AI paragraph now states the one-platform-per-section model (two sections Flint, one BoodleBox; named partners are characters inside the single platform; teacher visibility; deliberate anti-tool-sprawl choice). "Not banned / not optional" framing kept verbatim. No pilot mention (consent materials own that).
2. Seven partner pages (climate-modeler, policy-aide, stakeholder-voice, the-hydrologist, urban-planner, equity-resilience-partner, field-geologist): **system prompts extracted verbatim to `../partner-system-prompts-extracted.md` (teacher-side source of truth until merged into the spec docx files), then removed from the pages**, along with teacher setup text. Pages restructured to the U1 partner pattern (intro · launch buttons · how-to-use + 2 starter prompts · opening message · exchange table · watch out for · documentation blockquote). Stakeholder Voice keeps a one-line section-scaffold note (build-your-own / pre-built / paper pack) + Boodle Build doc pointer.
**Grep status:** "copy-paste-ready" zero; "Gemini Gem"/"NotebookLM" zero outside `reference/library.njk` (Matthew's ruling: library catalog entries stay verbatim — reference shelf, not platform claim — with one clarifying sentence added to the AI-tools section intro about the section-assigned platform). "System prompt" also survives only inside the library's Claude Projects catalog entry (same exempt-verbatim territory, extended by the same ruling). MEDIA_REVIEW.md / BUILD_PROGRESS.md verified not published to _site.

**EAL tap-to-define key terms (2026-06-11) — SITE CONVENTION for key vocabulary going forward.** Tapping a key term opens an in-place panel: plain-English definition + "Try it:" sentence stem + "In your language →" (exact-anchor into the 5-language vocabulary reference) + "Full word list →". No JS → the term is a plain link to the unit's EAL pre-teach page. Pieces: `src/_data/ealTerms.js` (15 U1 list terms verbatim from the EAL table + 9 reading-defined terms — geosphere, hydrosphere, biosphere, positive/negative feedback, solar wind, depth, timing, transmission spectroscopy); `partials/key-terms.njk` (data blob + delegated handler; include once per page); `.key-term` / `.key-term-panel` CSS in styles.css; **113 per-term anchor ids added to `foundations/eal/vocabulary.njk` (all units — usable from anywhere)**. First surface: the four U1 reading pages (15 term instances). To adopt on any page: mark terms `<a class="key-term" href="/foundations/eal/uN/" data-term="slug" aria-expanded="false">`, add the term to ealTerms.js if new, include the partial. Block pages + other units = later pass.

**U1 readings + Resources Library (2026-06-11)** — five new pages.
- **Four U1 readings** (verbatim from `Unit 1_ Earth and Universe/U1 Readings — Four On-Site Explainers (draft).md`): `reading-how-far-is-far` (B1+B4 · Known Universe), `reading-four-spheres` (B2 · Bozeman), `reading-mars-lost-air` (B3 · Goddard pair), `reading-watching-shadows` (B5 · What Is an Exoplanet, with the `u1-lightcurve.png` figure — the B5 decode teaser). First bolded instance of each EAL term links `/foundations/eal/u1/`; "Where this shows up" = callout; Sources keep claim→source pairings + bracketed type tags (`.source-type`); NASA Exoplanet Archive citations cross-link `/reference/library/#nasa-exoplanet-archive`; every Sources section ends with the library link.
- **Wiring:** "Prefer text?" muted line inside each of the five Watch cards (video-card partial gained optional `preferText`/`preferHref`). **Video-card structural fix:** the card is now a `div` (was an `<a>` — inner links would have been invalid nested anchors); the thumbnail is the no-JS YouTube link; the lightbox handler ignores inner links so prefer-text navigates while thumb/card clicks still open the lightbox (render-tested both paths). "Readings" card added to U1 landing resources.
- **Resources Library** (`/reference/library/`, from `Resources Library (Earth & Env, with OPVL tags).docx`): **97 entries**, all with 4-field OPVL blocks (`dl.opvl`), generated by parser with per-entry anchor ids + section anchors (#data-sources #simulators #reading-journalism #ai-tools #indian-sources #student-tools #per-unit #u0-sources…#u7-sources). No suspect/malformed URLs found. Added as 4th card on the Reference index. Docx nit for Matthew: its intro says cross-cutting = "Sections 1-5" but the doc contains six (6. Student Tools), and "Sections 7-14" are the U0–U7 lists — the page preserves the intro verbatim.

**U0 Defense kit — pattern + pair on the site (2026-06-11)** — from `Unit 0_ Foundations/U0 Defense — Model Exchange Script + Recording Kit.docx`, ONLY the 5-move answer pattern and the Part-3 strong/weak pair went up as text, on `foundations/defending-your-work.njk` as new sections **6 (#five-moves)** and **7 (#strong-vs-weak)** (later sections renumbered 8–11). **The full script (pitch + Q&A dialogue) is deliberately NOT on the site** — it's a performance document; the recording is the student-facing artifact. When the recording exists: B6 + B7 Watch cards get the link (see the docx's Part 4 for the workflow). Links added: U0 B6 Interact placeholder → #five-moves; U1 B9 Solo-prep → #strong-vs-weak.

**U1 Goldilocks Lock-Point Exemplars page (2026-06-11)** — new `src/units/unit-1/exemplar-goldilocks.njk` verbatim from the reviewed docx (`Unit 1_ Earth and Universe/U1 Goldilocks Report — Lock-Point Exemplars.docx`). Four worked examples matched to the rolling-summative lock points: five-field criterion (#criterion, B7/C1), mechanism-not-symptom on Venus (#mechanism, B8/C2), honest UNKNOWN on Kepler-22 b (#unknown, B9/C4), non-obvious synthesis (#synthesis, B9/C5) + the exemplar's own AI Doc (#ai-doc). **Teacher key (planted-flaw answer) excluded from the entire repo; do not hint at it; Exemplar 1 field 4 is verbatim-protected.** Reused `.callout.exemplar-note` / `.warn` (no new CSS). The unfilled "One thing the AI got wrong" slot was resolved by fact-checking the docx's four candidate check-points: **Kepler-22 b's radius was the genuine error (2.4 R⊕ = 2011 discovery value; NASA revised to ~2.1 in 2023) — corrected in Exemplar 3 and recorded in the AI-doc field**; the other three held (25–65 μT, ~4.1 Gya, no confirmed exoplanet magnetic-field radio detection as of mid-2026). Linked from: assessment (after the component table), B7/B8/B9 Concepts cards (timed to locks), U1 landing resources grid.

**U0 Source Dossier exemplar page (2026-06-11)** — new `src/units/unit-0/exemplar-source-dossier.njk` built verbatim from the reviewed docx (`Unit 0_ Foundations/U0 Source Dossier — Annotated Exemplar Set.docx`; extraction via python zipfile — no pandoc on this machine). Microplastics dossier + 3 annotated OPVLs + synthesis + Source-3 AI Doc + three band-discrimination pairs + the exemplar's own AI Documentation page. **The teacher key (the planted flaw's identity) is excluded from the entire repo — the answer lives only in the docx.** The two `[Add anything…]` slots were dropped per Matthew (fields are complete without them). New `.callout.exemplar-note` (green band-note boxes); Version A boxes use `.callout.warn`. Anchors: #dossier #source-1/2/3 #synthesis #ai-doc #pair-limitation/origin/synthesis. Linked from: assessment (Worked exemplar callout), B4 Concepts (#source-1), B5 Concepts (#source-3), B3 Story (#ai-doc), OPVL framework page, U0 landing resources grid. **Do not add any text hinting where the planted flaw is; Source 2's Purpose brevity is deliberate — never "fix" it.**

**U1 media placements (2026-06-11, verified by Matthew; all URLs re-verified via oembed/HTTP)** — B1 Watch: *The Known Universe* (AMNH, 6:32) card upgraded to data-driven-rendering framing; B1 Interact + Do step 1 now link the planet gallery; B2 Watch: Bozeman ESS2A (lightbox); B3 Watch: two NASA Goddard Mars videos in one card (silent *Mars Evolution* 1:52 first, then the 2025 sputtering video 3:02); B4 Watch: Known Universe rewatch (find the HZ exit); B5 Watch: NASA *What Is an Exoplanet?* (4:35, lightbox) + Interact: NASA Eyes on Exoplanets; B10 bell ringer: WASP-96 b (2022, labeled) → TRAPPIST-1e NIRSpec (Sept 2025, ambiguous by design) JWST spectra sequence. **Remaining U1 entry-card placeholders: B6/B7/B8/B9 Watch only (teacher recordings, pending).** Confirmed + rejected entries logged in MEDIA_REVIEW.md.

**De-emoji pass (2026-06-11)** — ~1,000 emoji instances removed across 126 source files: section tags (Story/Concepts/Do/Show/Reflect), entry-card icons (divs removed entirely), callout titles, submission + AI-callout labels, AI-partner pill labels, launch buttons (+ `launchEmoji` frontmatter removed), hub card-icons (spans removed), site name in `_data/site.js`, block-page meta line, reflect prompts. CSS: `.submission-callout .label` + `.ai-callout .ai-label` became uppercase kickers matching `.section-tag`; `.entry-icon`/`.card-icon` rules deleted. Rendered site verified emoji-free (excl. simulators). Planet gallery untouched.

---

**U1 content pass (9 tasks) — 2026-06-11.** Deployment decision recorded: two class sections use Flint, one uses BoodleBox — one AI platform per class.
1. **Planet gallery is real** — 4 NASA images downloaded, square-cropped (TRAPPIST-1e offset-cropped from the PIA22093 system poster), ≤1200px, at `src/assets/planets/planet-{a,b,c,d}.jpg` (a=Mars PIA00407, b=TRAPPIST-1e, c=Earth AS17-148-22727, d=Venus PIA23791 left/natural disk). Gallery page untouched.
2. **Planet Hunter sequencing fixed** — introduced in B3 (Story sentence + card meta "introduced today"); B6 reframed to "in your toolkit since Block 3 — today it becomes your main advisor for choice-lock."
3. **Success criteria visible in all 10 U1 blocks** — `ul.success-criteria` (2–4 "I can…" items) under each Learning Intention, derived from LI clause structure + Reflect prompts (B2/B4/B7/B9 lists match their Reflect rating triplets). New CSS in `block-page.css`.
4. **EAL links** — "Vocabulary support" entry-card → `/foundations/eal/u1/` on B4 + B5; **misconception callout** "⚠ Positive ≠ good" (warn) closes B2 Concepts.
5. **Handout cards real** — B2 Read (Feedback Loops — Three Worked Examples) and B5 choice A (Light-Curve Decode) placeholders converted; printed-in-class noted.
6. **ESS1-2 lookback-time paragraph** — B4 Story now ends the prose with the light-travel-time "time travel" paragraph (Kepler-452 light left ~year 226).
7. **Dual-platform launch buttons** — all 14 partner pages: `launchUrl` → `flintUrl` + `boodleboxUrl` + `launchEmoji` frontmatter; shared `partials/partner-launch.njk` renders live button(s) ("🚀 Launch on Flint / on BoodleBox" + "Your class uses one platform" note) or the coming-soon line when both empty (current state). Fill the frontmatter URLs as platforms deploy.
8. **Google Classroom scaffold** — `src/_data/classroomLinks.json` (19 keys: u0-b1…b7, u0-dossier, u1-b1…b10, u1-goldilocks, all "") + `partials/submit-link.njk`. All 17 submit anchors in U0/U1 blocks now data-driven; empty key renders "Submit via Google Classroom (link posted in August)". **One file to fill in August.** (Assessment-page keys are future-use — those pages have no submit buttons yet.)
9. Verified: build clean (140 files), gallery renders 4 square images, no placeholder markup on touched cards, 14/14 partner fallbacks, 17/17 pending submit spans, live-path tested for both partials.

**Follow-up candidates:** B1's Interact placeholder still says "TBD: live four-planet image gallery" — it can now link `/units/unit-1/planet-gallery/`. U1 B4 Watch placeholder can reuse *The Known Universe* video-card. U0-dossier / u1-goldilocks submit buttons don't exist yet on assessment pages.

**Video-card click-to-play pattern shipped** — `src/_includes/partials/video-card.njk` + CSS in `block-page.css`. A Watch entry card that shows the YouTube thumbnail with a play overlay; clicking opens a large `<dialog>` **lightbox** (min(90vw, 960px), youtube-nocookie, autoplay) — the card itself never links out when JS is on. Lightbox closes via ✕ / backdrop / Esc, and closing removes the iframe (stops playback). "Watch on YouTube ↗" is an explicit link in the lightbox footer. Progressive enhancement: no JS → plain link out. No YouTube code loads until a card is clicked. **Use this partial whenever a Watch placeholder gets its video resolved** — set a `video` object (`id`, `title`, `cardTitle`, `blurb`, `meta`) then `{% include "partials/video-card.njk" %}`. First applied: **U1 Block 1** — *The Known Universe* (AMNH, `17jymDn0W6U`). Next natural candidate: U1 Block 4's "powers of ten" placeholder (video not yet confirmed for it).

---

## Previous TL;DR — U4 rolling-summative (kept for reference)

**U4 Chennai Climate Brief restructured around the rolling-summative pattern** — third unit to get it (U1 prototype → U2 → U4). Scored as **10 components**, five blocks of locking (8→12). **Component → block → strand map:** Block 8 = C1 feedback diagram (K/U); Block 9 = C2 Recommendations (T/T); Block 10 = C3 Background (K/U) + C4 Evidence & Projected Impacts (T/T), inside the first full draft; Block 11 = C5 OPVL-on-3-sources incl. AI source (T/T) + C6 AI-Doc log (K/U); Block 12 = C7 final Brief + C8 Panel pitch + C9 Q&A (all C) + C10 unit-close reflection (formative). B5 top-3 list and B7 2-source OPVL set stay as unmarked setup (mirrors U2 B5). The three gates are reframed as per-component band caps: T/T-recommendations (C2), K/U-AI-Doc (C6), C-policy-voice (C7–9). Also added the explicit OPVL-on-3-sources requirement (IPCC/gov + local/NGO + AI) that U2/U6 already had.

**Files touched:** `unit-4/assessment-chennai-climate-brief.njk` (rolling-summative callout + component table + locks paragraph + required components + rubric reminder + gates→caps) and Show sections of `unit-4/block-5/7/8/9/10/11/12.njk`.

**Propagation status:** U1 ✓, U2 ✓, U4 ✓ (this commit). Remaining: U5 Position Paper, U6 Sustainable Neighborhood Plan, U7 (once built).

## Previous TL;DR — 2026-06-11 review + cleanup pass (kept for reference)

**2026-06-11 review + cleanup pass** (see `REVIEW.md` for the full audit and remaining plan):
- `u2-rolling-summative` merged to main.
- **House style: American English.** All UK spellings converted site-wide (~64 files). The U6 summative is now the **Sustainable Neighborhood Plan** (file, URL, and title renamed). Future content must use US spelling.
- Quick fixes: U7 card on units index de-linked (was the site's only 404), U4 card title now matches its landing page ("Atmosphere & Climate"), U6 assessment stub-note now names exactly what's pending, breadcrumb markup extracted to `src/_includes/partials/breadcrumbs.njk`.
- AI partner launch placeholders: "TBD: BoodleBox / Gemini Gem URL" replaced with student-facing "link coming soon. Ask Mr. Ignash for access." across all 14 partner pages. Real launch URLs still needed (tracked in REVIEW.md P1.1).
- Next per REVIEW.md: rolling-summative propagation to U4/U5/U6, `currentUnit` home-page banner, EAL links on unit landings, glossary rubric-term entries, then U7 skeleton.

## Previous TL;DR — U2 rolling-summative (kept for reference)

**Unit 2's Landscape Reading has been restructured around the rolling-summative assessment pattern** — the second unit to get it, propagated from the U1 Goldilocks Report prototype (commit `6aba5fa`). The Reading is now scored as **10 components**, each tied to a rubric strand and each locking on a specific block. Students get feedback + a locked strand band on each component as it's due — not all at the end. By the Block 9 share-out, K/U and T/T are already locked (from Blocks 6–8); Block 9 marks only the three C-strand components (final assembled Reading + 3-min pitch + Q&A responses) plus the formative unit-close reflection.

**Component → block → strand map:** Block 6 = C1 biography-past (K/U) + C2 current-processes (K/U); Block 7 = C3 OPVL-on-3-sources (T/T); Block 8 = C4 projections (T/T) + C5 recommendations (T/T) + C6 AI-Doc-log (K/U); Block 9 = C7 final Reading (C) + C8 pitch (C) + C9 Q&A (C) + C10 unit-close reflection (formative). The two old strand gates are reframed as per-component band caps: T/T-projections (C4) and K/U-AI-Doc (C6).

**What shipped this commit:**
- `unit-2/assessment-landscape-reading.njk` — replaced "Key dates" callout with the rolling-summative callout + 10-row component due-date table + "what locks means" paragraph; bumped Step 2 + the T/T 7-8 band from "≥2 sources" to "3 sources including the AI source"; reframed the three gates from strand caps to per-component band caps; added the rolling-summative reminder above the rubric tables.
- `unit-2/block-5.njk` — Show rubric-meta notes the top-3 list is setup (not strand-marked) and points to the first locks at Block 6.
- `unit-2/block-6.njk` — Show: Components 1 + 2 (K/U) lock today.
- `unit-2/block-7.njk` — Show: Component 3 (T/T OPVL on 3 sources) locks today.
- `unit-2/block-8.njk` — Show: Components 4 + 5 (T/T) + 6 (K/U) lock; K/U + T/T essentially complete after today.
- `unit-2/block-9.njk` — Show: Components 7–9 (C) + 10 (formative) lock; K/U + T/T already in.

**Year-wide propagation status:** U1 (prototype) ✓, U2 (this commit) ✓. Remaining targets named in the U1 commit: U4 Climate Brief, U5 Position Paper, U6 Sustainable Neighbourhood Plan, U7 (once built). Each would be componentized similarly (6–10 components mapped to strands, locking progressively).

---

## Previous TL;DR — U6 UbD reconciliation (kept for reference)

**Unit 6 is fully built and now reconciled against the updated UbD.** The updated U6 UbD (urban-aligned, 2026-06-02) **validates the entire urban build** — same anchor question, Sustainable Neighbourhood Plan, 8 categories / 7 objectives, trade-off heart + gates, Earth Week public + municipal audience, 3 formats, and all 10 block titles match the site exactly. This pass aligned two things the site still treated as provisional:
- **Standards confirmed** (no longer provisional): primary HS-ETS1-3 (anchor), HS-ETS1-1, HS-ESS3-1, HS-ESS3-4; secondary HS-ESS3-3 (via the Land Allocation Optimizer) + HS-LS2-7; SEP-2/5/6/7/8. Updated the assessment handout's Standards row + dropped "provisional/pending" from the handout stub-note, the U6 landing stub-note, and the units/index build-status note.
- **OPVL on 3 sources** added as a named summative expectation (one municipal/government source, one community/NGO, one AI explanation; ≥1 specific Limitation each; cited in the Plan). Folded into the 8 steps, expanded the "Sources, OPVL, and AI Documentation" section, and added a connecting line in Block 3's Source Evaluator choice.

**Files touched:** `unit-6/assessment-sustainable-neighbourhood-plan.njk` (standards row, stub-note, step 7, sources section), `unit-6/index.njk` (stub-note), `units/index.njk` (build-status note), `unit-6/block-3.njk` (3-source OPVL line). Site stays at 139 files.

**Remaining U6 follow-ups** (smaller still): **Earth Week timing** (still being confirmed against the school calendar; all copy stays date-free), and the **Land Allocation Optimizer** simulator (charter-stage; HS-ESS3-3 stays contingent on it). The **public-posting channel is now confirmed** — a student takeover of the school's Instagram account for the unit (approved); named in Blocks 8/9 + the assessment, with consent + opt-out + non-public fallback retained. The UbD's per-block 0–80 min breakdowns are explicitly marked SUPERSEDED (old agricultural sequence), so nothing to lift from them — the site already implements the new urban arc.

**Next:** U7 skeleton (Energy & Sustainability) — fully sourced; completes the year.

---

## Previous TL;DR — U6 Phase C close-out (kept for reference)

**Unit 6 fully built (10 of 10 blocks deep).** Phase C closed out the public-path chunk: Block 8 (Public-Piece Prep), Block 9 (Earth Week Public Presentation), Block 10 (Unit Reflection + U7 preview). With the spine (1, 4, 5) and the concept-and-work chunk (2, 3, 6, 7), U6 has all 10 blocks deep, a full Sustainable Neighbourhood Plan handout (4-band rubric), and both AI partners at full spec.

**What shipped this phase:**
- `src/units/unit-6/block-8.njk` — Public-Piece Prep — stub → full deep block. Turn the plan into a public live activity + shareable artifact; the design tension (outreach rewards a clean message, the rubric rewards naming the sacrifice) made explicit; the public-artifact guardrail (show the trade-off, do not hide it); consent + opt-out + non-public fallback baked in.
- `src/units/unit-6/block-9.njk` — Earth Week Public Presentation — stub → full deep block. The C-strand performance: present to a real public/municipal audience; the bar is the audience seeing both achievement and cost; live / pre-recorded video / non-public fallback choice board; AI Doc final reflection. Date-free (Earth Week planned-but-unscheduled).
- `src/units/unit-6/block-10.njk` — Unit Reflection — stub → full deep block + U7 preview. Self-assessment vs. the rubric, the year-long design-thread look-back (U2→U4→U5→U6), and the U7 (Energy & Sustainability) preview.
- `src/units/unit-6/index.njk` — landing stub-note: "Skeleton" → "Fully built," with the honest pending-specifics list (standards, area cards, public channel/consent, simulator).
- `src/units/index.njk` — build-status note: U6 moved into the fully-complete list (U0–U6), with the U6 standards-provisional + public-channel-pending caveats noted.

Site stays at 139 generated files (no new files; content updates only).

**Open follow-ups (not blockers, tracked):**
- **Standards-alignment pass** — the updated U6 UbD (new standards + scope) is incoming; when it lands, replace the provisional standards on the assessment handout with the confirmed set.
- **Public-posting channel** — pending school social-account access (the "account takeover" email); when confirmed, swap the TBD channel placeholder in Blocks 8/9 for the real one (text replacement only).
- **Simulator** (Land Allocation Optimizer) stays charter-stage; repoint to urban objectives + build later.

**Next:** U7 skeleton (Energy & Sustainability — Energy Mix Design + Op-Ed; fully sourced from the U7 docx set: UbD, Block Plans, Assessment Package, City Energy Cards, Design Template + Op-Ed Guide, Pune worked-example Op-Ed; partners Energy Analyst + Op-Ed Editor). After U7 skeleton + deep builds, the whole year is navigable.

---

## Previous TL;DR — U6 Phase B concept + work chunk (kept for reference)

**Unit 6 had 7 of 10 blocks deep (Phase B done).** Phase B deepened the concept-and-work chunk: Block 2 (Urban Systems), Block 3 (Area Data Cards + assessment kickoff), Block 6 (Plan Drafting), Block 7 (Equity & Displacement). Together with Phase A's spine (1, 4, 5), U6 reached ~70% teaching-ready, leaving the public-path chunk (8, 9, 10) for Phase C.

**What shipped this phase:**
- `src/units/unit-6/block-2.njk` — Urban Systems — stub → full deep block. The five urban systems (access, density, green-blue, heat, flood) as the city-scale analog of ecosystem services, how they feed back on each other (paving for density removes flood-buffering permeable land), Chennai eris/Pallikaranai context, Systems Diagrammer feedback-sketch anchor.
- `src/units/unit-6/block-3.njk` — Area Data Cards — stub → full deep block. **Assessment kickoff** (Plan assigned, area locked, 15-minute-access baseline recorded). Source Evaluator OPVL on a data claim. Area roster + spatial unit kept as TBD/agnostic placeholders (open decisions).
- `src/units/unit-6/block-6.njk` — Plan Drafting — stub → full deep block. First major work day; draft all four core sections + recommendations to a named municipal body (what/who/when/cost-or-equity); both partners open; conferencing.
- `src/units/unit-6/block-7.njk` — Equity & Displacement — stub → full deep block. The perspective planning ignores: informal settlements, affordability, displacement; the direct parallel to U5's stakeholder work; Equity & Resilience Partner central; name a displacement risk + add a concrete safeguard.

Site stays at 139 generated files (no new files; content updates only).

**Conventions held:** no em dashes in U6 student-facing body prose; block-relative language (no calendar dates); spatial unit + area roster kept agnostic/TBD; simulator referenced as planned.

**Next:** U6 Phase C (public-path: Blocks 8 Public-Piece Prep, 9 Earth Week Public Presentation, 10 Unit Reflection + U7 preview) — needs Earth Week timing + consent model settled. Then U7 skeleton.

---

## Previous TL;DR — U6 Phase A spine (kept for reference)

**Unit 6 has a teaching-ready spine (Phase A).** Mirrors U5 Phase A: deepened the 3 highest-leverage blocks (1, 4, 5), converted the assessment stub to a full handout, and converted the 2 partner stubs to full 7-section specs. U6 is the urban 15-minute-Chennai reframe (source: `../Unit 6_ Biosphere and Land Use/U6 REWORK — Urban 15-Minute Chennai Design Brief.md` + `U6_BUILD_PLAN.md`); since the urban content lives only in that sketch (the U6 docx are the rural version), Phase A **authored** the lesson content from the sketch + Chennai urban-planning domain knowledge.

**What shipped this phase:**
- `src/units/unit-6/block-1.njk` — Phenomenon Launch — stub → full 5-section deep block. "Can you live here on foot?", Chennai test case (eris, 2015 floods, heat, informal settlements), U5→U6 widening, walkability-audit anchor activity, first-trade-off exit ticket.
- `src/units/unit-6/block-4.njk` — Multi-Objective Optimisation — stub → full deep block. The signature design move: allocate the grid across 8 land uses, Pareto frontier, **both AI partners land here** with their opposite pulls (synthesise, do not average). Land Allocation Optimizer referenced as planned.
- `src/units/unit-6/block-5.njk` — Trade-off Analysis — stub → full deep block. **The T/T gate.** Quantify across ≥4 objectives + name the sacrifice in one explicit sentence; hiding the trade-off caps T/T; qualitative-only caps at 5-6.
- `src/units/unit-6/assessment-sustainable-neighbourhood-plan.njk` — stub outline → full handout. Added formats, AI Documentation expectations, grade weighting (Plan 70% / public performance 15% / formative 15%), and the **full K/U / T/T / C rubric across 4 bands** with all 5 gates baked into the band descriptors. Standards stay provisional (alignment pass pending).
- `src/ai-partners/urban-planner.njk` + `equity-resilience-partner.njk` — stub → full 7-section specs (Overview, Pairs with, Quick facts, copy-paste system prompt, opening message, example exchange, failure mode + recovery, documentation reminder), re-pointed from the Agronomist + Ecologist specs in `AI Partner Specifications (U4-U7 combined).docx`.

Site stays at 139 generated files (no new files; content updates only). U6 now has **3 of 10 blocks deep** (1, 4, 5).

**Conventions held:** no em dashes in U6 student-facing body prose; block-relative language (no calendar dates); spatial unit kept agnostic; simulator referenced as planned.

**Next:** U6 Phase B (urban-systems chunk: Blocks 2, 6, 7 + Block 3 Area Cards once the area-roster decision is settled) → Phase C (public-path: Blocks 8, 9, 10 + Earth Week close-out, once the Earth Week timing + consent decisions are settled). Then U7 skeleton.

---

## Previous TL;DR — U6 skeleton (kept for reference)

**Unit 6 navigable as a skeleton, built on the urban 15-minute reframe.** U6 was redesigned from a rural 100 km² land-allocation problem into an **urban 15-minute-neighbourhood** problem set in Chennai. Students each take a Chennai area, redesign it across 8 urban land uses, **name and quantify the trade-offs** (unchanged T/T heart + 5 gates), work two disagreeing AI partners (Urban Planner + Equity & Resilience), and present publicly at the school's environmental showcase to a real municipal audience (the C performance, replacing a peer board).

**What shipped this commit (U6 skeleton, +14 files):**
- `src/units/unit-6/index.njk` — landing (anchor question, urban-reframe prose, 10-block grid, assessment card, 4 AI-partner cards, 5 resource cards incl. U6 EAL + Land Allocation Optimizer planned).
- `src/units/unit-6/block-1.njk … block-10.njk` — 10 block stubs, full 5-section scaffold (Story/Concepts/Do/Show/Reflect) with honest `placeholder`/`TBD:` bodies. Titles: Phenomenon Launch · Urban Systems · Area Data Cards · Multi-Objective Optimisation · Trade-off Analysis · Plan Drafting · Equity & Displacement · Public-Piece Prep · Earth Week Public Presentation · Unit Reflection (+ U7 preview).
- `src/units/unit-6/assessment-sustainable-neighbourhood-plan.njk` — assessment outline (GRASPS, 8 urban land-use categories, 7 objectives, 8 steps, 5 gates + public-artifact guardrail, provisional standards, simulator TBD).
- `src/ai-partners/urban-planner.njk` + `equity-resilience-partner.njk` — 2 partner stubs (intro + launch placeholder + Overview + Pairs-with + Quick facts).
- `src/units/index.njk` — U6 card refreshed (🏘️, real desc) + stub-note ("Unit 6 skeleton built; Unit 7 stubbed").
- `src/ai-partners/index.njk` — intro line + 2 new cards (now 14 partners).

**Conventions for U6:** block-relative language only (no Earth Week / calendar dates — scheduling is an open decision); no em dashes in U6 student-facing body prose (per `U6_BUILD_PLAN.md` house-style note — NOTE this differs from U0–U5, which use em dashes freely; flagged for Matthew to decide whether to relax for U6 or retrofit earlier units).

**Open decisions deferred to deep builds** (surfaced in stubs): Earth Week timing vs. calendar, spatial unit + grid scale, standards alignment pass, public-posting consent model, area roster. The **Land Allocation Optimizer** sibling sim stays charter-stage; repoint to urban objectives later.

**Next:** U6 deep builds — Phase A (spine + assessment handout + 2 partner full specs, re-pointed from `AI Partner Specifications (U4-U7 combined).docx`) → B (urban-systems chunk + first work day) → C (public-path + Earth Week close-out), mirroring U5. Then U7 skeleton.

---

## Previous TL;DR — U0/U1 anchor article resolved as Lovelock 1965 (kept for reference)

**The U0 "anchor article" placeholder is resolved: it's now Lovelock (1965) + Thompson et al. (2022).** The `[U0 Anchor Article — TBD pending librarian]` placeholder that threaded U0 Blocks 2/3/7 + U1 Block 1 has been replaced everywhere with a real, rigorous primary-literature pair. Lovelock 1965 (*Nature*) originated the idea of detecting life by reading a planet's atmosphere for chemical disequilibrium — which is U1's habitability question from the other side, so it's a genuine U0→U1 bridge. Thompson 2022 (*PNAS*) is the modern JWST-era follow-up on TRAPPIST-1e methane. The librarian dependency for the anchor is closed. Source: `Unit 0_ Foundations/U0 Block Plans — Update Brief (v0.2).md` + companion lesson plan.

**What shipped this commit (website):**
- `src/units/unit-0/block-2.njk` — substantive rewrite. Title "OPVL Deep Dive" → **"OPVL Across Source Types."** Re-anchored on Lovelock 1965: primary-literature OPVL framing, inverse-Goldilocks hook, real citations + "materials in Google Classroom" pointer (no PDFs on the public site, per the lesson plan), Thompson 2022 in the stretch path, 5-term pre-teach vocab callout, stem-based exit slip.
- `src/units/unit-0/block-3.njk` — anchor-article → "AI summary of Lovelock 1965" swap throughout. The human-OPVL (Block 2) vs. AI-summary-OPVL (Block 3) side-by-side is preserved.
- `src/units/unit-0/block-7.njk` — preview mention now names Lovelock as the habitability bridge.
- `src/units/unit-1/block-1.njk` — carry-forward bridge now names Lovelock + Thompson, using the lesson plan's TRAPPIST-1e callback framing. Carry-forward card upgraded from placeholder → real reference.
- `src/units/unit-1/index.njk` — new "Foundational Papers — Lovelock 1965 + Thompson 2022" resource card.
- `src/units/unit-1/assessment-goldilocks-report.njk` — Thompson added as a recommended primary source in Step 3a (esp. for TRAPPIST-1 writers).
- `src/units/unit-1/block-5.njk` — Thompson transit→habitability callback (5–10 JWST transits to detect TRAPPIST-1e methane).
- `src/units/unit-1/block-7.njk` — "Thompson's three criteria" optional-model callout for framework design.
- `src/units/unit-0/index.njk`, `block-1.njk` — Block 2 title references updated.
- `MEDIA_REVIEW.md` — anchor article marked ✅ RESOLVED.

Site stays at 125 generated files (no new files; content edits only).

**Companion docx work (separate commit, in the course-content folder, not this repo):**
- `Unit 0_ Foundations/U0 Block Plans — LI + SC + Bell Ringers + Reflections.docx` — synced from 5 → 7 blocks (the website was already at 7; the docx was the stale artifact). Block 2 revised to the Lovelock primary-literature lesson; Block 4 tuned; Block 5 repurposed (AI-source OPVL + AI Doc); Blocks 6 + 7 new; header arc line 5→7.

**Deferred (Part C — confirm before building):** 3 supporting handouts (Lovelock Pre-Read Scaffold, 5-term Pre-Teach Vocabulary, Structured OPVL Template) + a light cross-doc validation pass (Source Dossier Assessment Package, U0 UbD, Welcome/Primer for stale "5-block / 2-week" phrasing).

---

## Previous TL;DR — Unit 1 rolling-summative assessment pattern (kept for reference)

**Unit 1's Goldilocks Report has been restructured around a rolling-summative assessment pattern.** Year-wide design prototype. The Report is now scored as 10 named **components**, each tied to a rubric strand and each due on a specific block. Students get feedback + a locked strand band on each component as it's due — not all at the end. By the time of the Block 10 NASA Committee Defense, K/U and T/T are mostly already locked (across components from Blocks 7, 8, 9). Block 10 marks only the three C-strand components (final assembled Report + pitch + Q&A responses) plus the formative unit-close reflection.

**The design intent** (year-wide, starting with U1): rather than "summative = final submission, formative work in a side bucket," U1 now models "summative = strand-by-strand progression across the unit, final submission = show-what-you-can-do-now." Students see a running rubric in Google Classroom (per-student rubric tool) that fills in as components lock. No end-of-unit surprises on K/U or T/T.

**What shipped this commit:**
- `src/units/unit-1/assessment-goldilocks-report.njk` — major edit. Replaced "Key dates" callout with a "How this is assessed — rolling summative" callout + 10-row component due-date table (component / due block / strand). Added Step 3a — OPVL your 3 sources, making the previously-implicit OPVL component explicit and bumped from "≥2 sources" to "3 sources." Updated T/T 7-8 rubric band to "3 sources including the AI source." Reframed the K/U gate (AI Documentation) and T/T gate (exoplanet analysis) from post-hoc strand caps to per-component locks — each component still has a watch-out, but it's a component-level band cap not a strand-level cap. Added a rolling-summative reminder above the rubric tables.
- `src/units/unit-1/block-7.njk` — Show section reframed: Component 1 (K/U-framework) locks today.
- `src/units/unit-1/block-8.njk` — Show section reframed: Component 2 (K/U-baseline) + Component 3 (T/T-OPVL on 3 sources) both lock today.
- `src/units/unit-1/block-9.njk` — Show section reframed: Component 4 (T/T-exoplanet) + Component 5 (T/T-synthesis) + Component 6 (K/U-AI-Doc) all lock today. K/U and T/T are now essentially complete after Block 9.
- `src/units/unit-1/block-10.njk` — Show section reframed: Components 7 (C-final-Report) + 8 (C-pitch) + 9 (C-Q&A) + 10 (formative reflection) lock today. K/U and T/T marks already in from Blocks 7–9.

Site stays at 125 generated files (no new files; content updates only).

**Why this matters / year-wide implication.** The Goldilocks Report is the first place the rolling-summative pattern lands. If it works in practice during AY 2026-27, the pattern propagates to U2 Landscape Reading, U4 Chennai Climate Brief, U5 Position Paper, and U6 / U7 once built. Each summative would be componentized similarly — 6-10 components per summative, mapped to rubric strands, locking progressively across the unit. The shared infrastructure (Google Classroom per-student rubric scoresheet) means students learn the rhythm once and reuse it across the year.

**Out of scope this commit (deliberately):**
- Propagating the pattern to U2 / U3 / U4 / U5 summatives.
- A Foundations year-wide explainer page for the rolling-summative model.
- A new Student Hub "Running Rubric" page.
- Touching the AISC strand-rubric Foundations page.

After U1 is taught with this model (or as the propagation phase plans), those items become next-phase candidates.

---

## Previous TL;DR — Unit 5 Phase C close-out (kept for reference)

**Unit 5 is now fully complete.** Phase C closed out U5 by deepening the final two stubs — Block 8 (Drafting + Roundtable Rehearsal) and Block 9 (Submission + Stakeholder Roundtable + Unit Close + U6 preview). All 9 blocks are now deep, the full assessment handout shipped Phase A, both signature AI partners (Hydrologist + Stakeholder Voice) are at full 7-section spec depth. U5 is Matthew's trial unit — teaching-ready end-to-end for AY 2026-27.

After this commit, **U0 + U1 + U2 + U3 + U4 + U5 are all fully complete** — 59 deep blocks total across the six units, 6 full assessments, 12 AI partner pages (7 at deep 7-section spec depth: Field Geologist, Planet Hunter, Systems Diagrammer, Climate Modeler, Policy Aide, Hydrologist, Stakeholder Voice; 5 still at pre-deep-build stub depth: Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice Partner), the full EAL hub (11 pages), and the full Foundations layer (10 pages). The units/index landing's build-status note now reads "Unit 0 / 1 / 2 / 3 / 4 / 5 fully complete."

**What shipped this phase:**
- `src/units/unit-5/block-8.njk` — Position Paper Drafting + Roundtable Rehearsal — stub → full 5-section deep block (~123 lines). T/T + C primary. Last protected drafting time + Roundtable rehearsal. Trial-arm split surfaces one more time (Section A Boodle / Section B Flint / Section C paper Profile Pack). Concession-vs-capitulation is the C-rubric edge — Path D peer-help structured around exactly that distinction. Submission today: rehearsal artifacts (paper itself submits Block 9).
- `src/units/unit-5/block-9.njk` — Stakeholders Map + Position Paper Submitted + Stakeholder Roundtable + Unit Close — stub → full 5-section deep block + U6 preview block (~119 lines, 6 block-sections). C primary. Submission → ~55-min Roundtable → debrief → unit-close reflection → U6 preview. **The Roundtable is negotiation, not Q&A** — that's the C signal in the rubric, made explicit throughout. AI partners are deliberately off-stage today (the Roundtable is human-only). Closes with two-paragraph U6 preview tying water perspective-taking → land-use perspective-taking.
- `src/units/unit-5/index.njk` — Block 6 card-desc refresh (stale skeleton-era wording → accurate "Cauvery Deep Dive + Bangalore worked-example demo + Stakeholders Map started" framing).
- `src/units/index.njk` — stub-note refreshed: "Unit 0 / 1 / 2 / 3 / 4 / 5 fully complete."

Site stays at 125 generated files (no new files; content updates only).

**What's left in the year-map**:
- U6 (Biosphere & Land Use) and U7 (Energy & Sustainability) are still landing-card-only with no folders.
- 5 of the 12 AI partner stubs (Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice Partner) are still at pre-deep-build depth.
- U0 Anchor Article placeholder still pending librarian collaboration.
- Possible sibling-project simulators (Cauvery Allocation, Land Use Allocator, Energy Mix Designer) not yet briefed.
- AI Partner Deployment Plan launch URLs not yet applied to AI partner pages (still TBD placeholders).

---

## Previous TL;DR — Unit 5 Phase B water systems chunk (kept for reference)

**Unit 5 had 7 of 9 blocks deep.** Phase B deepened the water systems chunk + the first major Position Paper work day: Block 2 (Watersheds + Water Budgets), Block 3 (Groundwater + Aquifers — three-sources OPVL), Block 4 (Water Quality + Pollution), Block 6 (Cauvery Deep Dive + Stakeholders Map Started). Together with Phase A's spine (Blocks 1, 5, 7), this meant ~78% of U5 was teaching-ready going into Phase C.

**What shipped this phase:**
- `src/units/unit-5/block-2.njk` — Surface Water + Watersheds + Water Budgets — stub → full 5-section deep block (~123 lines). Watershed-as-political-unit framing, water-budget framework (Inputs − Outputs = ΔStorage), paired calculation on a real Chennai-area basin, deficit/balance/surplus classification + what would change it. Cauvery-budget connection as stretch path.
- `src/units/unit-5/block-3.njk` — Groundwater + Aquifers + Depletion — stub → full 5-section deep block (~125 lines). Confined/unconfined + renewable/fossil distinctions, Chennai 2019 Day Zero anchor, **three-sources OPVL** on Chennai groundwater (government / Hindu article / AI summary — same shape as U2 Block 3's Cooum three-sources move applied to a new domain).
- `src/units/unit-5/block-4.njk` — Water Quality + Pollution — stub → full 5-section deep block (~124 lines). Six parameters (DO, BOD, pH, TDS, coliforms, turbidity), point vs. non-point pollution, Chennai-area dataset interpretation (Cooum/Adyar), stakeholder-grade recommendation move as the T/T preview.
- `src/units/unit-5/block-6.njk` — Cauvery Deep Dive + Stakeholders Map Started — stub → full 5-section deep block (~125 lines). **First major work day.** Cauvery case study (basin hydrology + 1924 → 1990 → 2018 dispute arc, both states presented neutrally), Mr. Ignash's **Bangalore worked-example Stakeholders Map** demoed live (deliberately a non-student case so the move transfers without copying), students then start their own 7-field map. Conferencing block — Hydrologist + Source Evaluator open; Stakeholder Voice available for students who want a head start.

Site stays at 125 generated files (no new files; content updates only).

---

## Previous TL;DR — Unit 5 Phase A spine (kept for reference)

**Unit 5 has a teaching-ready spine.** Mirrors U2 + U4 Phase A: deep-build the 3 highest-leverage blocks (Block 1 Water Cycle anchor, Block 5 Water Rights + Assessment Kickoff, Block 7 Stakeholder Voice AI introduced + Boodle Build for Section A), convert the Water Stakeholders + Position Paper assessment stub to a full handout, convert the Hydrologist + Stakeholder Voice stubs to full 7-section specs.

**Why this is highest priority right now**: U5 is Matthew's trial unit — he teaches it first this year. The Phase A spine is what he needs for live teaching: Day 1 launch, the assessment kickoff day, the signature-partner-introduced day, plus the full assessment package and both AI partner specs.

**What shipped this phase:**
- `src/units/unit-5/block-1.njk` — Water Cycle + Reservoirs + Residence Times — stub → full 5-section deep block (~115 lines). Anchor in Cauvery dispute, residence-time-as-political-structure framing, paired water-cycle diagram activity, Cauvery-specific stakeholder linkage exit ticket.
- `src/units/unit-5/block-5.njk` — Water Rights + Stakeholders Map Assigned — stub → full 5-section deep block (~125 lines). Four water-rights frameworks (riparian / prior appropriation / public trust / common-pool), physical-vs-economic scarcity, assessment kickoff with 8 cases + two-tier choice (case + stakeholder), stretch-vs-default decision support.
- `src/units/unit-5/block-7.njk` — Stakeholder Voice AI Introduced + Counter-Argument + Boodle Build — stub → full 5-section deep block (~135 lines). Signature partner lands. 6-field stakeholder analysis framework. Counter-argument work without strawmanning. Trial-arm split lands in the Interact card: Section A Boodle Build begins, Section B Flint Stakeholder Voice activated, Section C paper Stakeholder Profile Pack opened.
- `src/units/unit-5/assessment-water-stakeholders.njk` — stub → full handout (~240 lines). GRASPS table, trial-aware callout (3 arms explained), 8-case roster, Stakeholders Map 7-field template, Position Paper 4-part structure with word counts, 4 scoring gates explicitly named (voice-match T/T, stakeholder specificity K/U, AI Doc K/U, negotiation move C), full K/U / T/T / C rubric across 4 bands, AI Documentation expectations including Section A Boodle Build documentation.
- `src/ai-partners/the-hydrologist.njk` — stub → full 7-section spec (~140 lines). Overview, Pairs with, Quick facts, copy-paste system prompt, opening message, example exchange (the Cauvery "is Karnataka being unfair?" redirect), failure mode (advocacy drift + outdated allocation numbers) + recovery, documentation reminder.
- `src/ai-partners/stakeholder-voice.njk` — stub → full 7-section spec (~170 lines, preserves trial-aware framing). Overview emphasizes the "make the strongest argument" + "flag projection" moves. Full 4-turn Cauvery example exchange showing the partner in character with a meta-comment. Failure mode (caricature + breaking role) + recovery. Boodle Build documentation requirement for Section A explicit.

Site stays at 125 generated files (no new files; content updates only).

---

## Previous TL;DR — Unit 5 skeleton (kept for reference)

**Unit 5 (Hydrosphere — Water, Stakeholders, and Position) is now navigable as a skeleton.** U5 is also Matthew's trial unit — three pedagogical arms (Section A BoodleBox bot-building / Section B Flint guided-tutor / Section C paper-based) running concurrently. The landing prose makes that trial-aware framing explicit.

**What shipped this phase:**
- `src/units/unit-5/index.njk` — full landing (9-block grid, Water Stakeholders + Position Paper assessment card, AI partners panel with 2 new partners + Source Evaluator + Skeptic, Resources panel with U5 EAL Pre-Teach). Includes trial-aware prose (three arms explained) + political-charge UDL prose (Cauvery is local + charged; 7 alternative cases offer distance).
- `src/units/unit-5/block-1.njk` through `block-9.njk` — 9 one-paragraph stubs covering UbD-canonical structure: Water Cycle + Reservoirs · Watersheds + Water Budgets · Groundwater + Aquifers · Water Quality + Pollution · Water Rights + Stakeholders Map Assigned · Case Deep Dive · Counter-Argument + Stakeholder Voice AI · Drafting + Roundtable Rehearsal · Stakeholder Roundtable + Unit Close.
- `src/units/unit-5/assessment-water-stakeholders.njk` — stub with GRASPS frame, 8 water-rights cases table (Cauvery / Indus / Colorado / Nile / Mekong / Aral / Cooum / Bangalore), trial-aware callout, three deliverable formats (Position Paper 2pp or 4-min video; Stakeholders Map visual + 1pp narrative; Roundtable live or async), required components, 4 scoring gates explicitly named (voice-match T/T gate, stakeholder specificity K/U gate, AI Doc K/U gate, negotiation move C signal), Boodle Build callout for Section A.

**New under src/ai-partners/:**
- `the-hydrologist.njk` — NEW AI partner stub (water systems + case-specific hydrology; Blocks 1-9).
- `stakeholder-voice.njk` — NEW AI partner stub (perspective-taking role-play; Blocks 7-9). **U5's signature partner** — Section A students *build* their own version via the Boodle Build Assignment.

**Modified:**
- `src/ai-partners/index.njk` — 2 new cards added (now 12 partners total)
- `src/units/index.njk` — U5 card-desc refreshed; stub-note refreshed to reflect U5's new skeleton-navigable state + trial-unit framing

Site goes from 112 → 125 generated files (+13).

After this phase, **U0 / U1 / U2 / U3 / U4 fully complete · U5 skeleton-navigable · U6 / U7 still landing-card-only**. 12 AI partner pages total (5 deep + 7 at pre-deep-build stub depth).

**Pedagogical move that's unique to U5**: perspective-taking as the year's T/T centerpiece. Carries forward to U6 (Land Use multi-stakeholder planning) + U7 (Energy mix stakeholder tensions). The Stakeholder Voice AI partner is the year's first "students build their own AI" move (Section A Boodle Build Assignment).

---

## Previous TL;DR — U0 → U1 anchor-article bridge (kept for reference)

**U0 Blocks 2 + 3 + U1 Block 1 + U0 Block 7 now reference a single shared "U0 Anchor Article" placeholder.** Structural refactor only — the actual article is still TBD, waiting on Matthew's collaboration with the AISC librarian (tracked in `MEDIA_REVIEW.md`). When the librarian provides a specific article, a follow-up commit does text replacement only — no structural changes needed.

**What shipped this phase:**
- `src/units/unit-0/block-2.njk` — Concepts + Do + Show + Story refactored to explicitly anchor to the U0 Anchor Article. The block's choice board now defaults to OPVL'ing the anchor article (with student-found-article alternative for Path C).
- `src/units/unit-0/block-3.njk` — Concepts + Do + Show + Story refactored to use AI summary of the same anchor article. The day's central move is now the side-by-side comparison: Block 2's anchor-article OPVL vs. Block 3's AI-summary OPVL of the same content.
- `src/units/unit-1/block-1.njk` — Carry-forward paragraph added to Story (explicitly naming the U0 anchor article + the OPVL muscle continuity) + a "Carry-forward from U0" Concepts entry card.
- `src/units/unit-0/block-7.njk` — One sentence added to the existing Unit 1 preview section referencing the anchor article as a continuing source.
- `MEDIA_REVIEW.md` — New "U0 Anchor Article specification" entry under librarian-collaboration pending, with criteria (habitability-relevant, freely accessible, AI-knowable, EAL-accessible, good OPVL practice piece, length-appropriate) + AI summary prep notes for Block 3.

Site stays at 112 generated files (no new files; content updates only).

**Why this refactor**: Unit 0 does substantial pedagogical work (OPVL + AI Doc Protocol + the Source Dossier) but U1 currently makes the OPVL framework appear out of thin air — no callback to a specific U0 source. The shared-anchor-article move lands three things: (1) side-by-side OPVL across source types in U0 Blocks 2 + 3, (2) sources-don't-die-after-one-assessment continuity, (3) U1 starts with familiar evidence (EAL win + confidence boost). Builds the "OPVL outputs feed forward" intuition that's central to every later unit assessment.

**Follow-up phase ahead**: When the librarian lands a specific article, ~30-min text-replacement commit fills the placeholder string across the 4 files.

---

## Previous TL;DR — U4 Phase C close-out (kept for reference)

**Unit 4 is now fully complete.** Phase C deepened the final 5 stubs (Block 7 Regional Climate + Lock Challenge, Block 8 Tipping Points + Feedbacks, Block 9 Adaptation vs. Mitigation, Block 11 Final Drafting + Panel Rehearsal, Block 12 Policy Panel + Unit Close) to full 5-section content matching the rest of U4. Block 12 includes a Unit 5 preview / connect-forward block at the bottom, mirroring the U0 Block 7 / U2 Block 9 close-out pattern.

After this commit, **U0 + U1 + U2 + U3 + U4 are all fully complete** — 50 deep blocks total across the five built units, 5 full assessments, 10 AI partner pages (5 at deep 7-section spec depth: Field Geologist, Planet Hunter, Systems Diagrammer, Climate Modeler, Policy Aide; 5 still at pre-deep-build stub depth: Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice Partner), the full EAL hub (11 pages), and the full Foundations layer (10 pages). The units/index landing's build-status note now reads "Unit 0 / 1 / 2 / 3 / 4 fully complete."

Site stays at 112 generated files (no new files; content updates only).

**What's left in the year-map**: Units 5–7 are still landing-card-only with no folders. Plus 5 of the 10 AI partner stubs (Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice Partner) are still at pre-deep-build depth.

---

## Previous TL;DR — U4 Phase B (kept for reference)

**Unit 4 has 7 of 12 blocks deep.** Phase B deepened the science chunk: Block 2 (Energy Balance Math), Block 3 (Carbon Cycle), Block 4 (Human Acceleration + Warming Signal), Block 6 (Climate Models). Together with Phase A's spine (Blocks 1, 5, 10), this means ~58% of U4 is now teaching-ready. Only the application + workflow blocks remain — Blocks 7 (Regional Climate + Lock Challenge), 8 (Tipping Points + Feedbacks), 9 (Adaptation vs. Mitigation), 11 (Final Drafting + Panel Rehearsal), 12 (Policy Panel + Submit) — for Phase C.

**What shipped this phase:**
- `src/units/unit-4/block-2.njk` — Energy Balance Math — stub → full 5-section deep block (~120 lines). Quantitative version of Block 1, anchored in the Habitability Zone Calculator cross-reference.
- `src/units/unit-4/block-3.njk` — The Carbon Cycle — stub → full 5-section deep block (~120 lines). Fast vs. slow pathways, 4-reservoir flow-diagram modelling activity.
- `src/units/unit-4/block-4.njk` — Human Acceleration + Warming Signal — stub → full 5-section deep block (~130 lines). Adds anthropogenic perturbations to Block 3's model + Keeling curve + IPCC AR6 attribution evidence.
- `src/units/unit-4/block-6.njk` — Climate Models — stub → full 5-section deep block (~125 lines). GCM/RCM distinction + parametrisation + IPCC figure decoding + projection-vs-prediction.

Site stays at 112 generated files (no new files; content updates only).

**Phase C** still ahead — will deepen Blocks 7, 8, 9, 11, 12 (the application + workflow chunk). After Phase C, U4 is fully complete.

---

## Previous TL;DR — U4 Phase A spine (kept for reference)

**Unit 4 has a teaching-ready spine.** Phase A mirrored U2 Phase A: deep-built the 3 highest-leverage blocks (Block 1 Greenhouse Effect, Block 5 IPCC + Brief Assigned, Block 10 Worked-Example Brief + Peer Feedback), converted the Chennai Climate Brief assessment stub to a full handout, and converted the Climate Modeler + Policy Aide stubs to full 7-section specs.

**What shipped this phase:**
- `src/units/unit-4/block-1.njk` — Greenhouse Effect — stub → full 5-section deep block (~115 lines). Agency-mode framing + 2015 floods / 2019 Day Zero anchor + energy-balance diagram activity + Chennai-amplification exit ticket.
- `src/units/unit-4/block-5.njk` — IPCC + Brief Assigned — stub → full 5-section deep block (~125 lines). IPCC structure + SSP scenarios + confidence-level language + whole-class OPVL on AR6 figure + assessment kickoff + 8 challenges released.
- `src/units/unit-4/block-10.njk` — Brief Work Day + Worked Example — stub → full 5-section deep block (~130 lines). Heat Mortality worked-example demo (the highest-leverage teacher move) + Policy Aide voice-coaching + structured peer feedback on the 3 rubric gates.
- `src/units/unit-4/assessment-chennai-climate-brief.njk` — stub → full handout (~210 lines). GRASPS table, 8-challenges table, 5-section Brief structure, K/U / T/T / C rubric across 4 bands, 3 gates explicitly named (recommendations specificity T/T, policy voice C, AI Doc K/U), grade weighting.
- `src/ai-partners/climate-modeler.njk` — stub → full 7-section spec (~145 lines). Overview, Pairs with, Quick facts, copy-paste system prompt, Opening message, Example exchange (IPCC AR6 figure interpretation), Failure mode + Recovery, Documentation reminder.
- `src/ai-partners/policy-aide.njk` — stub → full 7-section spec (~150 lines). Overview (voice coaching + Panel role-play), Pairs with (Climate Modeler + Defense Practice Partner), Quick facts, copy-paste system prompt, Opening message, Example exchange (academic-essay → policy-brief voice revision), Failure mode + Recovery, Documentation reminder.

Site stays at 112 generated files (no new files; content updates only).

**Phases B + C** still ahead — will deepen Blocks 2, 3, 4, 6 (the science chunk) and 7, 8, 9, 11, 12 (the application + workflow blocks). After both, U4 is fully complete.

---

## Previous TL;DR — Unit 4 skeleton (kept for reference)

**Unit 4 (Atmosphere & Climate) is now navigable as a skeleton.** Mirrors the U2 skeleton-first pattern: full landing + 12 block stubs + Chennai Climate Brief assessment stub + 2 new AI partner stubs (Climate Modeler + Policy Aide). Deep block content lands in future phases.

**What shipped this phase:**
- `src/units/unit-4/index.njk` — full landing (12-block grid, assessment card, AI partners panel with the 2 new partners + Source Evaluator + Skeptic, Resources panel with EAL Pre-Teach card). Includes explicit emotional-framing prose addressing climate-anxiety (agency mode, trauma-aware option-out for personally-affected students).
- `src/units/unit-4/block-1.njk` through `block-12.njk` — 12 one-paragraph stubs covering the UbD-canonical 12-block process-organized structure (Greenhouse Effect · Energy Balance Math · Carbon Cycle · Human Acceleration + Warming Signal · IPCC + Brief Assigned · Climate Models · Regional Climate + Lock Challenge · Tipping Points + Feedbacks · Adaptation vs. Mitigation · Brief Work Day + Peer Feedback · Final Drafting + Panel Rehearsal · Policy Panel Q&A)
- `src/units/unit-4/assessment-chennai-climate-brief.njk` — stub with GRASPS frame, 8-adaptation-challenges table (Monsoon + flooding · Sea-level rise · Urban heat · Water security · Coastal erosion · Public health · Agriculture · Mangroves), 3 deliverable format choices (≤4-page written / ≤6-min video / large infographic), required components, 3 gates named (T/T recommendations specificity, C policy voice, K/U AI Doc).

**New under src/ai-partners/:**
- `climate-modeler.njk` — NEW AI partner stub (IPCC AR6 + climate model reasoning; Blocks 5-11)
- `policy-aide.njk` — NEW AI partner stub (policy-brief voice coaching + Policy Panel role-play; Blocks 9-12)
- `ai-partners/index.njk` — 2 new cards added (now 10 partners total)

**Modified:**
- `src/units/index.njk` — Unit 4 card-desc refreshed; stub-note refreshed to reflect U4's new skeleton-navigable state

Site goes from 96 → 112 generated files (+16 new).

After this phase, **U0 / U1 / U2 / U3 fully complete · U4 skeleton-navigable · U5 / U6 / U7 still landing-card-only**. 10 AI partner pages total (3 at full 7-section spec depth — Field Geologist + Planet Hunter + Systems Diagrammer; 7 still at pre-deep-build stub depth).

---

## Previous TL;DR — U2 Phase C close-out (kept for reference)

**Unit 2 is now fully complete.** Phase C deepened the final 3 stubs (Block 6 — Map Analysis Work Day, Block 8 — Drafting + Peer Feedback, Block 9 — Share-Out + Unit Close) to full 5-section content matching the rest of U2. Block 9 includes a small Unit 3 preview / connect-forward block at the bottom, mirroring the U0 Block 7 close-out pattern.

After this commit, **U0 + U1 + U2 + U3 are all fully complete** — 38 deep blocks total across the four units, 4 full assessments, 9 AI partner pages (3 of them at deep 7-section spec depth, 5 still at stub depth from earlier phases), the full EAL hub (11 pages), and the full Foundations layer (10 pages). The units/index landing's build-status note now reads "Unit 2 is fully complete" alongside U0, U1, and U3.

Site stays at 96 generated files (no new files; content updates only).

**What's left in the year-map**: Units 4–7 are still landing-card-only with no folders. Plus 5 of the 8 AI partner stubs (Skeptic, Source Evaluator, Plate Tectonics Tutor, Engineering Coach, Defense Practice Partner) are still at pre-deep-build depth — they have working launch placeholders + scope blurbs but not the full 7-section spec yet.

---

## Previous TL;DR — U2 Phase B (kept for reference)

**Unit 2 has 6 of 9 blocks deep.** Phase B deepened the concept-building chunk: Block 2 (Erosion), Block 3 (Rivers as Landscape Sculptors), and Block 4 (Coasts). Together with Phase A's spine (Blocks 1, 5, 7), this means 2/3 of U2 is now teaching-ready. Only the workflow chunk remains — Blocks 6 (Map Analysis Work Day), 8 (Drafting + Peer Feedback), and 9 (Share-Out + Unit Close) — which Phase C will deepen.

**What shipped this phase:**
- `src/units/unit-2/block-2.njk` — Erosion — stub → full 5-section deep block (~115 lines). Four erosion agents + Marina Beach satellite-sequence worked example.
- `src/units/unit-2/block-3.njk` — Rivers as Landscape Sculptors — stub → full 5-section deep block (~115 lines). River vocabulary + Cooum/Adyar case study + three-sources OPVL practice (government / news / AI).
- `src/units/unit-2/block-4.njk` — Coasts — stub → full 5-section deep block (~115 lines). Coastal processes + Marina vs. Mahabalipuram contrast (fast-time vs. deep-time coastal reading).

Site stays at 96 generated files (no new files; content updates only).

**Phase C** still ahead — will deepen Blocks 6 (Map Analysis), 8 (Drafting + Peer Feedback), and 9 (Share-Out + Unit Close). After Phase C, Unit 2 is fully complete.

---

## Previous TL;DR — Unit 2 Phase A spine (kept for reference)

**Unit 2 has a teaching-ready spine.** Three highest-leverage blocks now deep (1, 5, 7), the Landscape Reading assessment is a full handout, and the Field Geologist is a full 7-section AI partner spec. All 9 U2 block titles also realigned from the previous Block-Plans-organized structure to the UbD-canonical process-organized structure (weathering → erosion → rivers → coasts → tropical/Chennai → map analysis → worked example → drafting + peer feedback → share-out).

**What shipped this phase:**
- `src/units/unit-2/block-1.njk` — Weathering — full 5-section deep block (~135 lines)
- `src/units/unit-2/block-2.njk` — Erosion — realigned stub
- `src/units/unit-2/block-3.njk` — Rivers as Landscape Sculptors — realigned stub
- `src/units/unit-2/block-4.njk` — Coasts — realigned stub
- `src/units/unit-2/block-5.njk` — Tropical Landscapes + Chennai Context + Landscape Reading Assigned — full 5-section deep block (~140 lines, assessment kickoff)
- `src/units/unit-2/block-6.njk` — Field Photo / Map Analysis Work Day — realigned stub
- `src/units/unit-2/block-7.njk` — Reading the Landscape: Worked Example + OPVL — full 5-section deep block (~140 lines, highest-leverage teacher move)
- `src/units/unit-2/block-8.njk` — Landscape Reading Drafting + Peer Feedback — realigned stub
- `src/units/unit-2/block-9.njk` — Landscape Readings Submitted + Class Share-out — realigned stub
- `src/units/unit-2/index.njk` — 9 card-descs rewritten to UbD-aligned titles + descriptions
- `src/units/unit-2/assessment-landscape-reading.njk` — stub → full handout (~210 lines: GRASPS + 8-step walkthrough + 4-band rubric across K/U / T/T / C + 3 gates)
- `src/ai-partners/field-geologist.njk` — stub → full 7-section spec (~160 lines: Overview / Pairs with / Quick facts / System prompt copy-paste / Opening message / Example exchange / Failure mode / Documentation reminder)

Site stays at 96 generated files (no new files; content updates only).

**Phases B + C** still ahead — Phase B will deepen Blocks 2, 3, 4 (Erosion / Rivers / Coasts — the concept-building chunk); Phase C will deepen Blocks 6, 8, 9 (Map analysis / Drafting + peer feedback / Share-out + reflection).

---

## Previous TL;DR — Unit 2 skeleton (kept for reference)

**Unit 2 (Surface Processes — Reading the Landscape) is now navigable as a skeleton.** Mirrors the way Unit 1 was first built — landing + 9 block stubs + assessment stub + 1 new AI partner stub. Deep block content lands in a future phase.

**What shipped this phase:**
- `src/units/unit-2/index.njk` — full landing (9-block grid + assessment card + AI partners panel + Resources panel)
- `src/units/unit-2/block-1.njk` through `block-9.njk` — 9 one-paragraph stubs (Phenomenon Launch · Surface Trio · Stratigraphy + Geologic Time · Watershed + Monsoon · Location Cards + Field Photo · Biography Drafting · Field Geologist AI · Share-Out Prep · Share-Out + Unit Close)
- `src/units/unit-2/assessment-landscape-reading.njk` — stub with GRASPS frame, 9-location table, 3 deliverable formats, required components, AI Doc rules
- `src/ai-partners/field-geologist.njk` — NEW AI partner stub (helps interpret field photos / maps / satellite imagery; primarily Blocks 6 + 7)
- `src/ai-partners/index.njk` — added Field Geologist card (now 8 partners)
- `src/units/index.njk` — U2 title fixed to "Surface Processes" (was stale "Weather & Climate"), card-desc refreshed; also fixed stale titles for U4 ("Climate"), U5 ("Hydrosphere"), U6 ("Biosphere & Land Use"), U7 ("Energy & Sustainability"); stub-note refreshed
- `BUILD_PROGRESS.md` — this update

Site goes from 84 → 96 generated files (+12).

After this phase, **U0 + U1 fully built · U2 skeleton-navigable · U3 fully built · U4–U7 landing-card-only**. The site has accurate titles for every unit. Unit 2 EAL Pre-Teach (already shipped) is wired into the U2 Resources panel.

---

## Previous TL;DR — U0 deep build (kept for reference)

**Unit 0 is now fully complete.** Blocks 4–7 were genuine stubs (~27 lines each, single section). The prior phase built them out to the same depth as Blocks 1–3 (~115–135 lines each, full 5-section template). Concurrently, two stale "Stub." prefixes on the Unit 1 landing for Blocks 1 and 2 were dropped — both block files had been fully built but the landing card-descs still flagged them as stubs.

**What shipped this phase:**
- `src/units/unit-0/block-4.njk` — Source Dossier Work Day 1: Topic + Two Traditional Sources (full)
- `src/units/unit-0/block-5.njk` — Source Dossier Work Day 2: AI Source + Documentation (full)
- `src/units/unit-0/block-6.njk` — Source Dossier Due + Defense Rehearsal (full)
- `src/units/unit-0/block-7.njk` — Defenses + Unit Close (full, includes Unit 1 preview block)
- `src/units/unit-0/index.njk` — 4 "Stub." prefixes dropped, card-descs rewritten
- `src/units/unit-1/index.njk` — 2 "Stub." prefixes dropped (Blocks 1 + 2)

Site stays at 84 generated files (no new files; content fill-in only).

After this phase, **U0 + U1 + U3 are all at "deeply built" state** — every block has full 5-section content, every landing card-desc accurately reflects the file behind it. No false "stub" labels anywhere in U0 or U1.

---

## Previous TL;DR — EAL hub (kept for reference)

**The EAL hub is now live.** Matthew wrote ~150KB of EAL Support documents (10 docx files via Claude Cowork). The site previously *mentioned* "EAL Teacher Strategy Guide" in 5 places with no link to follow. This phase closed all those gaps:
- **11 new pages under `/foundations/eal/`**:
  - `/foundations/eal/` — the hub (For Students / AI as EAL tool / For Families / For Teachers)
  - `/foundations/eal/teacher-guide/` — full 8-section Teacher Strategy Guide with teacher-facing banner
  - `/foundations/eal/vocabulary/` — Master Vocabulary Reference with ~140 terms across 8 units, 5-language translations (Tamil / Hindi / French / Korean / Japanese), AI-assisted-translation disclaimer
  - `/foundations/eal/u0/` through `/foundations/eal/u7/` — 8 per-unit Pre-Teach handouts (15–17 terms each, with sentence stems, in-class activity, paired discussion prompt, and a link back to the multilingual reference)
- **6 integration updates** wire the EAL hub into the rest of the site:
  - `foundations/index.njk` — new EAL Support section
  - `foundations/for-parents.njk` — dead-end "EAL Teacher Strategy Guide" string now linked
  - `foundations/defending-your-work.njk` §8 + `foundations/notetaking.njk` §7 — "More EAL support →" links at the end of each EAL-relevant section
  - `units/unit-0/index.njk`, `units/unit-1/index.njk`, `units/unit-3/index.njk` — EAL Pre-Teach cards in the Resources panel

**Previous state (still current):** Foundations layer fully built (Welcome, Class Expectations 7-section, The Rubric 10-section, Notetaking, Defending Your Work, Peer Review, For Parents). Unit 1 fully complete with all 10 blocks + Goldilocks Report + 2 new AI partners. Habitability Zone Calculator integrated. Unit 0 + Unit 3 also fully built.

**Next-phase candidates:**
- Apply the AI Partner Deployment Plan (root-level docx) to existing AI partner pages — adds platform decisions (BoodleBox / NotebookLM / Gemini Gems / Flint) to launchUrl placeholders.
- Unit 2 (Surface Processes) skeleton. Add `/foundations/eal/u2/` card to Resources panel during build.
- Unit 5 (Hydrosphere) skeleton + trial-aware build — U5 is the trial unit. Add `/foundations/eal/u5/` card to Resources panel during build.
- U4 / U6 / U7 skeletons — add EAL Pre-Teach cards to Resources panel during each build.
- Another simulator brief (Cauvery / Land Allocation / Energy Mix all at v0-charter-only state).

After Unit 1 deep build: teach-order priority is **U2 → U4 → U5 → U6 → U7**. (U3 is fully built and the simulator behind it is functionally complete.)

The site is **LIVE on Vercel** — every push to `main` auto-deploys. Don't break the build. After any change, `npm run build` locally before committing.

---

## How to start Unit 1 (instructions for a fresh session)

1. **Read the project state below.** Most of the patterns you need already exist.
2. **Open the source docs:**
   - `/Earth and Environmental Science/Unit 1_ Earth and Universe/U1 Block Plans — LI + SC + Bell Ringers + Reflections.docx` — per-block Learning Intentions / Success Criteria / bell ringers / reflections (lift directly into each block's Story / Show / Reflect sections)
   - `/Earth and Environmental Science/Unit 1_ Earth and Universe/` UbD doc (drives the Story narrative + the assessment design)
   - `/Earth and Environmental Science/Unit 1_ Earth and Universe/Assessment Support/U1 Material — AI Partner Specs (Planet Hunter + Systems Diagrammer).docx` — for the two new AI partner pages
   - The Goldilocks Report assessment package (in the same Unit 1 folder)
3. **Extract docx content with the same Python pattern used before:**
   ```bash
   python3 -c "
   import zipfile
   from xml.etree import ElementTree as ET
   W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
   ns = {'w': W}
   path = '/path/to/file.docx'
   with zipfile.ZipFile(path) as z:
     with z.open('word/document.xml') as f:
       tree = ET.parse(f)
       for para in tree.getroot().iter(f'{{{W}}}p'):
         text = ''.join(t.text for t in para.iter(f'{{{W}}}t') if t.text)
         style_el = para.find('w:pPr/w:pStyle', ns)
         style = style_el.get(f'{{{W}}}val') if style_el is not None else ''
         prefix = '## ' if 'Heading2' in style else '# ' if 'Heading1' in style or 'Title' in style else ''
         if text.strip(): print(prefix + text)
   "
   ```
4. **Copy `src/units/unit-0/` as the structural template.** Unit 0 has 7 blocks with full content (per-block Story / Concepts / Do / Show / Reflect, AI callout, breadcrumbs, prev/next nav, NGSS standards). Unit 1 is the same shape — just different content and 10 blocks instead of 7.
5. **Use the Hybrid placeholder convention** for invented specifics (video titles, source URLs, choice-board options) — `.entry-card.placeholder` and `.choice.placeholder` classes already exist. The pattern is established in Unit 0 Blocks 1–3.
6. **Build the assessment page** at `src/units/unit-1/assessment-goldilocks-report.njk` using `src/units/unit-0/assessment-source-dossier.njk` or `src/units/unit-3/assessment-hazard-profile.njk` as the template (base.njk + .prose + breadcrumbs).
7. **Build the AI partner pages** at `src/ai-partners/planet-hunter.njk` and `src/ai-partners/systems-diagrammer.njk` using `src/ai-partners/the-source-evaluator.njk` as the structural template (7-section pattern: persona+scope, launch button, how to use, opening message, example exchange, watch-out-for, documentation reminder).
8. **Update `src/_data/nav.js` only if you're adding a top-nav item** (probably not for Unit 1 — it's just a sub-page of Units).
9. **Update `src/units/index.njk`** to refresh the Unit 1 card description from stub to real.
10. **`npm run build`** → verify no errors → commit + push (Vercel auto-deploys).

---

## Key project state (for a fresh session)

### Repos
- **Site:** https://github.com/matthewignash/hs-earth-env-site — deployed to Vercel from `main` (auto-deploy on push)
- **Simulator:** https://github.com/matthewignash/plate-tectonics-city-builder — sibling project; v1 at root, v2 in `v2/`

### Local paths
- Site: `/Users/imatthew/Documents/Claude/Projects/NGSS Science Standards/Earth and Environmental Science/hs-earth-env-site/`
- Simulator: `/Users/imatthew/Documents/Claude/Projects/NGSS Science Standards/Earth and Environmental Science/Plate-Tectonics-City-Builder/`
- Course content (docx sources): `/Users/imatthew/Documents/Claude/Projects/NGSS Science Standards/Earth and Environmental Science/`

### Stack
- **11ty v3** static site generator. Nunjucks templates (`.njk`). No build dependencies beyond 11ty.
- `npm run dev` for local server. `npm run build` for production output to `_site/`.
- No `innerHTML` anywhere in JS (DOMParser pattern for the simulator). Keep the convention.

### Layouts
- `src/_includes/layouts/base.njk` — wraps everything (nav, breadcrumbs, page header, main, footer). Reads `customLayout`, `heroLayout`, `breadcrumbs`, `extraStylesheets` from front matter.
- `src/_includes/layouts/block-page.njk` — extends base.njk via `customLayout: true`; renders the 5-section block-page structure with AI callout + bottom nav.

### Conventions to preserve
- Color palette and CSS variables: do not modify from the original mockup
- Block-page structure: **Story → Concepts → Do → Show → Reflect**
- Strand chips (K/U, T/T, C) in the block-page header — active/preview/faded as appropriate
- Breadcrumbs: Home › Units › Unit N › Block N
- Bottom navigation: Previous Block / Unit Map / Next Block
- AI partner callouts: visually distinct, list the partners relevant to the block, link out to `/ai-partners/<slug>/`, include the documentation reminder linking to `/student-hub/ai-documentation-template/`
- Submission callout: visually distinct from AI partner callout
- Placeholder cards: `.entry-card.placeholder` and `.choice.placeholder` for content that needs Matthew's specifics later (dashed border + "Placeholder" tag)

---

## What's built

### Foundations layer (complete — 7 pages)
- `foundations/index.njk`
- `foundations/opvl-framework.njk` (incl. AI as the 6th source type)
- `foundations/ai-documentation-protocol.njk`
- `foundations/class-expectations.njk`
- `foundations/the-rubric.njk`
- `foundations/how-to-use-this-site.njk`
- `foundations/how-to-use-ai-partners.njk`

### Unit 0 — Foundations (complete: 7 blocks + assessment)
- `units/unit-0/index.njk`
- `units/unit-0/block-1.njk` (Welcome + How We Work) — full content
- `units/unit-0/block-2.njk` (OPVL Deep Dive) — full content
- `units/unit-0/block-3.njk` (AI as a Source) — full content
- `units/unit-0/block-4.njk` through `block-7.njk` — stubs (header + meta + strand chips + one-paragraph description)
- `units/unit-0/assessment-source-dossier.njk` — full content

### Unit 3 — Plate Tectonics (complete: 12 blocks + 2 assessments + simulator)
- `units/unit-3/index.njk`
- `units/unit-3/block-1.njk` (Inside Earth + Boundary Types) — full content
- `units/unit-3/block-2.njk` (Subduction & Transform Deep Dive + Sim Demo) — full content
- `units/unit-3/block-3.njk` (Volcanism + Engineering Tech) — full content
- `units/unit-3/block-5.njk` (Case Study Jigsaw + Hazard Profile Due) — full content
- `units/unit-3/block-4.njk`, `block-6.njk` through `block-12.njk` — stubs
- `units/unit-3/assessment-hazard-profile.njk` — full content
- `units/unit-3/assessment-engineering-portfolio.njk` — full content
- `units/unit-3/tectonic-city-builder.njk` — simulator launcher (iframes v2 of the sim)

### Unit 1 — Earth and Universe (complete: landing + 10 blocks + assessment)
- `units/unit-1/index.njk` — full landing (anchor question, 10-block grid with real card descriptions, Goldilocks Report card, AI partners + resources panels)
- `units/unit-1/block-1.njk` (Phenomenon Launch) — full content; whole-class See/Guess/Need-to-know Do sequence
- `units/unit-1/block-2.njk` (Earth as Baseline) — full content; 3-path choice for first systems diagram; Systems Diagrammer introduced
- `units/unit-1/block-3.njk` (Mars as Calibration) — full content; inline Earth/Mars data table; causal-chain story
- `units/unit-1/block-4.njk` (Scale of the Cosmos) — full content; inline HZ table for 9 stars; Goldilocks Report assigned today
- `units/unit-1/block-5.njk` (Exoplanet Detection) — full content; 3-sentence transit definition callout
- `units/unit-1/block-6.njk` (Choose Your Exoplanet) — full content; inline 8-candidate table; Planet Hunter introduced
- `units/unit-1/block-7.njk` (Habitability Framework) — full content; 3-path choice (Solo / Pair-jigsaw / AI-coached); framework template feeds Block 8 draft
- `units/unit-1/block-8.njk` (Drafting Day) — full content; Kepler-22 b worked-example "Honest reading" quoted; AI gate flagged
- `units/unit-1/block-9.njk` (Stakeholder Q&A Prep) — full content; structured 3-phase rehearsal day; Defense Practice Partner introduced
- `units/unit-1/block-10.njk` (NASA Committee Defense) — full content; structured 4-phase Do with 6-category Q&A bank inline; unit reflection bookends Block 1
- `units/unit-1/assessment-goldilocks-report.njk` — full handout (GRASPS, 8-exoplanet table, 4 steps, two gates callout, format options, K/U+T/T+C rubric tables, AI Documentation pointer)
- `units/unit-1/habitability-zone-calculator.njk` — **launcher page** for the iframed Habitability Zone Calculator simulator; supports `?preset=` and `?compare=` URL passthrough to the iframe; linked from Blocks 4 / 6 / 7 / 8 and the Unit 1 landing

### AI Partners (7 of 16 — all 7 currently used in U0/U1/U3 are full)
- `ai-partners/index.njk` — hub landing with all 7 cards
- `ai-partners/the-skeptic.njk`
- `ai-partners/the-source-evaluator.njk`
- `ai-partners/plate-tectonics-tutor.njk`
- `ai-partners/engineering-coach.njk`
- `ai-partners/defense-practice-partner.njk`
- `ai-partners/planet-hunter.njk` — **full 7-section spec** (intro + launch placeholder + how-to + opening message + example exchange + watch-out-for + documentation reminder)
- `ai-partners/systems-diagrammer.njk` — **full 7-section spec** (same structure)

Each follows a 7-section template (persona+scope → launch button → how to use → opening message → example exchange → watch out for → documentation reminder). Launch URLs are placeholder (`launchUrl: ""` in front matter) — fill in when BoodleBox/Gemini Gems get deployed.

### Reference layer (1 entry per section + stubs visible on landings)
- `reference/index.njk`
- `reference/glossary/index.njk` (Liquefaction live + 9 "Coming soon" stub tiles for the other Unit 3 terms — non-clickable)
- `reference/glossary/liquefaction.njk` — full entry (canonical glossary template)
- `reference/case-studies/index.njk` (Tōhoku 2011 live + 8 "Coming soon" stub tiles for the other events)
- `reference/case-studies/tohoku-2011.njk` — full entry (canonical case-study template)
- `reference/simulator-hub/index.njk` — Tectonic City Builder + planned-simulator note for future units

### Student Hub (3 full pages + 2 stub pages)
- `student-hub/index.njk`
- `student-hub/ai-documentation-template.njk` — full (the working tool; distinct from the Foundations framework explainer)
- `student-hub/how-to-submit.njk` — full
- `student-hub/rubric-quick-reference.njk` — full
- `student-hub/choice-board-templates.njk` — stub
- `student-hub/calendar.njk` — stub

### Top-level
- `index.njk` (home with gradient hero)
- `404.njk` (custom not-found page)
- `units/index.njk` (lists all 8 units with full/stub status)

### Polish (Phase 10)
- 🌍 emoji SVG favicon at `assets/favicon.svg`
- Open Graph + Twitter card meta tags on every page
- Skip-to-main-content link (a11y)
- 6-section nav in the footer
- Mobile breakpoint at 640px (wide tables horizontal-scroll inside their container)
- Home page has a gradient hero with the course title

---

## Simulator state — see `Plate-Tectonics-City-Builder/v2/README.md` for full detail

- **v1 reference build** at `Plate-Tectonics-City-Builder/tectonic-city-builder.html` — immutable, kept as backup
- **v2 functionally complete client-side**: 5 named scenarios (Tōhoku / Cascadia / Anatolian / Merapi / Hawaii), isometric SVG sprites with composable tech overlays, 4 visual damage states, on-grid disaster animations (≤3s), 9 historical case studies (briefing + failure-mode-aware debrief + standalone library), historical-accuracy scoring (4th component, 10%)
- **v2 Phase E DEFERRED**: GAS-deployed web app + Sessions Sheet auto-logging + "My Cities" past attempts + teacher dashboard. Scaffolded at `Plate-Tectonics-City-Builder/v2/Code.gs`, `appsscript.json`, `SETUP.md`. Matthew runs the 11-step `SETUP.md` walkthrough when ready to deploy.
- **Site iframes v2** at `/units/unit-3/tectonic-city-builder/` (path: `/assets/simulators/v2/index.html`). v1 still available at `/assets/simulators/tectonic-city-builder.html` for fallback.
- **Sync script:** `npm run sync-simulator-v2` (in the site repo) copies the 7 v2 runtime files (HTML/CSS/JS only, no docs or GAS files) from `../Plate-Tectonics-City-Builder/v2/` into `src/assets/simulators/v2/`. Run after simulator changes; commit; push; Vercel rebuilds.

---

## What's stubbed or missing (priority-ordered)

### PRIORITY 1 — Unit 1 (Earth and Universe), 10 blocks + 1 assessment + 2 AI partners

Content sources to use:
- `Unit 1_ Earth and Universe/U1 Block Plans — LI + SC + Bell Ringers + Reflections.docx` — has LI, SC, bell ringer, and reflection per block ready to drop in
- `Unit 1_ Earth and Universe/` UbD doc — drives Stage 1/2/3 content per block + the assessment
- `Unit 1_ Earth and Universe/Assessment Support/` — 6 files (Calibration Profiles, Exoplanet Data Cards, Quantitative Lookup Tables, Framework Template + Q&A Bank, AI Partner Specs, Worked Example Kepler-22b)
- Goldilocks Report assessment package
- AI partners that need linking from U1 blocks: **Planet Hunter**, **Systems Diagrammer**

Pages to build:
- `units/unit-1/index.njk` (unit landing — block table + assessment link + AI partners + resources)
- `units/unit-1/block-1.njk` through `block-10.njk` (use `block-page.njk` layout, mirror U0/U3 structure; pick which blocks get full content via the Hybrid pattern vs stubs)
- `units/unit-1/assessment-goldilocks-report.njk` (mirror the assessment-source-dossier.njk pattern)
- `ai-partners/planet-hunter.njk` + `ai-partners/systems-diagrammer.njk` (mirror `the-source-evaluator.njk`)
- Update `units/index.njk` Unit 1 card description from stub to real
- Update `ai-partners/index.njk` to include the 2 new partners (or refresh stub language)

### PRIORITY 2 — Remaining 11 AI Partner pages

Specs are in:
- `Unit 2_ Surface Processes/Assessment Support/U2 Material — AI Partner Spec (Field Geologist).docx`
- `AI Partner Specifications (U4-U7 combined).docx` — Climate Modeler, Policy Aide, Hydrologist, Stakeholder Voice, Agronomist, Ecologist, Energy Analyst, Op-Ed Editor

Pages to build (11):
- `ai-partners/planet-hunter.njk` (covered in PRIORITY 1)
- `ai-partners/systems-diagrammer.njk` (covered in PRIORITY 1)
- `ai-partners/field-geologist.njk`
- `ai-partners/climate-modeler.njk`
- `ai-partners/policy-aide.njk`
- `ai-partners/hydrologist.njk`
- `ai-partners/stakeholder-voice.njk`
- `ai-partners/agronomist.njk`
- `ai-partners/ecologist.njk`
- `ai-partners/energy-analyst.njk`
- `ai-partners/op-ed-editor.njk`

### PRIORITY 3 — Unit 2 (Surface Processes), 9 blocks + 1 assessment

Same pattern. Sources:
- `Unit 2_ Surface Processes/U2 Block Plans...docx`
- `Unit 2_ Surface Processes/` UbD + Assessment + Assessment Support (4 files)
- AI partner: Field Geologist
- Assessment: Landscape Reading

### PRIORITY 4–7 — Units 4, 5, 6, 7 (in teaching order)

For each:
- Pull from `U{X} Block Plans...docx` for per-block LI/SC/bell ringer/reflection
- Pull from `Unit X_ .../` for UbD + Assessment + Assessment Support
- Identify and link the AI partners specific to each unit
- Mirror U0/U1/U3 structure

Block counts (from Matthew's note):
- U4 Climate: 10 blocks + Chennai Climate Brief assessment
- U5 Hydrosphere: 10 blocks + Position Paper assessment
- U6 Biosphere & Land Use: 10 blocks + Sustainable Land Plan assessment
- U7 Energy & Sustainability: 10 blocks + Energy Mix Design + Op-Ed assessment + Year-End Synthesis

### PRIORITY 8 — Reference layer (expand from current 1+1+1)

Build these as their own template-driven sections:
- `reference/glossary/` — one page per term, sourced from the Master Vocabulary Reference doc (Liquefaction exists as the template)
- `reference/case-studies/` — U3 has a 9-case library (Tōhoku 2011 done; 8 stubs); U5 has 8 water-rights cases; U4 has 8 adaptation challenges; U6 has 8 region cards; U7 has 8 city energy cards
- `reference/simulator-hub/` — landing exists; add a per-unit simulator entry as future simulators ship

### PRIORITY 9 — Student Hub remaining

- `student-hub/choice-board-templates.njk` — stubbed; needs full content
- `student-hub/calendar.njk` — stubbed; needs Google Calendar embed or static term-by-term map

### PRIORITY 10 — Resources Library pages (NOT started)

The Resources Library doc (`/Earth and Environmental Science/Resources Library (Earth & Env, with OPVL tags).docx`) has the content for the site's Resources layer.

Per Matthew's structure choice (hybrid), build:
- `reference/resources/index.njk` (overview + section index)
- `reference/resources/data-sources.njk` (Section 1 — Cross-cutting data, ~8 entries)
- `reference/resources/simulators.njk` (Section 2 — external sims incl. HHMI BioInteractive as a hub, ~7 entries)
- `reference/resources/reading.njk` (Section 3 — journalism, ~4 entries)
- `reference/resources/ai-tools.njk` (Section 4 — AI tools + AI literacy, ~6 entries)
- `reference/resources/indian-sources.njk` (Section 5 — dedicated Indian section, ~12 entries)
- `reference/resources/tools.njk` (Section 6 — student tools like Zotero, Datawrapper, ~4 entries)

For each entry, render: name (linked), URL, one-line description, OPVL grid (4 rows: O / P / V / L). The Resources docx has this content per resource.

Per-unit selected sources (Sections 7–14 of the docx) should appear as a "Selected Sources" panel on each unit's index page (`units/unit-X/index.njk`). Each unit has 5–8 unit-specific resources, some of which are "See cross-cutting" stubs that link back to the main Resources sections.

### PRIORITY 11 — Misconception probe pages (NOT started)

The Misconception Probe Bank doc (`/Earth and Environmental Science/Misconception Probe Bank (Earth & Env, 12 probes).docx`) contains 12 probes that should each become a page under:
- `foundations/misconception-probes/index.njk` (overview + index)
- `foundations/misconception-probes/probe-1-source.njk` through `probe-12-net-zero.njk`

Per-page structure (mirror Keeley layout):
- Banner with probe number, code (U0–U7), title
- Scenario
- The N student voices (use the existing typography for character voices — could be cards or list)
- "Circle and explain" instruction
- Lined writing area (could be a styled `<div class="writing-lines">`)
- Hide teacher notes from students (use a `?teacher=true` query param or a separate `/teacher/` path)

These are linked from the relevant block pages (e.g., probe 6 "What Causes Earthquakes?" is linked from U3 Block 3).

---

## Deploy state

- **Site:** live on Vercel from `main` branch of `matthewignash/hs-earth-env-site`. Auto-deploys on push (~30–60 seconds per build). `vercel.json` sets `trailingSlash: true` to match the site's URL scheme.
- **Simulator runtime in the site:** `/assets/simulators/v2/` (7 runtime files). Update via `npm run sync-simulator-v2` from the site root, then commit + push.
- **Simulator v1 backup:** `/assets/simulators/tectonic-city-builder.html` (single file). Update via `npm run sync-simulator` if needed.
- **Simulator GAS deploy:** not yet live — Phase E waiting for Matthew to run `Plate-Tectonics-City-Builder/v2/SETUP.md`.

---

## Future simulator builds to consider (NOT yet stubbed)

The Tectonic City Builder is currently the only simulator. The course would benefit from parallel simulators for other units — but be selective; not every unit needs one. Highest-priority candidates:

1. **Cauvery Allocation Simulator (U5)** — adjust water allocations between Karnataka and Tamil Nadu, see consequences for farmers / urban / ecosystem / Indigenous communities. Pareto-style outcomes. Would directly support Position Paper.
2. **Habitability Zone Calculator (U1)** — adjust planet mass, distance, star type, atmosphere; see real-time surface temp, water state, atmospheric retention. Generate your own exoplanet against the framework. **(Note: this would be a natural complement to Unit 1, the next build.)**
3. **Multi-Objective Land Allocation Optimizer (U6)** — 100 km² grid, allocate land uses, real-time scoring on yield/biodiversity/carbon/livelihoods/equity. Pareto frontier visualization.
4. **Energy Mix Designer (U7)** — drag-drop sources, see emissions / cost / land use / intermittency / jobs / lifecycle CO₂.

If/when these get briefs, create them as **sibling Claude Code projects** at the same level as `hs-earth-env-site/` and `Plate-Tectonics-City-Builder/`, then embed via `<iframe>` from the relevant block page. Do not build inside `hs-earth-env-site`; keep simulators decoupled so they can deploy independently. Use the same sync-script pattern (`npm run sync-simulator-<name>`).

---

## Notes for the next session

- 11ty is the SSG. Use the existing `.eleventy.js` config; don't add a build step.
- Layouts live in `src/_includes/layouts/`. Don't duplicate; extend.
- When in doubt, copy a U0 or U3 block file as a starting point — those are the canonical references for the block-page pattern.
- `npm run build` after any change. The site auto-deploys on push to Vercel — broken builds break the live URL.
- File-size limits (per CLAUDE.md): function body 25 lines, file 300 lines, nesting depth 3. The CSS file exceeds 300 by design (block-page.css is a separate file to compensate). For new big features, split into a separate stylesheet rather than blow the budget.
- Hybrid content pattern: when you'd otherwise invent a specific (video URL, source title, choice-board option name), wrap it as a `.placeholder` card with a "TBD" prefix. Matthew swaps these later when he has the real material.
- Vercel config: `vercel.json` sets `trailingSlash: true`. Don't change without testing — every URL in the site is `/path/` style.
- The README has setup + deploy instructions; keep it current.
- **For Unit 1 specifically**: the canonical Hybrid block-page reference is `src/units/unit-0/block-1.njk` (Welcome + How We Work). It mixes real links (to Foundations pages) with `.placeholder` cards for unbuilt specifics. Copy that file's structure when building Unit 1 Block 1.
