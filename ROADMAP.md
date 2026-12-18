# Ex Cineribus — Live Development Roadmap

> **Source of Truth for `#roadmap`:** This file in `main` holds the canonical, always-current milestone checklist so `#roadmap` stays accurate in any chat or environment. Update `ROADMAP.md` alongside `README.md` on every milestone or release patch.

- **Live Branch / Commit:** `main` (`ExC-v79-combat-imbuement`)
- **Active Shell Version:** `ex-cineribus-shell-v79` (`sw.js`)
- **Last Updated:** 2026-12-17

## Next Up — Playtesting QoL & UX Milestones (Ordered Least → Heaviest Workload)

- [ ] **1. Combat Quick-Rules — Table Playtesting Polish** *(Ongoing / Optional)*
  - Continue fine-tuning the Combat Quick-Rules overlay modal (`#combat-rules-modal`) based on live table playtesting feedback.

## Content Ingestion & Long-Term Milestones

- [x] **Verbatim Section Book Ingestion (`Reference` Tab — GM-Only)** *(Completed in `v74`)*
  - All 137 pages of the official GH2e Section Book ingested verbatim across 13 modular GM-only batch files (`data/sections-book-01.js`–`13.js`, **583 verified sections**, `§§ 2.1–136.5`; p. 137 blank), wired into `index.html` only (strictly excluded from `player.html`) and cached in `sw.js`.
- [ ] **Optional Puzzle Book Visual Viewer (`Reference` Tab)**
  - Spoiler-gated visual page viewer if physical Puzzle Book pages are scanned.
- [ ] **Milestone 9 — Character Build & Level-Up Planner**
- [ ] **Milestone 10 — Mobile-First Refinement**
- [ ] **Milestone 11 — Campaign Profiles (Multi-Campaign Switcher)**

## Completed & Live Milestones

- [x] **`v79` — Combat Tab Monster Imbuement & Campaign Sheet Auto-Sync:** Added official GH2e Appendix F (p. 67) Monster Imbuement mechanics to the GM Combat Tab with a clean `Imbued` checkbox (and conditional `+ Advanced` checkbox when enabled), exact X-Haven Assistant Monster AMD deck swaps (Base `20` → Imbued `22`: `-3× -1`, `+3× +1`, `+1× +2 Muddle`, `+1× +0 Poison` → Advanced Imbued `24`: `-1× -2`, `-2× +0`, `+1× +3`, `+2× +1 Heal 1`, `+1× +1 Curse`, `+1× +0 Wound`), authentic X-Haven card faces & skull corner badges (`assets/attack/imbue.png`, `advancedImbue.png`, `plus2muddle.png`, `plus0poison.png`, `plus3.png`, `plus1heal1.png`, `plus1curse.png`, `plus0wound.png`), full Undo/Redo, `localStorage` persistence, and automatic Campaign Sheet Imbuement Track updates (`+1` / `+2` boxes + automatic `+1 Prosperity` on 4th-box row milestones & Section alerts on 8th-box row milestones) in the `✓ Complete` Scenario Wizard (`js/complete-scenario.js` & `js/campaign-sheet.js`).

- [x] **`v78` — Dual Map (High-Res GH2e World Map + Official Gloomhaven City Map) & Touchscreen Gestures:** Upgraded the World Map to a sharper `2000×2000` WebP (`assets/world_map.webp`, 1:1 grid framing with the `2500×2500` GH2e board), integrated the official *Jaws of the Lion* Gloomhaven City Map (`assets/city_map.webp`, `1865×1429`) with a modular `js/world-map.js` controller, mapped all 13 campaign Gloomhaven City locations from `campaign.json` to verified coordinates (with transparent `Approx. canon location` labeling for *The Sleeping Lion Inn*) plus toggleable official GH2e District Labels (17 districts), wired `Lore > Locations` `City Inset →` buttons and cross-links between World & City pins, and added full mobile/tablet touchscreen gestures (1-finger pan, 2-finger midpoint-anchored pinch-to-zoom up to `3×`, double-tap zoom, `8px` tap-vs-drag pin disambiguation, and expanded touch hit targets) while keeping desktop cursor-anchored wheel zoom & drag intact.

- [x] **`v77` — Achievements Tab Redundancy Audit & Narrow Scope:** Audited `view-achievements` against the Reference tab, removed duplicate City Event, Road Event, Personal Quest deck, and Item/Gear feeds (adding a subtle `Event Decks in Reference →` quick-jump button in the header), added explicit `Party Achievements` category support, expanded `Character Milestones` to include Personal Quest completions alongside Joined Party, Retired, and KIA entries with clean milestone badges, added all 20 official GH2e Global Achievement sticker banners (`assets/achievements/G2*.webp`, precached in `sw.js`) with multi-piece progress bars & partial overlays (e.g., *Ancient Technology* `1/5`), renamed the tab to `Achievements` across `index.html`, `player.html`, `js/home-nav.js`, and `README.md`, and added narrow-scope & banner E2E assertions in `tests/verify-browser.mjs`.
- [x] **`v76` — Compact Grouped Section Book Sidebar & Auto-Read Completed Scenarios:** Reorganized the GM Section Book sidebar (`js/books-ui.js`) from a 277-card flat list into compact filter tabs (`Campaign` default, `Active`, `Read`, `Standalone`, `All`), live search, and collapsible `<details>` accordions grouped by Scenario and Standalone category; added automatic campaign-derived Read status in `js/books-engine.js` so all completed campaign scenario sections and triggered Campaign Sheet milestones are automatically marked `Read ✓` (with manual GM toggle override) without modifying `campaign.json`.
- [x] **`v75` — Section Link Fix & Cross-Section Validation:** Fixed `§ 119.3` (*Imbuement 60*) choice link in `data/sections-book-13.js` to resolve *Challenger’s Rift* (`'S'`, § 100.1), added automated cross-section `choices[].targetSection` validation (186 choice links verified) to `tests/verify-assets.mjs`, and bumped `sw.js` (`ex-cineribus-shell-v75`).
- [x] **`v74` — Complete GM-Only Verbatim Section Book (pp. 1–137, 583 Sections):** Ingested the entire official Gloomhaven 2nd Edition Section Book verbatim across 13 modular GM-only data files (`data/sections-book-01.js`–`13.js`, covering `§§ 2.1–136.5` with visually verified GH2e condition, element, faction, item, and class icons). Wired into `index.html` only (strictly excluded from `player.html`), cached in `sw.js` (`ex-cineribus-shell-v74`), and verified with `node --check`, `tests/verify-assets.mjs`, and `tests/verify-browser.mjs`.
- [x] **`v73` — Clean Book-First Rulebook Viewing Optimization:** Refactored `js/rulebook-ui.js` to remove the stacked 21-card section wall in favor of a compact 2-row book-first toolbar (grouped Chapter `<select>` dropdown + full-text Search input on Row 1; `Prev`, `Page [N] / 74` jump, `Next`, `ToC (p. 2)`, collapsible `Quick Table` toggle, and `Zoom` lightbox on Row 2) with the intact official rulebook page rendered immediately below. Preserved GM/Player spoiler gating on Appendices E & F (pp. 66–67) and updated `tests/verify-browser.mjs` E2E assertions.
- [x] **`v72` (`32f87e4`) — Official 74-Page GH2e Rulebook & Combat Quick-Rules:** Added searchable **Rulebook** sub-tab inside **Reference** (`js/rulebook-ui.js` + `data/rulebook-core.js`, `data/rulebook-campaign.js`, and GM-only `data/rulebook-gm-spoilers.js`) paired with all 74 intact rendered official WebP pages (`assets/rulebook/p01.webp`–`p74.webp`), zoom lightbox, verified quick-reference tables (Scenario Level, Conditions, Prosperity Items, Enhancement Costs), strict Player spoiler-gating on Appendices E & F (pp. 66–67), and a **Combat Quick-Rules** overlay button (`#combat-quick-rules-btn`) in the Combat top bar.
- [x] **`v71` (`21c2dd8` / `b7c2708`) — Unified Lore Tab (Guilds & Factions · People of Interest · Locations):** Consolidated three separate tabs into one modular `js/lore-view.js` codex strictly scoped to rulebook background and scenario-timeline context (zero reputation tracking — Campaign Sheet is the sole mechanical source of truth). Added custom thematic SVGs for Sin-Ra Syndicate (Black Card), Temple of the Great Oak (Oak Tree), and The Vigil (Watchful Eye), affiliation/region filters, guild-to-person cross-links, legacy tab auto-migration, and updated E2E checks.
- [x] **`v70` (`4a9b2f6`) — Combat Bottom-Bar Element Tracker:** Moved `#combat-elements-bar` into the sticky `#combat-bottom-bar` directly to the right of `#combat-amd-bar`, with E2E placement coverage in `tests/verify-browser.mjs`.
- [x] **`v69` (`a11feef`) — Reference Tab UX & Player Spoiler-Gating:** Renamed Books → Reference; removed `Drawn` event state; added GM `Add to Deck` button; capped `Recent Activity` to last 3; stripped spoiler setup/section data from `player.html`; locked Player Campaign Sheet read-only and removed `#builder-show-locked`.
- [x] **`v67`–`v68` — Road & City Events + Auto-Sync:** Full 100/100 City Events and 77/77 Road Events (including `RE-12` fix) with one-click Campaign Sheet & Deck auto-sync.
- [x] **`v66` — Complete Scenario Book:** All 101 GH2e scenarios ingested across 21 modular batch files (`data/scenarios-book-01.js`–`21.js`).
- [x] **`v49`–`v50` & Milestones 1–8:** Integrated Combat Helper (X-Haven Assistant architecture), Campaign Sheet, Flowchart Redesign, Story So Far (`#storytime`, Chapters I–IX + 2 Interludes with `Charon` narration), Character Builder, and offline zero-CDN PWA architecture.

## Release Maintenance Checklist

- Exclude `campaign.json` from patch zips unless strictly required.
- Always include updated `README.md` and `ROADMAP.md` in release patch zips.
- Run `node --check`, `node tests/verify-assets.mjs` (0 errors), and audit `tests/verify-browser.mjs` on both `index.html` and `player.html` before packaging.
- Preview UI changes in Canvas (with live GM / Player View toggle) before pushing live.
