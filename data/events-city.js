/**
 * Ex Cineribus — Modular Gloomhaven 2nd Edition City Event Cards Database
 *
 * STRICT ACCURACY RULE:
 *   Only add verbatim, verified Gloomhaven 2nd Edition City Event cards from official
 *   or user-uploaded physical cards. Never invent or placeholder event card prose.
 *
 * City Event Card Schema:
 *   '01': {
 *     number: 1,
 *     code: 'CE-01',
 *     deck: 'city',
 *     startingDeck: true,                  // true if in initial City Event deck (e.g., 01–20)
 *     front: ['Paragraph 1...', ...],      // verbatim front narrative
 *     optionA: {
 *       prompt: 'Option A text...',
 *       outcomes: [
 *         {
 *           condition: null,               // null for default, or class/trait/reputation condition
 *           narrative: ['Outcome text...'],
 *           effects: ['Gain 1 Reputation with The Merchant\'s Guild'],
 *           sectionLinks: [],
 *           unlocksScenarios: [],
 *           addsEvents: [],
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

  // Verified City Event cards (empty until verified batches are ingested)
  const CITY_EVENTS_DB = {};

  function normalizeCityKey(num) {
    const n = parseInt(String(num || '').replace(/[^0-9]/g, ''), 10);
    if (!Number.isFinite(n) || n <= 0) return '';
    return String(n).padStart(2, '0');
  }

  function registerCityEvents(entries) {
    if (!entries || typeof entries !== 'object') return;
    Object.keys(entries).forEach((rawKey) => {
      const entry = entries[rawKey];
      if (!entry) return;
      const key = normalizeCityKey(entry.number != null ? entry.number : rawKey);
      if (!key) return;
      CITY_EVENTS_DB[key] = Object.assign(
        {
          number: parseInt(key, 10),
          code: `CE-${key}`,
          deck: 'city'
        },
        entry
      );
    });
  }

  window.EX_CINERIBUS_CITY_EVENTS_DB = CITY_EVENTS_DB;
  window.ExCineribusBooks.registerCityEvents = registerCityEvents;
})();
