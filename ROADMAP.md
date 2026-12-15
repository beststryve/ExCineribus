# Ex Cineribus — Live Development Roadmap

> **Source of Truth for `#roadmap`:** This file in `main` holds the canonical, always-current milestone checklist so `#roadmap` stays accurate in any chat or environment. Update `ROADMAP.md` alongside `README.md` on every milestone or release patch.

- **Live Branch / Commit:** `main` @ `4a9b2f6` (`ExC-v70-combat-elements-patch`)
- **Active Shell Version:** `ex-cineribus-shell-v70` (`sw.js`)
- **Last Updated:** 2026-12-14

## Next Up — Playtesting QoL & UX Milestones (Ordered Least → Heaviest Workload)

- [ ] **1. Guilds & Factions Tab — Narrow Focus** *(Lightest)*
  - Streamline `renderFactions()` (`js/views-and-events.js`) to cut noise and focus cleanly on core factions, standings, and Campaign Sheet alignment.
- [ ] **2. People Tab — UX Pass** *(Light)*
  - Restyle `renderFigures()` (`js/views-and-events.js`) to match the Ex Cineribus crimson/gold theme and improve navigation (search, filters/grouping, and clearer card hierarchy).
- [ ] **3. Achievements Tab — Redundancy Audit & Narrow Scope** *(Light–Medium)*
  - Audit `view-achievements` against the **Reference** tab, remove duplicate Road/City Event feeds, and focus the tab strictly on **Achievements** and **Character Milestones** (including tab label and `tests/verify-browser.mjs` updates).
- [ ] **4. Locations Tab — UX Pass** *(Medium)*
  - Restyle `view-recorded-locations` (`renderLocationsAndUnlocks()`) to match the theme and improve navigation across unlocked and completed locations (filters, search, scannable layout, cross-links).
- [ ] **5. World Map Tab — Touchscreen Functionality** *(Medium–Heavy)*
  - Add mobile/tablet touch gestures (1-finger pan, 2-finger pinch-to-zoom, tap-vs-drag pin disambiguation, proper `touch-action` handling) to `renderWorldMap()` without breaking desktop mouse controls.
- [ ] **6. Combat Tab — Imbuement Functionality** *(Heaviest)*
  - Add GH2e Imbuement mechanics and UI to the Combat engine (`js/combat.js`, `js/combat-ux.js`, `js/views-and-events.js`) with full undo/redo, persistence, round/reset handling, and Playwright E2E coverage.

## Content Ingestion & Long-Term Milestones

- [ ] **Verbatim Section Book Ingestion (`Reference` Tab — GM-Only)**
  - Waiting on scanned physical GH2e Section Book PDF; ingest into GM-only `data/sections-book-01.js`+ (`data/sections-db.js`), cross-checked against `Lurkars/gloomhavensecretariat` (358 main campaign sections). Wire into `index.html` only (excluded from `player.html`), `sw.js`, `README.md`, and `ROADMAP.md`.
- [ ] **Optional Puzzle Book Visual Viewer (`Reference` Tab)**
  - Spoiler-gated visual page viewer if physical Puzzle Book pages are scanned.
- [ ] **Milestone 9 — Character Build & Level-Up Planner**
- [ ] **Milestone 10 — Mobile-First Refinement**
- [ ] **Milestone 11 — Campaign Profiles (Multi-Campaign Switcher)**

## Completed & Live Milestones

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
