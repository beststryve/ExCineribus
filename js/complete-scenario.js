/**
 * Ex Cineribus — Milestone 3: Guided "Complete Scenario" Workflow & Rules Engine
 * Master-only modular workflow for completing scenarios post-session:
 * - Pre-populates existing scenario conclusions & pending rewards (zero fabrication)
 * - Logs conclusions, looted treasures, and additional rewards
 * - Adjusts faction reputation with live before -> after preview
 * - Automatically unlocks follow-up scenarios (creating clean unlocked stubs if new)
 * - Grants Party / Global achievements
 * - Blocks conflicting scenario paths (synced with Flowchart & Scenario Guide)
 * - Leaves Story So Far untouched (handled post-session for curated prose, artwork & Charon audio)
 */
(function () {
  const PRIMARY_FACTIONS = [
    "The Merchant's Guild",
    "The Military",
    "The Sect"
  ];

  const REWARD_TYPES = [
    'Prosperity',
    'Item',
    'Gold',
    'EXP',
    'Perk',
    'City Event',
    'Road Event',
    'Class Unlock',
    'Note'
  ];

  let wizardState = null;

  function safeEscape(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isBlockedScenario(sc) {
    if (!sc || sc.entryType === 'character') return false;
    if (typeof isScenarioBlocked === 'function') return isScenarioBlocked(sc);
    return sc.status === 'blocked' || sc.blocked === true || (Array.isArray(sc.blockedBy) && sc.blockedBy.length > 0);
  }

  function getForceLinkedSet() {
    const set = new Set();
    if (typeof getCompletedScenarios !== 'function') return set;
    getCompletedScenarios().forEach((sc) => {
      (sc.rewards || []).forEach((r) => {
        if (r && r.type === 'New Scenario' && r.forceLinked && r.scenarioNumber !== undefined) {
          set.add(Number(r.scenarioNumber));
        }
      });
    });
    return set;
  }

  function getUnlockedScenariosList() {
    if (typeof CAMPAIGN_SCENARIOS === 'undefined' || !Array.isArray(CAMPAIGN_SCENARIOS)) return [];
    const forceSet = getForceLinkedSet();
    return CAMPAIGN_SCENARIOS
      .filter((sc) => sc && sc.entryType !== 'character' && sc.number !== undefined && sc.number !== null && !isScenarioComplete(sc) && !isBlockedScenario(sc))
      .slice()
      .sort((a, b) => {
        const af = forceSet.has(Number(a.number)) ? 0 : 1;
        const bf = forceSet.has(Number(b.number)) ? 0 : 1;
        if (af !== bf) return af - bf;
        return Number(a.number) - Number(b.number);
      });
  }

  function getCurrentFactionTotals() {
    const totals = {};
    PRIMARY_FACTIONS.forEach((f) => { totals[f] = 0; });
    if (typeof getCompletedScenarios !== 'function') return totals;
    getCompletedScenarios().forEach((sc) => {
      (sc.rewards || []).forEach((r) => {
        if (Array.isArray(r.reputationChanges)) {
          r.reputationChanges.forEach((rc) => {
            if (!rc || !rc.faction) return;
            totals[rc.faction] = (totals[rc.faction] || 0) + Number(rc.delta || 0);
          });
        }
      });
    });
    const sheetAdj = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.reputationAdjustments) ? CAMPAIGN_SHEET.reputationAdjustments : {};
    Object.entries(sheetAdj).forEach(([fac, adj]) => {
      if (totals[fac] !== undefined) totals[fac] += Number(adj || 0);
    });
    return totals;
  }

  function isScenarioNumComplete(num) {
    if (typeof CAMPAIGN_SCENARIOS === 'undefined' || !Array.isArray(CAMPAIGN_SCENARIOS)) return false;
    const match = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === Number(num));
    if (!match) return false;
    return typeof isScenarioComplete === 'function' ? isScenarioComplete(match) : (match.status === 'complete' || match.status === 'completed');
  }

  function applyDbBranchToState(st, branchCode) {
    if (!st || !branchCode || !window.ScenarioDB) return;
    const sec = window.ScenarioDB.getSection(st.scenarioNumber, branchCode);
    if (!sec || !sec.isConclusion) return;
    st.selectedBranchCode = sec.code;
    st.conclusionSection = sec.code;
    st.conclusionText = Array.isArray(sec.summaryEvents) && sec.summaryEvents.length
      ? sec.summaryEvents.join('\n')
      : (Array.isArray(sec.narrative) ? sec.narrative.join('\n') : '');

    st.existingRewards = [];
    st.achievements = [];
    st.unlocks = [];
    st.conditionalUnlockNotes = [];

    (sec.rewards || []).forEach((r, idx) => {
      if (r.type === 'Global Achievement' || r.type === 'Party Achievement') {
        st.achievements.push({ type: r.type, label: r.label, checked: true, fromExisting: true });
      } else {
        st.existingRewards.push({ idx, reward: Object.assign({}, r), checked: true });
      }
    });

    (sec.conditionalUnlocks || []).forEach((cu) => {
      const met = isScenarioNumComplete(cu.requiresComplete);
      st.unlocks.push({
        scenarioNumber: Number(cu.scenarioNumber),
        title: cu.title || `Scenario ${cu.scenarioNumber}`,
        mapCoord: '',
        forceLinked: false,
        checked: met,
        fromExisting: true
      });
      st.conditionalUnlockNotes.push({
        conditionText: cu.conditionText,
        met,
        requiresComplete: cu.requiresComplete,
        requiresTitle: cu.requiresTitle
      });
    });
  }

  function buildInitialWizardState(targetNumber, branchCode = null) {
    const unlocked = getUnlockedScenariosList();
    let sc = null;
    if (targetNumber !== null && targetNumber !== undefined && !Number.isNaN(Number(targetNumber))) {
      sc = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === Number(targetNumber)) || null;
    }
    if (!sc && unlocked.length > 0) {
      sc = unlocked[0];
    }

    const repDeltas = {};
    PRIMARY_FACTIONS.forEach((f) => { repDeltas[f] = 0; });

    const existingRewards = [];
    const unlocks = [];
    const achievements = [];

    if (sc && Array.isArray(sc.rewards)) {
      sc.rewards.forEach((r, idx) => {
        if (!r) return;
        if (r.type === 'New Scenario' && r.scenarioNumber !== undefined) {
          unlocks.push({
            scenarioNumber: Number(r.scenarioNumber),
            title: r.label || `Scenario ${r.scenarioNumber}`,
            mapCoord: '',
            forceLinked: Boolean(r.forceLinked),
            checked: true,
            fromExisting: true
          });
        } else if (r.type === 'Global Achievement' || r.type === 'Party Achievement') {
          achievements.push({
            type: r.type,
            label: r.label || '',
            checked: true,
            fromExisting: true
          });
        } else if (Array.isArray(r.reputationChanges) && r.reputationChanges.length > 0) {
          r.reputationChanges.forEach((rc) => {
            if (rc && rc.faction && repDeltas[rc.faction] !== undefined) {
              repDeltas[rc.faction] += Number(rc.delta || 0);
            }
          });
        } else {
          existingRewards.push({
            idx,
            reward: Object.assign({}, r),
            checked: true
          });
        }
      });
    }

    const useAlternate = false;
    const conc = sc && sc.conclusion ? sc.conclusion : null;

    const combatImbue = (typeof combatState !== 'undefined' && combatState && Number(combatState.imbuement || 0) > 0 && sc && String(combatState.scenarioNumber) === String(sc.number))
      ? Math.max(0, Math.min(2, Number(combatState.imbuement || 0)))
      : 0;
    const st = {
      step: 'form', // 'form' | 'receipt'
      scenarioNumber: sc ? Number(sc.number) : null,
      imbuementTier: combatImbue,
      useAlternate,
      selectedBranchCode: '',
      conditionalUnlockNotes: [],
      conclusionSection: conc && conc.section ? String(conc.section) : '',
      conclusionText: conc && Array.isArray(conc.events) ? conc.events.join('\n') : '',
      existingRewards,
      treasures: [],
      extraRewards: [],
      repDeltas,
      unlocks,
      achievements,
      blockedNumbers: new Set(),
      customBlockNum: '',
      receipt: null
    };
    if (branchCode) applyDbBranchToState(st, branchCode);
    return st;
  }

  function ensureModalElement() {
    let modal = document.getElementById('complete-scenario-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'complete-scenario-modal';
      modal.className = 'hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4';
      document.body.appendChild(modal);
    }
    return modal;
  }

  function closeModal() {
    const modal = document.getElementById('complete-scenario-modal');
    if (modal) modal.classList.add('hidden');
  }

  function computePreviewSummary() {
    if (!wizardState || wizardState.scenarioNumber === null) return 'Select an unlocked scenario to complete.';
    const parts = [`Mark #${wizardState.scenarioNumber} Complete`];
    const activeUnlocks = wizardState.unlocks.filter((u) => u.checked && u.scenarioNumber !== '' && !Number.isNaN(Number(u.scenarioNumber)));
    if (activeUnlocks.length) parts.push(`Unlock ${activeUnlocks.length} scenario${activeUnlocks.length > 1 ? 's' : ''}`);
    const activeAch = wizardState.achievements.filter((a) => a.checked && a.label.trim());
    if (activeAch.length) parts.push(`Grant ${activeAch.length} achievement${activeAch.length > 1 ? 's' : ''}`);
    const blockedCount = wizardState.blockedNumbers.size + (wizardState.customBlockNum && /^\d+$/.test(wizardState.customBlockNum.trim()) ? 1 : 0);
    if (blockedCount) parts.push(`Block ${blockedCount} path${blockedCount > 1 ? 's' : ''}`);
    const repParts = PRIMARY_FACTIONS
      .filter((f) => Number(wizardState.repDeltas[f] || 0) !== 0)
      .map((f) => `${f.replace(/^The\s+/i, '')} ${wizardState.repDeltas[f] > 0 ? '+' : ''}${wizardState.repDeltas[f]}`);
    if (repParts.length) parts.push(repParts.join(', '));
    const treasCount = wizardState.treasures.filter((t) => (t.tile || '').trim() || (t.reward || '').trim()).length;
    if (treasCount) parts.push(`${treasCount} treasure${treasCount > 1 ? 's' : ''}`);
    return parts.join(' • ');
  }

  function applyCompletionRules() {
    if (!wizardState || wizardState.scenarioNumber === null) return null;
    const scNum = Number(wizardState.scenarioNumber);
    let sc = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === scNum);
    if (!sc) return null;

    // 1. Update conclusion & clear pending flags
    const concEvents = String(wizardState.conclusionText || '')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    const concSection = String(wizardState.conclusionSection || '').trim();

    if (concEvents.length > 0 || concSection) {
      const fallbackSec = (wizardState.useAlternate && sc.alternateConclusion && sc.alternateConclusion.section)
        || (sc.conclusion && sc.conclusion.section)
        || '';
      sc.conclusion = {
        section: concSection || fallbackSec,
        events: concEvents
      };
    } else if (sc.conclusion) {
      delete sc.conclusion.pending;
    }
    // Strip unchosen alternate conclusion so non-canon branches never leak into Timeline or Scenario Guide
    delete sc.alternateConclusion;
    delete sc.rewardsPending;

    // 2. Assemble updated rewards cleanly (preserving checked existing rewards + new unlocks/achievements/treasures/reputation)
    const nextRewards = [];

    wizardState.existingRewards.forEach((item) => {
      if (item.checked && item.reward) {
        nextRewards.push(Object.assign({}, item.reward));
      }
    });

    const unlockedList = [];
    wizardState.unlocks.forEach((u) => {
      if (!u.checked) return;
      const num = Number(u.scenarioNumber);
      if (Number.isNaN(num)) return;
      const resolvedTitle = (u.title || '').trim() ||
        (typeof XHAVEN_GH2 !== 'undefined' && XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[String(num)]) ||
        `Scenario ${num}`;
      const forceLinked = Boolean(u.forceLinked);
      nextRewards.push({
        type: 'New Scenario',
        label: resolvedTitle,
        scenarioNumber: num,
        ...(forceLinked ? { forceLinked: true } : {})
      });
      unlockedList.push({ scenarioNumber: num, title: resolvedTitle, mapCoord: (u.mapCoord || '').trim().toUpperCase(), forceLinked });

      // Ensure follow-up scenario exists in CAMPAIGN_SCENARIOS as 'unlocked' (without fabricating plot)
      let followUp = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === num);
      if (!followUp) {
        followUp = {
          id: `scenario-${num}`,
          number: num,
          status: 'unlocked',
          ...(u.mapCoord && u.mapCoord.trim() ? { mapCoord: u.mapCoord.trim().toUpperCase() } : {}),
          title: resolvedTitle,
          category: 'Scenario',
          unlockedBy: `Scenario ${sc.number}: ${sc.title}`,
          locations: [],
          figures: [],
          summary: [],
          rewards: []
        };
        CAMPAIGN_SCENARIOS.push(followUp);
        if (Array.isArray(state.addedEntries)) {
          state.addedEntries.push(followUp);
        }
      } else if (followUp.status !== 'complete' && !isScenarioComplete(followUp)) {
        followUp.status = 'unlocked';
        if (followUp.blocked) delete followUp.blocked;
        if (u.mapCoord && u.mapCoord.trim() && !followUp.mapCoord) {
          followUp.mapCoord = u.mapCoord.trim().toUpperCase();
        }
        if (!followUp.unlockedBy) {
          followUp.unlockedBy = `Scenario ${sc.number}: ${sc.title}`;
        }
      }
    });

    const achievementsList = [];
    wizardState.achievements.forEach((a) => {
      if (!a.checked) return;
      const lbl = (a.label || '').trim();
      if (!lbl) return;
      const achType = a.type === 'Party Achievement' ? 'Party Achievement' : 'Global Achievement';
      nextRewards.push({ type: achType, label: lbl });
      achievementsList.push({ type: achType, label: lbl });
    });

    const treasuresList = [];
    wizardState.treasures.forEach((t) => {
      const tile = (t.tile || '').trim();
      const reward = (t.reward || '').trim();
      if (!tile && !reward) return;
      const label = tile ? `Treasure #${tile}: ${reward || 'Looted'}` : `Treasure: ${reward}`;
      nextRewards.push({ type: 'Item', label });
      treasuresList.push({ tile, reward: reward || 'Looted' });
    });
    if (treasuresList.length > 0) {
      sc.treasures = Array.isArray(sc.treasures) ? sc.treasures.concat(treasuresList) : treasuresList.slice();
    }

    wizardState.extraRewards.forEach((er) => {
      const lbl = (er.label || '').trim();
      if (!lbl) return;
      nextRewards.push({ type: er.type || 'Note', label: lbl });
    });

    const repChanges = [];
    PRIMARY_FACTIONS.forEach((faction) => {
      const delta = Number(wizardState.repDeltas[faction] || 0);
      if (delta !== 0) {
        repChanges.push({ faction, delta });
      }
    });
    if (repChanges.length > 0) {
      const repLabel = repChanges.map((rc) => `${rc.delta > 0 ? '+' : ''}${rc.delta} ${rc.faction}`).join(', ');
      nextRewards.push({
        type: 'Reputation',
        label: repLabel,
        reputationChanges: repChanges
      });
    }

    sc.rewards = nextRewards;

    // 3. Block conflicting scenario paths
    const blockedList = [];
    const toBlockNums = new Set(Array.from(wizardState.blockedNumbers).map(Number));
    if (wizardState.customBlockNum && /^\d+$/.test(wizardState.customBlockNum.trim())) {
      toBlockNums.add(Number(wizardState.customBlockNum.trim()));
    }
    toBlockNums.delete(scNum);

    toBlockNums.forEach((bNum) => {
      const target = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === bNum);
      if (target && !isScenarioComplete(target)) {
        target.status = 'blocked';
        target.blocked = true;
        const reason = `Blocked by Scenario ${sc.number}: ${sc.title}`;
        if (!Array.isArray(target.blockedBy)) target.blockedBy = [];
        if (!target.blockedBy.includes(reason)) target.blockedBy.push(reason);
        state.scenarioEdits[target.id] = Object.assign({}, state.scenarioEdits[target.id] || {}, {
          status: 'blocked',
          blocked: true,
          blockedBy: target.blockedBy
        });
        blockedList.push({ number: target.number, title: target.title || `Scenario ${target.number}` });
      }
    });

    // 3b. Apply Monster Imbuement Campaign Sheet checks (GH2e Appendix F)
    let imbuementResult = null;
    const imbTier = Math.max(0, Math.min(2, Number(wizardState.imbuementTier || 0)));
    if (imbTier > 0) {
      const boxes = imbTier >= 2 ? 2 : 1;
      const tierLabel = imbTier >= 2 ? 'Advanced Imbuement' : 'Monster Imbuement';
      if (window.CampaignSheetApi && typeof window.CampaignSheetApi.adjustImbuement === 'function') {
        imbuementResult = window.CampaignSheetApi.adjustImbuement(boxes, true);
      }
      nextRewards.push({
        type: 'Imbuement',
        label: `${tierLabel} (+${boxes} Campaign Sheet box${boxes > 1 ? 'es' : ''})`
      });
      sc.rewards = nextRewards;
    }

    // 4. Mark target scenario Complete & persist cleanly
    sc.status = 'complete';
    delete sc.blocked;
    if (typeof moveScenarioToCompletedEnd === 'function') {
      moveScenarioToCompletedEnd(sc);
    }
    if (state.completedNumbers && typeof state.completedNumbers.add === 'function') {
      state.completedNumbers.add(scNum);
    }
    if (Array.isArray(state.completedOrder) && !state.completedOrder.includes(scNum)) {
      state.completedOrder.push(scNum);
    }

    state.scenarioEdits[sc.id] = {
      status: 'complete',
      title: sc.title,
      category: sc.category,
      mapCoord: sc.mapCoord,
      unlockedBy: sc.unlockedBy,
      designer: sc.designer,
      goals: sc.goals,
      summary: sc.summary,
      conclusion: sc.conclusion,
      alternateConclusion: sc.alternateConclusion,
      rewards: sc.rewards,
      treasures: sc.treasures
    };
    state.dirtyCampaign = true;
    if (typeof buildCampaignPayload === 'function') {
      state.savedCampaignSnapshot = buildCampaignPayload(false);
    }
    if (typeof saveUiState === 'function') saveUiState();
    if (typeof render === 'function') render();

    return {
      number: sc.number,
      title: sc.title || `Scenario ${sc.number}`,
      conclusionSection: sc.conclusion ? sc.conclusion.section : '',
      conclusionEvents: sc.conclusion && Array.isArray(sc.conclusion.events) ? sc.conclusion.events : [],
      unlockedList,
      achievementsList,
      blockedList,
      repChanges,
      treasuresList,
      imbuementTier: imbTier,
      imbuementResult
    };
  }

  function renderModal() {
    const modal = ensureModalElement();
    if (!wizardState) return;

    if (wizardState.step === 'receipt' && wizardState.receipt) {
      const r = wizardState.receipt;
      modal.innerHTML = `
        <div class="cs-modal-shell w-full max-w-2xl bg-[#160b0e] border border-[#3f2027] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
          <div class="px-5 py-3.5 border-b border-[#3f2027] bg-emerald-950/30 flex items-center justify-between gap-3">
            <div class="flex items-center gap-2.5">
              <span class="w-7 h-7 rounded-lg bg-emerald-900/60 border border-emerald-500/50 text-emerald-300 flex items-center justify-center">
                <i data-lucide="check-circle-2" class="w-4 h-4"></i>
              </span>
              <div>
                <h3 class="text-sm font-bold text-emerald-200">Scenario ${safeEscape(r.number)} Completed</h3>
                <p class="text-[11px] text-stone-400">${safeEscape(r.title)} — campaign state updated</p>
              </div>
            </div>
            <button type="button" data-cs-action="close" class="p-1 text-stone-400 hover:text-stone-200" aria-label="Close">
              <i data-lucide="x" class="w-4 h-4"></i>
            </button>
          </div>
          <div class="p-5 overflow-y-auto space-y-4 text-xs">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div class="p-3 rounded-lg bg-[#211216] border border-[#3f2027]">
                <div class="text-[10px] uppercase tracking-wider text-amber-400/90 font-semibold mb-1">Unlocked Scenarios</div>
                ${r.unlockedList.length
                  ? `<ul class="space-y-1 text-stone-200">${r.unlockedList.map((u) => `<li>#${safeEscape(u.scenarioNumber)} ${safeEscape(u.title)}${u.forceLinked ? ' <span class="text-red-300 font-semibold">(Force Linked)</span>' : ''}</li>`).join('')}</ul>`
                  : '<p class="text-stone-500">None added</p>'}
              </div>
              ${r.imbuementTier > 0 ? `
                <div class="sm:col-span-2 p-3 rounded-lg bg-purple-950/35 border border-purple-500/50 space-y-1">
                  <div class="text-[10px] uppercase tracking-wider text-purple-300 font-semibold flex items-center gap-1.5">
                    <img src="./assets/attack/${r.imbuementTier >= 2 ? 'advancedImbue.png' : 'imbue.png'}" alt="" class="w-3.5 h-3.5 imbue-skull-icon object-contain" />
                    <span>Campaign Sheet Imbuement Updated</span>
                  </div>
                  <p class="text-stone-200">
                    ${r.imbuementTier >= 2 ? 'Advanced Imbuement (+2 boxes)' : 'Monster Imbuement (+1 box)'}
                    ${r.imbuementResult ? ` — Imbuement Track: <strong>${r.imbuementResult.prevChecks} → ${r.imbuementResult.nextChecks}</strong> checks` : ''}
                  </p>
                  ${r.imbuementResult && r.imbuementResult.prosperityGained > 0 ? `<p class="text-amber-300 font-semibold">★ Milestone reached: +${r.imbuementResult.prosperityGained} Prosperity applied automatically!</p>` : ''}
                  ${r.imbuementResult && r.imbuementResult.unlockedSections && r.imbuementResult.unlockedSections.length ? `<p class="text-sky-300 font-semibold">📖 Section milestone reached: Read § ${r.imbuementResult.unlockedSections.join(', § ')}</p>` : ''}
                </div>
              ` : ''}
              <div class="p-3 rounded-lg bg-[#211216] border border-[#3f2027]">
                <div class="text-[10px] uppercase tracking-wider text-amber-400/90 font-semibold mb-1">Achievements &amp; Reputation</div>
                ${(r.achievementsList.length || r.repChanges.length)
                  ? `<ul class="space-y-1 text-stone-200">
                      ${r.achievementsList.map((a) => `<li>${safeEscape(a.type)}: ${safeEscape(a.label)}</li>`).join('')}
                      ${r.repChanges.map((rc) => `<li>${safeEscape(rc.faction)}: <strong class="${rc.delta > 0 ? 'text-amber-300' : 'text-red-300'}">${rc.delta > 0 ? '+' : ''}${rc.delta}</strong></li>`).join('')}
                    </ul>`
                  : '<p class="text-stone-500">No changes logged</p>'}
              </div>
              ${r.blockedList.length ? `
                <div class="p-3 rounded-lg bg-red-950/25 border border-red-900/50 sm:col-span-2">
                  <div class="text-[10px] uppercase tracking-wider text-red-300 font-semibold mb-1">Conflicting Paths Blocked</div>
                  <p class="text-stone-200">${r.blockedList.map((b) => `Scenario ${safeEscape(b.number)}: ${safeEscape(b.title)}`).join(' • ')}</p>
                </div>
              ` : ''}
            </div>


          </div>
          <div class="px-5 py-3 border-t border-[#3f2027] bg-[#211216]/60 flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" data-cs-action="go-flowchart" class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#1c1013] hover:border-amber-500/40 text-stone-200 text-xs font-medium inline-flex items-center gap-1.5">
                <i data-lucide="git-branch" class="w-3.5 h-3.5"></i><span>Flowchart</span>
              </button>
              <button type="button" data-cs-action="publish-gh" class="px-3 py-1.5 rounded-lg border border-emerald-600/50 bg-emerald-950/40 hover:bg-emerald-900/50 text-emerald-200 text-xs font-medium inline-flex items-center gap-1.5">
                <i data-lucide="upload-cloud" class="w-3.5 h-3.5"></i><span>Publish to GitHub</span>
              </button>
            </div>
            <button type="button" data-cs-action="close" class="px-4 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold">Done</button>
          </div>
        </div>
      `;
      if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
      return;
    }

    const unlocked = getUnlockedScenariosList();
    const forceSet = getForceLinkedSet();
    const sc = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === Number(wizardState.scenarioNumber)) || null;
    const repTotals = getCurrentFactionTotals();
    const otherUnlocked = unlocked.filter((u) => Number(u.number) !== Number(wizardState.scenarioNumber));

    modal.innerHTML = `
      <div class="cs-modal-shell w-full max-w-3xl bg-[#160b0e] border border-[#3f2027] rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        <div class="px-5 py-3.5 border-b border-[#3f2027] bg-[#211216]/80 flex items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="w-7 h-7 rounded-lg bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 flex items-center justify-center shrink-0">
              <i data-lucide="check-square" class="w-4 h-4"></i>
            </span>
            <div>
              <h3 class="text-sm font-bold text-amber-200">Complete Scenario — Post-Session Rules Engine</h3>
              <p class="text-[11px] text-stone-400">Log conclusions, rewards, reputation, unlocks, achievements &amp; blocked paths in one step</p>
            </div>
          </div>
          <button type="button" data-cs-action="close" class="p-1 text-stone-400 hover:text-stone-200" aria-label="Close">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>

        <div class="p-5 overflow-y-auto space-y-5 text-xs">
          <!-- 1. Scenario Selector -->
          <div class="space-y-2">
            <label for="cs-scenario-select" class="block text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">1. Scenario to Complete</label>
            ${unlocked.length > 0 || sc ? `
              <div class="flex flex-wrap items-center gap-2">
                <select id="cs-scenario-select" class="flex-1 min-w-[220px] px-3 py-2 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs font-medium focus:outline-none focus:border-amber-500/60">
                  ${unlocked.map((u) => {
                    const isFL = forceSet.has(Number(u.number));
                    const sel = Number(u.number) === Number(wizardState.scenarioNumber) ? 'selected' : '';
                    return `<option value="${safeEscape(u.number)}" ${sel}>Scenario ${safeEscape(u.number)}: ${safeEscape(u.title)}${u.mapCoord ? ` (${safeEscape(u.mapCoord)})` : ''}${isFL ? ' ★ Force Linked' : ''}</option>`;
                  }).join('')}
                  ${sc && !unlocked.some((u) => Number(u.number) === Number(sc.number))
                    ? `<option value="${safeEscape(sc.number)}" selected>Scenario ${safeEscape(sc.number)}: ${safeEscape(sc.title || `Scenario ${sc.number}`)}</option>`
                    : ''}
                </select>
                ${sc ? `
                  <span class="px-2 py-1 rounded border border-[#3f2027] bg-[#211216] text-[11px] text-stone-300">
                    ${Number(sc.number) <= 52 ? 'Main Quest' : 'Side Quest'}${sc.mapCoord ? ` • ${safeEscape(sc.mapCoord)}` : ''}
                  </span>
                ` : ''}
              </div>
              ${sc && sc.unlockedBy ? `<p class="text-[11px] text-stone-400">Unlocked via: ${safeEscape(sc.unlockedBy)}</p>` : ''}
            ` : `
              <div class="p-3 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-400">
                No unlocked scenarios are currently available to complete. Add an unlocked scenario first via <strong>Add Entry</strong>.
              </div>
            `}
          </div>

          ${sc ? `
            <!-- 2. Conclusion -->
            <div class="cs-section space-y-2.5">
              ${(() => {
                const branches = (window.ScenarioDB && sc) ? window.ScenarioDB.getConclusions(sc.number) : [];
                if (!branches.length) return '';
                return `
                  <div class="p-2.5 rounded-lg bg-sky-950/30 border border-sky-500/40 space-y-2">
                    <div class="text-[10px] font-bold uppercase tracking-wider text-sky-300">Select Scenario Book Conclusion Branch</div>
                    <div class="flex flex-wrap gap-1.5">
                      ${branches.map((b) => {
                        const active = wizardState.selectedBranchCode === b.code;
                        return `<button type="button" data-cs-action="select-branch" data-branch-code="${safeEscape(b.code)}" class="px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold transition-colors ${active ? 'bg-sky-600 border-sky-300 text-white' : 'bg-[#211216] border-[#3f2027] text-stone-200 hover:border-sky-400/60'}">${safeEscape(b.branchLabel || ('§ ' + b.code))}</button>`;
                      }).join('')}
                    </div>
                    ${Array.isArray(wizardState.conditionalUnlockNotes) && wizardState.conditionalUnlockNotes.length ? `
                      <div class="space-y-1 pt-0.5">
                        ${wizardState.conditionalUnlockNotes.map((cn) => `
                          <p class="text-[11px] ${cn.met ? 'text-emerald-300' : 'text-amber-200/90'}">
                            ${cn.met ? '✓ ' : 'ⓘ '}${safeEscape(cn.conditionText)} — <strong>${cn.met ? `Scenario #${cn.requiresComplete} is complete (unlock pre-checked)` : `Scenario #${cn.requiresComplete} (${safeEscape(cn.requiresTitle)}) is not yet complete (unlock left unchecked)`}</strong>
                          </p>
                        `).join('')}
                      </div>
                    ` : ''}
                  </div>
                `;
              })()}
              <div class="flex flex-wrap items-center justify-between gap-2">
                <label class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">2. Conclusion &amp; Section</label>
                ${sc.alternateConclusion ? `
                  <label class="inline-flex items-center gap-1.5 text-[11px] text-stone-300 cursor-pointer">
                    <input type="checkbox" id="cs-use-alt" ${wizardState.useAlternate ? 'checked' : ''} class="accent-amber-500" />
                    <span>Use Alternate Conclusion (Section ${safeEscape(sc.alternateConclusion.section || '?')})</span>
                  </label>
                ` : ''}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5">
                <div>
                  <label for="cs-conc-section" class="block text-[11px] text-stone-400 mb-1">Section #</label>
                  <input id="cs-conc-section" type="text" placeholder="e.g. 110.4" value="${safeEscape(wizardState.conclusionSection)}" class="w-full px-2.5 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
                </div>
                <div class="sm:col-span-3">
                  <label for="cs-conc-events" class="block text-[11px] text-stone-400 mb-1">Conclusion Events (one per line)</label>
                  <textarea id="cs-conc-events" rows="3" placeholder="Summarize what happened upon completing the scenario..." class="w-full px-2.5 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs leading-relaxed focus:outline-none focus:border-amber-500/60">${safeEscape(wizardState.conclusionText)}</textarea>
                </div>
              </div>
            </div>

            <!-- 2b. Monster Imbuement (Campaign Sheet) -->
            <div class="cs-section space-y-2">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-purple-300">Monster Imbuement (Campaign Sheet)</span>
                ${(() => {
                  const curImb = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.imbuement) ? Number(CAMPAIGN_SHEET.imbuement.checks || 0) : 0;
                  const addBoxes = wizardState.imbuementTier >= 2 ? 2 : (wizardState.imbuementTier === 1 ? 1 : 0);
                  const nextImb = Math.min(64, curImb + addBoxes);
                  return `<span class="text-[11px] text-stone-400">Track: ${curImb} → <strong class="${addBoxes > 0 ? 'text-purple-200' : 'text-stone-300'}">${nextImb}</strong> / 64 checks</span>`;
                })()}
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                ${[
                  { tier: 0, label: 'Not Imbued', sub: '+0 boxes', icon: '' },
                  { tier: 1, label: 'Imbued', sub: '+1 Campaign Sheet box', icon: './assets/attack/imbue.png' },
                  { tier: 2, label: 'Advanced Imbuement', sub: '+2 Campaign Sheet boxes', icon: './assets/attack/advancedImbue.png' }
                ].map((opt) => {
                  const active = Number(wizardState.imbuementTier || 0) === opt.tier;
                  const cls = active
                    ? (opt.tier === 2 ? 'border-amber-500/75 bg-purple-950/60 text-amber-100' : (opt.tier === 1 ? 'border-purple-400/75 bg-purple-950/45 text-purple-100' : 'border-amber-500/60 bg-amber-950/30 text-amber-100'))
                    : 'border-[#3f2027] bg-[#211216] text-stone-300 hover:border-purple-500/40';
                  return `
                    <button type="button" data-cs-action="set-imbuement" data-tier="${opt.tier}" class="p-2 rounded-lg border text-left flex items-center gap-2 transition-colors ${cls}">
                      ${opt.icon ? `<img src="${opt.icon}" alt="" class="w-4 h-4 invert opacity-90 shrink-0 object-contain" />` : '<span class="w-4 h-4 rounded-full border border-stone-500/70 inline-block shrink-0"></span>'}
                      <div class="min-w-0">
                        <div class="text-xs font-semibold truncate">${opt.label}</div>
                        <div class="text-[10px] opacity-80">${opt.sub}</div>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 3. Faction Reputation -->
            <div class="cs-section space-y-2.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">3. Faction Reputation Changes</div>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                ${PRIMARY_FACTIONS.map((faction) => {
                  const cur = repTotals[faction] || 0;
                  const delta = Number(wizardState.repDeltas[faction] || 0);
                  const next = cur + delta;
                  const deltaCls = delta > 0 ? 'text-emerald-300' : delta < 0 ? 'text-red-300' : 'text-stone-400';
                  return `
                    <div class="p-2.5 rounded-lg bg-[#211216] border border-[#3f2027] flex flex-col gap-2">
                      <div class="flex items-center justify-between gap-1">
                        <span class="font-semibold text-stone-200 truncate">${safeEscape(faction)}</span>
                        <span class="text-[11px] ${deltaCls} font-bold">${delta > 0 ? `+${delta}` : delta}</span>
                      </div>
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-[11px] text-stone-400">${cur >= 0 ? `+${cur}` : cur} → <strong class="text-amber-200">${next >= 0 ? `+${next}` : next}</strong></span>
                        <div class="inline-flex items-center gap-1">
                          <button type="button" data-cs-action="rep-delta" data-faction="${safeEscape(faction)}" data-delta="-1" class="cs-step-btn" aria-label="Decrease ${safeEscape(faction)}">−</button>
                          <button type="button" data-cs-action="rep-delta" data-faction="${safeEscape(faction)}" data-delta="1" class="cs-step-btn" aria-label="Increase ${safeEscape(faction)}">+</button>
                        </div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- 4. Follow-Up Scenarios to Unlock -->
            <div class="cs-section space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">4. Unlock Follow-Up Scenarios</span>
                <button type="button" data-cs-action="add-unlock" class="px-2 py-1 rounded-md border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/40 text-amber-200 text-[11px] font-medium">+ Add Unlock</button>
              </div>
              ${wizardState.unlocks.length > 0 ? `
                <div class="space-y-2">
                  ${wizardState.unlocks.map((u, idx) => `
                    <div class="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-[#211216] border border-[#3f2027]">
                      <input type="checkbox" data-cs-unlock-idx="${idx}" data-cs-field="checked" ${u.checked ? 'checked' : ''} class="accent-emerald-500" />
                      <input type="number" min="0" max="200" placeholder="#" value="${safeEscape(u.scenarioNumber)}" data-cs-unlock-idx="${idx}" data-cs-field="scenarioNumber" class="w-16 px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                      <input type="text" placeholder="Scenario title" value="${safeEscape(u.title)}" data-cs-unlock-idx="${idx}" data-cs-field="title" class="flex-1 min-w-[140px] px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                      <input type="text" placeholder="Map (e.g. G3)" value="${safeEscape(u.mapCoord)}" data-cs-unlock-idx="${idx}" data-cs-field="mapCoord" class="w-24 px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs uppercase" />
                      <label class="inline-flex items-center gap-1 text-[11px] text-red-300 cursor-pointer">
                        <input type="checkbox" data-cs-unlock-idx="${idx}" data-cs-field="forceLinked" ${u.forceLinked ? 'checked' : ''} class="accent-red-500" />
                        <span>Force Linked</span>
                      </label>
                      <button type="button" data-cs-action="remove-unlock" data-idx="${idx}" class="p-1 text-stone-500 hover:text-red-300" aria-label="Remove unlock">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  `).join('')}
                </div>
              ` : '<p class="text-[11px] text-stone-500">No follow-up scenarios queued. Click <strong>+ Add Unlock</strong> if this scenario unlocks new scenarios.</p>'}
            </div>

            <!-- 5. Party & Global Achievements -->
            <div class="cs-section space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">5. Party &amp; Global Achievements</span>
                <button type="button" data-cs-action="add-achievement" class="px-2 py-1 rounded-md border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/40 text-amber-200 text-[11px] font-medium">+ Add Achievement</button>
              </div>
              ${wizardState.achievements.length > 0 ? `
                <div class="space-y-2">
                  ${wizardState.achievements.map((a, idx) => `
                    <div class="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-[#211216] border border-[#3f2027]">
                      <input type="checkbox" data-cs-ach-idx="${idx}" data-cs-field="checked" ${a.checked ? 'checked' : ''} class="accent-emerald-500" />
                      <select data-cs-ach-idx="${idx}" data-cs-field="type" class="px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs">
                        <option value="Global Achievement" ${a.type === 'Global Achievement' ? 'selected' : ''}>Global Achievement</option>
                        <option value="Party Achievement" ${a.type === 'Party Achievement' ? 'selected' : ''}>Party Achievement</option>
                      </select>
                      <input type="text" placeholder="Achievement name" value="${safeEscape(a.label)}" data-cs-ach-idx="${idx}" data-cs-field="label" class="flex-1 min-w-[160px] px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                      <button type="button" data-cs-action="remove-achievement" data-idx="${idx}" class="p-1 text-stone-500 hover:text-red-300" aria-label="Remove achievement">
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  `).join('')}
                </div>
              ` : '<p class="text-[11px] text-stone-500">No achievements queued.</p>'}
            </div>

            <!-- 6. Block Conflicting Paths -->
            <div class="cs-section space-y-2.5">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-red-300/90">6. Block Conflicting Scenario Paths (Optional)</div>
              ${otherUnlocked.length > 0 ? `
                <div class="flex flex-wrap gap-1.5">
                  ${otherUnlocked.map((u) => {
                    const isPicked = wizardState.blockedNumbers.has(Number(u.number));
                    return `
                      <button
                        type="button"
                        data-cs-action="toggle-block"
                        data-number="${safeEscape(u.number)}"
                        class="px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-colors ${isPicked
                          ? 'border-red-500/80 bg-red-950/70 text-red-200'
                          : 'border-[#3f2027] bg-[#211216] text-stone-300 hover:border-red-500/40'}"
                      >
                        ${isPicked ? '✕ ' : ''}#${safeEscape(u.number)} ${safeEscape(u.title)}
                      </button>
                    `;
                  }).join('')}
                </div>
              ` : '<p class="text-[11px] text-stone-500">No other unlocked scenarios to block.</p>'}
            </div>

            <!-- 7. Rewards & Treasures -->
            <div class="cs-section space-y-2.5">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-amber-400/90">7. Rewards &amp; Looted Treasures</span>
                <div class="flex items-center gap-1.5">
                  <button type="button" data-cs-action="add-treasure" class="px-2 py-1 rounded-md border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/40 text-amber-200 text-[11px] font-medium">+ Treasure Tile</button>
                  <button type="button" data-cs-action="add-reward" class="px-2 py-1 rounded-md border border-[#3f2027] bg-[#211216] hover:border-amber-500/40 text-stone-200 text-[11px] font-medium">+ Other Reward</button>
                </div>
              </div>
              ${wizardState.existingRewards.length > 0 ? `
                <div class="space-y-1.5">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400">Scenario Rewards (from book data)</div>
                  ${wizardState.existingRewards.map((item, idx) => `
                    <label class="flex items-center gap-2 p-2 rounded-lg bg-[#211216] border border-[#3f2027] cursor-pointer">
                      <input type="checkbox" data-cs-exist-rew="${idx}" ${item.checked ? 'checked' : ''} class="accent-emerald-500" />
                      <span class="px-1.5 py-0.5 rounded bg-[#12090b] border border-[#3f2027] text-[10px] text-amber-300 font-semibold">${safeEscape(item.reward.type || 'Reward')}</span>
                      <span class="text-stone-200">${safeEscape(item.reward.label || '')}</span>
                    </label>
                  `).join('')}
                </div>
              ` : ''}
              ${wizardState.treasures.map((t, idx) => `
                <div class="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-[#211216] border border-amber-600/30">
                  <span class="text-[10px] font-semibold uppercase text-amber-300">Treasure</span>
                  <input type="text" placeholder="# (e.g. 14)" value="${safeEscape(t.tile)}" data-cs-treas-idx="${idx}" data-cs-field="tile" class="w-20 px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                  <input type="text" placeholder="Item, blueprint, or gold reward" value="${safeEscape(t.reward)}" data-cs-treas-idx="${idx}" data-cs-field="reward" class="flex-1 min-w-[160px] px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                  <button type="button" data-cs-action="remove-treasure" data-idx="${idx}" class="p-1 text-stone-500 hover:text-red-300" aria-label="Remove treasure">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              `).join('')}
              ${wizardState.extraRewards.map((er, idx) => `
                <div class="flex flex-wrap items-center gap-2 p-2 rounded-lg bg-[#211216] border border-[#3f2027]">
                  <select data-cs-extrarew-idx="${idx}" data-cs-field="type" class="px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs">
                    ${REWARD_TYPES.map((rt) => `<option value="${safeEscape(rt)}" ${er.type === rt ? 'selected' : ''}>${safeEscape(rt)}</option>`).join('')}
                  </select>
                  <input type="text" placeholder="Reward description" value="${safeEscape(er.label)}" data-cs-extrarew-idx="${idx}" data-cs-field="label" class="flex-1 min-w-[160px] px-2 py-1 rounded bg-[#12090b] border border-[#3f2027] text-stone-100 text-xs" />
                  <button type="button" data-cs-action="remove-reward" data-idx="${idx}" class="p-1 text-stone-500 hover:text-red-300" aria-label="Remove reward">
                    <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              `).join('')}
            </div>


          ` : ''}
        </div>

        <div class="px-5 py-3 border-t border-[#3f2027] bg-[#211216]/70 flex flex-wrap items-center justify-between gap-2">
          <span id="cs-preview-summary" class="text-[11px] text-amber-200/90 font-medium">${safeEscape(computePreviewSummary())}</span>
          <div class="flex items-center gap-2 ml-auto">
            <button type="button" data-cs-action="close" class="px-3 py-1.5 rounded-lg border border-stone-700 text-xs font-medium text-stone-300 hover:text-white">Cancel</button>
            <button type="button" data-cs-action="submit" ${sc ? '' : 'disabled'} class="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-semibold inline-flex items-center gap-1.5">
              <i data-lucide="check" class="w-3.5 h-3.5"></i><span>Complete Scenario</span>
            </button>
          </div>
        </div>
      </div>
    `;

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function updatePreviewTextOnly() {
    const el = document.getElementById('cs-preview-summary');
    if (el) el.textContent = computePreviewSummary();
  }

  function bindModalEvents() {
    const modal = ensureModalElement();
    if (modal.dataset.csBound === '1') return;
    modal.dataset.csBound = '1';

    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
        return;
      }
      const btn = e.target.closest('[data-cs-action]');
      if (!btn || !wizardState) return;
      const action = btn.dataset.csAction;

      if (action === 'close') {
        closeModal();
      } else if (action === 'rep-delta') {
        const faction = btn.dataset.faction;
        const delta = Number(btn.dataset.delta || 0);
        if (faction && wizardState.repDeltas[faction] !== undefined) {
          wizardState.repDeltas[faction] = Math.max(-10, Math.min(10, Number(wizardState.repDeltas[faction] || 0) + delta));
          renderModal();
        }
      } else if (action === 'add-unlock') {
        wizardState.unlocks.push({ scenarioNumber: '', title: '', mapCoord: '', forceLinked: false, checked: true, fromExisting: false });
        renderModal();
      } else if (action === 'remove-unlock') {
        wizardState.unlocks.splice(Number(btn.dataset.idx), 1);
        renderModal();
      } else if (action === 'add-achievement') {
        wizardState.achievements.push({ type: 'Global Achievement', label: '', checked: true, fromExisting: false });
        renderModal();
      } else if (action === 'remove-achievement') {
        wizardState.achievements.splice(Number(btn.dataset.idx), 1);
        renderModal();
      } else if (action === 'toggle-block') {
        const num = Number(btn.dataset.number);
        if (wizardState.blockedNumbers.has(num)) wizardState.blockedNumbers.delete(num);
        else wizardState.blockedNumbers.add(num);
        renderModal();
      } else if (action === 'add-treasure') {
        wizardState.treasures.push({ tile: '', reward: '' });
        renderModal();
      } else if (action === 'remove-treasure') {
        wizardState.treasures.splice(Number(btn.dataset.idx), 1);
        renderModal();
      } else if (action === 'add-reward') {
        wizardState.extraRewards.push({ type: 'Prosperity', label: '' });
        renderModal();
      } else if (action === 'remove-reward') {
        wizardState.extraRewards.splice(Number(btn.dataset.idx), 1);
        renderModal();
      } else if (action === 'submit') {
        const receipt = applyCompletionRules();
        if (receipt) {
          wizardState.step = 'receipt';
          wizardState.receipt = receipt;
          renderModal();
          if (typeof showToast === 'function') {
            showToast(`Completed Scenario ${receipt.number}: ${receipt.title}`);
          }
        }
      } else if (action === 'set-imbuement') {
        wizardState.imbuementTier = Math.max(0, Math.min(2, Number(btn.dataset.tier) || 0));
        renderModal();
      } else if (action === 'select-branch') {
        const bCode = btn.dataset.branchCode;
        if (bCode) {
          applyDbBranchToState(wizardState, bCode);
          renderModal();
        }
      } else if (action === 'go-flowchart') {
        closeModal();
        state.activeTab = 'flowchart';
        if (typeof render === 'function') render();
      } else if (action === 'publish-gh') {
        closeModal();
        const ghBtn = document.getElementById('publish-gh-btn');
        if (ghBtn) ghBtn.click();
      }
    });

    modal.addEventListener('change', (e) => {
      if (!wizardState) return;
      const target = e.target;

      if (target.id === 'cs-scenario-select') {
        wizardState = buildInitialWizardState(Number(target.value));
        renderModal();
        return;
      }
      if (target.id === 'cs-use-alt') {
        wizardState.useAlternate = target.checked;
        const sc = CAMPAIGN_SCENARIOS.find((x) => x && x.entryType !== 'character' && Number(x.number) === Number(wizardState.scenarioNumber));
        const src = wizardState.useAlternate && sc && sc.alternateConclusion ? sc.alternateConclusion : (sc && sc.conclusion ? sc.conclusion : null);
        wizardState.conclusionSection = src && src.section ? String(src.section) : '';
        wizardState.conclusionText = src && Array.isArray(src.events) ? src.events.join('\n') : '';
        renderModal();
        return;
      }
      if (target.dataset.csExistRew !== undefined) {
        const idx = Number(target.dataset.csExistRew);
        if (wizardState.existingRewards[idx]) wizardState.existingRewards[idx].checked = target.checked;
        return;
      }
      if (target.dataset.csUnlockIdx !== undefined) {
        const idx = Number(target.dataset.csUnlockIdx);
        const field = target.dataset.csField;
        if (wizardState.unlocks[idx] && field) {
          wizardState.unlocks[idx][field] = target.type === 'checkbox' ? target.checked : target.value;
          updatePreviewTextOnly();
        }
        return;
      }
      if (target.dataset.csAchIdx !== undefined) {
        const idx = Number(target.dataset.csAchIdx);
        const field = target.dataset.csField;
        if (wizardState.achievements[idx] && field) {
          wizardState.achievements[idx][field] = target.type === 'checkbox' ? target.checked : target.value;
          updatePreviewTextOnly();
        }
        return;
      }
      if (target.dataset.csExtrarewIdx !== undefined) {
        const idx = Number(target.dataset.csExtrarewIdx);
        const field = target.dataset.csField;
        if (wizardState.extraRewards[idx] && field) {
          wizardState.extraRewards[idx][field] = target.value;
        }
      }
    });

    modal.addEventListener('input', (e) => {
      if (!wizardState) return;
      const target = e.target;
      if (target.id === 'cs-conc-section') {
        wizardState.conclusionSection = target.value;
      } else if (target.id === 'cs-conc-events') {
        wizardState.conclusionText = target.value;
      } else if (target.dataset.csUnlockIdx !== undefined) {
        const idx = Number(target.dataset.csUnlockIdx);
        const field = target.dataset.csField;
        if (wizardState.unlocks[idx] && field && target.type !== 'checkbox') {
          wizardState.unlocks[idx][field] = target.value;
          updatePreviewTextOnly();
        }
      } else if (target.dataset.csAchIdx !== undefined) {
        const idx = Number(target.dataset.csAchIdx);
        const field = target.dataset.csField;
        if (wizardState.achievements[idx] && field && target.type !== 'checkbox') {
          wizardState.achievements[idx][field] = target.value;
          updatePreviewTextOnly();
        }
      } else if (target.dataset.csTreasIdx !== undefined) {
        const idx = Number(target.dataset.csTreasIdx);
        const field = target.dataset.csField;
        if (wizardState.treasures[idx] && field) {
          wizardState.treasures[idx][field] = target.value;
          updatePreviewTextOnly();
        }
      } else if (target.dataset.csExtrarewIdx !== undefined) {
        const idx = Number(target.dataset.csExtrarewIdx);
        const field = target.dataset.csField;
        if (wizardState.extraRewards[idx] && field) {
          wizardState.extraRewards[idx][field] = target.value;
        }
      }
    });
  }

  function openCompleteScenarioModal(scenarioNumber = null, branchCode = null) {
    if (window.ExLazyLoader && (!window.ExLazyLoader.isPackLoaded('scenarios') || !window.ExLazyLoader.isPackLoaded('sections'))) {
      window.ExLazyLoader.loadPacks(['scenarios', 'sections']).then(() => openCompleteScenarioModal(scenarioNumber, branchCode));
      return;
    }
    bindModalEvents();
    wizardState = buildInitialWizardState(scenarioNumber, branchCode);
    renderModal();
    const modal = ensureModalElement();
    modal.classList.remove('hidden');
  }

  window.openCompleteScenarioModal = openCompleteScenarioModal;
  window.ExCineribusRulesEngine = {
    openModal: openCompleteScenarioModal,
    closeModal,
    getUnlockedScenariosList,
    getCurrentFactionTotals
  };

  document.addEventListener('DOMContentLoaded', () => {
    const openBtn = document.getElementById('complete-scenario-open-btn');
    if (openBtn) {
      openBtn.addEventListener('click', () => openCompleteScenarioModal(null));
    }
  });
})();
