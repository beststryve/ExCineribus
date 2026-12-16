/**
 * Ex Cineribus — Modular Books & Events Engine (v2 — Full Bidirectional Sync)
 *
 * Architecture:
 *   - Static Reference Library (js/scenario-db.js, data/sections-db.js, data/events-road.js,
 *     data/events-city.js, js/xhaven-data.js) stays 100% campaign-agnostic.
 *   - Live Campaign State (campaign.json: scenarios, campaignSheet, readSections, eventDecks)
 *     tracks Complete / Unlocked / Blocked scenarios, triggered/read sections, and physical
 *     Road & City Event card status (In Deck / Drawn / Completed).
 *   - Absence from campaign.json automatically means Locked (undiscovered) — no #C/#U/#D codes needed.
 */
(function () {
  const FALLBACK_STORAGE_KEY = 'ex_cineribus_books_state_v2';

  function isGmMode() {
    if (window.EX_CINERIBUS_ROLE === 'player') return false;
    return window.EX_CINERIBUS_ROLE === 'gm' || Boolean(document.getElementById('gm-tools-btn'));
  }

  function normalizeSectionCode(raw) {
    if (window.ExCineribusBooks && typeof window.ExCineribusBooks.normalizeSectionCode === 'function') {
      return window.ExCineribusBooks.normalizeSectionCode(raw);
    }
    return String(raw || '')
      .replace(/^[#§\s]+/, '')
      .replace(/\([^)]*\)$/, '')
      .trim();
  }

  function normalizeEventKey(raw) {
    const n = parseInt(String(raw || '').replace(/[^0-9]/g, ''), 10);
    if (!Number.isFinite(n) || n <= 0) return '';
    return String(n).padStart(2, '0');
  }

  function createEmptyDeckBucket() {
    return {
      inDeck: [],
      drawn: [],
      completed: [],
      choices: {},
      log: []
    };
  }

  function ensureEventDecksObject() {
    let decks = null;
    if (typeof CAMPAIGN_EVENT_DECKS !== 'undefined' && CAMPAIGN_EVENT_DECKS && typeof CAMPAIGN_EVENT_DECKS === 'object') {
      decks = CAMPAIGN_EVENT_DECKS;
    } else if (window.CAMPAIGN_EVENT_DECKS && typeof window.CAMPAIGN_EVENT_DECKS === 'object') {
      decks = window.CAMPAIGN_EVENT_DECKS;
    } else {
      decks = { road: createEmptyDeckBucket(), city: createEmptyDeckBucket() };
      window.CAMPAIGN_EVENT_DECKS = decks;
    }
    if (!decks.road || typeof decks.road !== 'object') decks.road = createEmptyDeckBucket();
    if (!decks.city || typeof decks.city !== 'object') decks.city = createEmptyDeckBucket();
    ['road', 'city'].forEach((k) => {
      if (!Array.isArray(decks[k].inDeck)) decks[k].inDeck = [];
      if (!Array.isArray(decks[k].drawn)) decks[k].drawn = [];
      if (!Array.isArray(decks[k].completed)) decks[k].completed = [];
      if (!decks[k].choices || typeof decks[k].choices !== 'object') decks[k].choices = {};
      if (!Array.isArray(decks[k].log)) decks[k].log = [];
      // Official GH2e setup rule: cards 01-20 of both Road and City decks start In Deck automatically
      if (decks[k].inDeck.length === 0 && decks[k].drawn.length === 0 && decks[k].completed.length === 0) {
        for (let i = 1; i <= 20; i++) {
          decks[k].inDeck.push(String(i).padStart(2, '0'));
        }
      }
    });
    return decks;
  }

  function ensureReadSectionsArray() {
    if (typeof CAMPAIGN_READ_SECTIONS !== 'undefined' && Array.isArray(CAMPAIGN_READ_SECTIONS)) {
      return CAMPAIGN_READ_SECTIONS;
    }
    if (Array.isArray(window.CAMPAIGN_READ_SECTIONS)) {
      return window.CAMPAIGN_READ_SECTIONS;
    }
    window.CAMPAIGN_READ_SECTIONS = [];
    return window.CAMPAIGN_READ_SECTIONS;
  }

  function persistCampaignBooksState(reRenderAll) {
    const decks = ensureEventDecksObject();
    const readSecs = ensureReadSectionsArray();
    if (typeof state !== 'undefined' && state && state.savedCampaignSnapshot) {
      state.savedCampaignSnapshot.scenarios = (typeof CAMPAIGN_SCENARIOS !== 'undefined' ? CAMPAIGN_SCENARIOS : state.savedCampaignSnapshot.scenarios);
      state.savedCampaignSnapshot.readSections = readSecs;
      state.savedCampaignSnapshot.eventDecks = decks;
      state.dirtyCampaign = true;
    }
    if (typeof saveUiState === 'function') {
      saveUiState();
    } else {
      try {
        localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify({ readSections: readSecs, eventDecks: decks }));
      } catch (_err) {
        // ignore storage errors
      }
    }
    if (reRenderAll && typeof render === 'function') {
      render();
    }
  }

  function getXhavenData() {
    if (typeof XHAVEN_GH2 !== 'undefined' && XHAVEN_GH2) return XHAVEN_GH2;
    if (window.XHAVEN_GH2) return window.XHAVEN_GH2;
    return null;
  }

  function getCampaignScenarioList() {
    if (typeof CAMPAIGN_SCENARIOS !== 'undefined' && Array.isArray(CAMPAIGN_SCENARIOS)) {
      return CAMPAIGN_SCENARIOS;
    }
    if (Array.isArray(window.CAMPAIGN_SCENARIOS)) {
      return window.CAMPAIGN_SCENARIOS;
    }
    return [];
  }

  function getCampaignScenarioMap() {
    const map = new Map();
    getCampaignScenarioList().forEach((sc) => {
      if (!sc || sc.entryType === 'character') return;
      const num = Number(sc.number);
      if (Number.isFinite(num)) map.set(num, sc);
    });
    return map;
  }

  function getScenarioStatusInfo(scNum) {
    const num = Number(scNum);
    const campMap = getCampaignScenarioMap();
    const sc = campMap.get(num) || null;
    let rawStatus = sc ? String(sc.status || 'locked').toLowerCase() : 'locked';

    // Respect live runtime completion/undo overrides if app-core helpers exist
    if (sc && typeof isScenarioComplete === 'function') {
      if (isScenarioComplete(sc)) rawStatus = 'complete';
    }
    if (rawStatus === 'database') rawStatus = 'locked';

    let label = 'Locked';
    if (rawStatus === 'complete') label = 'Complete';
    else if (rawStatus === 'unlocked') label = 'Unlocked';
    else if (rawStatus === 'blocked') label = 'Blocked';

    return {
      number: num,
      status: rawStatus,
      label,
      isVisibleToPlayer: rawStatus === 'complete' || rawStatus === 'unlocked' || rawStatus === 'blocked',
      isComplete: rawStatus === 'complete',
      isUnlocked: rawStatus === 'unlocked',
      isBlocked: rawStatus === 'blocked',
      isLocked: rawStatus === 'locked'
    };
  }

  function extractCombatSectionsForScenario(scNum) {
    const gh = getXhavenData();
    if (!gh) return [];
    const key = String(scNum);
    const found = new Set();

    const rooms = Array.isArray(gh.rooms?.[key]) ? gh.rooms[key] : [];
    rooms.forEach((roomObj) => {
      if (!roomObj || typeof roomObj !== 'object') return;
      Object.keys(roomObj).forEach((roomKey) => {
        if (!roomKey || roomKey.toLowerCase() === 'start') return;
        const cleaned = normalizeSectionCode(roomKey);
        if (/^\d+\.\d+$/.test(cleaned)) found.add(cleaned);
      });
    });

    const metaSecs = gh.scenarioMeta?.[key]?.sections;
    if (metaSecs && typeof metaSecs === 'object') {
      Object.keys(metaSecs).forEach((secKey) => {
        const cleaned = normalizeSectionCode(secKey);
        if (/^\d+\.\d+$/.test(cleaned)) found.add(cleaned);
      });
    }

    return Array.from(found).sort((a, b) => {
      const [a1, a2] = a.split('.').map(Number);
      const [b1, b2] = b.split('.').map(Number);
      return a1 !== b1 ? a1 - b1 : a2 - b2;
    });
  }

  function getAllSectionsMap() {
    if (window.ExCineribusBooks && typeof window.ExCineribusBooks.getAllSectionsMap === 'function') {
      return window.ExCineribusBooks.getAllSectionsMap();
    }
    return {};
  }

  function getScenarioAlignment(scNum) {
    const num = Number(scNum);
    const key = String(num);
    const statusInfo = getScenarioStatusInfo(num);
    const campMap = getCampaignScenarioMap();
    const campaignEntry = campMap.get(num) || null;
    const dbEntry = ((window.ScenarioDB && typeof window.ScenarioDB.getScenario === 'function')
      ? window.ScenarioDB.getScenario(num)
      : (window.EX_CINERIBUS_SCENARIO_DB?.[key] || null))
      || (typeof SCENARIO_DATABASE !== 'undefined' && SCENARIO_DATABASE[key] ? SCENARIO_DATABASE[key] : null);
    const gh = getXhavenData();
    const allSections = getAllSectionsMap();

    const combatTitle = gh?.scenarioNames?.[key] || null;
    const combatMonsters = Array.isArray(gh?.scenarioMonsters?.[key]) ? gh.scenarioMonsters[key].slice() : [];
    const combatRooms = Array.isArray(gh?.rooms?.[key]) ? gh.rooms[key] : [];
    const combatMeta = gh?.scenarioMeta?.[key] || null;
    const combatSections = extractCombatSectionsForScenario(num);

    const dbSectionCodes = dbEntry && dbEntry.sections
      ? Object.keys(dbEntry.sections).map(normalizeSectionCode)
      : [];

    const combinedSectionCodes = Array.from(new Set([...combatSections, ...dbSectionCodes]));
    const verifiedCombatSections = combatSections.filter((c) => Boolean(allSections[c]));
    const missingCombatSections = combatSections.filter((c) => !allSections[c]);

    const title = dbEntry?.title || campaignEntry?.title || combatTitle || `Scenario ${num}`;

    return {
      number: num,
      title,
      statusInfo,
      campaignEntry,
      dbEntry,
      hasFullScenarioBook: Boolean(dbEntry),
      hasCombatData: Boolean(combatTitle || combatRooms.length > 0 || combatMonsters.length > 0),
      combatTitle,
      combatMonsters,
      combatRooms,
      combatMeta,
      combatSections,
      dbSectionCodes,
      combinedSectionCodes,
      verifiedCombatSectionCount: verifiedCombatSections.length,
      missingCombatSections
    };
  }

  function listScenarios(options) {
    const opts = options || {};
    const gm = isGmMode();
    const includeLocked = gm && Boolean(opts.includeLocked);
    const campMap = getCampaignScenarioMap();
    const db = window.EX_CINERIBUS_SCENARIO_DB || {};
    const gh = getXhavenData();

    const numSet = new Set();
    campMap.forEach((_v, k) => numSet.add(k));
    if (includeLocked) {
      Object.keys(db).forEach((k) => {
        const n = Number(k);
        if (Number.isFinite(n)) numSet.add(n);
      });
      if (gh && gh.scenarioNames) {
        Object.keys(gh.scenarioNames).forEach((k) => {
          const n = Number(k);
          if (Number.isFinite(n)) numSet.add(n);
        });
      }
    }

    const results = [];
    Array.from(numSet)
      .sort((a, b) => a - b)
      .forEach((num) => {
        const align = getScenarioAlignment(num);
        if (!includeLocked && align.statusInfo.isLocked) return;
        results.push(align);
      });
    return results;
  }

  function unlockScenarioInCampaign(scNum, unlockedByLabel) {
    if (!isGmMode()) return false;
    const num = Number(scNum);
    if (!Number.isFinite(num)) return false;
    const list = getCampaignScenarioList();
    const existing = list.find((s) => s && s.entryType !== 'character' && Number(s.number) === num);
    if (existing) {
      if (existing.status === 'complete') return true;
      existing.status = 'unlocked';
      if (unlockedByLabel && !existing.unlockedBy) existing.unlockedBy = unlockedByLabel;
    } else {
      const align = getScenarioAlignment(num);
      const db = align.dbEntry || {};
      const newEntry = {
        id: `scenario-${num}`,
        number: num,
        status: 'unlocked',
        mapCoord: db.mapCoord || '',
        title: align.title,
        category: 'Scenario',
        unlockedBy: unlockedByLabel || db.unlockedBy || 'Unlocked from Reference tab',
        complexity: db.complexity || '',
        designer: db.designer || '',
        sourcePage: db.sourcePage || '',
        locations: db.location ? [db.location] : [],
        goals: db.goals || '',
        figures: [],
        summary: [],
        rewardsPending: true,
        rewards: []
      };
      list.push(newEntry);
    }
    persistCampaignBooksState(true);
    return true;
  }

  function extractSectionNumbersFromText(text) {
    const out = [];
    const str = String(text || '');
    const re = /(?:§\s*|Section\s+)(\d+\.\d+)/gi;
    let m;
    while ((m = re.exec(str)) !== null) {
      out.push(m[1]);
    }
    return out;
  }

  function getCampaignTriggeredSections() {
    const triggered = new Map(); // code -> source label
    const addTrig = (rawCode, source) => {
      const code = normalizeSectionCode(rawCode);
      if (!/^\d+\.\d+$/.test(code)) return;
      if (!triggered.has(code)) triggered.set(code, source);
    };

    // 1. From active campaign scenarios (unlockedBy, sourcePage, completed conclusions)
    getCampaignScenarioList().forEach((sc) => {
      if (!sc || sc.entryType === 'character') return;
      const st = getScenarioStatusInfo(sc.number);
      if (st.isLocked) return;
      extractSectionNumbersFromText(sc.unlockedBy).forEach((c) => addTrig(c, `Unlocked Scenario ${sc.number}`));
      if (st.isComplete && sc.conclusion && sc.conclusion.section) {
        addTrig(sc.conclusion.section, `Scenario ${sc.number} Conclusion`);
      }
      if (st.isComplete && Array.isArray(sc.rewards)) {
        sc.rewards.forEach((r) => {
          extractSectionNumbersFromText(r?.label || r).forEach((c) => addTrig(c, `Scenario ${sc.number} Reward`));
        });
      }
    });

    // 2. From Campaign Sheet milestones
    const sheet = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET) ? CAMPAIGN_SHEET : (window.CAMPAIGN_SHEET || null);
    if (sheet && typeof sheet === 'object') {
      if (sheet.firstRetirementTriggered && sheet.firstRetirementSection) {
        addTrig(sheet.firstRetirementSection, 'Campaign Sheet (First Retirement)');
      }
      if (sheet.prosperity && sheet.prosperity.sectionUnlocked) {
        addTrig(sheet.prosperity.sectionUnlocked, 'Campaign Sheet (Prosperity)');
      }
      if (Array.isArray(sheet.additionalReputationSections)) {
        sheet.additionalReputationSections.forEach((c) => addTrig(c, 'Campaign Sheet (Reputation)'));
      }
      if (sheet.reputationMilestonesTriggered && typeof sheet.reputationMilestonesTriggered === 'object') {
        Object.values(sheet.reputationMilestonesTriggered).forEach((val) => {
          if (typeof val === 'string') extractSectionNumbersFromText(val).forEach((c) => addTrig(c, 'Campaign Sheet (Reputation)'));
          else if (Array.isArray(val)) val.forEach((v) => addTrig(v, 'Campaign Sheet (Reputation)'));
        });
      }
      if (sheet.notes) {
        extractSectionNumbersFromText(sheet.notes).forEach((c) => addTrig(c, 'Campaign Sheet Notes'));
      }
    }

    // 3. From manually marked readSections in campaign state
    ensureReadSectionsArray().forEach((c) => addTrig(c, 'Marked Read'));

    return triggered;
  }

  const UNREAD_OVERRIDE_STORAGE_KEY = 'exCineribusSectionUnreadOverrides';

  function getUnreadOverridesSet() {
    if (window.__EX_SECTION_UNREAD_OVERRIDES instanceof Set) {
      return window.__EX_SECTION_UNREAD_OVERRIDES;
    }
    const set = new Set();
    try {
      const raw = localStorage.getItem(UNREAD_OVERRIDE_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) parsed.forEach((c) => {
          const clean = normalizeSectionCode(c);
          if (clean) set.add(clean);
        });
      }
    } catch (_err) {
      // ignore storage errors
    }
    window.__EX_SECTION_UNREAD_OVERRIDES = set;
    return set;
  }

  function saveUnreadOverridesSet(set) {
    window.__EX_SECTION_UNREAD_OVERRIDES = set;
    try {
      localStorage.setItem(UNREAD_OVERRIDE_STORAGE_KEY, JSON.stringify(Array.from(set)));
    } catch (_err) {
      // ignore storage errors
    }
  }

  function getAutoReadSectionCodes() {
    const autoSet = new Set();
    const allSections = getAllSectionsMap();
    const byScenario = new Map();
    Object.values(allSections).forEach((entry) => {
      if (entry && entry.scenarioNumber != null) {
        const num = Number(entry.scenarioNumber);
        if (!byScenario.has(num)) byScenario.set(num, []);
        byScenario.get(num).push(entry);
      }
    });

    // 1. Automatically mark sections from completed active-campaign scenarios as read
    getCampaignScenarioList().forEach((sc) => {
      if (!sc || sc.status !== 'complete' || sc.number == null) return;
      const num = Number(sc.number);
      const linked = byScenario.get(num) || [];
      const conclusions = linked.filter((e) => e.isConclusion);

      // All non-conclusion room/mid-scenario sections for a completed scenario are read
      linked.forEach((e) => {
        if (!e.isConclusion) autoSet.add(normalizeSectionCode(e.code));
      });

      // Recorded conclusion section(s) from campaign.json
      const recordedConcs = new Set();
      if (sc.conclusion && sc.conclusion.section) {
        extractSectionNumbersFromText(sc.conclusion.section).forEach((c) => recordedConcs.add(c));
      }
      if (sc.conclusion && Array.isArray(sc.conclusion.events)) {
        sc.conclusion.events.forEach((ev) => {
          extractSectionNumbersFromText(ev).forEach((c) => recordedConcs.add(c));
        });
      }
      if (Array.isArray(sc.rewards)) {
        sc.rewards.forEach((r) => {
          extractSectionNumbersFromText(r && typeof r === 'object' ? r.label : r).forEach((c) => recordedConcs.add(c));
        });
      }
      recordedConcs.forEach((c) => autoSet.add(c));

      // If only one conclusion exists (or none recorded explicitly), mark scenario conclusion read
      if (conclusions.length === 1 || recordedConcs.size === 0) {
        conclusions.forEach((e) => autoSet.add(normalizeSectionCode(e.code)));
      }
    });

    // 2. Automatically mark Campaign Sheet milestone sections that have already triggered
    const sheet = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET) ? CAMPAIGN_SHEET : (window.CAMPAIGN_SHEET || null);
    if (sheet && typeof sheet === 'object') {
      if (sheet.firstRetirementTriggered && sheet.firstRetirementSection) {
        autoSet.add(normalizeSectionCode(sheet.firstRetirementSection));
      }
      if (sheet.prosperity && sheet.prosperity.sectionUnlocked) {
        autoSet.add(normalizeSectionCode(sheet.prosperity.sectionUnlocked));
      }
      if (Array.isArray(sheet.additionalReputationSections)) {
        sheet.additionalReputationSections.forEach((c) => {
          const clean = normalizeSectionCode(c);
          if (clean) autoSet.add(clean);
        });
      }
      if (sheet.reputationMilestonesTriggered && typeof sheet.reputationMilestonesTriggered === 'object') {
        Object.values(sheet.reputationMilestonesTriggered).forEach((val) => {
          if (typeof val === 'string') extractSectionNumbersFromText(val).forEach((c) => autoSet.add(c));
          else if (Array.isArray(val)) val.forEach((v) => {
            const clean = normalizeSectionCode(v);
            if (clean) autoSet.add(clean);
          });
        });
      }
    }

    return autoSet;
  }

  function isSectionMarkedRead(secCode) {
    const code = normalizeSectionCode(secCode);
    if (!code) return false;
    if (getUnreadOverridesSet().has(code)) return false;
    if (ensureReadSectionsArray().includes(code)) return true;
    return getAutoReadSectionCodes().has(code);
  }

  function toggleSectionRead(secCode) {
    if (!isGmMode()) return false;
    const code = normalizeSectionCode(secCode);
    if (!code) return false;
    const arr = ensureReadSectionsArray();
    const overrides = getUnreadOverridesSet();
    const isAuto = getAutoReadSectionCodes().has(code);
    const currentlyRead = isSectionMarkedRead(code);

    if (currentlyRead) {
      const idx = arr.indexOf(code);
      if (idx >= 0) arr.splice(idx, 1);
      if (isAuto) {
        overrides.add(code);
        saveUnreadOverridesSet(overrides);
      }
      persistCampaignBooksState(false);
      return false;
    } else {
      if (overrides.has(code)) {
        overrides.delete(code);
        saveUnreadOverridesSet(overrides);
      }
      if (!isAuto && !arr.includes(code)) {
        arr.push(code);
      }
      persistCampaignBooksState(false);
      return true;
    }
  }

  function getSectionAccess(secCode, options) {
    const opts = options || {};
    const gm = isGmMode();
    const allowSpoilers = gm && Boolean(opts.allowSpoilers);
    const code = normalizeSectionCode(secCode);
    const allSections = getAllSectionsMap();
    const entry = allSections[code] || null;
    const triggeredMap = getCampaignTriggeredSections();
    const triggeredBy = triggeredMap.get(code) || null;

    if (!entry) {
      return {
        code,
        exists: false,
        accessible: false,
        spoilerLocked: false,
        triggeredBy,
        reason: triggeredBy
          ? `Referenced by ${triggeredBy}, but full Section Book text is not yet ingested.`
          : 'Not yet ingested into the Section Book database.',
        entry: null
      };
    }

    if (entry.scenarioNumber != null) {
      const scInfo = getScenarioStatusInfo(entry.scenarioNumber);
      if (scInfo.isLocked && !allowSpoilers) {
        return {
          code,
          exists: true,
          accessible: false,
          spoilerLocked: true,
          triggeredBy,
          reason: `Linked to Scenario ${scInfo.number} (Locked). Hidden to prevent spoilers.`,
          entry: null
        };
      }
      if (entry.isConclusion && !scInfo.isComplete && !allowSpoilers) {
        return {
          code,
          exists: true,
          accessible: false,
          spoilerLocked: true,
          triggeredBy,
          reason: `Conclusion section for Scenario ${scInfo.number} (${scInfo.label}). Unlocks once the scenario is completed.`,
          entry: null
        };
      }
    }

    return {
      code,
      exists: true,
      accessible: true,
      spoilerLocked: false,
      triggeredBy,
      reason: null,
      entry
    };
  }

  function listAccessibleSections(options) {
    const opts = options || {};
    const allSections = getAllSectionsMap();
    const out = [];
    Object.keys(allSections)
      .sort((a, b) => {
        const [a1, a2] = a.split('.').map(Number);
        const [b1, b2] = b.split('.').map(Number);
        if (Number.isFinite(a1) && Number.isFinite(b1)) {
          return a1 !== b1 ? a1 - b1 : (a2 || 0) - (b2 || 0);
        }
        return a.localeCompare(b);
      })
      .forEach((code) => {
        const access = getSectionAccess(code, opts);
        if (access.accessible && access.entry) {
          out.push(Object.assign({}, access.entry, { triggeredBy: access.triggeredBy }));
        }
      });
    return out;
  }

  // === Road & City Event Database + Physical Card Tracker ===
  function getEventDatabase(deckType) {
    if (deckType === 'city') return window.EX_CINERIBUS_CITY_EVENTS_DB || {};
    return window.EX_CINERIBUS_ROAD_EVENTS_DB || {};
  }

  function getDeckState(deckType) {
    const type = deckType === 'city' ? 'city' : 'road';
    const decks = ensureEventDecksObject();
    return decks[type];
  }

  function getEventCardStatus(deckType, rawNum) {
    const key = normalizeEventKey(rawNum);
    if (!key) return 'untracked';
    const bucket = getDeckState(deckType);
    if (bucket.drawn.includes(key)) return 'drawn';
    if (bucket.completed.includes(key)) return 'completed';
    if (bucket.inDeck.includes(key)) return 'in_deck';
    return 'untracked';
  }

  function listTrackedEvents(deckType) {
    const bucket = getDeckState(deckType);
    const db = getEventDatabase(deckType);
    const keys = new Set([...bucket.inDeck, ...bucket.drawn, ...bucket.completed, ...Object.keys(db)]);
    return Array.from(keys)
      .sort((a, b) => Number(a) - Number(b))
      .map((key) => ({
        key,
        number: parseInt(key, 10),
        code: `${deckType === 'city' ? 'CE' : 'RE'}-${key}`,
        status: getEventCardStatus(deckType, key),
        hasCardText: Boolean(db[key]),
        recordedChoice: getEventRecordedChoice(deckType, key),
        card: db[key] || null
      }));
  }

  function addCardToDeck(deckType, rawNum) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    bucket.drawn = bucket.drawn.filter((k) => k !== key);
    bucket.completed = bucket.completed.filter((k) => k !== key);
    if (!bucket.inDeck.includes(key)) bucket.inDeck.push(key);
    persistCampaignBooksState(false);
    return bucket;
  }

  function seedDeckRange(deckType, startNum, endNum) {
    if (!isGmMode()) return null;
    const s = parseInt(startNum, 10);
    const e = parseInt(endNum, 10);
    if (!Number.isFinite(s) || !Number.isFinite(e) || s < 1 || e < s || e - s > 150) return null;
    const bucket = getDeckState(deckType);
    for (let i = s; i <= e; i++) {
      const key = normalizeEventKey(i);
      if (key && !bucket.inDeck.includes(key) && !bucket.drawn.includes(key) && !bucket.completed.includes(key)) {
        bucket.inDeck.push(key);
      }
    }
    persistCampaignBooksState(false);
    return bucket;
  }

  function markEventDrawn(deckType, rawNum) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    bucket.inDeck = bucket.inDeck.filter((k) => k !== key);
    bucket.completed = bucket.completed.filter((k) => k !== key);
    if (!bucket.drawn.includes(key)) bucket.drawn.unshift(key);
    bucket.log.unshift({
      key,
      code: `${deckType === 'city' ? 'CE' : 'RE'}-${key}`,
      action: 'drawn',
      option: null,
      timestamp: new Date().toISOString()
    });
    if (bucket.log.length > 80) bucket.log.length = 80;
    persistCampaignBooksState(false);
    return bucket;
  }

  function normalizeRecordedOptionLabel(rawOption, card) {
    const raw = String(rawOption || '').trim();
    if (!raw) return { optionKey: null, optionNote: '' };
    const opts = card && Array.isArray(card.options) && card.options.length > 0
      ? card.options.map((o) => o.label)
      : ['A', 'B', 'C', 'D', 'Flip'];
    const exact = opts.find((lbl) => String(lbl).toLowerCase() === raw.toLowerCase());
    if (exact) return { optionKey: exact, optionNote: raw };
    const lead = raw.match(/^(?:Option\s+)?([A-D])(?=\s|$|\(|→|->|:|-)/i);
    if (lead) {
      const letter = lead[1].toUpperCase();
      if (opts.includes(letter)) return { optionKey: letter, optionNote: raw };
    }
    if (opts.length === 1 && opts[0] === 'Flip') {
      return { optionKey: 'Flip', optionNote: raw };
    }
    return { optionKey: null, optionNote: raw };
  }

  function getEventRecordedChoice(deckType, rawNum) {
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    const db = getEventDatabase(deckType);
    const card = db[key] || null;
    let rawChoice = null;
    if (bucket.choices && bucket.choices[key] && bucket.choices[key].option) {
      rawChoice = bucket.choices[key];
    } else {
      const logHit = (bucket.log || []).find((item) => item && item.key === key && item.option && item.action !== 'removed');
      if (logHit) {
        rawChoice = { option: logHit.option, outcomeIndex: null, action: logHit.action, timestamp: logHit.timestamp };
      }
    }
    if (!rawChoice) return null;
    const parsed = normalizeRecordedOptionLabel(rawChoice.option, card);
    return Object.assign({}, rawChoice, {
      option: parsed.optionKey || rawChoice.option,
      optionKey: parsed.optionKey,
      optionNote: parsed.optionNote || String(rawChoice.option || '')
    });
  }

  function markEventCompleted(deckType, rawNum, optionChosen, outcomeIndex) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    bucket.inDeck = bucket.inDeck.filter((k) => k !== key);
    bucket.drawn = bucket.drawn.filter((k) => k !== key);
    if (!bucket.completed.includes(key)) bucket.completed.unshift(key);
    if (optionChosen) {
      bucket.choices[key] = {
        option: optionChosen,
        outcomeIndex: Number.isFinite(Number(outcomeIndex)) ? Number(outcomeIndex) : null,
        action: 'completed',
        timestamp: new Date().toISOString()
      };
    }
    bucket.log.unshift({
      key,
      code: `${deckType === 'city' ? 'CE' : 'RE'}-${key}`,
      action: 'completed',
      option: optionChosen || null,
      timestamp: new Date().toISOString()
    });
    if (bucket.log.length > 80) bucket.log.length = 80;
    persistCampaignBooksState(false);
    return bucket;
  }

  function returnEventToBottom(deckType, rawNum, optionChosen, outcomeIndex) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    bucket.drawn = bucket.drawn.filter((k) => k !== key);
    bucket.completed = bucket.completed.filter((k) => k !== key);
    bucket.inDeck = bucket.inDeck.filter((k) => k !== key);
    bucket.inDeck.push(key);
    if (optionChosen) {
      bucket.choices[key] = {
        option: optionChosen,
        outcomeIndex: Number.isFinite(Number(outcomeIndex)) ? Number(outcomeIndex) : null,
        action: 'returned',
        timestamp: new Date().toISOString()
      };
    }
    bucket.log.unshift({
      key,
      code: `${deckType === 'city' ? 'CE' : 'RE'}-${key}`,
      action: 'returned',
      option: optionChosen || null,
      timestamp: new Date().toISOString()
    });
    if (bucket.log.length > 80) bucket.log.length = 80;
    persistCampaignBooksState(false);
    return bucket;
  }

  function removeEventFromDeck(deckType, rawNum, sourceLabel) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const bucket = getDeckState(deckType);
    bucket.inDeck = bucket.inDeck.filter((k) => k !== key);
    bucket.drawn = bucket.drawn.filter((k) => k !== key);
    if (!bucket.completed.includes(key)) bucket.completed.unshift(key);
    bucket.log.unshift({
      key,
      code: `${deckType === 'city' ? 'CE' : 'RE'}-${key}`,
      action: 'removed',
      option: sourceLabel || null,
      timestamp: new Date().toISOString()
    });
    if (bucket.log.length > 80) bucket.log.length = 80;
    persistCampaignBooksState(false);
    return bucket;
  }

  function extractCampaignEffectsFromOutcome(outcome) {
    const out = {
      reputation: [],
      prosperity: 0,
      unlocksScenarios: [],
      addsEvents: [],
      removesEvents: []
    };
    if (!outcome || typeof outcome !== 'object') return out;

    const trackedFactions = new Set(['The Sect', "The Merchant's Guild", 'The Military']);
    const seenUnlock = new Set();
    const seenAddEv = new Set();
    const seenRemEv = new Set();

    const pushUnlock = (n) => {
      const num = parseInt(n, 10);
      if (Number.isFinite(num) && !seenUnlock.has(num)) {
        seenUnlock.add(num);
        out.unlocksScenarios.push(num);
      }
    };
    const pushAddEv = (deck, numRaw) => {
      const d = String(deck || '').toLowerCase() === 'road' ? 'road' : 'city';
      const k = normalizeEventKey(numRaw);
      const id = `${d}:${k}`;
      if (k && !seenAddEv.has(id)) {
        seenAddEv.add(id);
        out.addsEvents.push({ deck: d, number: parseInt(k, 10), key: k, code: `${d === 'city' ? 'CE' : 'RE'}-${k}` });
      }
    };
    const pushRemEv = (deck, numRaw) => {
      const d = String(deck || '').toLowerCase() === 'road' ? 'road' : 'city';
      const k = normalizeEventKey(numRaw);
      const id = `${d}:${k}`;
      if (k && !seenRemEv.has(id)) {
        seenRemEv.add(id);
        out.removesEvents.push({ deck: d, number: parseInt(k, 10), key: k, code: `${d === 'city' ? 'CE' : 'RE'}-${k}` });
      }
    };

    (Array.isArray(outcome.unlocksScenarios) ? outcome.unlocksScenarios : []).forEach(pushUnlock);
    (Array.isArray(outcome.addsEvents) ? outcome.addsEvents : []).forEach((ev) => {
      if (ev && typeof ev === 'object') pushAddEv(ev.deck, ev.number != null ? ev.number : ev.code);
    });

    (Array.isArray(outcome.effects) ? outcome.effects : []).forEach((rawEf) => {
      const ef = String(rawEf || '').trim();
      if (!ef) return;
      let m;
      if ((m = ef.match(/^(Gain|Lose)\s+(\d+)\s+Reputation\s+with\s+(.+)$/i))) {
        const sign = m[1].toLowerCase() === 'lose' ? -1 : 1;
        const amt = parseInt(m[2], 10) * sign;
        const fac = m[3].trim();
        if (trackedFactions.has(fac) && amt !== 0) {
          out.reputation.push({ faction: fac, delta: amt });
        }
      } else if ((m = ef.match(/^(Gain|Lose)\s+(\d+)\s+Prosperity$/i))) {
        const sign = m[1].toLowerCase() === 'lose' ? -1 : 1;
        out.prosperity += parseInt(m[2], 10) * sign;
      } else if ((m = ef.match(/^Unlock\s+Scenario\s+(\d+)/i))) {
        pushUnlock(m[1]);
      } else if ((m = ef.match(/^Add\s+(City|Road)\s+Event\s+([CR]-?\d+)/i))) {
        pushAddEv(m[1], m[2]);
      } else if (/^Remove\s+(?:City|Road)\s+Event\s+/i.test(ef)) {
        const reRem = /(City|Road)\s+Event\s+([CR]-?\d+)/gi;
        let rm;
        while ((rm = reRem.exec(ef)) !== null) {
          pushRemEv(rm[1], rm[2]);
        }
      }
    });

    return out;
  }

  function applyEventOutcomeToCampaign(deckType, rawNum, optLabel, outcomeIdx) {
    if (!isGmMode()) return null;
    const key = normalizeEventKey(rawNum);
    if (!key) return null;
    const db = getEventDatabase(deckType);
    const card = db[key];
    if (!card) return null;

    const opts = Array.isArray(card.options) && card.options.length > 0
      ? card.options
      : [
          ...(card.optionA ? [{ label: 'A', outcomes: card.optionA.outcomes || [] }] : []),
          ...(card.optionB ? [{ label: 'B', outcomes: card.optionB.outcomes || [] }] : []),
          ...(card.optionC ? [{ label: 'C', outcomes: card.optionC.outcomes || [] }] : []),
          ...(card.optionD ? [{ label: 'D', outcomes: card.optionD.outcomes || [] }] : [])
        ];
    const optObj = opts.find((o) => o.label === optLabel) || opts[0];
    if (!optObj) return null;
    const idx = Number.isFinite(Number(outcomeIdx)) ? Number(outcomeIdx) : 0;
    const outcome = (optObj.outcomes || [])[idx];
    if (!outcome) return null;

    const parsed = extractCampaignEffectsFromOutcome(outcome);
    const code = `${deckType === 'city' ? 'CE' : 'RE'}-${key}`;
    const deckLabel = deckType === 'city' ? 'City Event' : 'Road Event';
    const applied = [];

    if (window.CampaignSheetApi) {
      parsed.reputation.forEach((r) => {
        if (typeof window.CampaignSheetApi.adjustReputation === 'function') {
          window.CampaignSheetApi.adjustReputation(r.faction, r.delta);
          applied.push(`${r.delta > 0 ? `+${r.delta}` : r.delta} ${r.faction}`);
        }
      });
      if (parsed.prosperity !== 0 && typeof window.CampaignSheetApi.adjustProsperity === 'function') {
        window.CampaignSheetApi.adjustProsperity(parsed.prosperity);
        applied.push(`${parsed.prosperity > 0 ? `+${parsed.prosperity}` : parsed.prosperity} Prosperity`);
      }
    }

    parsed.unlocksScenarios.forEach((scNum) => {
      unlockScenarioInCampaign(scNum, `${deckLabel} ${code}`);
      applied.push(`Unlocked Scenario ${scNum}`);
    });

    parsed.addsEvents.forEach((ev) => {
      addCardToDeck(ev.deck, ev.number);
      applied.push(`Added ${ev.code}`);
    });

    parsed.removesEvents.forEach((ev) => {
      removeEventFromDeck(ev.deck, ev.number, code);
      applied.push(`Removed ${ev.code}`);
    });

    if (outcome.disposition === 'bottom') {
      returnEventToBottom(deckType, key, optObj.label, idx);
      applied.push('Returned to Bottom');
    } else {
      markEventCompleted(deckType, key, optObj.label, idx);
      applied.push('Marked Completed');
    }

    if (typeof showToast === 'function') {
      showToast(`${code} synced: ${applied.join(' · ')}`);
    }
    return { code, applied, parsed };
  }

  function getIngestionSummary() {
    const allScenarios = listScenarios({ includeLocked: true });
    const campScenarios = listScenarios({ includeLocked: false });
    const fullBookCount = allScenarios.filter((s) => s.hasFullScenarioBook).length;
    const combatAlignedCount = allScenarios.filter((s) => s.hasCombatData).length;
    const allSections = getAllSectionsMap();
    const roadCount = Object.keys(getEventDatabase('road')).length;
    const cityCount = Object.keys(getEventDatabase('city')).length;

    return {
      totalKnownScenarios: allScenarios.length,
      campaignActiveScenarios: campScenarios.length,
      fullScenarioBookCount: fullBookCount,
      combatAlignedCount,
      verifiedSectionCount: Object.keys(allSections).length,
      verifiedRoadEventsCount: roadCount,
      verifiedCityEventsCount: cityCount
    };
  }

  function getHydratedScenario(scNum) {
    const align = getScenarioAlignment(scNum);
    const camp = align.campaignEntry || {};
    const db = align.dbEntry || {};
    return {
      number: align.number,
      title: align.title,
      status: align.statusInfo.status,
      statusLabel: align.statusInfo.label,
      mapCoord: db.mapCoord || camp.mapCoord || camp.coordinate || '',
      location: db.location || camp.location || (Array.isArray(camp.locations) ? camp.locations.join(', ') : ''),
      complexity: db.complexity || camp.complexity || '',
      designer: db.designer || camp.designer || '',
      sourcePage: db.sourcePage || camp.sourcePage || '',
      unlockedBy: camp.unlockedBy || db.unlockedBy || '',
      goals: db.goals || camp.goals || '',
      introduction: Array.isArray(db.introduction) ? db.introduction : [],
      summary: Array.isArray(camp.summary) ? camp.summary : [],
      conclusion: align.statusInfo.isComplete ? (camp.conclusion || null) : null,
      rewards: align.statusInfo.isComplete ? (Array.isArray(camp.rewards) ? camp.rewards : []) : [],
      combatMonsters: align.combatMonsters,
      combatSections: align.combatSections,
      hasFullScenarioBook: align.hasFullScenarioBook
    };
  }
  window.getHydratedScenario = getHydratedScenario;

  window.BooksEngine = {
    getHydratedScenario,
    isGmMode,
    normalizeSectionCode,
    normalizeEventKey,
    getScenarioStatusInfo,
    getScenarioAlignment,
    listScenarios,
    unlockScenarioInCampaign,
    getCampaignTriggeredSections,
    getAutoReadSectionCodes,
    isSectionMarkedRead,
    toggleSectionRead,
    getSectionAccess,
    listAccessibleSections,
    getEventDatabase,
    getDeckState,
    getEventCardStatus,
    getEventRecordedChoice,
    listTrackedEvents,
    addCardToDeck,
    seedDeckRange,
    markEventDrawn,
    markEventCompleted,
    returnEventToBottom,
    removeEventFromDeck,
    extractCampaignEffectsFromOutcome,
    applyEventOutcomeToCampaign,
    getIngestionSummary
  };
})();
