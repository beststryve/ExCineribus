/**
 * Ex Cineribus — Interactive Combat Section Book & Token Deck Runner
 * Powers spoiler-free progressive branching sections, mid-scenario spawns/escorts,
 * special-rule token decks (e.g., Candlekeeper Trice's Scrolls 1-6), and 1-click
 * handoff to the Complete Scenario Rules Engine.
 */
(function () {
  function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function shuffleCopy(arr) {
    const out = arr.slice();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function isCampaignScenarioComplete(scNum) {
    if (typeof CAMPAIGN_SCENARIOS === 'undefined' || !Array.isArray(CAMPAIGN_SCENARIOS)) return false;
    const found = CAMPAIGN_SCENARIOS.find(
      (s) => s && s.entryType !== 'character' && Number(s.number) === Number(scNum)
    );
    if (!found) return false;
    if (typeof isScenarioComplete === 'function') return isScenarioComplete(found);
    return found.status === 'complete' || found.status === 'completed';
  }

  function ensureState(cs) {
    if (!cs) return;
    if (!Array.isArray(cs.dbSectionHistory)) cs.dbSectionHistory = [];
    if (!cs.dbTokenDecks || typeof cs.dbTokenDecks !== 'object') cs.dbTokenDecks = {};
    if (cs.dbActiveSection === undefined) cs.dbActiveSection = null;
    if (cs.dbShowIntro === undefined) cs.dbShowIntro = false;
  }

  function resetState(cs) {
    if (!cs) return;
    cs.dbSectionHistory = [];
    cs.dbActiveSection = null;
    cs.dbTokenDecks = {};
    cs.dbShowIntro = false;
  }

  function drawFromTokenDeck(cs, deckDef, countOverride) {
    ensureState(cs);
    if (!deckDef || !deckDef.id) return [];
    let st = cs.dbTokenDecks[deckDef.id];
    const allNums = (deckDef.tokens || []).map((t) => t.num);
    if (!st) {
      st = { faceDown: shuffleCopy(allNums), faceUp: [], active: [], stopped: false };
      cs.dbTokenDecks[deckDef.id] = st;
    }
    const drawCount = countOverride || deckDef.drawPerRound || 1;
    const drawn = [];
    for (let i = 0; i < drawCount; i++) {
      if (!st.faceDown.length) {
        st.faceDown = shuffleCopy(allNums);
        st.faceUp = [];
      }
      const next = st.faceDown.pop();
      if (next !== undefined) {
        drawn.push(next);
        st.faceUp.push(next);
      }
    }
    st.active = drawn;
    st.stopped = false;
    return drawn;
  }

  function onRoundStart(cs) {
    if (!cs || !window.ScenarioDB) return [];
    ensureState(cs);
    const scDb = window.ScenarioDB.getScenario(cs.scenarioNumber);
    if (!scDb) return [];
    const notes = [];
    (cs.dbSectionHistory || []).forEach((code) => {
      const sec = scDb.sections && scDb.sections[code];
      if (!sec || !sec.tokenDeck) return;
      const st = cs.dbTokenDecks[sec.tokenDeck.id];
      if (st && st.stopped) return;
      const drawn = drawFromTokenDeck(cs, sec.tokenDeck);
      if (drawn.length) {
        notes.push(`${sec.tokenDeck.name}: flipped ${drawn.map((n) => `#${n}`).join(' & ')}`);
      }
    });
    return notes;
  }

  function openDbSection(cs, secCode, helpers) {
    if (!cs || !window.ScenarioDB) return null;
    ensureState(cs);
    const scDb = window.ScenarioDB.getScenario(cs.scenarioNumber);
    const sec = window.ScenarioDB.getSection(cs.scenarioNumber, secCode);
    if (!scDb || !sec) return null;

    if (!cs.dbSectionHistory.includes(sec.code)) {
      cs.dbSectionHistory.push(sec.code);
    }
    cs.dbActiveSection = sec.code;
    cs.dbShowIntro = false;

    const toasts = [`Opened § ${sec.code}`];

    // Reset round tracker when a section explicitly calls for it (e.g., Scenario 69 § 76.2)
    if (sec.resetsRoundTracker) {
      cs.round = 1;
      toasts.push('Round tracker reset to 1');
    }

    // Stop any token deck superseded by this section (e.g., Trice defeated in 59.3)
    if (sec.stopsTokenDeck && cs.dbTokenDecks[sec.stopsTokenDeck]) {
      cs.dbTokenDecks[sec.stopsTokenDeck].stopped = true;
    }

    // Initialize and flip token deck if this section introduces one (e.g., 86.2 Trice's Scrolls)
    if (sec.tokenDeck && !cs.dbTokenDecks[sec.tokenDeck.id]) {
      const drawn = drawFromTokenDeck(cs, sec.tokenDeck);
      toasts.push(`${sec.tokenDeck.name}: flipped ${drawn.map((n) => `#${n}`).join(' & ')}`);
    }

    // Auto-spawn Escort / Objective allies defined by this section (e.g., Bookshelf (a) in 77.1)
    if (Array.isArray(sec.escorts) && sec.escorts.length && helpers) {
      const C = Number(cs.playerCount || 4);
      const L = Number(cs.level ?? 2);
      sec.escorts.forEach((sp) => {
        const sName = String(sp.name || sp.type).trim();
        const exists = (cs.actors || []).some((a) => a.kind === 'ally' && String(a.name || '').trim() === sName);
        if (!exists) {
          const hpVal = typeof helpers.evalSpecialHealth === 'function'
            ? helpers.evalSpecialHealth(sp.health, C, L)
            : (4 + L * C);
          cs.actors.push({
            id: `special-${sp.type}-${sName.replace(/[^a-z0-9]+/gi, '-')}`,
            kind: 'ally',
            name: sName,
            sub: sp.type,
            specialHealthFormula: sp.health,
            initiative: sp.init != null ? Number(sp.init) : 99,
            done: false,
            turnState: 'notDone',
            standees: [
              {
                num: 1,
                elite: false,
                hp: hpVal,
                maxHp: hpVal,
                shield: 0,
                retaliate: 0,
                conditions: [],
                conditionsAddedThisTurn: []
              }
            ]
          });
          toasts.push(`Spawned ${sName} (${hpVal} HP)`);
        }
      });
    }

    // Auto-spawn linked Combat room monsters if not already opened (e.g., 86.2(1), 77.1)
    if (sec.roomKey && helpers && typeof helpers.spawnRoomMonsters === 'function') {
      const roomsList = typeof XHAVEN_GH2 !== 'undefined' && XHAVEN_GH2.rooms
        ? XHAVEN_GH2.rooms[String(cs.scenarioNumber)]
        : null;
      if (Array.isArray(roomsList)) {
        const match = roomsList.find((r) => Object.keys(r)[0] === sec.roomKey);
        if (match && !(cs.openedRooms || []).includes(sec.roomKey)) {
          const count = helpers.spawnRoomMonsters(match[sec.roomKey], sec.roomKey);
          if (count > 0) toasts.push(`Pick ${count} standee(s) for ${sec.roomKey}`);
        }
      }
    }

    return toasts.join(' · ');
  }

  function renderIconBadge(iconKey) {
    const src = `./assets/abilities/${esc(iconKey)}.png`;
    const label = iconKey.charAt(0).toUpperCase() + iconKey.slice(1);
    return `<img src="${src}" alt="${esc(label)}" title="${esc(label)}" class="inline-block w-4 h-4 object-contain align-text-bottom" />`;
  }

  function renderTokenDeckHtml(cs, deckDef) {
    const st = (cs.dbTokenDecks && cs.dbTokenDecks[deckDef.id]) || null;
    if (!st || st.stopped) return '';
    const activeNums = Array.isArray(st.active) ? st.active : [];
    const activeTokens = activeNums
      .map((n) => (deckDef.tokens || []).find((t) => t.num === n))
      .filter(Boolean);
    const remaining = Array.isArray(st.faceDown) ? st.faceDown.length : 0;
    const total = (deckDef.tokens || []).length;

    return `
      <div class="rounded-xl border border-purple-500/45 bg-purple-950/30 p-3 space-y-2.5" data-token-deck="${esc(deckDef.id)}">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-purple-500/25 border border-purple-400/50 text-[10px] font-bold uppercase tracking-wider text-purple-200">Scrolls</span>
            <span class="text-xs font-bold text-amber-100">${esc(deckDef.name)}</span>
            <span class="text-[11px] text-stone-400">(${remaining}/${total} face-down)</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" data-combat-action="db-flip-tokens" data-deck-id="${esc(deckDef.id)}" class="px-2.5 py-1 rounded-lg bg-purple-600/80 hover:bg-purple-500 text-white text-[11px] font-semibold transition-colors">Flip ${deckDef.drawPerRound || 2} Scrolls</button>
            <button type="button" data-combat-action="db-reset-tokens" data-deck-id="${esc(deckDef.id)}" class="px-2 py-1 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-purple-400/50 text-stone-300 text-[11px] transition-colors">Reshuffle</button>
          </div>
        </div>
        ${activeTokens.length ? `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
            ${activeTokens.map((t) => `
              <div class="rounded-lg border border-amber-500/40 bg-[#180d11]/90 px-3 py-2 flex items-start gap-2.5">
                <span class="w-6 h-6 rounded-full bg-emerald-700/80 border border-emerald-400/60 text-white text-xs font-extrabold flex items-center justify-center shrink-0 mt-0.5">${t.num}</span>
                <div class="text-xs text-stone-100 leading-relaxed space-y-1">
                  ${t.icons && t.icons.length ? `<div class="flex flex-wrap items-center gap-1.5">${t.icons.map(renderIconBadge).join('')}</div>` : ''}
                  <p>${esc(t.text)}</p>
                </div>
              </div>
            `).join('')}
          </div>
        ` : `<p class="text-[11px] text-stone-400 italic">No scrolls flipped yet — click Flip ${deckDef.drawPerRound || 2} Scrolls or advance the round.</p>`}
      </div>
    `;
  }

  function renderNextActionsForState(cs, scDb) {
    const history = cs.dbSectionHistory || [];
    if (!history.length) {
      return (scDb.initialLinks || []).map((lnk) => `
        <button type="button" data-combat-action="db-open-section" data-section-code="${esc(lnk.section)}" class="px-3 py-1.5 rounded-lg bg-sky-700/80 hover:bg-sky-600 border border-sky-400/60 text-white text-xs font-semibold transition-colors">
          ${esc(lnk.label)}
        </button>
      `).join('');
    }
    const latestCode = history[history.length - 1];
    const latestSec = scDb.sections && scDb.sections[latestCode];
    if (!latestSec) return '';

    if (Array.isArray(latestSec.choices) && latestSec.choices.length) {
      return latestSec.choices.map((ch) => {
        const cls = ch.tone === 'crimson'
          ? 'bg-red-800/80 hover:bg-red-700 border-red-400/60 text-red-50'
          : ch.tone === 'emerald'
            ? 'bg-emerald-800/80 hover:bg-emerald-700 border-emerald-400/60 text-emerald-50'
            : ch.tone === 'sky'
              ? 'bg-sky-800/80 hover:bg-sky-700 border-sky-400/60 text-sky-50'
              : 'bg-amber-700/80 hover:bg-amber-600 border-amber-400/60 text-amber-50';
        return `<button type="button" data-combat-action="db-open-section" data-section-code="${esc(ch.section)}" class="px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${cls}">${esc(ch.label)}</button>`;
      }).join('');
    }

    if (Array.isArray(latestSec.links) && latestSec.links.length) {
      return latestSec.links.map((lnk) => `
        <button type="button" data-combat-action="db-open-section" data-section-code="${esc(lnk.section)}" class="px-3 py-1.5 rounded-lg bg-sky-700/80 hover:bg-sky-600 border border-sky-400/60 text-white text-xs font-semibold transition-colors">
          ${esc(lnk.label)}
        </button>
      `).join('');
    }

    if (latestSec.isConclusion) {
      return `
        <button type="button" data-combat-action="db-complete-branch" data-section-code="${esc(latestSec.code)}" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 border border-emerald-300/60 text-stone-950 text-xs font-bold transition-colors">
          Complete Scenario ${esc(scDb.number)} with § ${esc(latestSec.code)}
        </button>
      `;
    }
    return '';
  }

  function renderSectionCardHtml(cs, scDb, sec) {
    if (!sec) return '';
    const condUnlocks = Array.isArray(sec.conditionalUnlocks) ? sec.conditionalUnlocks : [];
    const rewards = Array.isArray(sec.rewards) ? sec.rewards : [];

    return `
      <div class="rounded-xl border border-sky-500/40 bg-[#140b0f]/95 overflow-hidden shadow-lg" data-db-section-card="${esc(sec.code)}">
        <div class="px-3.5 py-2 bg-sky-950/55 border-b border-sky-500/30 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-sky-600/80 text-white text-[11px] font-bold">§ ${esc(sec.code)}</span>
            <span class="text-xs font-bold text-amber-100">${esc(sec.title)}</span>
            ${sec.isConclusion ? '<span class="px-1.5 py-0.5 rounded bg-red-900/70 border border-red-400/50 text-[10px] font-bold uppercase tracking-wider text-red-100">Conclusion</span>' : ''}
          </div>
          <button type="button" data-combat-action="db-close-section" class="text-[11px] text-stone-400 hover:text-stone-100 px-1.5 py-0.5 rounded">Hide ✕</button>
        </div>
        <div class="p-3.5 space-y-3 text-xs text-stone-200 leading-relaxed">
          ${Array.isArray(sec.narrative) && sec.narrative.length ? `
            <div class="space-y-2">
              ${sec.narrative.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>
          ` : ''}

          ${sec.specialRulesIntro ? `
            <div class="rounded-lg border border-purple-500/40 bg-purple-950/25 p-2.5 space-y-1.5">
              <div class="text-[10px] font-bold uppercase tracking-wider text-purple-300">Special Rules</div>
              <p class="text-[11px] text-stone-200">${esc(sec.specialRulesIntro)}</p>
            </div>
          ` : ''}

          ${Array.isArray(sec.specialRules) && sec.specialRules.length ? `
            <div class="rounded-lg border border-purple-500/40 bg-purple-950/25 p-2.5 space-y-1.5">
              <div class="text-[10px] font-bold uppercase tracking-wider text-purple-300">Special Rules</div>
              <ul class="list-disc pl-4 space-y-1 text-[11px] text-stone-100">
                ${sec.specialRules.map((rule) => `<li>${esc(rule)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${(rewards.length || condUnlocks.length) ? `
            <div class="rounded-lg border border-amber-500/45 bg-amber-950/25 p-2.5 space-y-1.5">
              <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300">Rewards</div>
              <ul class="space-y-1 text-[11px] text-amber-50">
                ${rewards.map((r) => `<li>• <strong>${esc(r.type)}:</strong> ${esc(r.label)}</li>`).join('')}
                ${condUnlocks.map((cu) => {
                  const met = isCampaignScenarioComplete(cu.requiresComplete);
                  return `<li>• ${esc(cu.conditionText)} <span class="ml-1 px-1.5 py-0.5 rounded text-[10px] font-semibold ${met ? 'bg-emerald-900/70 text-emerald-200 border border-emerald-500/50' : 'bg-stone-800 text-stone-300 border border-stone-600'}">${met ? `#${cu.requiresComplete} Complete ✓` : `#${cu.requiresComplete} Not Yet Complete`}</span></li>`;
                }).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  function renderCombatSectionBanner(cs) {
    if (!cs || !window.ScenarioDB) return '';
    const scDb = window.ScenarioDB.getScenario(cs.scenarioNumber);
    if (!scDb || scDb.isIntro) return '';
    ensureState(cs);

    const history = cs.dbSectionHistory || [];
    const activeSec = cs.dbActiveSection && scDb.sections ? scDb.sections[cs.dbActiveSection] : null;
    const nextActionsHtml = renderNextActionsForState(cs, scDb);

    // Render any active token decks introduced by opened sections
    const deckHtmlParts = [];
    history.forEach((code) => {
      const sec = scDb.sections && scDb.sections[code];
      if (sec && sec.tokenDeck) {
        const html = renderTokenDeckHtml(cs, sec.tokenDeck);
        if (html) deckHtmlParts.push(html);
      }
    });

    const breadcrumbHtml = history.length
      ? `<div class="flex flex-wrap items-center gap-1 text-[11px]">
          <span class="text-stone-400 mr-0.5">Path:</span>
          ${history.map((code, idx) => {
            const isActive = cs.dbActiveSection === code;
            return `${idx > 0 ? '<span class="text-stone-600">→</span>' : ''}<button type="button" data-combat-action="db-view-section" data-section-code="${esc(code)}" class="px-1.5 py-0.5 rounded border text-[11px] font-medium transition-colors ${isActive ? 'border-sky-400 bg-sky-900/60 text-sky-100' : 'border-[#3f2027] bg-[#211216] text-stone-300 hover:border-sky-500/50'}">§ ${esc(code)}</button>`;
          }).join('')}
          <button type="button" data-combat-action="db-step-back" title="Undo last section branch" class="ml-1 px-1.5 py-0.5 rounded border border-[#3f2027] bg-black/40 hover:border-amber-500/50 text-stone-400 hover:text-amber-200 text-[10px]">↩ Step Back</button>
        </div>`
      : '';

    const introHtml = cs.dbShowIntro && Array.isArray(scDb.introduction)
      ? `<div class="rounded-xl border border-amber-500/35 bg-[#160c10]/95 p-3.5 space-y-2 text-xs text-stone-200 leading-relaxed">
          <div class="flex items-center justify-between">
            <span class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Scenario ${esc(scDb.number)} Introduction · ${esc(scDb.title)}</span>
            <button type="button" data-combat-action="db-toggle-intro" class="text-[11px] text-stone-400 hover:text-stone-100">Hide ✕</button>
          </div>
          ${Array.isArray(scDb.scenarioEffects) && scDb.scenarioEffects.length ? `
            <div class="rounded-lg border border-purple-500/40 bg-purple-950/30 px-2.5 py-1.5 text-[11px] text-purple-100">
              <strong class="uppercase tracking-wider text-purple-300 text-[10px] mr-1.5">Scenario Effects:</strong>${scDb.scenarioEffects.map((e) => esc(e)).join(' · ')}
            </div>
          ` : ''}
          ${scDb.introduction.map((p) => `<p>${esc(p)}</p>`).join('')}
        </div>`
      : '';

    return `
      <div class="space-y-2.5" id="combat-scenario-flow">
        <div class="rounded-xl border border-sky-700/45 bg-[#11161f]/90 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-2">
            <span class="px-2 py-0.5 rounded bg-sky-950/90 border border-sky-500/40 text-[10px] font-bold uppercase tracking-wider text-sky-200">Scenario Flow</span>
            <button type="button" data-combat-action="db-toggle-intro" class="px-2 py-1 rounded border border-[#3f2027] bg-[#211216] hover:border-amber-500/50 text-[11px] text-amber-200 font-medium">${cs.dbShowIntro ? 'Hide Intro' : 'Read Intro'}</button>
            ${breadcrumbHtml}
          </div>
          <div class="flex flex-wrap items-center gap-2">
            ${nextActionsHtml}
          </div>
        </div>
        ${introHtml}
        ${deckHtmlParts.join('')}
        ${activeSec ? renderSectionCardHtml(cs, scDb, activeSec) : ''}
      </div>
    `;
  }

  function handleCombatAction(act, btn, cs, helpers) {
    if (!cs || !window.ScenarioDB) return false;
    ensureState(cs);
    const scDb = window.ScenarioDB.getScenario(cs.scenarioNumber);
    if (!scDb) return false;

    if (act === 'db-toggle-intro') {
      cs.dbShowIntro = !cs.dbShowIntro;
      helpers.saveAndRender();
      return true;
    }

    if (act === 'db-open-section') {
      const code = btn.dataset.sectionCode;
      if (helpers.pushUndo) helpers.pushUndo(`Open § ${code}`);
      const msg = openDbSection(cs, code, helpers);
      helpers.saveAndRender();
      if (msg && helpers.showToast) helpers.showToast(msg);
      return true;
    }

    if (act === 'db-view-section') {
      const code = btn.dataset.sectionCode;
      cs.dbActiveSection = cs.dbActiveSection === code ? null : code;
      helpers.saveAndRender();
      return true;
    }

    if (act === 'db-close-section') {
      cs.dbActiveSection = null;
      helpers.saveAndRender();
      return true;
    }

    if (act === 'db-step-back') {
      if (cs.dbSectionHistory.length > 0) {
        if (helpers.pushUndo) helpers.pushUndo('Step Back Section');
        const popped = cs.dbSectionHistory.pop();
        const poppedSec = scDb.sections && scDb.sections[popped];
        if (poppedSec && poppedSec.stopsTokenDeck && cs.dbTokenDecks[poppedSec.stopsTokenDeck]) {
          cs.dbTokenDecks[poppedSec.stopsTokenDeck].stopped = false;
        }
        cs.dbActiveSection = cs.dbSectionHistory.length
          ? cs.dbSectionHistory[cs.dbSectionHistory.length - 1]
          : null;
        helpers.saveAndRender();
        if (helpers.showToast) helpers.showToast(`Stepped back from § ${popped}`);
      }
      return true;
    }

    if (act === 'db-flip-tokens') {
      const deckId = btn.dataset.deckId;
      const deckDef = window.ScenarioDB.getTokenDeck(cs.scenarioNumber, deckId);
      if (deckDef) {
        if (helpers.pushUndo) helpers.pushUndo(`Flip ${deckDef.name}`);
        const drawn = drawFromTokenDeck(cs, deckDef);
        helpers.saveAndRender();
        if (helpers.showToast) helpers.showToast(`${deckDef.name}: flipped ${drawn.map((n) => `#${n}`).join(' & ')}`);
      }
      return true;
    }

    if (act === 'db-reset-tokens') {
      const deckId = btn.dataset.deckId;
      const deckDef = window.ScenarioDB.getTokenDeck(cs.scenarioNumber, deckId);
      if (deckDef) {
        if (helpers.pushUndo) helpers.pushUndo(`Reshuffle ${deckDef.name}`);
        delete cs.dbTokenDecks[deckId];
        const drawn = drawFromTokenDeck(cs, deckDef);
        helpers.saveAndRender();
        if (helpers.showToast) helpers.showToast(`Reshuffled ${deckDef.name} → flipped ${drawn.map((n) => `#${n}`).join(' & ')}`);
      }
      return true;
    }

    if (act === 'db-complete-branch') {
      const code = btn.dataset.sectionCode;
      if (typeof window.openCompleteScenarioModal === 'function') {
        window.openCompleteScenarioModal(Number(cs.scenarioNumber), code);
      }
      return true;
    }

    return false;
  }

  window.CombatSections = {
    resetState,
    onRoundStart,
    openDbSection,
    renderCombatSectionBanner,
    handleCombatAction
  };
})();
