# Test results — bottle-gourd-bd

Run #734, 2026-12-24 (15:00 slot). All results below are from real runs in the factory VM.

## Unit tests — `node tests/run-tests.js`

**159/159 passed.**

Covers: 8 fact cards / 9 variety cards / 8 quiz questions / 10 nutrients / 3 yield levels; EN+BN completeness and Bengali-script presence on every card; kind counts (6 BARI, 2 local, 1 look-alike); unique ids; look-alike marked NOT bottle gourd; no Lau-6 figure quoted; bitter-lau warning and yield-gap wording present; quiz options/answer range/explanations; nutrient and yield-level integrity ([16.1, 45, 60] t/ha); Bengali numerals; planner math at 100 decimal (0.404686 ha, yields 6,515 / 18,211 / 24,281 kg, range, 1,011 pits, 2,022 plants, BAMIS seed 400–500 g, polybag seed 323.75–404.69 g, direct > polybag); planner rejection of 0/negative/huge/bad level; date arithmetic (+60/+70 days, invalid dates rejected); sowing windows (Sep rabi, Nov NCTB-only, Mar summer, Jun outside, invalid rejected); nutrition at 200 g (28 kcal, 191 g water, 300 mg potassium) and bounds; harvest-entry validation (bad date, zero kg, long note, null).

## Browser smoke — `node tests/smoke.mjs`

**48/48 passed** (24 checks × 1280px and 390px, headless Chromium over `file://`, CDP).

Covers per width: title, 6 tabs, 8 fact cards, লাউ visible, no horizontal overflow, 9 variety cards, search narrows to 1, empty state, favourite persisted to localStorage, favourites filter, planner calculation (6,515 and 24,281 kg), both seed methods shown (400 g and 323.75 g), invalid planner input rejected, sowing helper (2026-10-31 → 2026-11-10), nutrition calculation (191 g water, 300 mg potassium), log empty state, log add, future-date entry rejected, DELETE erase, 8 quiz questions, বাংলা toggle, language persisted, 0 page errors, 0 network requests.

## Syntax

`node --check js/core.js` and `node --check js/app.js` — OK.
