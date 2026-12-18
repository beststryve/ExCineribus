const COMBAT_STORAGE_KEY = 'gh2e_combat_state_v2';
    const COMBAT_ELEMENTS = [
      { id: 'fire',  label: 'Fire',  rgb: 'rgb(226, 66, 30)',  hex: '#e2421e', glow: 'rgba(226, 66, 30, 0.72)' },
      { id: 'ice',   label: 'Ice',   rgb: 'rgb(85, 200, 239)', hex: '#55c8ef', glow: 'rgba(85, 200, 239, 0.72)' },
      { id: 'air',   label: 'Air',   rgb: 'rgb(152, 176, 181)', hex: '#98b0b5', glow: 'rgba(152, 176, 181, 0.72)' },
      { id: 'earth', label: 'Earth', rgb: 'rgb(124, 168, 42)', hex: '#7ca82a', glow: 'rgba(124, 168, 42, 0.72)' },
      { id: 'light', label: 'Light', rgb: 'rgb(236, 166, 15)', hex: '#eca60f', glow: 'rgba(236, 166, 15, 0.72)' },
      { id: 'dark',  label: 'Dark',  rgb: 'rgb(31, 50, 131)',  hex: '#1f3283', glow: 'rgba(59, 91, 219, 0.80)' }
    ];
    const COMBAT_CONDITIONS = ['Poison', 'Wound', 'Muddle', 'Immobilize', 'Disarm', 'Stun', 'Strengthen', 'Invisible', 'Ward', 'Safeguard', 'Regenerate', 'Brittle', 'Bane'];
    const ROUND_END_CONDITIONS = new Set(['Muddle', 'Immobilize', 'Disarm', 'Stun', 'Strengthen', 'Invisible']);
    const STD_AMD_CARDS = ['+0','+0','+0','+0','+0','+0','+1','+1','+1','+1','+1','-1','-1','-1','-1','-1','+2','-2','×2 (Shuffle)','Null (Shuffle)'];
    const IMBUE_TIER1_CARDS = ['Imbue: +1','Imbue: +1','Imbue: +1','Imbue: +2 Muddle','Imbue: +0 Poison'];
    const IMBUE_TIER2_CARDS = ['Adv Imbue: +3','Adv Imbue: +1 Heal 1','Adv Imbue: +1 Heal 1','Adv Imbue: +1 Curse','Adv Imbue: +0 Wound'];

    let xhavenDb = XHAVEN_GH2;
    let xhavenLoadStatus = 'ready';
    let combatUndoStack = [];
    let combatRedoStack = [];
    let combatState = {
      round: 1,
      scenarioNumber: 43,
      playerCount: 4,
      level: 2,
      difficulty: 0,
      soloMode: false,
      imbuement: 0,
      openedRooms: [],
      openedSections: [],
      elements: { fire: 0, ice: 0, air: 0, earth: 0, light: 0, dark: 0 },
      actors: [],
      monsterDeck: { draw: null, discard: [], lastDrawn: [], needsShuffle: false },
      allyDeck: { draw: null, discard: [], lastDrawn: [], needsShuffle: false }
    };

    try {
      const savedC = localStorage.getItem(COMBAT_STORAGE_KEY);
      if (savedC) combatState = Object.assign(combatState, JSON.parse(savedC));
      if (!combatState.monsterDeck || !Array.isArray(combatState.monsterDeck.draw)) {
        combatState.imbuement = 0;
      combatState.monsterDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };
      }
      if (!combatState.allyDeck || !Array.isArray(combatState.allyDeck.draw)) {
        combatState.allyDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };
      }
    } catch (e) {}

    function saveCombatState() {
      try { localStorage.setItem(COMBAT_STORAGE_KEY, JSON.stringify(combatState)); } catch (e) {}
    }

    function pushCombatUndo(label) {
      combatUndoStack.push({
        state: JSON.stringify(combatState),
        label: label || `R${combatState.round} · Combat update`,
        ts: Date.now()
      });
      if (combatUndoStack.length > 25) combatUndoStack.shift();
      combatRedoStack = [];
    }

    function shuffleArr(arr) {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    }

    function evalMonsterFormula(val, playerCount, level = 2) {
      if (typeof val === 'number' && !Number.isNaN(val)) return val;
      const s0 = String(val ?? '').trim();
      if (!s0) return 0;
      const C = Math.max(2, Number(playerCount || 4));
      const L = Number(level ?? 2);
      const expr = s0.replace(/x/gi, '*').replace(/C/g, String(C)).replace(/L/g, String(L)).replace(/\s+/g, '');
      if (!/^[0-9+\-*/d().]+$/i.test(expr)) {
        const n = Number(s0);
        return Number.isNaN(n) ? 0 : n;
      }
      try {
        let pos = 0;
        const parseExpr = () => {
          let v = parseTerm();
          while (pos < expr.length && (expr[pos] === '+' || expr[pos] === '-')) {
            const op = expr[pos++];
            const r = parseTerm();
            v = op === '+' ? v + r : v - r;
          }
          return v;
        };
        const parseTerm = () => {
          let v = parseFactor();
          while (pos < expr.length && (expr[pos] === '*' || expr[pos] === '/' || expr[pos] === 'd' || expr[pos] === 'D')) {
            const op = expr[pos++];
            const r = parseFactor();
            if (op === '*') v = v * r;
            else if (op === '/') v = r ? Math.ceil(v / r) : v;
            else v = r ? Math.floor(v / r) : v;
          }
          return v;
        };
        const parseFactor = () => {
          if (expr[pos] === '+') { pos++; return parseFactor(); }
          if (expr[pos] === '-') { pos++; return -parseFactor(); }
          if (expr[pos] === '(') {
            pos++;
            const v = parseExpr();
            if (expr[pos] === ')') pos++;
            return v;
          }
          const st = pos;
          while (pos < expr.length && /[0-9.]/.test(expr[pos])) pos++;
          return Number(expr.slice(st, pos)) || 0;
        };
        const res = parseExpr();
        return Number.isNaN(res) ? 0 : Math.round(res);
      } catch (e) {
        const n = Number(s0);
        return Number.isNaN(n) ? 0 : n;
      }
    }

    function parseAttrNumber(attrs, token) {
      if (!Array.isArray(attrs)) return 0;
      for (const a of attrs) {
        const m = String(a).match(new RegExp(`%${token}%\\s*(\\d+)`, 'i'));
        if (m) return Number(m[1]);
      }
      return 0;
    }

    function cleanTokenText(str, baseStats) {
      if (typeof str !== 'string') return '';
      let s = str.trim();
      if (!s || s === '[r]' || s === '[/r]' || s === '[c]' || s === '[/c]' || /^\*+\.*$/.test(s) || s.startsWith('¤')) return '';
      s = s.replace(/^\^+/, '');
      const repStat = (tok, label, baseVal) => {
        const rx = new RegExp(`%${tok}%\\s*([+-])\\s*(\\d+)`, 'gi');
        s = s.replace(rx, (_, op, num) => {
          const v = (baseVal || 0) + (op === '+' ? Number(num) : -Number(num));
          return `${label} ${Math.max(0, v)}`;
        });
        s = s.replace(new RegExp(`%${tok}%`, 'gi'), label);
      };
      repStat('move', 'Move', baseStats ? baseStats.move : 0);
      repStat('attack', 'Attack', baseStats ? baseStats.attack : 0);
      s = s.replace(/%([a-zA-Z0-9_]+)%/g, (_, t) => t.charAt(0).toUpperCase() + t.slice(1));
      return s.replace(/\s+/g, ' ').trim();
    }

    function getMonsterLevelStats(mDef, lvl, playerCount) {
      if (!mDef || !Array.isArray(mDef.levels)) return null;
      const entry = mDef.levels[lvl] || mDef.levels[0];
      if (!entry) return null;
      if (entry.normal || entry.elite) {
        const n = entry.normal || entry.elite;
        const e = entry.elite || entry.normal;
        return {
          isBoss: false,
          flying: Boolean(mDef && mDef.flying),
          normal: {
            health: evalMonsterFormula(n.health, playerCount, lvl),
            move: evalMonsterFormula(n.move, playerCount, lvl),
            attack: evalMonsterFormula(n.attack, playerCount, lvl),
            range: Number(n.range || 0),
            shield: parseAttrNumber(n.attributes, 'shield'),
            retaliate: parseAttrNumber(n.attributes, 'retaliate'),
            attributes: Array.isArray(n.attributes) ? n.attributes.slice() : [],
            immunities: (n.immunities || []).map(x => cleanTokenText(x))
          },
          elite: {
            health: evalMonsterFormula(e.health, playerCount, lvl),
            move: evalMonsterFormula(e.move, playerCount, lvl),
            attack: evalMonsterFormula(e.attack, playerCount, lvl),
            range: Number(e.range || 0),
            shield: parseAttrNumber(e.attributes, 'shield'),
            retaliate: parseAttrNumber(e.attributes, 'retaliate'),
            attributes: Array.isArray(e.attributes) ? e.attributes.slice() : [],
            immunities: (e.immunities || []).map(x => cleanTokenText(x))
          }
        };
      }
      // Boss format
      const bHp = evalMonsterFormula(entry.health, playerCount, lvl);
      const bStats = {
        health: bHp,
        move: evalMonsterFormula(entry.move, playerCount, lvl),
        attack: evalMonsterFormula(entry.attack, playerCount, lvl),
        range: Number(entry.range || 0),
        shield: parseAttrNumber(entry.attributes, 'shield'),
        retaliate: parseAttrNumber(entry.attributes, 'retaliate'),
        attributes: Array.isArray(entry.attributes) ? entry.attributes.slice() : [],
        immunities: (entry.immunities || []).map(x => cleanTokenText(x)),
        special1: Array.isArray(entry.special1) ? entry.special1.slice() : [],
        special2: Array.isArray(entry.special2) ? entry.special2.slice() : [],
        healthFormula: typeof entry.health === 'string' ? entry.health : ''
      };
      return { isBoss: true, flying: Boolean(mDef && mDef.flying), normal: bStats, elite: bStats };
    }

    function isMonsterInactive(actor) {
      return Boolean(actor && actor.kind === 'monster' && (!Array.isArray(actor.standees) || actor.standees.length === 0));
    }

    function ensureMonsterActor(mKey) {
      if (!mKey) return null;
      const lvl = Number(combatState.level ?? 2);
      let actor = combatState.actors.find(a => a.kind === 'monster' && a.monsterKey === mKey);
      if (actor) return actor;
      const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[mKey]) || {};
      const displayName = mDef.display || String(mKey).replace(/\s*\(2e\)$/i, '');
      const stats = getMonsterLevelStats(mDef, lvl, combatState.playerCount);
      const nStats = stats ? stats.normal : { health: 6, move: 2, attack: 2, shield: 0, retaliate: 0, immunities: [] };
      const eStats = stats ? stats.elite : { health: 10, move: 3, attack: 3, shield: 0, retaliate: 0, immunities: [] };
      const deckName = mDef.deck || mKey;
      const rawDeck = (XHAVEN_GH2.decks && XHAVEN_GH2.decks[deckName]) || null;
      actor = {
        id: `monster-${mKey}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,
        kind: 'monster',
        monsterKey: mKey,
        name: displayName,
        sub: stats && stats.isBoss ? `Boss • Lv ${lvl}` : `Lv ${lvl}`,
        isBoss: Boolean(stats && stats.isBoss),
        flying: Boolean(stats && stats.flying),
        initiative: 50,
        done: false,
        normalStats: nStats,
        eliteStats: eStats,
        normalMaxHp: nStats.health,
        eliteMaxHp: eStats.health,
        baseShield: nStats.shield,
        baseRetaliate: nStats.retaliate,
        abilityDeck: Array.isArray(rawDeck) ? shuffleArr(rawDeck) : null,
        abilityDiscard: [],
        standees: []
      };
      combatState.actors.push(actor);
      return actor;
    }

    function seedScenarioReserveMonsters(scNum) {
      const scKey = String(scNum || '');
      if (!scKey || scKey === '0') return 0;
      const seen = new Set();
      const ordered = [];
      const addKey = (k) => {
        if (!k || seen.has(k)) return;
        seen.add(k);
        ordered.push(k);
      };
      const scMons = (XHAVEN_GH2.scenarioMonsters && XHAVEN_GH2.scenarioMonsters[scKey]) || [];
      if (Array.isArray(scMons)) scMons.forEach(addKey);
      const roomsList = (XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[scKey]) || [];
      if (Array.isArray(roomsList)) {
        roomsList.forEach(rEntry => {
          if (!rEntry || typeof rEntry !== 'object') return;
          const rObj = rEntry[Object.keys(rEntry)[0]];
          if (rObj && typeof rObj === 'object') Object.keys(rObj).forEach(addKey);
        });
      }
      let added = 0;
      ordered.forEach(mKey => {
        const already = combatState.actors.some(a => a.kind === 'monster' && a.monsterKey === mKey);
        if (!already && ensureMonsterActor(mKey)) added++;
      });
      return added;
    }

    function prepareRoomMonsterQueue(roomObj, roomName) {
      if (!roomObj) return [];
      const pIdx = Math.max(0, Math.min(2, Number(combatState.playerCount || 4) - 2));
      const lvl = Number(combatState.level ?? 2);
      const queue = [];

      Object.entries(roomObj).forEach(([mKey, counts]) => {
        if (!counts || typeof counts !== 'object') return;
        const nCount = Array.isArray(counts.normal) ? Number(counts.normal[pIdx] || 0) : 0;
        const eCount = Array.isArray(counts.elite) ? Number(counts.elite[pIdx] || 0) : 0;
        if (nCount <= 0 && eCount <= 0) return;

        const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[mKey]) || {};
        const displayName = mDef.display || mKey.replace(/\s*\(2e\)$/i, '');
        const stats = getMonsterLevelStats(mDef, lvl, combatState.playerCount);
        const nStats = stats ? stats.normal : { health: 6, move: 2, attack: 2, shield: 0, retaliate: 0, immunities: [] };
        const eStats = stats ? stats.elite : { health: 10, move: 3, attack: 3, shield: 0, retaliate: 0, immunities: [] };

        let actor = combatState.actors.find(a => a.kind === 'monster' && a.monsterKey === mKey);
        if (!actor) {
          const deckName = mDef.deck || mKey;
          const rawDeck = (XHAVEN_GH2.decks && XHAVEN_GH2.decks[deckName]) || null;
          actor = {
            id: `monster-${mKey}-${Date.now()}-${Math.random().toString(36).slice(2,6)}`,
            kind: 'monster',
            monsterKey: mKey,
            name: displayName,
            sub: stats && stats.isBoss ? `Boss • Lv ${lvl}` : `Lv ${lvl}`,
            isBoss: Boolean(stats && stats.isBoss),
            flying: Boolean(stats && stats.flying),
            initiative: 50,
            done: false,
            normalStats: nStats,
            eliteStats: eStats,
            normalMaxHp: nStats.health,
            eliteMaxHp: eStats.health,
            baseShield: nStats.shield,
            baseRetaliate: nStats.retaliate,
            abilityDeck: Array.isArray(rawDeck) ? shuffleArr(rawDeck) : null,
            abilityDiscard: [],
            standees: []
          };
          combatState.actors.push(actor);
        }

        if (actor.isBoss) {
          const used = new Set((actor.standees || []).map(st => st.num));
          let nextNum = 1;
          while (used.has(nextNum)) nextNum++;
          actor.standees.push({
            num: nextNum,
            elite: false,
            hp: nStats.health,
            maxHp: nStats.health,
            shield: nStats.shield || 0,
            retaliate: nStats.retaliate || 0,
            plague: 0,
            conditions: [],
            conditionsAddedThisTurn: []
          });
        } else {
          queue.push({
            actorId: actor.id,
            roomName: roomName || 'Room',
            needElite: eCount,
            needNormal: nCount,
            addedElite: 0,
            addedNormal: 0
          });
        }
      });

      if (roomName && !combatState.openedRooms.includes(roomName)) {
        combatState.openedRooms.push(roomName);
      }
      return queue;
    }

    function autoSpawnQueuedStandees(queue) {
      let totalAdded = 0;
      (queue || []).forEach(q => {
        const actor = combatState.actors.find(a => a.id === q.actorId);
        if (!actor) return;
        actor.standees = actor.standees || [];
        const addCount = (count, isElite) => {
          const stStats = isElite ? (actor.eliteStats || actor.normalStats) : actor.normalStats;
          const hp = isElite ? (actor.eliteMaxHp || (stStats && stStats.health) || 10) : (actor.normalMaxHp || (stStats && stStats.health) || 6);
          const sh = (stStats && stStats.shield) || 0;
          const ret = (stStats && stStats.retaliate) || 0;
          for (let i = 0; i < count; i++) {
            const used = new Set(actor.standees.map(st => st.num));
            let nextNum = 1;
            while (used.has(nextNum)) nextNum++;
            actor.standees.push({
              num: nextNum,
              elite: isElite,
              hp,
              maxHp: hp,
              shield: sh,
              retaliate: ret,
              plague: 0,
              conditions: [],
              conditionsAddedThisTurn: []
            });
            totalAdded++;
          }
        };
        addCount(q.needElite || 0, true);
        addCount(q.needNormal || 0, false);
        actor.standees.sort((x, y) => (x.elite === y.elite ? x.num - y.num : (x.elite ? -1 : 1)));
      });
      return totalAdded;
    }

    function spawnRoomMonsters(roomObj, roomName, onComplete) {
      const queue = prepareRoomMonsterQueue(roomObj, roomName);
      const totalNeeded = queue.reduce((sum, q) => sum + (q.needElite || 0) + (q.needNormal || 0), 0);
      if (queue.length && typeof window.__openStandeeQueue === 'function') {
        saveCombatState();
        renderCombat();
        window.__openStandeeQueue(queue, () => {
          saveCombatState();
          renderCombat();
          if (typeof onComplete === 'function') onComplete();
        });
      } else {
        autoSpawnQueuedStandees(queue);
        if (typeof onComplete === 'function') onComplete();
      }
      return totalNeeded;
    }

    function getEffectivePartyLevel(member) {
      if (!member) return 3;
      const custom = (state.partyCustom && state.partyCustom[member.id]) || {};
      const raw = custom.level !== undefined ? Number(custom.level) : Number(member.level || 3);
      return Math.max(1, Math.min(9, Number.isNaN(raw) ? 3 : raw));
    }

    function getPartyLevelSummary() {
      const cur = PARTY_MEMBERS.current || [];
      if (!cur.length) return { count: 0, avg: 3, recLevel: 2 };
      const sum = cur.reduce((acc, m) => acc + getEffectivePartyLevel(m), 0);
      const avg = sum / cur.length;
      const recLevel = Math.max(0, Math.min(7, Math.ceil(avg / 2)));
      return { count: cur.length, avg, recLevel };
    }

    function getGh2eScenarioScaling(level) {
      const L = Math.max(0, Math.min(7, Number(level ?? 2)));
      return {
        level: L,
        trapDamage: 2 + L,
        hazardDamage: 1 + Math.ceil(L / 3),
        bonusXp: 4 + 2 * L,
        goldCoinValue: L === 7 ? 6 : 2 + Math.floor(L / 2)
      };
    }

    function resolveSummonMaxHp(sDef, charLvl, playerCount, scenarioLevel) {
      if (!sDef) return 2;
      if (Array.isArray(sDef.health) && sDef.health.length) {
        const idx = Math.max(0, Math.min(sDef.health.length - 1, (Number(charLvl) || 1) - 1));
        return Math.max(1, Number(sDef.health[idx]) || Number(sDef.health[0]) || 2);
      }
      return Math.max(1, evalSpecialHealth(sDef.health ?? 2, playerCount || 4, scenarioLevel ?? 2));
    }

    function getStartingSummonDisplayName(actor, defaultName) {
      if (!actor) return defaultName;
      const allMembers = (typeof PARTY_MEMBERS !== 'undefined' && PARTY_MEMBERS)
        ? (PARTY_MEMBERS.current || []).concat(PARTY_MEMBERS.previous || [])
        : [];
      const member = allMembers.find(m => m && ((`party-${m.id}` === actor.id) || (m.name === actor.name)));
      if (member && member.startingSummonName) return String(member.startingSummonName);
      if (defaultName === 'Bear' && /mama\s*(?:&|and)\s*little/i.test(String(actor.name || ''))) return 'Little';
      return defaultName;
    }

    function ensureStartingSummonsForActor(actor, charClass, charLvl, resetStats = false) {
      if (!actor || actor.kind !== 'character') return false;
      const clsData = XHAVEN_GH2.classes && XHAVEN_GH2.classes[charClass];
      const summonsDef = (clsData && clsData.summons) || {};
      const startingDefs = Object.entries(summonsDef).filter(([, sDef]) => sDef && sDef.startingSummon);
      if (!startingDefs.length) {
        if (resetStats && Array.isArray(actor.summons) && actor.summons.length) {
          actor.summons = [];
          return true;
        }
        return false;
      }
      let changed = false;
      actor.summons = Array.isArray(actor.summons) ? actor.summons : [];
      if (resetStats) {
        actor.summons = [];
        actor._startingSummonsInit = false;
        changed = true;
      }
      startingDefs.forEach(([sName, sDef]) => {
        const displayName = getStartingSummonDisplayName(actor, sName);
        const maxHp = resolveSummonMaxHp(sDef, charLvl, combatState.playerCount || 4, combatState.level ?? 2);
        const existingSm = actor.summons.find(sm => sm && (sm.name === displayName || sm.name === sName || sm.startingSummon));
        if (existingSm) {
          if (existingSm.name !== displayName) {
            existingSm.name = displayName;
            changed = true;
          }
          if (existingSm.maxHp !== maxHp) {
            if (existingSm.hp >= existingSm.maxHp) existingSm.hp = maxHp;
            else existingSm.hp = Math.max(0, Math.min(maxHp, existingSm.hp));
            existingSm.maxHp = maxHp;
            changed = true;
          }
          if (!existingSm.startingSummon) {
            existingSm.startingSummon = true;
            changed = true;
          }
        } else if (resetStats || !actor._startingSummonsInit) {
          actor.summons.unshift({
            id: `sum-start-${actor.id}-${sName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
            name: displayName,
            gfx: sDef.gfx || 'blue',
            num: 0,
            hp: maxHp,
            maxHp,
            move: Number(sDef.move || 0),
            attack: Number(sDef.attack || 0),
            range: Number(sDef.range || 0),
            shield: 0,
            conditions: [],
            conditionsAddedThisTurn: [],
            startingSummon: true,
            roundSummoned: 0
          });
          changed = true;
        }
      });
      if (!actor._startingSummonsInit) {
        actor._startingSummonsInit = true;
        changed = true;
      }
      return changed;
    }

    function ensurePartyInCombat(resetStats = false) {
      if (typeof combatState === 'undefined' || !combatState) return false;
      combatState.actors = combatState.actors || [];
      let changed = false;
      const toPrepend = [];
      (PARTY_MEMBERS.current || []).forEach((m) => {
        const id = `party-${m.id}`;
        const charLvl = getEffectivePartyLevel(m);
        const clsData = XHAVEN_GH2.classes && XHAVEN_GH2.classes[m.charClass];
        const maxHp = clsData && Array.isArray(clsData.health)
          ? Number(clsData.health[Math.max(0, Math.min(8, charLvl - 1))] || clsData.health[0])
          : (6 + charLvl);
        const customP = (state.partyCustom && state.partyCustom[m.id]) || {};
        const existing = combatState.actors.find(a => a.kind === 'character' && (a.id === id || a.name === m.name));
        if (!existing) {
          const newActor = {
            id,
            kind: 'character',
            name: m.name,
            level: charLvl,
            sub: `Lv ${charLvl} • ${m.charClass}`,
            portraitUrl: resolvePortraitUrl(customP.profileImage || m.profileImage || ''),
            initiative: 99,
            done: false,
            turnState: 'notDone',
            standees: [{ num: 1, elite: false, hp: maxHp, maxHp, shield: 0, retaliate: 0, conditions: [], conditionsAddedThisTurn: [] }]
          };
          ensureStartingSummonsForActor(newActor, m.charClass, charLvl, true);
          toPrepend.push(newActor);
          changed = true;
        } else {
          if (existing.level !== charLvl || existing.sub !== `Lv ${charLvl} • ${m.charClass}`) {
            existing.level = charLvl;
            existing.sub = `Lv ${charLvl} • ${m.charClass}`;
            changed = true;
          }
          if (existing.standees && existing.standees[0]) {
            const st = existing.standees[0];
            if (resetStats) {
              st.maxHp = maxHp;
              st.hp = maxHp;
              st.shield = 0;
              st.conditions = [];
              st.conditionsAddedThisTurn = [];
              existing.initiative = 99;
              existing.done = false;
              existing.turnState = 'notDone';
              changed = true;
            } else if (st.maxHp !== maxHp) {
              if (st.hp >= st.maxHp) st.hp = maxHp;
              else st.hp = Math.max(0, Math.min(maxHp, st.hp));
              st.maxHp = maxHp;
              changed = true;
            }
          }
          if (ensureStartingSummonsForActor(existing, m.charClass, charLvl, resetStats)) {
            changed = true;
          }
        }
      });
      if (toPrepend.length) combatState.actors.unshift(...toPrepend);
      return changed;
    }

    function rescaleCombatMonstersToLevel(newLvl) {
      if (typeof combatState === 'undefined' || !combatState) return;
      const lvl = Math.max(0, Math.min(7, Number(newLvl ?? 2)));
      combatState.level = lvl;
      const C = Number(combatState.playerCount || 4);
      (combatState.actors || []).forEach(actor => {
        if (actor.kind === 'monster' && actor.monsterKey) {
          const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[actor.monsterKey]) || null;
          if (!mDef) return;
          const stats = getMonsterLevelStats(mDef, lvl, C);
          if (!stats) return;
          actor.normalStats = stats.normal;
          actor.eliteStats = stats.elite;
          actor.normalMaxHp = stats.normal.health;
          actor.eliteMaxHp = stats.elite.health;
          actor.baseShield = stats.normal.shield || 0;
          actor.baseRetaliate = stats.normal.retaliate || 0;
          actor.sub = stats.isBoss ? `Boss • Lv ${lvl}` : `Lv ${lvl}`;
          if (actor.drawnCardData) {
            actor.drawnCardData.baseStats = stats.normal;
          }
          (actor.standees || []).forEach(st => {
            const target = st.elite ? stats.elite : stats.normal;
            const newMax = target.health;
            if (st.hp >= st.maxHp) st.hp = newMax;
            else st.hp = Math.max(0, Math.min(newMax, st.hp));
            st.maxHp = newMax;
            st.shield = target.shield || 0;
            st.retaliate = target.retaliate || 0;
          });
        } else if (actor.kind === 'ally' && actor.specialHealthFormula) {
          const newMax = evalSpecialHealth(actor.specialHealthFormula, C, lvl);
          if (actor.standees && actor.standees[0]) {
            const st = actor.standees[0];
            if (st.hp >= st.maxHp) st.hp = newMax;
            else st.hp = Math.max(0, Math.min(newMax, st.hp));
            st.maxHp = newMax;
          }
        }
      });
    }

    function syncPartyLevelsToCombat() {
      if (typeof combatState === 'undefined' || !combatState || !Array.isArray(combatState.actors)) return;
      let changed = ensurePartyInCombat(false);
      const pSum = getPartyLevelSummary();
      if (pSum.count >= 2 && pSum.count <= 4 && !combatState.manualPlayerOverride) {
        if (combatState.playerCount !== pSum.count) {
          combatState.playerCount = pSum.count;
          changed = true;
        }
      }
      if (!combatState.manualLevelOverride && combatState.level !== pSum.recLevel) {
        rescaleCombatMonstersToLevel(pSum.recLevel);
        changed = true;
      }
      if (changed) saveCombatState();
      if (state.activeTab === 'combat') renderCombat();
    }

    function getDefaultPartyCount() {
      const n = (PARTY_MEMBERS.current || []).length;
      return Math.max(2, Math.min(4, n || 4));
    }

    function getTimedSpawnQueueForRound(scNum, roundNum) {
      const scKey = String(scNum || '');
      const meta = (XHAVEN_GH2.scenarioMeta && XHAVEN_GH2.scenarioMeta[scKey]) || null;
      const roomsList = (XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[scKey]) || [];
      if (!meta || !Array.isArray(meta.special) || !Array.isArray(roomsList)) return { queue: [], triggeredNames: [] };
      const C = Number(combatState.playerCount || getDefaultPartyCount());
      const queue = [];
      const triggeredNames = [];
      meta.special.forEach((sp) => {
        if (!sp || sp.type !== 'Timer' || !sp.startOfRound || !sp.name) return;
        if (!checkSpecialCondition(sp.condition, C)) return;
        const rounds = Array.isArray(sp.list) ? sp.list : [];
        if (!rounds.includes(roundNum) && !rounds.includes(-1)) return;
        const targetName = String(sp.name).trim().toLowerCase();
        const rEntry = roomsList.find(r => Object.keys(r)[0].trim().toLowerCase() === targetName);
        if (!rEntry) return;
        const rKey = Object.keys(rEntry)[0];
        const q = prepareRoomMonsterQueue(rEntry[rKey], rKey);
        if (q.length) {
          queue.push(...q);
          triggeredNames.push(rKey);
        }
      });
      return { queue, triggeredNames };
    }

    function resolveTimerNoteForPlayers(note, C) {
      const txt = String(note || '');
      const badges = [];
      const matchesPlayers = (rangeStr) => {
        const clean = String(rangeStr || '').trim();
        if (/^\d+-\d+$/.test(clean)) {
          const [a, b] = clean.split('-').map(Number);
          return C >= a && C <= b;
        }
        return Number(clean) === C;
      };
      // Case 1: "... on D (Elite for 4 characters) and E (Elite for 3-4 characters)"
      const locRx = /\b([A-Z])\s*\(\s*Elite\s+for\s+(\d+(?:-\d+)?)\s+characters?\s*\)/gi;
      let lm;
      while ((lm = locRx.exec(txt)) !== null) {
        const isEl = matchesPlayers(lm[2]);
        badges.push({ label: `${lm[1]}: ${isEl ? 'ELITE' : 'NORMAL'}`, elite: isEl });
      }
      // Case 2: "It is elite for 4 characters" / "It is Elite for 3-4 characters"
      if (!badges.length) {
        const elRx = /\b(?:it\s+is\s+)?elite\s+for\s+(\d+(?:-\d+)?)\s+characters?\b/gi;
        let em;
        while ((em = elRx.exec(txt)) !== null) {
          const isEl = matchesPlayers(em[1]);
          badges.push({ label: `${C}P: ${isEl ? 'ELITE' : 'NORMAL'}`, elite: isEl });
        }
      }
      // Case 3: "Normal for 2-3 characters and Elite for 4"
      if (!badges.length) {
        const neRx = /Normal\s+for\s+(\d+(?:-\d+)?)\s+characters?\s+and\s+Elite\s+for\s+(\d+(?:-\d+)?)/i;
        const nm = txt.match(neRx);
        if (nm) {
          const isEl = matchesPlayers(nm[2]);
          badges.push({ label: `${C}P: ${isEl ? 'ELITE' : 'NORMAL'}`, elite: isEl });
        }
      }
      return badges;
    }

    // X-Haven SelectScenarioMenu sorting (select_scenario_menu.dart: findNrFromScenarioName + custom/Random ordering)
    function findNrFromScenarioKey(key) {
      let nr = String(key || '').trim();
      if (nr.startsWith('#')) nr = nr.substring(1);
      nr = nr.split(' ')[0];
      if (nr.endsWith('A')) nr = nr.slice(0, -1) + '.1';
      else if (nr.endsWith('B')) nr = nr.slice(0, -1) + '.2';
      const parsed = Number(nr);
      return Number.isFinite(parsed) ? parsed : null;
    }

    function getSortedXhavenScenarioKeys() {
      const keys = Object.keys((XHAVEN_GH2 && XHAVEN_GH2.rooms) || {});
      const hasRandom = keys.includes('Random');
      const rest = keys.filter(k => k !== 'Random' && k !== 'custom');
      rest.sort((a, b) => {
        const aNr = findNrFromScenarioKey(a);
        const bNr = findNrFromScenarioKey(b);
        if (aNr !== null && bNr !== null) return aNr - bNr;
        if (aNr !== null) return -1;
        if (bNr !== null) return 1;
        return a.localeCompare(b);
      });
      return hasRandom ? ['Random', ...rest] : rest;
    }

    function populateCombatScenarioPicker() {
      const scSelect = document.getElementById('combat-scenario-select');
      if (!scSelect) return;
      const orderedKeys = getSortedXhavenScenarioKeys();
      scSelect.innerHTML = `<option value="custom">Custom Encounter</option>` + orderedKeys.map(k => {
        const title = (XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[k]) || '';
        const label = k === 'Random'
          ? `#Random${title ? ': ' + title : ' Dungeon'}`
          : `#${k}${title ? ': ' + title : ''}`;
        return `<option value="${escapeHtml(k)}">${escapeHtml(label)}</option>`;
      }).join('');
      const targetVal = combatState && combatState.scenarioNumber !== undefined && combatState.scenarioNumber !== null && combatState.scenarioNumber !== ''
        ? String(combatState.scenarioNumber)
        : 'custom';
      const hasMatch = Array.from(scSelect.options).some(o => o.value === targetVal);
      scSelect.value = hasMatch ? targetVal : 'custom';
    }

    function startScenarioInCombat(scNum) {
      pushCombatUndo();
      const scKey = (scNum === undefined || scNum === null || scNum === '') ? 'custom' : String(scNum);
      combatState.scenarioNumber = scKey;
      combatState.round = 1;
      combatState.roundPhase = 'chooseInitiative';
      if (window.CombatSections) window.CombatSections.resetState(combatState);
      combatState.openedRooms = [];
      combatState.actors = [];
      combatState.elements = { fire: 0, ice: 0, air: 0, earth: 0, light: 0, dark: 0 };
      combatState.monsterDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };
      combatState.allyDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };

      const pSum = getPartyLevelSummary();
      if (!combatState.manualLevelOverride) {
        combatState.level = pSum.recLevel;
      }
      const lvl = Number(combatState.level ?? pSum.recLevel);
      const C = Number(combatState.playerCount || pSum.count || 4);

      const scMetaStart = XHAVEN_GH2.scenarioMeta && XHAVEN_GH2.scenarioMeta[String(scNum)];
      combatState.showAllyDeck = Boolean(scMetaStart && Array.isArray(scMetaStart.special) && scMetaStart.special.some(sp => sp && sp.type === 'AllyDeck'));

      // X-Haven: always populate active party at full HP & synced levels
      ensurePartyInCombat(true);

      // Auto-spawn any scenario Objective / Escort special rules (X-Haven _processSpecialRules)
      if (scMetaStart && Array.isArray(scMetaStart.special)) {
        scMetaStart.special.forEach((sp) => {
          if (!sp || !checkSpecialCondition(sp.condition, C)) return;
          if (sp.type === 'Escort' || sp.type === 'Objective') {
            const hpVal = evalSpecialHealth(sp.health, C, lvl);
            const sName = String(sp.name || sp.type).trim();
            const sInit = sp.init != null ? Number(sp.init) : 99;
            combatState.actors.push({
              id: `special-${sp.type}-${sName.replace(/[^a-z0-9]+/gi, '-')}`,
              kind: 'ally',
              name: sName,
              sub: sp.type,
              specialHealthFormula: sp.health,
              initiative: sInit,
              done: false,
              turnState: 'notDone',
              standees: [{ num: 1, elite: false, hp: hpVal, maxHp: hpVal, shield: 0, retaliate: 0, conditions: [], conditionsAddedThisTurn: [] }]
            });
          }
        });
      }

      // Prepare opening room monster queue & pre-populate remaining scenario monsters in Scenario Reserve
      const roomsList = XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[String(scNum)];
      let startQueue = [];
      if (Array.isArray(roomsList) && roomsList.length) {
        const startEntry = roomsList.find(r => Object.keys(r)[0].toLowerCase() === 'start') || roomsList[0];
        const rName = Object.keys(startEntry)[0];
        startQueue = prepareRoomMonsterQueue(startEntry[rName], rName);
      }
      const neededStandees = startQueue.reduce((sum, q) => sum + (q.needElite || 0) + (q.needNormal || 0), 0);

      seedScenarioReserveMonsters(scNum);
      combatState.reserveSeeded = true;

      saveCombatState();
      renderCombat();
      if (scKey !== 'custom') {
        const scTitle = (XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[scKey]) || '';
        showToast(`Scenario #${scKey}${scTitle ? ': ' + scTitle : ''} (${C}P · Lv ${lvl}) — pick ${neededStandees} standee(s)`);
      } else {
        showToast(`Custom Encounter ready (${C}P · Lv ${lvl})`);
      }
      if (startQueue.length && typeof window.__openStandeeQueue === 'function') {
        window.__openStandeeQueue(startQueue, () => {
          saveCombatState();
          renderCombat();
        });
      } else if (startQueue.length) {
        autoSpawnQueuedStandees(startQueue);
        saveCombatState();
        renderCombat();
      }
    }

    function loadActivePartyIntoCombat() {
      pushCombatUndo();
      const existingIds = new Set(combatState.actors.map(a => a.id));
      (PARTY_MEMBERS.current || []).forEach((m) => {
        const id = `party-${m.id}`;
        if (existingIds.has(id)) return;
        const charLvl = getEffectivePartyLevel(m);
        const clsData = XHAVEN_GH2.classes && XHAVEN_GH2.classes[m.charClass];
        const maxHp = clsData && Array.isArray(clsData.health)
          ? Number(clsData.health[Math.max(0, Math.min(8, charLvl - 1))] || clsData.health[0])
          : (6 + charLvl);
        const customP = (state.partyCustom && state.partyCustom[m.id]) || {};
        const loadedActor = {
          id,
          kind: 'character',
          name: m.name,
          level: charLvl,
          sub: `Lv ${charLvl} • ${m.charClass}`,
          portraitUrl: customP.profileImage || m.profileImage || '',
          initiative: 99,
          done: false,
          standees: [{ num: 1, elite: false, hp: maxHp, maxHp, shield: 0, retaliate: 0, conditions: [] }]
        };
        ensureStartingSummonsForActor(loadedActor, m.charClass, charLvl, true);
        combatState.actors.push(loadedActor);
      });
      saveCombatState();
      renderCombat();
      showToast('Loaded active party into Combat');
    }

    function buildMonsterAmdCardsForTier(tier, existingDeck) {
      const lvl = Math.max(0, Math.min(2, Number(tier) || 0));
      const base = STD_AMD_CARDS.slice();
      const removeOne = (arr, label) => {
        const idx = arr.indexOf(label);
        if (idx >= 0) arr.splice(idx, 1);
      };
      if (lvl >= 1) {
        removeOne(base, '-1');
        removeOne(base, '-1');
        removeOne(base, '-1');
        base.push(...IMBUE_TIER1_CARDS);
      }
      if (lvl >= 2) {
        removeOne(base, '-2');
        removeOne(base, '+0');
        removeOne(base, '+0');
        base.push(...IMBUE_TIER2_CARDS);
      }
      // Preserve any active Bless / Curse one-shot cards currently in the draw pile
      if (existingDeck && Array.isArray(existingDeck.draw)) {
        existingDeck.draw.forEach((c) => {
          if (isOneShotAmdCard(c)) base.push(c);
        });
      }
      return shuffleArr(base);
    }

    function setMonsterImbuement(tier) {
      const nextTier = Math.max(0, Math.min(2, Number(tier) || 0));
      const prevTier = Number(combatState.imbuement || 0);
      if (nextTier === prevTier) {
        renderCombat();
        return;
      }
      const tierNames = ['Off', 'Imbuement (Tier 1)', 'Advanced Imbuement (Tier 2)'];
      pushCombatUndo(`R${combatState.round} · Monster Imbuement → ${tierNames[nextTier]}`);
      combatState.imbuement = nextTier;
      combatState.monsterDeck = {
        draw: buildMonsterAmdCardsForTier(nextTier, combatState.monsterDeck),
        discard: [],
        lastDrawn: [],
        needsShuffle: false
      };
      saveCombatState();
      renderCombat();
      if (typeof showToast === 'function') {
        if (nextTier === 0) showToast('Monster Imbuement disabled — standard 20-card Monster AMD restored & shuffled');
        else if (nextTier === 1) showToast('Monster Imbuement enabled — removed 3× -1, shuffled in 5 Imbuement cards (22 cards · +1 sheet box on win)');
        else showToast('Advanced Imbuement enabled — removed -2, 3× -1, 2× +0, shuffled in 10 Imbuement cards (24 cards · +2 sheet boxes on win)');
      }
    }

    function isOneShotAmdCard(c) {
      return /^Bless\b|^Curse\b/i.test(String(c || ''));
    }

    function drawAmdCard(deckKey, count = 1) {
      pushCombatUndo();
      const deck = combatState[deckKey];
      if (!deck) return;
      const drawn = [];
      for (let i = 0; i < count; i++) {
        if (!deck.draw.length) {
          deck.draw = shuffleArr((deck.discard || []).filter(c => !isOneShotAmdCard(c)));
          deck.discard = [];
          deck.needsShuffle = false;
        }
        if (!deck.draw.length) break;
        const c = deck.draw.pop();
        drawn.push(c);
        if (!isOneShotAmdCard(c)) {
          deck.discard = deck.discard || [];
          deck.discard.push(c);
        }
        if (String(c).includes('Shuffle')) {
          deck.needsShuffle = true;
        }
      }
      deck.lastDrawn = drawn;
      if (window.CombatUX) window.CombatUX.markAmdFlipped(deckKey);
      saveCombatState();
      renderCombat();
    }

    
    function evalSpecialHealth(formula, C, L) {
      if (typeof formula === 'number' && !Number.isNaN(formula)) return Math.max(1, Math.ceil(formula));
      const raw = String(formula || '6').replace(/x/gi, '*').replace(/C/g, String(C)).replace(/L/g, String(L)).replace(/\s+/g, '');
      if (!/^[0-9+\-*/().]+$/.test(raw)) return 6;
      try {
        let idx = 0;
        const parseExpr = () => {
          let val = parseTerm();
          while (idx < raw.length && (raw[idx] === '+' || raw[idx] === '-')) {
            const op = raw[idx++];
            const rhs = parseTerm();
            val = op === '+' ? val + rhs : val - rhs;
          }
          return val;
        };
        const parseTerm = () => {
          let val = parseFactor();
          while (idx < raw.length && (raw[idx] === '*' || raw[idx] === '/')) {
            const op = raw[idx++];
            const rhs = parseFactor();
            val = op === '*' ? val * rhs : (rhs ? val / rhs : val);
          }
          return val;
        };
        const parseFactor = () => {
          if (raw[idx] === '(') {
            idx++;
            const v = parseExpr();
            if (raw[idx] === ')') idx++;
            return v;
          }
          const start = idx;
          while (idx < raw.length && /[0-9.]/.test(raw[idx])) idx++;
          return Number(raw.slice(start, idx)) || 0;
        };
        const res = parseExpr();
        return Math.max(1, Math.ceil(res));
      } catch (e) {
        return 6;
      }
    }

    function checkSpecialCondition(cond, C) {
      if (!cond) return true;
      const m = String(cond).trim().match(/^C\s*(<=|>=|<|>|=|==)\s*(\d+)$/i);
      if (!m) return true;
      const op = m[1], val = Number(m[2]);
      if (op === '<') return C < val;
      if (op === '<=') return C <= val;
      if (op === '>') return C > val;
      if (op === '>=') return C >= val;
      return C === val;
    }

    let _combatScaleResizeObserver = null;
    let _combatScaleResizeBound = false;

    function syncCombatScaleWrapHeight() {
      const listEl = document.getElementById('combat-actors-list');
      const wrapEl = document.getElementById('combat-actors-scale-wrap');
      if (!listEl || !wrapEl) return;
      const pct = Math.max(75, Math.min(135, Number(combatState.uiScale || 100)));
      const factor = pct / 100;
      if (factor === 1) {
        wrapEl.style.height = '';
        return;
      }
      const rawHeight = listEl.offsetHeight;
      wrapEl.style.height = rawHeight > 0 ? `${Math.ceil(rawHeight * factor)}px` : '';
    }

    function ensureCombatScaleObservers() {
      const listEl = document.getElementById('combat-actors-list');
      if (listEl && typeof ResizeObserver !== 'undefined' && !_combatScaleResizeObserver) {
        _combatScaleResizeObserver = new ResizeObserver(() => {
          syncCombatScaleWrapHeight();
        });
        _combatScaleResizeObserver.observe(listEl);
      }
      if (!_combatScaleResizeBound) {
        _combatScaleResizeBound = true;
        window.addEventListener('resize', syncCombatScaleWrapHeight, { passive: true });
        window.addEventListener('orientationchange', () => {
          setTimeout(syncCombatScaleWrapHeight, 120);
        }, { passive: true });
      }
    }

    function applyCombatListScale(pct) {
      const clamped = Math.max(75, Math.min(135, Number(pct) || 100));
      combatState.uiScale = clamped;
      const scaleSlider = document.getElementById('combat-scale-slider');
      const scaleLabel = document.getElementById('combat-scale-label');
      if (scaleSlider && Number(scaleSlider.value) !== clamped) scaleSlider.value = String(clamped);
      if (scaleLabel) scaleLabel.textContent = `${clamped}%`;
      const listEl = document.getElementById('combat-actors-list');
      if (!listEl) return;
      const factor = clamped / 100;
      // Always use geometric CSS transform: scale() instead of CSS zoom so both rem-sized
      // party member rows and px-sized enemy cards scale identically on iPadOS/Android tablets.
      listEl.style.zoom = '';
      listEl.style.setProperty('--combat-ui-scale', String(factor));
      listEl.dataset.uiScale = String(clamped);
      if (factor === 1) {
        listEl.dataset.scaled = '0';
        listEl.style.transform = '';
        listEl.style.transformOrigin = '';
        listEl.style.width = '';
      } else {
        listEl.dataset.scaled = '1';
        listEl.style.transformOrigin = 'top left';
        listEl.style.transform = `scale(${factor})`;
        listEl.style.width = `${(100 / factor).toFixed(4)}%`;
      }
      ensureCombatScaleObservers();
      syncCombatScaleWrapHeight();
      if (typeof requestAnimationFrame === 'function') {
        requestAnimationFrame(syncCombatScaleWrapHeight);
      }
    }

    function renderCombat() {
      const listEl = document.getElementById('combat-actors-list');
      const roundBadge = document.getElementById('combat-round-badge');
      const statusEl = document.getElementById('combat-xhaven-status');
      const scSelect = document.getElementById('combat-scenario-select');
      const pSelect = document.getElementById('combat-players-select');
      const lvlSelect = document.getElementById('combat-level-select');
      const roomsBar = document.getElementById('combat-rooms-bar');
      const elemBar = document.getElementById('combat-elements-bar');
      const amdBar = document.getElementById('combat-amd-bar');
      if (!listEl) return;

      if (roundBadge) roundBadge.textContent = `Round ${combatState.round}`;
      if (window.CombatUX) window.CombatUX.syncUndoBadge(typeof combatUndoStack !== 'undefined' ? combatUndoStack.length : 0, typeof combatRedoStack !== 'undefined' ? combatRedoStack.length : 0);
      applyCombatListScale(combatState.uiScale || 100);
      const combatViewEl = document.getElementById('view-combat');
      if (combatViewEl && !combatViewEl.dataset.bgStyled) {
        combatViewEl.dataset.bgStyled = '1';
        combatViewEl.style.backgroundImage = `linear-gradient(rgba(14,8,10,0.52), rgba(14,8,10,0.52)), url('${getBgImageUrl('dark_bg.png')}')`;
        combatViewEl.style.backgroundRepeat = 'repeat';
        combatViewEl.style.borderRadius = '1rem';
        combatViewEl.style.padding = '0.5rem';
      }
      const topStrip = document.getElementById('combat-xhaven-topbar-strip');
      if (topStrip && !topStrip.dataset.barStyled) {
        topStrip.dataset.barStyled = '1';
        topStrip.style.backgroundImage = `linear-gradient(rgba(12,7,8,0.55), rgba(12,7,8,0.68)), url('${getPsdImageUrl('gloomhaven-bar.png')}')`;
        topStrip.style.backgroundSize = 'cover';
        topStrip.style.backgroundPosition = 'center';
      }
      const botBar = document.getElementById('combat-bottom-bar');
      if (botBar && !botBar.dataset.barStyled) {
        botBar.dataset.barStyled = '1';
        botBar.style.backgroundImage = `linear-gradient(rgba(12,7,8,0.72), rgba(12,7,8,0.82)), url('${getPsdImageUrl('gloomhaven-bar.png')}')`;
        botBar.style.backgroundSize = 'cover';
        botBar.style.backgroundPosition = 'center';
      }

      if (statusEl) {
        const mCount = Object.keys(XHAVEN_GH2.monsters || {}).length;
        statusEl.textContent = `GH2e · ${mCount} monsters · ${Object.keys(XHAVEN_GH2.rooms || {}).length} scenarios`;
      }

      if (scSelect && scSelect.options.length === 0) {
        populateCombatScenarioPicker();
      }
      if (scSelect) {
        const wantVal = (combatState.scenarioNumber === undefined || combatState.scenarioNumber === null || combatState.scenarioNumber === '')
          ? 'custom'
          : String(combatState.scenarioNumber);
        scSelect.value = Array.from(scSelect.options).some(o => o.value === wantVal) ? wantVal : 'custom';
      }
      if (pSelect) pSelect.value = String(combatState.playerCount || 4);
      if (lvlSelect) lvlSelect.value = String(combatState.level ?? 2);
      const imbueTier = Math.max(0, Math.min(2, Number(combatState.imbuement || 0)));
      const imbueCb = document.getElementById('combat-imbue-checkbox');
      const imbueAdvWrap = document.getElementById('combat-imbue-adv-wrap');
      const imbueAdvCb = document.getElementById('combat-imbue-adv-checkbox');
      const imbueWrap = document.getElementById('combat-imbue-toggle-wrap');
      if (imbueCb) imbueCb.checked = imbueTier >= 1;
      if (imbueAdvCb) imbueAdvCb.checked = imbueTier >= 2;
      if (imbueAdvWrap) imbueAdvWrap.classList.toggle('hidden', imbueTier < 1);
      if (imbueWrap) {
        imbueWrap.className = imbueTier >= 2
          ? 'inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border border-amber-500/65 bg-purple-950/60 text-xs text-amber-200 transition-colors'
          : (imbueTier === 1
            ? 'inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border border-purple-500/55 bg-purple-950/40 text-xs text-purple-200 transition-colors'
            : 'inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#211216] text-xs text-stone-300 transition-colors');
      }
      const compScBtn = document.getElementById('combat-complete-scenario-btn');
      if (compScBtn) {
        const curKey = String(combatState.scenarioNumber ?? 'custom');
        const isNumSc = /^\d+$/.test(curKey);
        const curNum = isNumSc ? Number(curKey) : NaN;
        const curSc = isNumSc ? CAMPAIGN_SCENARIOS.find(x => x.entryType !== 'character' && Number(x.number) === curNum) : null;
        const alreadyDone = Boolean(curSc && isScenarioComplete(curSc));
        if (!isNumSc || Number.isNaN(curNum)) {
          compScBtn.disabled = true;
          compScBtn.textContent = '✓ Complete';
          compScBtn.className = 'px-2.5 py-1.5 rounded-lg border border-[#3f2027] bg-black/35 text-xs font-semibold text-stone-500 cursor-not-allowed';
        } else if (alreadyDone) {
          compScBtn.disabled = false;
          compScBtn.textContent = '✓ Completed';
          compScBtn.className = 'px-2.5 py-1.5 rounded-lg border border-emerald-500/50 bg-emerald-950/55 text-xs font-semibold text-emerald-300';
        } else {
          compScBtn.disabled = false;
          compScBtn.textContent = '✓ Complete';
          compScBtn.className = 'px-2.5 py-1.5 rounded-lg bg-emerald-700/85 border border-emerald-400/65 hover:bg-emerald-600 text-xs font-semibold text-white shadow';
        }
      }
      const lvlLegendEl = document.getElementById('combat-level-legend');
      if (lvlLegendEl) {
        const pSum = getPartyLevelSummary();
        const diffVal = Number(combatState.difficulty || 0);
        const soloOn = Boolean(combatState.soloMode);
        const adjRecLevel = Math.max(0, Math.min(7, pSum.recLevel + diffVal + (soloOn ? 1 : 0)));
        const sc = getGh2eScenarioScaling(combatState.level ?? adjRecLevel);
        const isRec = Number(combatState.level ?? adjRecLevel) === adjRecLevel;
        const diffOpts = [
          { v: -1, lbl: 'Easy' },
          { v: 0, lbl: 'Normal' },
          { v: 1, lbl: 'Hard' },
          { v: 2, lbl: 'V.Hard' }
        ];
        lvlLegendEl.innerHTML = `
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2 py-0.5 rounded bg-black/45 border border-[#3f2027] text-stone-300">
              Party Avg <strong class="text-amber-200">${pSum.avg.toFixed(1)}</strong> → Rec Lv <strong class="text-amber-300">${adjRecLevel}</strong>
            </span>
            <div class="inline-flex items-center rounded-md border border-[#3f2027] bg-black/45 p-0.5 gap-0.5" data-difficulty-bar="1">
              ${diffOpts.map(o => `<button type="button" data-combat-action="set-difficulty" data-diff="${o.v}" class="px-1.5 py-0.5 rounded text-[10px] font-semibold transition-colors ${diffVal === o.v ? 'bg-amber-600 text-stone-950' : 'text-stone-300 hover:text-white'}">${o.lbl}</button>`).join('')}
            </div>
            <button type="button" data-combat-action="toggle-solo" title="GH2e Solo/Open-Info Difficulty Bump (+1 Scenario Level)" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold transition-colors ${soloOn ? 'border-amber-400 bg-amber-950/70 text-amber-200' : 'border-[#3f2027] bg-black/45 text-stone-400 hover:text-stone-200'}">Solo +1</button>
            ${!isRec ? `<button type="button" data-combat-action="apply-rec-level" class="px-2 py-0.5 rounded border border-amber-500/50 bg-amber-950/40 hover:bg-amber-900/50 text-[10px] font-semibold text-amber-200">Sync Lv ${adjRecLevel}</button>` : ''}
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <span class="inline-flex items-center gap-1" title="Trap Damage (2 + Scenario Level)"><img src="${getPsdImageUrl('traps-fh.png')}" alt="Trap" class="w-4 h-4 object-contain" />Trap: <strong class="text-red-300">${sc.trapDamage}</strong></span>
            <span class="inline-flex items-center gap-1" title="Hazardous Terrain Damage (1 + ceil(Level / 3))"><img src="${getPsdImageUrl('hazard-fh.png')}" alt="Hazard" class="w-4 h-4 object-contain" />Hazard: <strong class="text-orange-300">${sc.hazardDamage}</strong></span>
            <span class="inline-flex items-center gap-1" title="Bonus Scenario XP on Win (4 + 2 × Level)"><img src="${getPsdImageUrl('xp.png')}" alt="XP" class="w-4 h-4 object-contain" />Bonus XP: <strong class="text-sky-300">+${sc.bonusXp}</strong></span>
            <span class="inline-flex items-center gap-1" title="Gold Coin Conversion Value"><img src="${getPsdImageUrl('coins-fh.png')}" alt="Gold" class="w-4 h-4 object-contain" />Coin: <strong class="text-amber-300">${sc.goldCoinValue}g</strong></span>
          </div>
        `;
      }

      const specialBanner = document.getElementById('combat-special-banner');
      if (specialBanner) {
        const scKey = String(combatState.scenarioNumber ?? '');
        const meta = (XHAVEN_GH2.scenarioMeta && XHAVEN_GH2.scenarioMeta[scKey]) || null;
        const scMonList = (XHAVEN_GH2.scenarioMonsters && XHAVEN_GH2.scenarioMonsters[scKey]) || [];
        const C = Number(combatState.playerCount || getDefaultPartyCount());
        const L = Number(combatState.level ?? 2);
        const parts = [];
        if (window.CombatSections) {
          const dbBanner = window.CombatSections.renderCombatSectionBanner(combatState);
          if (dbBanner) parts.push(dbBanner);
        }
        let activeTimerNeedsElite = false;
        let hasActiveSpawnChoice = false;

        if (meta && meta.initialMessage) {
          parts.push(`<div class="px-2.5 py-1.5 rounded-lg bg-amber-950/40 border border-amber-500/40 text-[11px] text-amber-200">${escapeHtml(meta.initialMessage)}</div>`);
        }

        if (meta && Array.isArray(meta.special) && meta.special.length) {
          const spawnBtns = [];
          const activeTimerHtml = [];
          const upcomingTimerHtml = [];
          const otherNotesHtml = [];

          meta.special.forEach((sp) => {
            if (!sp || !checkSpecialCondition(sp.condition, C)) return;
            if (sp.type === 'Timer') {
              const rounds = Array.isArray(sp.list) ? sp.list : [];
              const activeNow = rounds.includes(combatState.round) || rounds.includes(-1);
              const when = sp.startOfRound ? 'Start of Round' : 'End of Round';
              const rLabel = rounds.includes(-1) ? 'Every Round' : `R${rounds.join(', ')}`;
              const badges = resolveTimerNoteForPlayers(sp.note || '', C);
              if (activeNow && badges.some(b => b.elite)) activeTimerNeedsElite = true;
              if (activeNow && !sp.name && /spawn/i.test(String(sp.note || ''))) hasActiveSpawnChoice = true;
              const badgeHtml = badges.length
                ? `<div class="inline-flex flex-wrap items-center gap-1 ml-1.5">${badges.map(b => `<span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${b.elite ? 'bg-amber-500 text-stone-950' : 'bg-stone-200 text-stone-950'}">${escapeHtml(b.label)}</span>`).join('')}</div>`
                : '';
              const autoTag = sp.name ? `<span class="ml-1.5 px-1.5 py-0.5 rounded bg-emerald-950/70 border border-emerald-500/50 text-[9px] uppercase tracking-wider text-emerald-200">Auto-Spawn</span>` : '';

              if (activeNow) {
                activeTimerHtml.push(`<div class="px-3 py-2 rounded-lg border-2 bg-red-950/75 border-amber-400/80 text-xs text-amber-50 font-semibold shadow-md flex flex-wrap items-center gap-1"><span class="px-1.5 py-0.5 rounded bg-amber-400 text-stone-950 uppercase tracking-wider text-[10px] font-extrabold mr-1">Round ${combatState.round} · ${when}</span><span>${escapeHtml(sp.note || '')}</span>${badgeHtml}${autoTag}</div>`);
              } else {
                upcomingTimerHtml.push(`<div class="px-2.5 py-1.5 rounded-lg border bg-[#211216]/80 border-[#3f2027] text-[11px] text-stone-300 flex flex-wrap items-center gap-1"><span class="uppercase tracking-wider text-[10px] mr-1 text-amber-300">${when} (${rLabel})</span><span>${escapeHtml(sp.note || '')}</span>${badgeHtml}${autoTag}</div>`);
              }
            } else if (sp.type === 'Escort' || sp.type === 'Objective') {
              const hpVal = evalSpecialHealth(sp.health, C, L);
              const sName = String(sp.name || sp.type).trim();
              const sInit = sp.init != null ? Number(sp.init) : 99;
              const onBoard = combatState.actors.some(a => a.kind === 'ally' && String(a.name || '').trim() === sName);
              if (!onBoard) {
                spawnBtns.push(`<button type="button" data-combat-action="spawn-special" data-special-type="${escapeHtml(sp.type)}" data-special-name="${escapeHtml(sName)}" data-special-hp="${hpVal}" data-special-init="${sInit}" class="px-2.5 py-1 rounded-lg border border-emerald-700/50 bg-emerald-950/35 hover:bg-emerald-900/50 text-[11px] font-medium text-emerald-200">+ ${escapeHtml(sp.type)}: ${escapeHtml(sName)} (${hpVal} HP)</button>`);
              }
            } else if (sp.type === 'Allies' && Array.isArray(sp.list)) {
              sp.list.forEach((mKey) => {
                const disp = String(mKey).replace(/\s*\(2e\)$/i, '');
                spawnBtns.push(`<button type="button" data-combat-action="spawn-special-ally-monster" data-monster-key="${escapeHtml(mKey)}" class="px-2.5 py-1 rounded-lg border border-emerald-700/50 bg-emerald-950/35 hover:bg-emerald-900/50 text-[11px] font-medium text-emerald-200">+ Scenario Ally: ${escapeHtml(disp)}</button>`);
              });
            } else if (sp.type === 'LevelAdjust' && sp.note) {
              otherNotesHtml.push(`<div class="px-2.5 py-1.5 rounded-lg bg-amber-950/35 border border-amber-700/40 text-[11px] text-amber-200">Level Adjust: ${escapeHtml(sp.note)}</div>`);
            } else if (sp.type === 'AllyDeck') {
              otherNotesHtml.push(`<div class="px-2.5 py-1.5 rounded-lg bg-[#211216]/80 border border-[#3f2027] text-[11px] text-stone-300">Special: Scenario uses an Ally Attack Modifier Deck.</div>`);
            } else if (sp.type === 'RandomSections') {
              otherNotesHtml.push(`<div class="px-2.5 py-1.5 rounded-lg bg-[#211216]/80 border border-[#3f2027] text-[11px] text-stone-300">Special: Scenario uses Random Sections.</div>`);
            } else if (sp.type === 'InactiveMonster' && sp.name) {
              const rounds = Array.isArray(sp.list) ? sp.list.join(', ') : '';
              otherNotesHtml.push(`<div class="px-2.5 py-1.5 rounded-lg bg-[#211216]/80 border border-[#3f2027] text-[11px] text-stone-300">Inactive on Rounds ${escapeHtml(rounds)}: ${escapeHtml(String(sp.name).replace(/\s*\(2e\)$/i, ''))}</div>`);
            }
          });

          if (activeTimerHtml.length) parts.push(`<div class="space-y-1.5">${activeTimerHtml.join('')}</div>`);
          if (otherNotesHtml.length) parts.push(`<div class="space-y-1">${otherNotesHtml.join('')}</div>`);
          if (spawnBtns.length) parts.push(`<div class="flex flex-wrap items-center gap-1.5">${spawnBtns.join('')}</div>`);
          if (upcomingTimerHtml.length) {
            parts.push(`
              <details class="rounded-lg border border-[#3f2027] bg-black/30 px-2.5 py-1">
                <summary class="cursor-pointer text-[11px] font-medium text-stone-400 hover:text-amber-200 select-none">Other Round Timers (${upcomingTimerHtml.length})</summary>
                <div class="space-y-1 pt-1.5 pb-1">${upcomingTimerHtml.join('')}</div>
              </details>
            `);
          }
        }

        // 1-Click Scenario Monster Spawner (surfaces choice-spawn rosters like Scenario #9's 7 Demons)
        const roomsListSc = (XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[scKey]) || [];
        const hasEmptyStart = Array.isArray(roomsListSc) && roomsListSc.length === 1 && Object.keys(roomsListSc[0].start || {}).length === 0;
        if (scMonList.length && (hasEmptyStart || hasActiveSpawnChoice)) {
          const monChips = scMonList.map(mKey => {
            const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[mKey]) || {};
            const disp = mDef.display || String(mKey).replace(/\s*\(2e\)$/i, '');
            const pUrl = getMonsterPortraitUrl(mKey, disp);
            return `
              <div class="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#1d0f13] border border-[#4b2730] text-[11px]">
                ${pUrl ? `<img src="${pUrl}" alt="${escapeHtml(disp)}" class="w-5 h-5 rounded-full object-cover border border-black/60" />` : ''}
                <span class="font-semibold text-stone-100">${escapeHtml(disp)}</span>
                <button type="button" data-combat-action="quick-spawn-scenario-monster" data-monster-key="${escapeHtml(mKey)}" data-elite="0" class="px-1.5 py-0.5 rounded bg-stone-200 hover:bg-white text-stone-950 font-bold text-[10px]">+ Norm</button>
                <button type="button" data-combat-action="quick-spawn-scenario-monster" data-monster-key="${escapeHtml(mKey)}" data-elite="1" class="px-1.5 py-0.5 rounded ${activeTimerNeedsElite ? 'bg-amber-400 hover:bg-amber-300 ring-1 ring-amber-200' : 'bg-amber-600/90 hover:bg-amber-500'} text-stone-950 font-bold text-[10px]">+ Elite</button>
              </div>
            `;
          }).join('');
          parts.push(`
            <div class="rounded-lg border border-amber-500/35 bg-black/35 p-2 space-y-1.5">
              <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Quick Spawn Scenario #${escapeHtml(scKey)} Monster (${C}P)</div>
              <div class="flex flex-wrap items-center gap-1.5">${monChips}</div>
            </div>
          `);
        }

        if (parts.length) {
          specialBanner.classList.remove('hidden');
          specialBanner.innerHTML = parts.join('');
        } else {
          specialBanner.classList.add('hidden');
          specialBanner.innerHTML = '';
        }
      }

      if (roomsBar) {
        const roomsList = XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[String(combatState.scenarioNumber)];
        const scMetaForSec = XHAVEN_GH2.scenarioMeta && XHAVEN_GH2.scenarioMeta[String(combatState.scenarioNumber)];
        const sectionEntries = (scMetaForSec && scMetaForSec.sections && typeof scMetaForSec.sections === 'object')
          ? Object.entries(scMetaForSec.sections)
          : [];
        const hasRooms = Array.isArray(roomsList) && roomsList.length > 0;
        const hasSections = sectionEntries.length > 0;
        if (hasRooms || hasSections) {
          roomsBar.classList.remove('hidden');
          roomsBar.classList.add('flex');
          const visibleRooms = hasRooms
            ? roomsList.map((rObj, rIdx) => ({ rObj, rIdx, rName: Object.keys(rObj)[0] })).filter(({ rName }) => {
                if (!window.ScenarioDB || !window.ScenarioDB.isBranchingRoomHidden(combatState.scenarioNumber, rName)) return true;
                return (combatState.openedRooms || []).includes(rName);
              })
            : [];
          const roomHtml = visibleRooms.length
            ? `<span class="text-[11px] text-stone-400 mr-1">Rooms / Doors:</span>` + visibleRooms.map(({ rName, rIdx }) => {
                const isOpened = (combatState.openedRooms || []).includes(rName);
                return `<button type="button" data-combat-action="open-room" data-room-idx="${rIdx}" class="px-2 py-1 rounded border text-[11px] font-medium transition-colors ${isOpened ? 'border-emerald-700/50 bg-emerald-950/30 text-emerald-300' : 'border-[#3f2027] bg-[#211216] text-amber-200 hover:border-amber-500/50'}">${isOpened ? '✓ ' : 'Open '}${escapeHtml(rName)}</button>`;
              }).join('')
            : '';
          const scDbForSec = window.ScenarioDB ? window.ScenarioDB.getScenario(combatState.scenarioNumber) : null;
          const hasDbSections = Boolean(scDbForSec && !scDbForSec.isIntro && scDbForSec.sections && Object.keys(scDbForSec.sections).length > 0);
          const secHtml = (hasSections && !hasDbSections)
            ? `<span class="text-[11px] text-sky-300/90 ml-2 mr-1 font-semibold">Sections:</span>` + sectionEntries.map(([secKey, secObj]) => {
                const isSecOpen = (combatState.openedSections || []).includes(secKey);
                const mCount = (secObj && Array.isArray(secObj.monsters)) ? secObj.monsters.length : 0;
                return `<button type="button" data-combat-action="open-section" data-section-key="${escapeHtml(secKey)}" title="Open section ${escapeHtml(secKey)}${mCount ? ' (' + mCount + ' monster type(s))' : ''}" class="px-2 py-1 rounded border text-[11px] font-medium transition-colors ${isSecOpen ? 'border-sky-500/50 bg-sky-950/45 text-sky-200' : 'border-sky-700/55 bg-[#121822] text-sky-200 hover:border-sky-400'}">${isSecOpen ? '✓ ' : '§ '}${escapeHtml(secKey)}</button>`;
              }).join('')
            : '';
          roomsBar.innerHTML = roomHtml + secHtml;
        } else {
          roomsBar.classList.add('hidden');
          roomsBar.classList.remove('flex');
          roomsBar.innerHTML = '';
        }
      }

      // X-Haven Top Bar Element Buttons (Exact X-Haven colors: Strong=full color, Waning=bottom half colored, Inert=dimmed)
      if (elemBar) {
        elemBar.innerHTML = COMBAT_ELEMENTS.map(el => {
          const st = combatState.elements[el.id] || 0;
          const stText = st === 2 ? 'Strong' : (st === 1 ? 'Waning' : 'Inert');
          const psdIcon = getPsdImageUrl(`element-${el.id}.png`);
          const fillH = st === 2 ? '100%' : (st === 1 ? '50%' : '0%');
          const borderStyle = st === 2
            ? `border-color:${el.hex}; box-shadow:0 0 10px ${el.glow};`
            : (st === 1 ? `border-color:${el.hex}; box-shadow:0 0 5px ${el.glow};` : `border-color:rgba(255,255,255,0.22);`);
          return `
            <button type="button" data-combat-action="cycle-element" data-elem="${el.id}" title="${el.label}: ${stText} (click to cycle)" class="relative w-9 h-9 rounded-full border-2 bg-[#161012] flex items-center justify-center overflow-hidden transition-all hover:scale-105" style="${borderStyle}">
              <span class="absolute inset-x-0 bottom-0 transition-all duration-300 pointer-events-none" style="height:${fillH}; background-color:${el.rgb};"></span>
              <img src="${psdIcon}" alt="${el.label}" class="relative z-10 w-6 h-6 object-contain transition-opacity ${st === 0 ? 'opacity-35' : 'opacity-100 drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'}" />
            </button>
          `;
        }).join('');
      }

      // X-Haven Bottom Bar Visual Modifier Decks (Compact + always visible label & card graphics)
      if (amdBar) {
        const renderDeckWidget = (deckKey, label, accentCls) => {
          const d = combatState[deckKey] || { draw: STD_AMD_CARDS.slice(), discard: [], lastDrawn: [] };
          const drawn = d.lastDrawn || [];
          const lastText = drawn.length ? drawn.join(' | ') : 'Ready';
          const needsShuf = Boolean(d.needsShuffle || (d.discard || []).some(c => String(c).includes('Shuffle')));
          const amdFlipCls = (window.CombatUX && window.CombatUX.consumeAmdFlipped(deckKey)) ? 'combat-amd-flip-in ' : '';
          const drawnImgs = drawn.length
            ? drawn.map(c => {
                const badgeUrl = (typeof getImbuementBadgeUrl === 'function') ? getImbuementBadgeUrl(c) : '';
                const badgeHtml = badgeUrl ? `<img src="${badgeUrl}" alt="Imbued" class="absolute -top-1 -right-1 w-4 h-4 p-0.5 rounded-full bg-purple-200/95 border border-purple-900 shadow pointer-events-none object-contain" />` : '';
                return `<button type="button" data-combat-action="zoom-amd" data-card="${escapeHtml(c)}" title="Tap to zoom: ${escapeHtml(c)}" class="relative ${amdFlipCls}hover:scale-105 transition-transform"><img src="${getAttackCardUrl(c)}" alt="${escapeHtml(c)}" class="h-[48px] w-auto rounded-md shadow-md border ${badgeUrl ? 'border-purple-400/80' : 'border-amber-500/45'} object-contain" />${badgeHtml}</button>`;
              }).join('')
            : `<img src="${getAttackCardUrl('')}" alt="Deck" class="h-[48px] w-auto rounded-md opacity-60 border border-stone-600/60 object-contain" />`;
          return `
            <div class="flex flex-wrap items-center gap-1.5 bg-black/65 border border-[#3f2027] rounded-lg px-2 py-1 text-[11px] shadow">
              <button type="button" data-combat-action="amd-draw" data-deck="${deckKey}" title="Click to draw ${label}" class="relative shrink-0 group">
                <img src="${getAttackCardUrl('')}" alt="Draw ${label}" class="h-[48px] w-auto rounded-md shadow-md border border-amber-400/65 group-hover:scale-105 transition-transform object-contain" />
                <span class="absolute -bottom-1 -right-1 px-1 rounded bg-black/95 border border-[#3f2027] text-[9px] font-bold text-amber-200">${(d.draw || []).length}</span>
              </button>
              <div class="flex items-center gap-1">${drawnImgs}</div>
              <div class="flex flex-col gap-1.5">
                ${(() => {
                  const amdC = window.CombatDecksLog ? window.CombatDecksLog.getAmdCounts(d) : { bless: 0, curse: 0 };
                  return `<div class="flex flex-wrap items-center gap-1.5">
                    <span class="${accentCls} font-bold text-[11px]">${label}</span>
                    ${deckKey === 'monsterDeck' && Number(combatState.imbuement || 0) > 0 ? `<span data-amd-imbue-badge="${combatState.imbuement}" class="inline-flex items-center gap-1 px-1.5 py-0.2 rounded ${combatState.imbuement >= 2 ? 'bg-purple-950/85 border-amber-400/70 text-amber-200' : 'bg-purple-950/85 border-purple-400/65 text-purple-200'} border text-[10px] font-bold" title="${combatState.imbuement >= 2 ? 'Advanced Imbuement active (+2 Campaign Sheet boxes on completion)' : 'Monster Imbuement active (+1 Campaign Sheet box on completion)'}"><img src="./assets/attack/${combatState.imbuement >= 2 ? 'advancedImbue.png' : 'imbue.png'}" alt="" class="w-3 h-3 imbue-skull-icon object-contain" />${combatState.imbuement >= 2 ? 'Adv. Imbued (+2)' : 'Imbued (+1)'}</span>` : ''}
                    <span class="text-[11px] font-semibold text-amber-200">${escapeHtml(lastText)}</span>
                    ${amdC.bless > 0 ? `<span data-amd-bless-badge="${deckKey}" class="px-1.5 py-0.2 rounded bg-amber-950/80 border border-amber-400/60 text-[10px] font-bold text-amber-200" title="${amdC.bless} Bless card(s) in deck">✦ ${amdC.bless}</span>` : ''}
                    ${amdC.curse > 0 ? `<span data-amd-curse-badge="${deckKey}" class="px-1.5 py-0.2 rounded bg-purple-950/80 border border-purple-400/60 text-[10px] font-bold text-purple-200" title="${amdC.curse} Curse card(s) in deck">☠ ${amdC.curse}</span>` : ''}
                    ${needsShuf ? `<img src="${getAbilityIconUrl('shuffle.png')}" alt="Shuffle" title="Shuffles at end of round" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />` : ''}
                    <button type="button" data-combat-action="inspect-amd" data-deck="${deckKey}" title="Inspect / peek ${label}" class="px-1.5 py-0.5 rounded border border-[#3f2027] bg-black/60 hover:border-amber-400/60 text-[10px] text-stone-300 hover:text-amber-200">🔍</button>
                  </div>`;
                })()}
                <div class="flex flex-wrap items-center gap-1.5">
                  <button type="button" data-combat-action="amd-draw" data-deck="${deckKey}" class="min-h-[34px] px-3 py-1.5 rounded-md bg-red-800 hover:bg-red-700 active:scale-95 text-white text-xs font-bold transition-transform">Draw</button>
                  <button type="button" data-combat-action="amd-adv" data-deck="${deckKey}" class="min-h-[34px] min-w-[44px] px-3 py-1.5 rounded-md bg-amber-900/75 hover:bg-amber-800/85 active:scale-95 border border-amber-500/65 text-amber-100 text-xs font-extrabold transition-transform" title="Draw 2 (Advantage/Disadvantage)">×2</button>
                  <button type="button" data-combat-action="amd-bless" data-deck="${deckKey}" class="min-h-[34px] px-2.5 py-1.5 rounded-md border border-amber-500/50 bg-amber-950/35 text-amber-200 text-[11px] font-semibold hover:bg-amber-900/50 active:scale-95 transition-transform">+Bless</button>
                  <button type="button" data-combat-action="amd-curse" data-deck="${deckKey}" class="min-h-[34px] px-2.5 py-1.5 rounded-md border border-purple-500/50 bg-purple-950/35 text-purple-200 text-[11px] font-semibold hover:bg-purple-900/50 active:scale-95 transition-transform">+Curse</button>
                  <button type="button" data-combat-action="amd-shuffle" data-deck="${deckKey}" class="min-h-[34px] px-2.5 py-1.5 rounded-md border border-[#3f2027] bg-[#211216] text-stone-200 hover:text-white text-[11px] font-semibold active:scale-95 transition-transform">Shuffle</button>
                </div>
              </div>
            </div>
          `;
        };
        const allyToggleBtn = `<button type="button" data-combat-action="toggle-ally-amd" class="px-2 py-1 rounded-lg border text-[10px] font-medium ${combatState.showAllyDeck ? 'border-emerald-500/50 bg-emerald-950/50 text-emerald-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">${combatState.showAllyDeck ? 'Hide Ally AMD' : '+ Ally AMD'}</button>`;
        amdBar.innerHTML = renderDeckWidget('monsterDeck', 'Monster AMD', 'text-red-300')
          + (combatState.showAllyDeck ? renderDeckWidget('allyDeck', 'Ally AMD', 'text-emerald-300') : '')
          + allyToggleBtn;
      }

      if (!combatState.actors.some(a => a.kind === 'character')) {
        if (ensurePartyInCombat(false)) saveCombatState();
      }
      if (String(combatState.scenarioNumber ?? 'custom') !== 'custom' && !combatState.reserveSeeded) {
        seedScenarioReserveMonsters(combatState.scenarioNumber);
        combatState.reserveSeeded = true;
        saveCombatState();
      }
      const anyMonsterDrawn = combatState.actors.some(a => a.kind === 'monster' && a.drawnCardData);
      const compareActorsXhaven = (a, b) => {
        const aInact = isMonsterInactive(a);
        const bInact = isMonsterInactive(b);
        if (aInact !== bInact) return aInact ? 1 : -1;
        const aDeadChar = (a.kind === 'character') && (a.standees && a.standees[0] ? a.standees[0].hp <= 0 : false);
        const bDeadChar = (b.kind === 'character') && (b.standees && b.standees[0] ? b.standees[0].hp <= 0 : false);
        if (aDeadChar !== bDeadChar) return aDeadChar ? 1 : -1;
        if (aInact && bInact) return String(a.name || '').localeCompare(String(b.name || ''));
        if (!anyMonsterDrawn) {
          const aChar = a.kind === 'character' || a.kind === 'ally';
          const bChar = b.kind === 'character' || b.kind === 'ally';
          if (aChar && !bChar) return -1;
          if (!aChar && bChar) return 1;
        }
        return (Number(a.initiative) || 99) - (Number(b.initiative) || 99);
      };
      const sortedActors = combatState.manualOrder
        ? [...combatState.actors.filter(a => !isMonsterInactive(a)), ...combatState.actors.filter(a => isMonsterInactive(a))]
        : combatState.actors.slice().sort(compareActorsXhaven);
      let renderedInactiveDivider = false;
      const inactiveCount = sortedActors.filter(isMonsterInactive).length;
      if (!sortedActors.length) {
        listEl.innerHTML = `<div class="card-surface border border-dashed rounded-xl p-6 text-center text-xs text-stone-300 bg-black/45">Pick a Scenario above and click <strong class="text-amber-200">Start Scenario</strong> to auto-spawn your party and opening room monsters, or use <strong class="text-red-200">+ Monster</strong>.</div>`;
        return;
      }

      const hasPlagueherald = combatState.actors.some(a => a.kind === 'character' && /plagueherald/i.test(String(a.sub || a.name || '')))
        || (PARTY_MEMBERS.current || []).some(m => /plagueherald/i.test(String(m.charClass || '')));
      listEl.innerHTML = sortedActors.map(actor => {
        const isChar = actor.kind === 'character' || actor.kind === 'ally';
        const turnSt = actor.turnState || (actor.done ? 'done' : 'notDone');
        const isCurrent = turnSt === 'current';
        const isDone = turnSt === 'done';
        const doneCls = isDone ? 'opacity-50 grayscale-[45%]' : (isCurrent ? 'ring-2 ring-teal-300/90 shadow-[0_0_12px_rgba(45,212,191,0.35)]' : '');

        // === CUSTOM NOTE ROW (X-Haven NoteRowWidget) ===
        if (actor.kind === 'note') {
          const cMap = {
            amber: 'border-amber-500/60 bg-amber-950/55 text-amber-100',
            crimson: 'border-red-500/60 bg-red-950/55 text-red-100',
            emerald: 'border-emerald-500/60 bg-emerald-950/55 text-emerald-100',
            sky: 'border-sky-500/60 bg-sky-950/55 text-sky-100',
            purple: 'border-purple-500/60 bg-purple-950/55 text-purple-100',
            stone: 'border-stone-500/60 bg-stone-900/75 text-stone-100'
          };
          const rowCls = cMap[actor.color || 'amber'] || cMap.amber;
          return `
            <div draggable="true" data-drag-actor="${escapeHtml(actor.id)}" data-actor-kind="note" class="rounded-lg border ${rowCls} px-2.5 py-2 flex items-center justify-between gap-2 shadow transition-all">
              <div class="flex items-center gap-2 min-w-0">
                <span class="cursor-grab active:cursor-grabbing text-stone-400 hover:text-white select-none px-0.5 text-sm leading-none" title="Drag to reorder">⋮⋮</span>
                <button type="button" data-combat-action="open-numpad" data-actor="${escapeHtml(actor.id)}" class="w-8 h-6 text-center text-xs font-bold rounded bg-black/50 border border-white/20 text-amber-200 shrink-0" title="Note row initiative">${String(actor.initiative ?? 0).padStart(2, '0')}</button>
                <span class="text-xs sm:text-sm font-semibold break-words">${escapeHtml(actor.text || 'Note')}</span>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" data-combat-action="edit-note-row" data-actor="${escapeHtml(actor.id)}" class="px-2 py-0.5 rounded bg-black/45 hover:bg-black/70 border border-white/20 text-[10px] font-semibold">Edit</button>
                <button type="button" data-combat-action="remove-actor" data-actor="${escapeHtml(actor.id)}" class="w-6 h-6 rounded bg-black/45 hover:bg-red-950/80 text-stone-300 hover:text-red-200 font-bold text-xs flex items-center justify-center" title="Delete note row">×</button>
              </div>
            </div>
          `;
        }

        // === COMPACT X-HAVEN CHARACTER / ALLY SINGLE-LINE BAR ===
        if (isChar) {
          const st = (actor.standees && actor.standees[0]) || { num: 1, hp: 10, maxHp: 10, shield: 0, conditions: [] };
          const hpPct = Math.max(0, Math.min(100, Math.round((st.hp / Math.max(1, st.maxHp)) * 100)));
          const clsIcon = getClassIconUrl(actor.sub);
          const pUrl = getPartyPortraitUrl(actor);
          const activeConds = st.conditions || [];
          const condDrawerOpen = Boolean(actor.showConds);

          return `
            <div draggable="true" data-drag-actor="${escapeHtml(actor.id)}" data-actor-kind="${escapeHtml(actor.kind)}" class="rounded-lg border ${isCurrent ? 'border-teal-400/80' : 'border-[#3f2027]'} overflow-hidden transition-all shadow ${doneCls}" style="background-image:linear-gradient(rgba(18,10,12,0.74),rgba(18,10,12,0.84)), url('${getPsdImageUrl('character-bar.png')}'); background-size:cover; background-position:center;">
              <div class="px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
                <!-- Left: Drag + Portrait + Initiative + Name -->
                <div class="flex items-center gap-2 min-w-0">
                  <span class="cursor-grab active:cursor-grabbing text-stone-400 hover:text-amber-200 select-none text-sm leading-none" title="Drag to reorder">⋮⋮</span>
                  <button type="button" data-combat-action="toggle-done" data-actor="${escapeHtml(actor.id)}" title="${isCurrent ? 'Active turn — click to finish turn' : 'Click to set active/done'}" class="relative w-9 h-9 rounded-full shrink-0 flex items-center justify-center border ${isCurrent ? 'border-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.75)]' : 'border-amber-500/50'} overflow-hidden" style="background:url('${getPsdImageUrl('class-token-bg.png')}') center/cover no-repeat;">
                    ${pUrl
                      ? `<img src="${pUrl}" alt="${escapeHtml(actor.name)}" class="w-full h-full object-cover" />`
                      : (clsIcon ? `<img src="${clsIcon}" alt="${escapeHtml(actor.sub)}" class="w-6 h-6 object-contain drop-shadow" />` : `<span class="text-xs font-bold text-amber-200">${escapeHtml(actor.name.slice(0,2))}</span>`)
                    }
                    ${pUrl && clsIcon ? `<img src="${clsIcon}" alt="${escapeHtml(actor.sub)}" class="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-black/80 p-0.5 border border-amber-400/70 object-contain" />` : ''}
                  </button>

                  <button type="button" data-combat-action="open-numpad" data-actor="${escapeHtml(actor.id)}" class="w-9 h-7 text-center text-sm font-bold rounded bg-black/60 border ${isCurrent ? 'border-teal-300 text-teal-200' : 'border-amber-500/40 text-amber-300'} hover:border-amber-300 transition-colors shrink-0" title="Tap to set Initiative">${String(actor.initiative || 99).padStart(2, '0')}</button>

                  <div class="min-w-0">
                    <div class="gh-display text-white text-sm leading-tight tracking-wide truncate drop-shadow">${escapeHtml(actor.name)}</div>
                    <div class="text-[10px] text-amber-200/80 truncate">${escapeHtml(actor.sub || 'Character')}</div>${st.note ? `<button type="button" data-combat-action="edit-fig-note" data-actor="${escapeHtml(actor.id)}" data-idx="0" class="mt-0.5 inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-950/70 border border-amber-500/50 text-[10px] text-amber-100 hover:border-amber-300 max-w-[180px] truncate" title="${escapeHtml(st.note)}">📝 ${escapeHtml(st.note)}</button>` : ''}
                  </div>
                </div>

                <!-- Middle: Compact Inline HP, Shield, Active Conditions -->
                <div class="flex flex-wrap items-center gap-1.5">
                  <div data-hp-swipe="standee" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-hp-current="${st.hp}" data-hp-max="${st.maxHp}" class="flex items-center gap-1.5 bg-black/65 border border-red-700/75 rounded-md px-2 py-1" title="Swipe/drag HP left or right · Max HP: ${st.maxHp}">
                    <img src="${getAbilityIconUrl('heal.png')}" alt="HP" class="w-4 h-4 object-contain brightness-125 pointer-events-none" />
                    <button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="-1" class="w-7 h-7 rounded bg-red-950/95 hover:bg-red-800 text-red-100 font-bold text-sm">−</button>
                    <div class="min-w-[2.2rem] text-center">
                      <div class="combat-hp-num text-lg font-extrabold text-white leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] ${window.CombatUX ? window.CombatUX.consumeHpFlashClass('st:' + actor.id + ':0') : ''}">${st.hp}</div>
                      <div class="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mt-1"><div class="combat-hp-bar h-full bg-red-500 transition-all" style="width:${hpPct}%"></div></div>
                    </div>
                    <button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="1" class="w-7 h-7 rounded bg-emerald-950/95 hover:bg-emerald-800 text-emerald-100 font-bold text-sm">+</button>
                  </div>

                  <div class="flex items-center gap-1 bg-black/55 border border-sky-700/60 rounded px-1.5 py-0.5">
                    <img src="${getAbilityIconUrl('shield.png')}" alt="Shield" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                    <button type="button" data-combat-action="shield-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="-1" class="w-6 h-6 rounded bg-stone-900 hover:bg-stone-800 text-stone-200 font-bold text-xs">−</button>
                    <span data-shield-val="${escapeHtml(actor.id)}:0" class="min-w-[1rem] text-center text-xs font-bold text-sky-200">${st.shield || 0}</span>
                    <button type="button" data-combat-action="shield-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="1" class="w-6 h-6 rounded bg-sky-950/90 hover:bg-sky-800 text-sky-100 font-bold text-xs">+</button>
                  </div>

                  ${activeConds.length ? `
                    <div class="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/80 border border-amber-400/70 shadow-sm">
                      ${activeConds.map(c => `<button type="button" data-combat-action="toggle-cond" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-cond="${c}" title="Remove ${c}" class="p-0.5 rounded bg-stone-900/90 hover:scale-110 transition-transform"><img src="${getAbilityIconUrl(c.toLowerCase() + '.png')}" alt="${c}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`).join('')}
                    </div>
                  ` : ''}
                  ${isCurrent && activeConds.includes('Wound') ? `<button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="-1" data-wound-nudge="1" class="px-2 py-0.5 rounded-md border border-red-400/80 bg-red-950/85 hover:bg-red-700 text-[10px] font-bold text-red-100 shadow animate-pulse">Wound −1</button>` : ''}
                  ${isCurrent && activeConds.includes('Regenerate') ? `<button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-delta="1" data-regen-nudge="1" class="px-2 py-0.5 rounded-md border border-emerald-400/80 bg-emerald-950/85 hover:bg-emerald-700 text-[10px] font-bold text-emerald-100 shadow animate-pulse">Regen +1</button>` : ''}
                </div>

                <!-- Right: + Summon, Status, End Turn, Remove -->
                <div class="flex flex-wrap items-center gap-1">
                  ${actor.kind === 'character' ? `<button type="button" data-combat-action="open-summon-modal" data-actor="${escapeHtml(actor.id)}" class="px-2 py-0.5 rounded border border-sky-500/55 bg-sky-950/55 hover:bg-sky-900/70 text-[10px] font-semibold text-sky-200">+ Summon</button>` : ''}
                  <button type="button" data-combat-action="edit-fig-note" data-actor="${escapeHtml(actor.id)}" data-idx="0" title="${st.note ? 'Edit note: ' + escapeHtml(st.note) : 'Add figure note'}" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${st.note ? 'border-amber-400/70 bg-amber-950/60 text-amber-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">📝</button>
                  <button type="button" data-combat-action="toggle-char-conds" data-actor="${escapeHtml(actor.id)}" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${condDrawerOpen ? 'border-amber-400 bg-amber-950/60 text-amber-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">Status ${condDrawerOpen ? '▴' : '▾'}</button>
                  <button type="button" data-combat-action="toggle-done" data-actor="${escapeHtml(actor.id)}" class="px-2 py-0.5 rounded border text-[11px] font-semibold ${isDone ? 'bg-emerald-700/50 border-emerald-400/60 text-emerald-100' : (isCurrent ? 'bg-teal-400 text-stone-950 border-teal-200' : 'bg-black/55 border-[#3f2027] text-stone-200 hover:text-white')}">${isDone ? 'Done ✓' : (isCurrent ? 'Active' : 'End')}</button>
                  <button type="button" data-combat-action="remove-actor" data-actor="${escapeHtml(actor.id)}" class="w-6 h-6 rounded bg-black/45 hover:bg-red-950/70 text-stone-400 hover:text-red-300 font-bold text-xs flex items-center justify-center" title="Remove">×</button>
                </div>
              </div>

              ${condDrawerOpen ? `
                <div class="px-2.5 py-1.5 border-t border-white/10 bg-black/55 flex flex-wrap items-center gap-1">
                  <span class="text-[9px] uppercase tracking-wider text-stone-400 mr-1">Conditions:</span>
                  ${COMBAT_CONDITIONS.map(cond => {
                    const active = activeConds.includes(cond);
                    return `<button type="button" data-combat-action="toggle-cond" data-actor="${escapeHtml(actor.id)}" data-idx="0" data-cond="${cond}" title="${cond}" class="p-1 rounded-md border transition-all ${active ? 'bg-amber-500/35 border-amber-300 ring-1 ring-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.5)] scale-105' : 'bg-stone-900/85 border-[#4b2730] opacity-75 hover:opacity-100 hover:border-amber-400/60'}"><img src="${getAbilityIconUrl(cond.toLowerCase() + '.png')}" alt="${cond}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`;
                  }).join('')}
                </div>
              ` : ''}

              ${(actor.summons && actor.summons.length) ? `
                <div class="px-2 py-1.5 border-t border-sky-700/40 bg-black/45 space-y-1">
                  ${actor.summons.map((sm, smIdx) => {
                    const smHpPct = Math.max(0, Math.min(100, Math.round((sm.hp / Math.max(1, sm.maxHp)) * 100)));
                    const smConds = sm.conditions || [];
                    const smCondOpen = Boolean(sm.showConds);
                    const summonedNow = sm.roundSummoned === combatState.round;
                    return `
                      <div class="rounded-md border border-sky-500/45 bg-[#121923]/90 overflow-hidden ${summonedNow ? 'opacity-80' : ''}">
                        <div class="px-2 py-1 flex flex-wrap items-center justify-between gap-2">
                          <div class="flex items-center gap-2 min-w-[150px]">
                            <div class="relative w-8 h-8 rounded-full border border-sky-400/75 bg-black/70 overflow-hidden flex items-center justify-center shrink-0">
                              <img src="${getSummonImageUrl(sm.gfx)}" alt="${escapeHtml(sm.name)}" class="w-full h-full object-cover" />
                              ${sm.num > 0 ? `<span class="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.98)]">${sm.num}</span>` : ''}
                            </div>
                            <div class="min-w-0">
                              <div class="flex items-center gap-1.5">
                                <span class="text-xs font-bold text-sky-100 truncate">${escapeHtml(sm.name)}</span>
                                ${sm.startingSummon ? `<span class="text-[9px] px-1 py-0.5 rounded bg-amber-950/90 border border-amber-500/55 text-amber-200 font-semibold" title="Starts every scenario adjacent to Wildfury and acts immediately before you each round">Starting Summon</span>` : `<span class="text-[9px] px-1 py-0.5 rounded bg-sky-950/90 border border-sky-500/45 text-sky-200 font-semibold">Summon</span>`}
                                ${summonedNow ? `<span class="text-[9px] px-1 py-0.5 rounded bg-stone-800 border border-stone-500/60 text-stone-300" title="Summons do not act on the round they are summoned">No turn R${combatState.round}</span>` : ''}
                              </div>
                              <div class="flex items-center gap-2 text-[10px] text-stone-300 mt-0.5">
                                <span class="inline-flex items-center gap-0.5"><img src="${getAbilityIconUrl('move.png')}" alt="Move" class="w-3 h-3 object-contain brightness-125" />${sm.move || 0}</span>
                                <span class="inline-flex items-center gap-0.5"><img src="${getAbilityIconUrl('attack.png')}" alt="Atk" class="w-3 h-3 object-contain brightness-125" />${sm.attack || 0}</span>
                                ${sm.range > 0 ? `<span class="inline-flex items-center gap-0.5"><img src="${getAbilityIconUrl('range.png')}" alt="Rng" class="w-3 h-3 object-contain brightness-125" />${sm.range}</span>` : ''}
                              </div>
                            </div>
                          </div>

                          <div class="flex flex-wrap items-center gap-1.5">
                            <div data-hp-swipe="summon" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-hp-current="${sm.hp}" data-hp-max="${sm.maxHp}" class="flex items-center gap-1.5 bg-black/65 border border-red-700/75 rounded-md px-2 py-0.5" title="Swipe/drag HP left or right · Max HP: ${sm.maxHp}">
                              <img src="${getAbilityIconUrl('heal.png')}" alt="HP" class="w-4 h-4 object-contain brightness-125 pointer-events-none" />
                              <button type="button" data-combat-action="summon-hp-delta" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-delta="-1" class="w-7 h-7 rounded bg-red-950/95 hover:bg-red-800 text-red-100 font-bold text-sm">−</button>
                              <div class="min-w-[2rem] text-center">
                                <div class="combat-hp-num text-lg font-extrabold text-white leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] ${window.CombatUX ? window.CombatUX.consumeHpFlashClass('sm:' + actor.id + ':' + smIdx) : ''}">${sm.hp}</div>
                                <div class="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mt-0.5"><div class="combat-hp-bar h-full bg-sky-400 transition-all" style="width:${smHpPct}%"></div></div>
                              </div>
                              <button type="button" data-combat-action="summon-hp-delta" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-delta="1" class="w-7 h-7 rounded bg-emerald-950/95 hover:bg-emerald-800 text-emerald-100 font-bold text-sm">+</button>
                            </div>

                            <div class="flex items-center gap-1 bg-black/55 border border-sky-700/60 rounded px-1.5 py-0.5">
                              <img src="${getAbilityIconUrl('shield.png')}" alt="Shield" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                              <button type="button" data-combat-action="summon-shield-delta" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-delta="-1" class="w-6 h-6 rounded bg-stone-900 hover:bg-stone-800 text-stone-200 font-bold text-xs">−</button>
                              <span data-summon-shield-val="${escapeHtml(actor.id)}:${smIdx}" class="min-w-[1rem] text-center text-xs font-bold text-sky-200">${sm.shield || 0}</span>
                              <button type="button" data-combat-action="summon-shield-delta" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-delta="1" class="w-6 h-6 rounded bg-sky-950/90 hover:bg-sky-800 text-sky-100 font-bold text-xs">+</button>
                            </div>

                            ${smConds.length ? `
                              <div class="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/80 border border-amber-400/70 shadow-sm">
                                ${smConds.map(c => `<button type="button" data-combat-action="summon-toggle-cond" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-cond="${c}" title="Remove ${c}" class="p-0.5 rounded bg-stone-900/90 hover:scale-110 transition-transform"><img src="${getAbilityIconUrl(c.toLowerCase() + '.png')}" alt="${c}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`).join('')}
                              </div>
                            ` : ''}
                          </div>

                          <div class="flex items-center gap-1">
                            <button type="button" data-combat-action="toggle-summon-conds" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${smCondOpen ? 'border-amber-400 bg-amber-950/60 text-amber-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">Status ${smCondOpen ? '▴' : '▾'}</button>
                            <button type="button" data-combat-action="remove-summon" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" title="Remove summon" class="w-6 h-6 rounded bg-black/50 hover:bg-red-950/75 flex items-center justify-center transition-colors">
                              <img src="${getPsdImageUrl('skull.png')}" alt="Kill" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                            </button>
                          </div>
                        </div>
                        ${smCondOpen ? `
                          <div class="px-2 py-1 border-t border-white/10 bg-black/55 flex flex-wrap items-center gap-1">
                            <span class="text-[9px] uppercase tracking-wider text-stone-400 mr-1">Conditions:</span>
                            ${COMBAT_CONDITIONS.map(cond => {
                              const active = smConds.includes(cond);
                              return `<button type="button" data-combat-action="summon-toggle-cond" data-actor="${escapeHtml(actor.id)}" data-sidx="${smIdx}" data-cond="${cond}" title="${cond}" class="p-1 rounded-md border transition-all ${active ? 'bg-amber-500/35 border-amber-300 ring-1 ring-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.5)] scale-105' : 'bg-stone-900/85 border-[#4b2730] opacity-75 hover:opacity-100 hover:border-amber-400/60'}"><img src="${getAbilityIconUrl(cond.toLowerCase() + '.png')}" alt="${cond}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`;
                            }).join('')}
                          </div>
                        ` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              ` : ''}
            </div>
          `;
        }

        // === COMPACT X-HAVEN INACTIVE SCENARIO MONSTER BAR (0 standees on board) ===
        if (isMonsterInactive(actor)) {
          const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[actor.monsterKey]) || null;
          const liveStats = mDef ? getMonsterLevelStats(mDef, Number(combatState.level ?? 2), combatState.playerCount) : null;
          const nSt = actor.normalStats || (liveStats && liveStats.normal);
          const eSt = actor.eliteStats || (liveStats && liveStats.elite);
          const isBoss = Boolean(actor.isBoss || (liveStats && liveStats.isBoss));
          const lvlNum = Number(combatState.level ?? 2);
          const pUrl = getMonsterPortraitUrl(actor.monsterKey, actor.name);
          let dividerHtml = '';
          if (!renderedInactiveDivider) {
            renderedInactiveDivider = true;
            dividerHtml = `
              <div class="pt-2 pb-0.5 flex items-center gap-2 text-[11px] uppercase tracking-wider text-stone-400">
                <span class="font-semibold">Scenario Reserve · Inactive Monsters (${inactiveCount})</span>
                <span class="flex-1 h-px bg-[#3f2027]/80"></span>
                <span class="text-[10px] normal-case text-stone-500">Tap + to spawn manually</span>
              </div>
            `;
          }
          const statSummary = nSt
            ? (isBoss
                ? `HP ${nSt.health} · M${nSt.move} · A${nSt.attack}`
                : `N: HP ${nSt.health} / M${nSt.move} / A${nSt.attack}` + (eSt ? ` · E: HP ${eSt.health} / M${eSt.move} / A${eSt.attack}` : ''))
            : '';
          return `${dividerHtml}
            <div class="rounded-lg border border-[#3f2027]/75 overflow-hidden opacity-75 hover:opacity-100 transition-all shadow-sm" style="background-image:linear-gradient(rgba(16,12,14,0.86),rgba(16,12,14,0.92)), url('${getPsdImageUrl('gloomhaven-bar.png')}'); background-size:cover; background-position:center;">
              <div class="px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  <div class="w-9 h-9 rounded-full border border-stone-600/70 bg-black/65 overflow-hidden flex items-center justify-center shrink-0 grayscale">
                    ${pUrl ? `<img src="${pUrl}" alt="${escapeHtml(actor.name)}" class="w-full h-full object-cover" />` : `<span class="text-xs font-bold text-stone-300">${escapeHtml(actor.name.slice(0,2))}</span>`}
                  </div>
                  <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                      <span class="gh-display text-stone-200 text-sm leading-tight truncate">${escapeHtml(actor.name)}</span>
                      <span class="text-[10px] px-1.5 py-0.5 rounded bg-black/60 border border-stone-600/60 text-stone-400 font-semibold">${isBoss ? 'Boss' : `Lv ${lvlNum}`}</span>
                    </div>
                    ${statSummary ? `<div class="text-[10px] text-stone-400 truncate">${escapeHtml(statSummary)}</div>` : ''}
                  </div>
                </div>
                <div class="flex items-center gap-1.5 shrink-0">
                  ${isBoss
                    ? `<button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="1" class="px-2.5 py-1 rounded-md border border-red-500/65 bg-red-950/75 hover:bg-red-700 text-red-100 text-[11px] font-semibold transition-colors">+ Boss</button>`
                    : `<button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="0" class="px-2.5 py-1 rounded-md border border-stone-400/65 bg-stone-900/85 hover:bg-stone-200 hover:text-stone-950 text-stone-200 text-[11px] font-semibold transition-colors">+ Normal</button>
                       <button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="1" class="px-2.5 py-1 rounded-md border border-amber-400/70 bg-amber-950/75 hover:bg-amber-400 hover:text-stone-950 text-amber-200 text-[11px] font-semibold transition-colors">+ Elite</button>`
                  }
                  <button type="button" data-combat-action="remove-actor" data-actor="${escapeHtml(actor.id)}" class="w-6 h-6 rounded border border-[#3f2027] bg-black/50 text-stone-500 hover:text-red-300 hover:border-red-500/50 text-xs flex items-center justify-center transition-colors" title="Remove monster type from scenario">×</button>
                </div>
              </div>
            </div>
          `;
        }

        // === COMPACT X-HAVEN MONSTER / BOSS GROUP + SINGLE-LINE STANDEE ROWS ===
        const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[actor.monsterKey]) || null;
        const liveStats = mDef ? getMonsterLevelStats(mDef, Number(combatState.level ?? 2), combatState.playerCount) : null;
        const nSt = actor.normalStats || (liveStats && liveStats.normal);
        const eSt = actor.eliteStats || (liveStats && liveStats.elite);
        const isBoss = Boolean(actor.isBoss || (liveStats && liveStats.isBoss));
        const isFlying = Boolean(actor.flying || (liveStats && liveStats.flying));
        const lvlNum = Number(combatState.level ?? 2);
        const pUrl = getMonsterPortraitUrl(actor.monsterKey, actor.name);

        let xhStatCard = '';
        if (nSt && !isBoss) {
          const nAttrs = (nSt.attributes || (liveStats && liveStats.normal.attributes) || []);
          const eAttrs = (eSt && eSt.attributes) || (liveStats && liveStats.elite && liveStats.elite.attributes) || [];
          xhStatCard = `
            <div data-combat-action="zoom-stat" data-actor="${escapeHtml(actor.id)}" title="Tap card to zoom" class="relative w-[300px] h-[168px] max-w-full rounded-lg overflow-hidden shadow-md border border-black/80 shrink-0 select-none cursor-zoom-in hover:brightness-105 transition-all" style="background:url('${getPsdImageUrl('monsterStats-normal.png')}') center/100% 100% no-repeat;">
              <div class="gh-card-body absolute left-[3.5%] top-[1.5%] text-[24px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] leading-none">${lvlNum}</div>
              <div class="gh-display absolute inset-x-0 top-[2.5%] text-center text-[17px] text-white tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] px-8 truncate leading-tight">${escapeHtml(actor.name)}</div>
              <div class="gh-card-body absolute left-[35.5%] top-[21%] h-[66.5%] w-[9.5%] grid grid-rows-4 place-items-center text-[23px] text-black leading-none">
                <span>${nSt.health}</span>
                <span>${nSt.move}</span>
                <span>${nSt.attack}</span>
                <span>${nSt.range > 0 ? nSt.range : '-'}</span>
              </div>
              <div class="absolute left-[4px] top-[20.5%] bottom-[24px] w-[34%] flex flex-col items-end justify-start gap-0.5 overflow-y-auto pr-0.5">
                ${nAttrs.map(a => renderVisualLineHtml(a, nSt, true, true)).join('')}
              </div>
              ${isFlying ? `<img src="${getPsdImageUrl('flying-stat.png')}" alt="Flying" class="absolute left-[44.8%] top-[38%] h-[24px] w-auto object-contain" />` : ''}
              ${eSt ? `
                <div class="gh-card-body absolute right-[35.5%] top-[21%] h-[66.5%] w-[9.5%] grid grid-rows-4 place-items-center text-[23px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] leading-none">
                  <span>${eSt.health}</span>
                  <span>${eSt.move}</span>
                  <span>${eSt.attack}</span>
                  <span>${eSt.range > 0 ? eSt.range : '-'}</span>
                </div>
                <div class="absolute right-[4px] top-[20.5%] bottom-[24px] w-[33%] flex flex-col items-start justify-start gap-0.5 overflow-y-auto pl-0.5">
                  ${eAttrs.map(a => renderVisualLineHtml(a, eSt, false, true)).join('')}
                </div>
              ` : ''}
              <button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="0" title="Add Normal standee" class="absolute left-[4px] bottom-[3px] w-5 h-5 rounded bg-black/75 hover:bg-stone-200 border border-stone-300/75 flex items-center justify-center shadow transition-colors">
                <img src="${getPsdImageUrl('add.png')}" alt="+ Normal" class="w-3 h-3 object-contain" />
              </button>
              <button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="1" title="Add Elite standee" class="absolute right-[4px] bottom-[3px] w-5 h-5 rounded bg-amber-950/90 hover:bg-amber-400 border border-amber-400/85 flex items-center justify-center shadow transition-colors">
                <img src="${getPsdImageUrl('add.png')}" alt="+ Elite" class="w-3 h-3 object-contain" />
              </button>
            </div>
          `;
        } else if (nSt && isBoss) {
          const bAttrs = (nSt.attributes || (liveStats && liveStats.normal.attributes) || []);
          const bImm = nSt.immunities || [];
          xhStatCard = `
            <div data-combat-action="zoom-stat" data-actor="${escapeHtml(actor.id)}" title="Tap card to zoom" class="relative w-[300px] h-[168px] max-w-full rounded-lg overflow-hidden shadow-md border border-black/80 shrink-0 select-none cursor-zoom-in hover:brightness-105 transition-all" style="background:url('${getPsdImageUrl('monsterStats-boss.png')}') center/100% 100% no-repeat;">
              <div class="gh-card-body absolute left-[4.4%] top-[1.2%] text-[24px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] leading-none">${lvlNum}</div>
              <div class="gh-display absolute inset-x-0 top-[2.5%] text-center text-[17px] text-white tracking-wide drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] px-8 truncate leading-tight">${escapeHtml(actor.name)}</div>
              <div class="gh-card-body absolute left-[2.5%] top-[31%] h-[67.5%] w-[11%] grid grid-rows-4 items-center justify-items-end text-[23px] text-black leading-none">
                <span>${nSt.health}</span>
                <span>${nSt.move}</span>
                <span>${nSt.attack}</span>
                <span>${nSt.range > 0 ? nSt.range : '-'}</span>
              </div>
              ${isFlying ? `<img src="${getPsdImageUrl('flying-stat.png')}" alt="Flying" class="absolute left-[14%] top-[47%] h-[24px] w-auto object-contain" />` : ''}
              <div class="absolute left-[24%] top-[18%] right-[6px] bottom-[24px] overflow-y-auto space-y-0.5 px-1">
                ${bAttrs.map(a => renderVisualLineHtml(a, nSt, false, true)).join('')}
                ${bImm.length ? (window.CombatUX ? window.CombatUX.renderBossImmunitiesHtml(bImm, getAbilityIconUrl, escapeHtml) : `<div class="gh-card-body text-[12px] text-amber-200 font-semibold drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">Immune: ${escapeHtml(bImm.join(', '))}</div>`) : ''}
              </div>
              <button type="button" data-combat-action="boss-specials" data-actor="${escapeHtml(actor.id)}" title="View Boss Special 1 & Special 2 rules" class="absolute left-[24%] bottom-[3px] px-1.5 py-0.5 rounded bg-red-950/90 hover:bg-amber-500 hover:text-stone-950 border border-amber-400/70 text-[10px] font-bold text-amber-200 shadow transition-colors">Specials</button>
              <button type="button" data-combat-action="open-standee-grid" data-actor="${escapeHtml(actor.id)}" data-elite="1" title="Add Boss standee" class="absolute right-[4px] bottom-[3px] w-5 h-5 rounded bg-red-950/90 hover:bg-red-500 border border-red-400/80 flex items-center justify-center shadow transition-colors">
                <img src="${getPsdImageUrl('add.png')}" alt="+ Boss" class="w-3 h-3 object-contain" />
              </button>
            </div>
          `;
        }

        let xhAbilityCard = '';
        if (actor.drawnCardData) {
          const d = actor.drawnCardData;
          const initPad = String(d.init || 50).padStart(2, '0');
          const resolvedLines = (isBoss && window.CombatUX) ? window.CombatUX.resolveBossCardLines(actor, d.lines || [], lvlNum) : (d.lines || []);
          const activeStandees = (actor.standees || []).filter(s => s.hp > 0);
          const hasNormSt = activeStandees.some(s => !s.elite);
          const hasEliteSt = activeStandees.some(s => s.elite);
          const dualBase = (!isBoss && nSt)
            ? { _dual: true, normal: nSt, elite: eSt || nSt, hasNormal: hasNormSt || !hasEliteSt, hasElite: hasEliteSt }
            : (nSt || d.baseStats);
          const rendered = renderAbilityCardContent(resolvedLines, dualBase);
          const flipCls = (window.CombatUX && window.CombatUX.consumeActorFlipped(actor.id)) ? 'combat-card-flip-in ' : '';
          xhAbilityCard = `
            <div data-combat-action="zoom-ability" data-actor="${escapeHtml(actor.id)}" title="Tap card to zoom" class="${flipCls}relative w-[292px] min-h-[186px] max-w-full rounded-lg overflow-hidden shadow-md border border-black/80 shrink-0 select-none flex flex-col justify-center cursor-zoom-in hover:brightness-105 transition-all" style="background-image:url('${getPsdImageUrl('monsterAbility-front.png')}'); background-size:100% 100%; background-repeat:no-repeat;">
              <div class="gh-display absolute inset-x-0 top-[2px] text-center text-[17px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] px-8 truncate leading-tight">${escapeHtml(d.title)}</div>
              <div class="gh-display absolute left-[13px] top-[30px] text-[22px] text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] leading-none">${initPad}</div>
              ${rendered.posHtml}
              <div class="w-full pt-[32px] pb-[22px] ${rendered.hasPos ? 'pl-[38px] pr-[76px]' : 'px-[30px]'} flex flex-col items-center justify-center">
                <div class="w-full flex flex-col items-center justify-center ${rendered.dense ? 'gap-0.5' : 'gap-1'} text-center">
                  ${rendered.bodyHtml}
                </div>
              </div>
              ${d.nr ? `<div class="gh-card-body absolute left-[12px] bottom-[2px] text-[15px] text-white/95 drop-shadow-[0_1px_1px_rgba(0,0,0,0.95)] leading-none">${escapeHtml(d.nr)}</div>` : ''}
              ${d.shuffle ? `<img src="${getAbilityIconUrl('shuffle.png')}" alt="Shuffle" class="absolute right-[12px] bottom-[5px] h-[20px] w-auto object-contain drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" />` : ''}
              <button type="button" data-combat-action="inspect-ability-deck" data-actor="${escapeHtml(actor.id)}" title="Inspect / peek ability deck (${(actor.abilityDeck || []).length} left)" class="absolute left-[5px] top-[4px] px-1.5 py-0.5 rounded bg-black/75 hover:bg-amber-500 hover:text-stone-950 border border-stone-500/60 text-[10px] font-bold text-stone-200 shadow transition-colors">☰ ${(actor.abilityDeck || []).length}</button>
              <button type="button" data-combat-action="draw-single-monster" data-actor="${escapeHtml(actor.id)}" title="Draw next ability card" class="absolute right-[5px] top-[4px] px-1.5 py-0.5 rounded bg-black/70 hover:bg-amber-500 hover:text-stone-950 border border-amber-400/50 text-[10px] font-bold text-amber-200 shadow transition-colors">↻</button>
            </div>
          `;
        } else {
          xhAbilityCard = `
            <button type="button" data-combat-action="draw-single-monster" data-actor="${escapeHtml(actor.id)}" title="Click to draw ability card" class="relative w-[292px] h-[186px] max-w-full rounded-lg overflow-hidden shadow-md border border-black/80 shrink-0 select-none flex items-center justify-center hover:brightness-110 transition-all" style="background-image:url('${getPsdImageUrl('MonsterAbility-back.png')}'); background-size:100% 100%; background-repeat:no-repeat;">
              <span class="gh-display px-3 py-1 rounded-full bg-black/75 border border-amber-500/50 text-sm text-amber-200 shadow">Draw Card</span>
            </button>
          `;
        }

        return `
          <div draggable="true" data-drag-actor="${escapeHtml(actor.id)}" data-actor-kind="monster" class="rounded-lg border ${isCurrent ? 'border-teal-400/80' : 'border-[#3f2027]'} overflow-hidden transition-all shadow bg-[#140a0c]/92 ${doneCls}">
            <!-- Compact Monster Group Header: Portrait | Ability Card | Stat Card | Controls -->
            <div class="px-2.5 py-2 flex flex-wrap lg:flex-nowrap items-center gap-2.5 border-b border-[#3f2027]/75" style="background-image:linear-gradient(rgba(16,9,11,0.78),rgba(16,9,11,0.88)), url('${getPsdImageUrl('gloomhaven-bar.png')}'); background-size:cover; background-position:center;">
              <span class="cursor-grab active:cursor-grabbing text-stone-400 hover:text-amber-200 select-none text-base leading-none self-center" title="Drag group to reorder">⋮⋮</span>
              <div class="flex flex-col items-center gap-1 shrink-0 w-[76px]">
                <button type="button" data-combat-action="toggle-done" data-actor="${escapeHtml(actor.id)}" title="${isCurrent ? 'Active turn — click to finish turn' : 'Click to toggle active/done'}" class="relative w-[64px] h-[64px] rounded-full border-2 ${isCurrent ? 'border-teal-300 shadow-[0_0_10px_rgba(45,212,191,0.7)]' : 'border-[#3f2027]'} bg-black/65 overflow-hidden flex items-center justify-center hover:scale-[1.03] transition-transform">
                  ${pUrl ? `<img src="${pUrl}" alt="${escapeHtml(actor.name)}" class="w-full h-full object-cover" />` : `<span class="text-sm font-bold text-red-200">${escapeHtml(actor.name.slice(0,2))}</span>`}
                  <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent pt-2 pb-0.5 px-1 text-center text-[9px] font-bold text-white leading-tight drop-shadow truncate">${escapeHtml(actor.name)}</div>
                </button>
                <div class="flex items-center gap-1">
                  <button type="button" data-combat-action="open-numpad" data-actor="${escapeHtml(actor.id)}" class="px-1.5 py-0.5 rounded bg-black/65 border border-amber-500/40 text-[11px] font-bold text-amber-300 hover:border-amber-300" title="Initiative">${String(actor.initiative || 50).padStart(2, '0')}</button>
                  <button type="button" data-combat-action="toggle-done" data-actor="${escapeHtml(actor.id)}" class="px-1.5 py-0.5 rounded border text-[9px] font-bold ${isDone ? 'bg-emerald-700/50 border-emerald-400/60 text-emerald-100' : (isCurrent ? 'bg-teal-400 text-stone-950 border-teal-200' : 'bg-black/60 border-[#3f2027] text-stone-300 hover:text-white')}">${isDone ? 'Done' : (isCurrent ? 'Act' : 'End')}</button>
                </div>
              </div>

              <div class="flex flex-wrap items-center gap-2 flex-1 min-w-0">
                ${xhAbilityCard}
                ${xhStatCard}
              </div>

              <div class="flex items-start self-start shrink-0">
                <button type="button" data-combat-action="remove-actor" data-actor="${escapeHtml(actor.id)}" class="w-7 h-7 rounded-lg border border-[#3f2027] bg-black/55 text-xs text-stone-400 hover:text-red-300 hover:border-red-500/50 flex items-center justify-center transition-colors" title="Remove monster group">×</button>
              </div>
            </div>

            <!-- Individual Monster Standees: Each Monster on Its Own Single Line (matching Party Members) -->
            <div class="p-1.5 flex flex-col gap-1">
              ${(actor.standees || []).map((st, sIdx) => {
                const badgeCls = isBoss
                  ? 'bg-red-600 text-white border-red-300'
                  : (st.elite ? 'bg-amber-500 text-stone-950 border-amber-200' : 'bg-stone-200 text-stone-950 border-white');
                const boxBorder = isBoss
                  ? 'border-red-500/55'
                  : (st.elite ? 'border-amber-400/55' : 'border-stone-500/40');
                const hpPct = Math.max(0, Math.min(100, Math.round((st.hp / Math.max(1, st.maxHp)) * 100)));
                const activeConds = st.conditions || [];
                const stCondOpen = Boolean(st.showConds);
                return `
                  <div class="rounded-md border ${boxBorder} overflow-hidden shadow-sm" style="background-image:linear-gradient(rgba(16,9,11,0.82),rgba(16,9,11,0.88)), url('${getPsdImageUrl('monster-box.png')}'); background-size:cover; background-position:center;">
                    <div class="px-2.5 py-1 flex flex-wrap items-center justify-between gap-2">
                      <!-- Left: Standee # + Type + Name -->
                      <div class="flex items-center gap-2 min-w-[140px]">
                        <span class="w-6 h-6 rounded-full border font-bold text-xs flex items-center justify-center shadow shrink-0 ${badgeCls}">${st.num}</span>
                        <span class="text-xs font-bold ${isBoss ? 'text-red-300' : (st.elite ? 'text-amber-200' : 'text-stone-100')}">${escapeHtml(actor.name)}</span>
                        <span class="text-[10px] px-1.5 py-0.5 rounded bg-black/55 border ${isBoss ? 'border-red-500/50 text-red-200' : (st.elite ? 'border-amber-500/50 text-amber-200' : 'border-stone-600/60 text-stone-300')} font-semibold">${isBoss ? 'Boss' : (st.elite ? 'Elite' : 'Normal')}</span>
                        ${st.retaliate > 0 ? `<span class="text-[10px] px-1.5 py-0.5 rounded bg-red-950/75 border border-red-600/55 text-red-200 font-semibold">Ret ${st.retaliate}</span>` : ''}
                        ${st.note ? `<button type="button" data-combat-action="edit-fig-note" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" class="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-amber-950/75 border border-amber-500/55 text-[10px] text-amber-100 hover:border-amber-300 max-w-[160px] truncate" title="${escapeHtml(st.note)}">📝 ${escapeHtml(st.note)}</button>` : ''}
                      </div>

                      <!-- Middle: Inline HP & Shield Controls + Active Conditions -->
                      <div class="flex flex-wrap items-center gap-1.5">
                        <div data-hp-swipe="standee" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-hp-current="${st.hp}" data-hp-max="${st.maxHp}" class="flex items-center gap-1.5 bg-black/65 border border-red-700/75 rounded-md px-2 py-1" title="Swipe/drag HP left or right · Max HP: ${st.maxHp}">
                          <img src="${getAbilityIconUrl('heal.png')}" alt="HP" class="w-4 h-4 object-contain brightness-125 pointer-events-none" />
                          <button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="-1" class="w-7 h-7 rounded bg-red-950/95 hover:bg-red-800 text-red-100 font-bold text-sm">−</button>
                          <div class="min-w-[2.2rem] text-center">
                            <div class="combat-hp-num text-lg font-extrabold text-white leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)] ${window.CombatUX ? window.CombatUX.consumeHpFlashClass('st:' + actor.id + ':' + sIdx) : ''}">${st.hp}</div>
                            <div class="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden mt-1"><div class="combat-hp-bar h-full ${isBoss ? 'bg-red-500' : (st.elite ? 'bg-amber-400' : 'bg-red-500')} transition-all" style="width:${hpPct}%"></div></div>
                          </div>
                          <button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="1" class="w-7 h-7 rounded bg-emerald-950/95 hover:bg-emerald-800 text-emerald-100 font-bold text-sm">+</button>
                        </div>

                        <div class="flex items-center gap-1 bg-black/55 border border-sky-800/55 rounded px-1.5 py-0.5">
                          <img src="${getAbilityIconUrl('shield.png')}" alt="Shield" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                          <button type="button" data-combat-action="shield-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="-1" class="w-6 h-6 rounded bg-stone-900 hover:bg-stone-800 text-stone-200 font-bold text-xs">−</button>
                          <span data-shield-val="${escapeHtml(actor.id)}:${sIdx}" class="min-w-[1rem] text-center text-xs font-bold text-sky-200">${st.shield || 0}</span>
                          <button type="button" data-combat-action="shield-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="1" class="w-6 h-6 rounded bg-sky-950/90 hover:bg-sky-800 text-sky-100 font-bold text-xs">+</button>
                        </div>
                        ${hasPlagueherald ? `
                        <div data-plague-box="${escapeHtml(actor.id)}:${sIdx}" class="flex items-center gap-1 bg-black/55 border ${(st.plague || 0) > 0 ? 'border-lime-400/75 bg-lime-950/35' : 'border-lime-900/55'} rounded px-1.5 py-0.5" title="Plagueherald Plague (0–3)">
                          <img src="${getAbilityIconUrl('plague.png')}" alt="Plague" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                          <button type="button" data-combat-action="plague-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="-1" class="w-6 h-6 rounded bg-stone-900 hover:bg-stone-800 text-stone-200 font-bold text-xs">−</button>
                          <span data-plague-val="${escapeHtml(actor.id)}:${sIdx}" class="min-w-[1rem] text-center text-xs font-bold ${(st.plague || 0) > 0 ? 'text-lime-300' : 'text-stone-400'}">${st.plague || 0}</span>
                          <button type="button" data-combat-action="plague-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="1" class="w-6 h-6 rounded bg-lime-950/90 hover:bg-lime-800 text-lime-200 font-bold text-xs">+</button>
                        </div>
                        ` : ''}

                        ${activeConds.length ? `
                          <div class="flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/80 border border-amber-400/70 shadow-sm">
                            ${activeConds.map(c => `<button type="button" data-combat-action="toggle-cond" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-cond="${c}" title="Remove ${c}" class="p-0.5 rounded bg-stone-900/90 hover:scale-110 transition-transform"><img src="${getAbilityIconUrl(c.toLowerCase() + '.png')}" alt="${c}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`).join('')}
                          </div>
                        ` : ''}
                        ${isCurrent && activeConds.includes('Wound') ? `<button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="-1" data-wound-nudge="1" class="px-2 py-0.5 rounded-md border border-red-400/80 bg-red-950/85 hover:bg-red-700 text-[10px] font-bold text-red-100 shadow animate-pulse">Wound −1</button>` : ''}
                        ${isCurrent && activeConds.includes('Regenerate') ? `<button type="button" data-combat-action="hp-delta" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-delta="1" data-regen-nudge="1" class="px-2 py-0.5 rounded-md border border-emerald-400/80 bg-emerald-950/85 hover:bg-emerald-700 text-[10px] font-bold text-emerald-100 shadow animate-pulse">Regen +1</button>` : ''}
                      </div>

                      <!-- Right: Status Toggle + Kill -->
                      <div class="flex items-center gap-1">
                        <button type="button" data-combat-action="edit-fig-note" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" title="${st.note ? 'Edit note: ' + escapeHtml(st.note) : 'Add standee note'}" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${st.note ? 'border-amber-400/70 bg-amber-950/60 text-amber-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">📝</button>
                        <button type="button" data-combat-action="toggle-standee-conds" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" class="px-1.5 py-0.5 rounded border text-[10px] font-semibold ${stCondOpen ? 'border-amber-400 bg-amber-950/60 text-amber-200' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">Status ${stCondOpen ? '▴' : '▾'}</button>
                        <button type="button" data-combat-action="remove-standee" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" title="Defeat / Remove standee" class="w-6 h-6 rounded bg-black/50 hover:bg-red-950/75 flex items-center justify-center transition-colors">
                          <img src="${getPsdImageUrl('skull.png')}" alt="Kill" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                        </button>
                      </div>
                    </div>

                    ${stCondOpen ? `
                      <div class="px-2.5 py-1 border-t border-white/10 bg-black/55 flex flex-wrap items-center gap-1">
                        <span class="text-[9px] uppercase tracking-wider text-stone-400 mr-1">Conditions:</span>
                        ${COMBAT_CONDITIONS.map(cond => {
                          const active = activeConds.includes(cond);
                          return `<button type="button" data-combat-action="toggle-cond" data-actor="${escapeHtml(actor.id)}" data-idx="${sIdx}" data-cond="${cond}" title="${cond}" class="p-1 rounded-md border transition-all ${active ? 'bg-amber-500/35 border-amber-300 ring-1 ring-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.5)] scale-105' : 'bg-stone-900/85 border-[#4b2730] opacity-75 hover:opacity-100 hover:border-amber-400/60'}"><img src="${getAbilityIconUrl(cond.toLowerCase() + '.png')}" alt="${cond}" class="w-6 h-6 object-contain contrast-125 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]" /></button>`;
                        }).join('')}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');
      syncCombatScaleWrapHeight();
      if (typeof requestAnimationFrame === 'function') requestAnimationFrame(syncCombatScaleWrapHeight);
    }

    // === v84 TARGETED COMBAT DOM PATCHING (avoids full innerHTML rebuild on rapid HP/Shield/Plague taps) ===
    function patchCombatUndoBadge() {
      if (window.CombatUX && typeof window.CombatUX.syncUndoBadge === 'function') {
        const uLen = typeof combatUndoStack !== 'undefined' ? combatUndoStack.length : 0;
        const rLen = typeof combatRedoStack !== 'undefined' ? combatRedoStack.length : 0;
        window.CombatUX.syncUndoBadge(uLen, rLen);
      }
    }

    function applyHpFlashToEl(numEl, flashKey) {
      if (!numEl || !window.CombatUX || typeof window.CombatUX.consumeHpFlashClass !== 'function') return;
      const cls = window.CombatUX.consumeHpFlashClass(flashKey);
      if (!cls) return;
      numEl.classList.remove('combat-hp-flash-dmg', 'combat-hp-flash-heal');
      // Force reflow so rapid consecutive taps re-trigger the keyframe animation
      void numEl.offsetWidth;
      numEl.classList.add(cls);
    }

    function patchCombatHp(kind, actorId, idx, hp, maxHp) {
      const container = document.getElementById('combat-actors-list');
      if (!container) return false;
      const attr = kind === 'summon' ? 'data-sidx' : 'data-idx';
      const escId = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(String(actorId)) : String(actorId).replace(/"/g, '\"');
      const box = container.querySelector(`[data-hp-swipe="${kind}"][data-actor="${escId}"][${attr}="${idx}"]`);
      if (!box) return false;
      const pct = Math.max(0, Math.min(100, Math.round((hp / Math.max(1, maxHp)) * 100)));
      box.dataset.hpCurrent = String(hp);
      const numEl = box.querySelector('.combat-hp-num');
      if (numEl) {
        numEl.textContent = String(hp);
        applyHpFlashToEl(numEl, (kind === 'summon' ? 'sm:' : 'st:') + actorId + ':' + idx);
      }
      const barEl = box.querySelector('.combat-hp-bar');
      if (barEl) barEl.style.width = `${pct}%`;
      patchCombatUndoBadge();
      return true;
    }

    function patchCombatShield(kind, actorId, idx, shield) {
      const container = document.getElementById('combat-actors-list');
      if (!container) return false;
      const attr = kind === 'summon' ? 'data-summon-shield-val' : 'data-shield-val';
      const key = `${actorId}:${idx}`;
      const escKey = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(key) : key.replace(/"/g, '\"');
      const el = container.querySelector(`[${attr}="${escKey}"]`);
      if (!el) return false;
      el.textContent = String(shield || 0);
      patchCombatUndoBadge();
      return true;
    }

    function patchCombatPlague(actorId, idx, plague) {
      const container = document.getElementById('combat-actors-list');
      if (!container) return false;
      const key = `${actorId}:${idx}`;
      const escKey = (typeof CSS !== 'undefined' && CSS.escape) ? CSS.escape(key) : key.replace(/"/g, '\"');
      const valEl = container.querySelector(`[data-plague-val="${escKey}"]`);
      const boxEl = container.querySelector(`[data-plague-box="${escKey}"]`);
      if (!valEl) return false;
      const v = Number(plague || 0);
      valEl.textContent = String(v);
      valEl.classList.toggle('text-lime-300', v > 0);
      valEl.classList.toggle('text-stone-400', v <= 0);
      if (boxEl) {
        boxEl.classList.toggle('border-lime-400/75', v > 0);
        boxEl.classList.toggle('bg-lime-950/35', v > 0);
        boxEl.classList.toggle('border-lime-900/55', v <= 0);
      }
      patchCombatUndoBadge();
      return true;
    }
