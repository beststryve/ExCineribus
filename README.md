# Ex Cineribus — Gloomhaven 2nd Edition Campaign & Combat Companion

A private, non-commercial Progressive Web App (PWA) built for our tabletop group's **Gloomhaven: Second Edition** campaign (*Ex Cineribus*). It combines a spoiler-controlled campaign tracker with an integrated single-device Combat Helper modeled after [X-Haven Assistant](https://github.com/Tarmslitaren/FrosthavenAssistant) and a Character Builder powered by [Gloomhaven Card Browser](https://github.com/cmlenius/gloomhaven-card-browser).

> **Unofficial Fan Project:** This repository is a personal, non-commercial fan companion created for private tabletop play. It is not affiliated with, endorsed by, or sponsored by Cephalofair Games LLC.

---

## Features

- **GM & Player Views:**
  - `index.html` — PIN-protected GM dashboard for editing campaign progress, adding scenarios/events, and publishing `campaign.json` updates.
  - `player.html` — Unlocked, read-only Player Dashboard that auto-syncs with `campaign.json` and keeps uncompleted unlocked scenarios hidden from spoiler-sensitive tabs.
- **Campaign Tracking:** Chronological **Timeline**, **Reference** tab (Scenario Book, GM-only Section Book, Road/City Event tracker & Official 74-Page GH2e Rulebook), **Campaign Sheet**, **Story So Far**, interactive **World Map & Gloomhaven City Map** (high-res GH2e World Map + *Jaws of the Lion* City Map with 13 mapped campaign locations, official GH2e district labels, *Journey So Far* route overlay, and full mobile pinch/pan/double-tap touchscreen controls), **Party**, **Lore** (unified Guilds & Factions, People of Interest & Locations codex), and **Achievements** (Global/Party achievements, class unlocks & character milestones).
- **Character Builder & Class Deck Guides:** Auto-unlocks starting classes and campaign-unlocked classes (with a GM-only spoiler toggle), loads Gloomhaven 2nd Edition ability cards, character mats, and perk sheets on demand from [Gloomhaven Card Browser](https://www.gloomhavencards.com/gh2/characters), and includes a lazy-loaded 2-tab **Class Deck Guides** view (`Ability Cards` | `Class Deck Guides`) covering all 18 GH2e classes—featuring dynamically computed full Lv 1–9 decks with one-click **Load Lv X Deck** and **Highlight in Cards** for 14 verified community guides plus direct links to the [r/Gloomhaven GH2e Class Resources Wiki](https://www.reddit.com/r/Gloomhaven/wiki/class_resources/gh2e/).
- **Integrated Combat Tab (Single-Device):** Built for local tabletop play without network/server sync. Includes GH2e scenario room-by-room monster spawns, visual monster/boss stat cards and ability decks, initiative turn progression with soft numpad, standee `1–10` picker, HP/Shield/condition tracking, Monster/Ally Attack Modifier Decks with full **GH2e Monster Imbuement & Advanced Imbuement** support (Appendix F deck swaps, X-Haven skull corner badges, and automatic Campaign Sheet Imbuement Track completion rewards), and a sticky bottom-bar element tracker docked beside the Enemy AMD.
- **Installable Offline PWA:** Includes `manifest.webmanifest`, `player-manifest.webmanifest`, a Service Worker (`sw.js`, `ex-cineribus-shell-v85`), and zero-bundler on-demand lazy script packs (`js/lazy-loader.js`) for fast cold-boot and full offline GitHub Pages / tablet play.

---

## Credits & Acknowledgments

This project stands on the shoulders of outstanding open-source work by the Gloomhaven community:

- **[X-Haven Assistant](https://github.com/Tarmslitaren/FrosthavenAssistant)** by **Tarmslitaren** and contributors — The Combat tab's GH2e scenario data, monster stat/ability definitions, card layouts, icons, and turn/condition mechanics are adapted directly from X-Haven Assistant (licensed under **GNU AGPL-3.0**). If you are looking for a full-featured, cross-platform, networked tabletop companion app, please use and support the official X-Haven Assistant on [GitHub](https://github.com/Tarmslitaren/FrosthavenAssistant), the [App Store](https://apps.apple.com/us/app/x-haven-assistant/id1639494414), or [Google Play](https://play.google.com/store/apps/details?id=com.tarmslitaren.frosthaven_assistant&hl=en_US).
- **[Gloomhaven Card Browser](https://github.com/cmlenius/gloomhaven-card-browser)** ([gloomhavencards.com](https://www.gloomhavencards.com/gh2/characters)) by **cmlenius** and contributors — Source for Gloomhaven 2nd Edition character ability card metadata, card art, and character mat/perk sheets used in the Character Builder tab.
- **Cephalofair Games LLC & Isaac Childres** — Creators of *Gloomhaven* and *Gloomhaven: Second Edition*.

---

## Similar Community Projects

If you are looking for general-purpose Gloomhaven / Frosthaven companion tools for your own table, check out these actively maintained community projects:

- **[X-Haven Assistant](https://github.com/Tarmslitaren/FrosthavenAssistant)** — Cross-platform Flutter companion app (Android, iOS, Windows, macOS, Linux) with local network sync, full GH/GH2e/FH/JotL support, loot decks, and perks.
- **[Gloomhaven Secretariat](https://github.com/Lurkars/gloomhavensecretariat)** ([gloomhaven-secretariat.de](https://gloomhaven-secretariat.de)) — Open-source web companion app covering scenario combat, campaign sheets, characters, items, and multi-device sync across official and community editions.
- **[Gloomhaven Storyline Tracker](https://github.com/teamducro/gloomhaven-storyline)** ([gloomhaven-storyline.com](https://gloomhaven-storyline.com/)) — Spoiler-free interactive campaign flowchart, story recaps, world map, and party/campaign tracker.
- **[Gloomhaven Card Browser](https://github.com/cmlenius/gloomhaven-card-browser)** ([gloomhavencards.com](https://www.gloomhavencards.com/gh2/characters)) — Fast searchable database and build planner for character ability cards, items, and events.

---

## License & Intellectual Property

### Software License (GNU AGPL-3.0)
Because the Combat engine, data structures, and UI components are derived from **[X-Haven Assistant](https://github.com/Tarmslitaren/FrosthavenAssistant)**, the code in this repository is distributed under the **GNU Affero General Public License v3.0 (AGPL-3.0)** in compliance with X-Haven Assistant's copyleft requirements.

- You are free to view, fork, and modify this code for non-commercial purposes under the same **AGPL-3.0** license, provided you preserve copyright/attribution notices and make modified source code available.
- See the full license text at [https://www.gnu.org/licenses/agpl-3.0.en.html](https://www.gnu.org/licenses/agpl-3.0.en.html).

### Game Content, Assets & Fair Use
- **Gloomhaven®** and **Gloomhaven: Second Edition** are registered trademarks of **Cephalofair Games LLC**.
- All official game mechanics, names, artwork, iconography, monster stats, and scenario materials remain the intellectual property of **Cephalofair Games LLC** and are used strictly for **non-commercial, private fan use** in accordance with Cephalofair Games' community asset sharing under **Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International ([CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/))** and applicable fair use principles.
- This project is completely free, contains no ads or monetization, and is not a substitute for owning the physical board game—a physical copy of *Gloomhaven: Second Edition* is still required to play.
- If you are a rights holder and have concerns regarding any asset in this repository, please open an issue so it can be promptly addressed or removed.

## Scenario Book & Reference Tab Ingestion Status
- **Active Shell Version:** `ex-cineribus-shell-v84`
- **Development Roadmap:** See [`ROADMAP.md`](./ROADMAP.md) for the live milestone checklist and release queue.
- **Ingested Scenario Book Batches (101 Full Scenarios — 100% Complete across `data/scenarios-book-01.js`–`21.js`):**
  - `data/scenarios-book-01.js`: Pages 3–7 (Intro: *Welcome to Gloomhaven* + Scenarios 1–4)
  - `data/scenarios-book-02.js`: Pages 8–12 (Scenarios 5–9)
  - `data/scenarios-book-03.js`: Pages 13–18 (Scenarios 10–14)
  - `data/scenarios-book-04.js`: Pages 19–23 (Scenarios 15–19)
  - `data/scenarios-book-05.js`: Pages 24–29 (Scenarios 20–24, incl. Scenario 23 Demons/Military variants)
  - `data/scenarios-book-06.js`: Pages 30–33 (Scenarios 25–26, incl. Scenario 25 Merchants/Military variants)
  - `data/scenarios-book-07.js`: Pages 34–36 (Scenarios 27–29)
  - `data/scenarios-book-08.js`: Pages 37–42 (Scenarios 30–34)
  - `data/scenarios-book-09.js`: Pages 43–47 (Scenarios 35–39)
  - `data/scenarios-book-10.js`: Pages 48–53 (Scenarios 40–44, incl. Scenario 43 Scenario Key enrichment)
  - `data/scenarios-book-11.js`: Pages 54–59 (Scenarios 45–49)
  - `data/scenarios-book-12.js`: Pages 60–66 (Scenarios 50–54)
  - `data/scenarios-book-13.js`: Pages 67–72 (Scenarios 55–59)
  - `data/scenarios-book-14.js`: Pages 73–79 (Scenarios 60–64)
  - Plus core `js/scenario-db.js` full branching entries: Scenarios 43 & 69 (10 verified sections)
- **Ingested Section Book Batches (583 Verified Verbatim Sections across `data/sections-book-01.js`–`13.js` — 100% COMPLETE, GM-Only):**
  - `data/sections-book-01.js`: Pages 1–8 (`§§ 2.1–8.4`, 24 sections)
  - `data/sections-book-02.js`: Pages 9–18 (`§§ 9.1–18.5`, 44 sections)
  - `data/sections-book-03.js`: Pages 19–28 (`§§ 19.1–28.4`, 41 sections)
  - `data/sections-book-04.js`: Pages 29–38 (`§§ 29.1–38.4`, 42 sections)
  - `data/sections-book-05.js`: Pages 39–48 (`§§ 39.1–48.5`, 46 sections)
  - `data/sections-book-06.js`: Pages 49–58 (`§§ 49.1–58.4`, 39 sections)
  - `data/sections-book-07.js`: Pages 59–68 (`§§ 59.1–68.5`, 40 sections)
  - `data/sections-book-08.js`: Pages 69–78 (`§§ 69.1–78.4`, 47 sections)
  - `data/sections-book-09.js`: Pages 79–88 (`§§ 79.1–88.5`, 41 sections)
  - `data/sections-book-10.js`: Pages 89–98 (`§§ 89.1–98.4`, 38 sections)
  - `data/sections-book-11.js`: Pages 99–108 (`§§ 99.1–108.6`, 43 sections)
  - `data/sections-book-12.js`: Pages 109–118 (`§§ 109.1–118.5`, 51 sections)
  - `data/sections-book-13.js`: Pages 119–137 (`§§ 119.1–136.5`, 87 sections; p. 137 intentionally blank)
  - Loaded in `index.html` only (strictly excluded from `player.html`).
- **Ingested City Event Card Batches (100 / 100 Cards — 100% COMPLETE):**
  - `data/events-city-01.js`: City Events `CE-01`–`CE-20` (Starting City Event Deck)
  - `data/events-city-02.js`: City Events `CE-21`–`CE-40`
  - `data/events-city-03.js`: City Events `CE-41`–`CE-60`
  - `data/events-city-04.js`: City Events `CE-61`–`CE-80`
  - `data/events-city-05.js`: City Events `CE-81`–`CE-100` (sourced from Gloomhaven Secretariat GH2e dataset)
- **Ingested Road Event Card Batches (77 / 77 Cards — 100% COMPLETE):**
  - `data/events-road-01.js`: Road Events `RE-01`–`RE-20` (Starting Road Event Deck)
  - `data/events-road-02.js`: Road Events `RE-21`–`RE-40`
  - `data/events-road-03.js`: Road Events `RE-41`–`RE-60`
  - `data/events-road-04.js`: Road Events `RE-61`–`RE-77` (sourced from Gloomhaven Secretariat GH2e dataset)
