/**
 * Ex Cineribus — Modular Gloomhaven 2nd Edition Section Book Registry
 *
 * Stores verified standalone Section Book entries (e.g., town, retirement, reputation,
 * personal quest, and event-triggered sections) and automatically merges scenario-linked
 * sections from window.EX_CINERIBUS_SCENARIO_DB without duplicating data.
 *
 * STRICT ACCURACY RULE:
 *   Only add verbatim, verified Gloomhaven 2nd Edition Section Book text from official
 *   or user-uploaded pages. Never fabricate or placeholder section prose.
 *
 * Section Schema:
 *   '80.3': {
 *     code: '80.3',
 *     title: 'The Candle Kept',
 *     sourcePage: 'Section Book p. XX',     // optional
 *     scenarioNumber: 43,                   // optional (null for standalone sections)
 *     category: 'scenario' | 'retirement' | 'reputation' | 'event' | 'town' | 'other',
 *     isConclusion: false,                  // optional
 *     unlockedBy: 'Scenario 43',            // optional
 *     narrative: ['Paragraph 1...', ...],   // verbatim paragraphs
 *     rules: ['Rule 1...', ...],            // optional mechanical rules
 *     spawns: [...],                        // optional mid-scenario spawns
 *     choices: [                            // optional branching choices
 *       { label: '...', targetSection: '106.1', note: '...' }
 *     ],
 *     rewards: [{ type: 'Prosperity', label: 'Gain 1 Prosperity' }],
 *     unlocks: [{ type: 'scenario', number: 69, label: 'Scenario 69 (I9)' }],
 *     eventsAdded: [{ deck: 'road' | 'city', number: 42 }],
 *     eventsRemoved: [{ deck: 'road' | 'city', number: 12 }]
 *   }
 */
(function () {
  window.ExCineribusBooks = window.ExCineribusBooks || {};

  // Verified standalone sections (populated in verified batches as physical/Forteller pages are ingested)
  const STANDALONE_SECTIONS = {};

  function normalizeSectionCode(raw) {
    return String(raw || '')
      .replace(/^[#§\s]+/, '')
      .replace(/\([^)]*\)$/, '')
      .trim();
  }

  function registerSections(entries) {
    if (!entries || typeof entries !== 'object') return;
    Object.keys(entries).forEach((key) => {
      const code = normalizeSectionCode(entries[key]?.code || key);
      if (!code) return;
      STANDALONE_SECTIONS[code] = Object.assign({ code }, entries[key]);
    });
  }

  function getAllSectionsMap() {
    const merged = {};
    const scDb = window.EX_CINERIBUS_SCENARIO_DB || {};
    Object.keys(scDb).forEach((scKey) => {
      const sc = scDb[scKey];
      if (!sc || !sc.sections) return;
      Object.keys(sc.sections).forEach((secKey) => {
        const sec = sc.sections[secKey];
        if (!sec) return;
        const code = normalizeSectionCode(sec.code || secKey);
        merged[code] = Object.assign(
          {
            code,
            scenarioNumber: Number(sc.number),
            scenarioTitle: sc.title || '',
            category: sec.isConclusion ? 'conclusion' : 'scenario'
          },
          sec
        );
      });
    });

    Object.keys(STANDALONE_SECTIONS).forEach((code) => {
      merged[code] = Object.assign({}, merged[code] || {}, STANDALONE_SECTIONS[code], { code });
    });

    return merged;
  }

  window.EX_CINERIBUS_SECTIONS_DB = STANDALONE_SECTIONS;
  window.ExCineribusBooks.normalizeSectionCode = normalizeSectionCode;
  window.ExCineribusBooks.registerSections = registerSections;
  window.ExCineribusBooks.getAllSectionsMap = getAllSectionsMap;
})();
