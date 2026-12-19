/**
 * Ex Cineribus — On-Demand Script Pack Loader (v84)
 *
 * Defers heavy, tab-scoped data and Combat modules (~2.70 MB on GM, ~1.43 MB on Player)
 * so Home, Timeline, Story, Map, Flowchart, Campaign Sheet, and Achievements paint
 * immediately without synchronously parsing unused books or Combat logic.
 *
 * All deferred scripts remain precached in sw.js (ex-cineribus-shell-v84) for 100%
 * offline-first reliability at the game table.
 */
(function () {
  function isGmMode() {
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'player') return false;
    if (typeof IS_GM !== 'undefined') return Boolean(IS_GM);
    return (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'gm') ||
      (typeof document !== 'undefined' && Boolean(document.getElementById('gm-tools-btn')));
  }

  const SCENARIO_BOOK_FILES = Array.from({ length: 21 }, (_, i) =>
    `./data/scenarios-book-${String(i + 1).padStart(2, '0')}.js`
  );

  const SECTION_BOOK_FILES = [
    './data/sections-db.js',
    ...Array.from({ length: 13 }, (_, i) =>
      `./data/sections-book-${String(i + 1).padStart(2, '0')}.js`
    )
  ];

  const EVENT_DECK_FILES = [
    './data/events-road.js',
    './data/events-road-01.js',
    './data/events-road-02.js',
    './data/events-road-03.js',
    './data/events-road-04.js',
    './data/events-city.js',
    './data/events-city-01.js',
    './data/events-city-02.js',
    './data/events-city-03.js',
    './data/events-city-04.js',
    './data/events-city-05.js'
  ];

  const RULEBOOK_COMMON_FILES = [
    './data/rulebook-core.js',
    './data/rulebook-campaign.js'
  ];

  const RULEBOOK_GM_FILES = [
    ...RULEBOOK_COMMON_FILES,
    './data/rulebook-gm-spoilers.js'
  ];

  const COMBAT_PACK_FILES = [
    './js/xhaven-data.js',
    './js/combat-sections.js',
    './js/combat.js',
    './js/combat-ux.js',
    './js/combat-decks-log.js',
    './js/combat-events.js'
  ];

  const BUILDER_GUIDES_FILES = [
    './data/class-deck-guides.js',
    './js/deck-guides.js'
  ];

  const PUZZLEBOOK_FILES = [
    './js/puzzle-book.js'
  ];

  const PACK_LABELS = {
    scenarios: 'Scenario Book',
    sections: 'Section Book',
    events: 'Road & City Events',
    rulebook: 'Official Rulebook',
    combat: 'Combat Tracker',
    builderGuides: 'Class Deck Guides',
    puzzlebook: 'Puzzle Book'
  };

  const loadedPacks = new Set();
  const pendingPacks = new Map();
  const loadedScripts = new Set();
  let combatEventsBound = false;

  function normalizeSrc(src) {
    return String(src || '').replace(/^\.\//, '');
  }

  function isScriptAlreadyInDom(src) {
    const norm = normalizeSrc(src);
    if (loadedScripts.has(norm)) return true;
    if (typeof document === 'undefined') return false;
    const scripts = document.scripts || [];
    for (let i = 0; i < scripts.length; i++) {
      if (scripts[i].dataset && scripts[i].dataset.lazyPack === '1') continue;
      const attr = scripts[i].getAttribute('src') || '';
      if (normalizeSrc(attr) === norm) {
        loadedScripts.add(norm);
        return true;
      }
    }
    return false;
  }

  function getPackFiles(packName) {
    const gm = isGmMode();
    if (packName === 'scenarios') return SCENARIO_BOOK_FILES.slice();
    if (packName === 'sections') return gm ? SECTION_BOOK_FILES.slice() : [];
    if (packName === 'events') return EVENT_DECK_FILES.slice();
    if (packName === 'rulebook') return gm ? RULEBOOK_GM_FILES.slice() : RULEBOOK_COMMON_FILES.slice();
    if (packName === 'combat') return gm ? COMBAT_PACK_FILES.slice() : [];
    if (packName === 'builderGuides') return BUILDER_GUIDES_FILES.slice();
    if (packName === 'puzzlebook') return PUZZLEBOOK_FILES.slice();
    return [];
  }

  function loadOrderedScripts(files) {
    const toLoad = files.filter((src) => !isScriptAlreadyInDom(src));
    if (toLoad.length === 0) return Promise.resolve();

    // Dynamic <script> elements with async=false download in parallel and
    // execute strictly in DOM insertion order per HTML spec.
    const promises = toLoad.map((src) => new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.async = false;
      s.dataset.lazyPack = '1';
      s.onload = () => {
        loadedScripts.add(normalizeSrc(src));
        resolve();
      };
      s.onerror = () => {
        reject(new Error(`Failed to load deferred script: ${src}`));
      };
      document.body.appendChild(s);
    }));

    return Promise.all(promises).then(() => undefined);
  }

  function isPackLoaded(packName) {
    if (loadedPacks.has(packName)) return true;
    const files = getPackFiles(packName);
    if (files.length === 0) {
      loadedPacks.add(packName);
      return true;
    }
    if (files.every((src) => isScriptAlreadyInDom(src))) {
      loadedPacks.add(packName);
      return true;
    }
    return false;
  }

  function bindCombatEventsOnce() {
    if (!combatEventsBound && isGmMode() && typeof initCombatEvents === 'function') {
      combatEventsBound = true;
      initCombatEvents();
    }
  }

  function loadPack(packName) {
    if (pendingPacks.has(packName)) return pendingPacks.get(packName);
    if (isPackLoaded(packName)) {
      if (packName === 'combat') bindCombatEventsOnce();
      return Promise.resolve();
    }

    const files = getPackFiles(packName);
    const p = loadOrderedScripts(files)
      .then(() => {
        loadedPacks.add(packName);
        pendingPacks.delete(packName);
        if (packName === 'combat') bindCombatEventsOnce();
      })
      .catch((err) => {
        pendingPacks.delete(packName);
        console.error('[ExLazyLoader]', err);
        throw err;
      });

    pendingPacks.set(packName, p);
    return p;
  }

  function loadPacks(packNames) {
    const unique = Array.from(new Set(Array.isArray(packNames) ? packNames : [packNames])).filter(Boolean);
    return Promise.all(unique.map((name) => loadPack(name))).then(() => undefined);
  }

  function ensureCombatReady() {
    if (!isGmMode()) return Promise.resolve(false);
    return loadPack('combat').then(() => {
      bindCombatEventsOnce();
      return true;
    });
  }

  function ensureBuilderGuidesReady() {
    return loadPack('builderGuides').then(() => true);
  }

  function getPackLabel(packName) {
    return PACK_LABELS[packName] || packName;
  }

  window.ExLazyLoader = {
    PACKS: {
      scenarios: SCENARIO_BOOK_FILES,
      sections: SECTION_BOOK_FILES,
      events: EVENT_DECK_FILES,
      rulebookCommon: RULEBOOK_COMMON_FILES,
      rulebookGm: RULEBOOK_GM_FILES,
      combat: COMBAT_PACK_FILES,
      builderGuides: BUILDER_GUIDES_FILES,
      puzzlebook: PUZZLEBOOK_FILES
    },
    getPackFiles,
    isPackLoaded,
    loadPack,
    loadPacks,
    ensureCombatReady,
    ensureBuilderGuidesReady,
    getPackLabel
  };
})();
