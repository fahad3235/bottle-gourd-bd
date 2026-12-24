# Bottle Gourd BD — লাউ

Offline bilingual (English / বাংলা) guide to bottle gourd (*Lagenaria siceraria*, লাউ) in Bangladesh: national production, the yield gap, BARI Lau varieties, sowing windows, trellis and pollination, the bitter-lau safety warning, a field planner, a nutrition calculator, a harvest log and a quiz.

**Live site:** https://fahad3235.github.io/bottle-gourd-bd/
**Repository:** https://github.com/fahad3235/bottle-gourd-bd

## Problem

Lau is one of Bangladesh's most familiar vegetables — 339 thousand tonnes in 2024-25 (BBS) — yet the numbers a grower meets disagree with each other: a national average near 16 t/ha, BARI variety potentials of 40–85 t/ha (with the handbook's own text and summary table disagreeing for Lau-3, Lau-4 and Lau-5), and an FRG 2024 yield goal of 60 t/ha. Sowing windows also differ between BAMIS and the NCTB textbook. And one safety fact is rarely printed anywhere: bitter-tasting lau carries toxic cucurbitacins and its juice has killed people. This app puts the verified figures side by side, labelled by source, and never averages away a disagreement.

## Features

1. **Guide** — 8 source-labelled fact cards: identity and 10,000-year history, BBS production (284k → 313k → 339k tonnes, lau shak counted separately), the yield gap kept apart, BARI Lau-1 to Lau-5 with text-vs-table disagreements, sowing windows and seed rates, trellis/bees/fingernail harvest test, the bitter-lau warning (highlighted), and fruit-vs-shak-vs-dried-shell uses.
2. **Varieties & look-alike** — 9 searchable, favouritable cards: BARI Lau-1…Lau-5, BARI Seeta Lau-1, local/homestead types, NCTB-named hybrids (labelled as a textbook claim, registration unverified), and ash gourd / চালকুমড়া clearly marked NOT bottle gourd.
3. **Planner** — land in decimal (শতক) → hectares, estimated harvest at three labelled yield levels (national ~16.1 t/ha calculated from BBS 2024-25; BARI Lau-2 potential low end 45 t/ha; FRG 2024 goal 60 t/ha), full labelled range, pits at 2 × 2 m and plants at 2 per pit, seed by BAMIS (4–5 g/decimal) and by polybag method (800–1,000 g/ha) shown apart with a warning. Sowing-date helper gives the +60 to +70 day first-harvest window and flags which source's window the date falls in (BAMIS Aug–Oct / Feb–May, NCTB Aug–Nov, November flagged as disagreement).
4. **Nutrition** — grams of raw bottle gourd → 10 nutrients from USDA FoodData Central FDC 169232 (14 kcal, 95.5 g water, 150 mg potassium per 100 g), with the bitter-fruit warning repeated.
5. **Harvest log** — date/kg/note entries saved only in the browser (localStorage), with validation (real date, not future, kg bounds, 120-char note), totals, delete, JSON export/import with validation, and type-DELETE erase.
6. **Quiz** — 8 bilingual questions with explanations and a saved best score.

Full English/বাংলা toggle with Bengali numerals; language, favourites, log and quiz best persist on-device. Works fully offline; no network calls, no tracking.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds all data and pure calculators (UMD-style: browser global + Node `module.exports` for tests); `js/app.js` renders the UI. No dependencies, no build step.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/bottle-gourd-bd.git
cd bottle-gourd-bd
# open index.html in a browser, or serve it:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` (data/calculators), `js/app.js` (UI strings/rendering) or `css/styles.css`, then reload. Keep every fact's source label attached, and keep disagreeing figures apart.

## Environment

No environment variables, no secrets, no API keys.

## Testing

```bash
node tests/run-tests.js   # unit tests for data integrity + calculators
node tests/smoke.mjs      # headless-Chromium smoke at 1280px and 390px (needs Playwright chromium_headless_shell in ~/.cache/ms-playwright)
```

Results at release: **159/159 unit tests** and **48/48 smoke checks** passed (see `TEST_RESULTS.md`).

## Deployment

Static site; deployed on GitHub Pages from the `main` branch root. Any static host works — upload the folder as-is.

## Limitations

- Facts were web-checked on 2026-12-24 from secondary reviews of BBS/BARI/BAMIS publications, not the printed originals; figures are labelled with their source chain.
- BBS lists the crop as "water gourd"; mapping that table to bottle gourd is a labelled assumption, stated in the app.
- BARI handbook yield potentials are trial figures, and for Lau-3/4/5 the handbook text and table disagree; both are shown. A table-only "Lau-6 (2024)" repeats Lau-5's text, so no Lau-6 figure is quoted.
- Hybrid names (Nawab, Sultan, Diana, Moyna) come from the NCTB textbook only; registration/yield unverified — the app says so.
- No live prices, no medical claims, no pesticide or fertiliser doses. For seed, fertiliser and pest decisions, ask your Upazila agriculture officer.
- The bitter-lau warning is general safety information, not medical advice; anyone unwell after eating bitter gourd should go to hospital immediately.

## Status

PUBLISHED_AND_VERIFIED — run #734 of the Muse Project Factory (2026-12-24, 15:00 slot). Public repo + live GitHub Pages, verified after push.
