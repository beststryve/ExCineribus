/**
 * Ex Cineribus — Modular Gloomhaven 2nd Edition Road Event Cards Database
 *
 * STRICT ACCURACY RULE:
 *   Only add verbatim, verified Gloomhaven 2nd Edition Road Event cards from official
 *   or user-uploaded physical cards. Never invent or placeholder event card prose.
 *
 * Road Event Card Schema:
 *   '01': {
 *     number: 1,
 *     code: 'RE-01',
 *     deck: 'road',
 *     startingDeck: true,                  // true if in initial Road Event deck (e.g., 01–20)
 *     front: ['Paragraph 1...', ...],      // verbatim front narrative
 *     optionA: {
 *       prompt: 'Option A text...',
 *       outcomes: [
 *         {
 *           condition: null,               // null for default, or e.g. 'Bruiser or Mindthief in party'
 *           narrative: ['Outcome text...'],
 *           effects: ['Gain 10 gold collectively', 'Read § 42.1'],
 *           sectionLinks: ['42.1'],
 *           unlocksScenarios: [],
 *           addsEvents: [],                // e.g. [{ deck: 'road', number: 45 }]
 *           disposition: 'remove'          // 'remove' (destroyed) | 'bottom' (return to bottom)
 *         }
 *       ]
 *     },
 *     optionB: {
 *       prompt: 'Option B text...',
 *       outcomes: [ ... ]
 *     }
 *   }
 */
(function () {
  window.ExCineribusBooks = window.ExCineribusBooks || {};

  // Verified Road Event cards (empty until verified batches are ingested)
  const ROAD_EVENTS_DB = {};

  function normalizeEventKey(num) {
    const n = parseInt(String(num || '').replace(/[^0-9]/g, ''), 10);
    if (!Number.isFinite(n) || n <= 0) return '';
    return String(n).padStart(2, '0');
  }

  function registerRoadEvents(entries) {
    if (!entries || typeof entries !== 'object') return;
    Object.keys(entries).forEach((rawKey) => {
      const entry = entries[rawKey];
      if (!entry) return;
      const key = normalizeEventKey(entry.number != null ? entry.number : rawKey);
      if (!key) return;
      ROAD_EVENTS_DB[key] = Object.assign(
        {
          number: parseInt(key, 10),
          code: `RE-${key}`,
          deck: 'road'
        },
        entry
      );
    });
  }

  window.EX_CINERIBUS_ROAD_EVENTS_DB = ROAD_EVENTS_DB;
  window.ExCineribusBooks.normalizeEventKey = normalizeEventKey;
  window.ExCineribusBooks.registerRoadEvents = registerRoadEvents;
})();
