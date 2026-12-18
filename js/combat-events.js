/* Ex Cineribus — Combat Tab Event Controllers, Turn Flow, Numpad, Standee Picker & Summons (extracted in v81) */
function initCombatEvents() {
    const combatEl = document.getElementById('view-combat');
    if (combatEl) {
      let combatAddKind = 'monster';
      const addModal = document.getElementById('combat-add-modal');
      const presetSel = document.getElementById('combat-monster-preset');
      const summonSel = document.getElementById('combat-summon-preset');
      const openAddCombatModal = (kind) => {
        combatAddKind = kind;
        document.getElementById('combat-add-modal-title').textContent = kind === 'ally' ? 'Add Ally / Summon' : 'Add Monster Group';
        document.getElementById('combat-xhaven-monster-picker').classList.toggle('hidden', kind === 'ally');
        const summonPicker = document.getElementById('combat-xhaven-summon-picker');
        if (summonPicker) summonPicker.classList.toggle('hidden', kind !== 'ally');
        if (presetSel && XHAVEN_GH2 && XHAVEN_GH2.monsters) {
          const names = Object.keys(XHAVEN_GH2.monsters).sort();
          presetSel.innerHTML = `<option value="">-- Custom --</option>` + names.map(n => `<option value="${escapeHtml(n)}">${escapeHtml(n)}</option>`).join('');
        }
        if (summonSel && XHAVEN_GH2 && XHAVEN_GH2.classes) {
          const opts = ['<option value="">-- Custom Ally / Summon --</option>'];
          Object.entries(XHAVEN_GH2.classes).sort((a, b) => a[0].localeCompare(b[0])).forEach(([clsName, clsObj]) => {
            const sums = (clsObj && clsObj.summons) || {};
            Object.entries(sums).forEach(([sumName, sumObj]) => {
              const hp = sumObj.health || 4;
              const lv = sumObj.level || 1;
              opts.push(`<option value="${escapeHtml(clsName + '||' + sumName)}">${escapeHtml(clsName)} — ${escapeHtml(sumName)} (Lv ${lv}, ${hp} HP)</option>`);
            });
          });
          summonSel.innerHTML = opts.join('');
        }
        document.getElementById('combat-custom-name').value = '';
        addModal.classList.remove('hidden');
      };
      if (summonSel) {
        summonSel.addEventListener('change', () => {
          const val = summonSel.value;
          if (!val || !val.includes('||')) return;
          const [clsName, sumName] = val.split('||');
          const sumObj = XHAVEN_GH2.classes?.[clsName]?.summons?.[sumName];
          if (!sumObj) return;
          document.getElementById('combat-custom-name').value = sumName;
          const hp = Number(sumObj.health) || 4;
          document.getElementById('combat-custom-hp').value = hp;
          document.getElementById('combat-custom-elite-hp').value = hp;
          document.getElementById('combat-custom-shield').value = Number(sumObj.shields || sumObj.shield || 0);
          document.getElementById('combat-custom-retaliate').value = Number(sumObj.retaliate || 0);
        });
      }
      if (presetSel) {
        presetSel.addEventListener('change', () => {
          const m = XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[presetSel.value];
          if (!m) return;
          document.getElementById('combat-custom-name').value = m.display || presetSel.value;
          const stats = getMonsterLevelStats(m, Number(combatState.level ?? 2), combatState.playerCount);
          if (stats) {
            document.getElementById('combat-custom-hp').value = stats.normal.health;
            document.getElementById('combat-custom-elite-hp').value = stats.elite.health;
            document.getElementById('combat-custom-shield').value = stats.normal.shield || 0;
            document.getElementById('combat-custom-retaliate').value = stats.normal.retaliate || 0;
          }
        });
      }
      document.getElementById('combat-add-monster-btn').addEventListener('click', () => openAddCombatModal('monster'));
      document.getElementById('combat-add-ally-btn').addEventListener('click', () => openAddCombatModal('ally'));
      document.getElementById('combat-add-close').addEventListener('click', () => addModal.classList.add('hidden'));
      document.getElementById('combat-add-cancel').addEventListener('click', () => addModal.classList.add('hidden'));
      document.getElementById('combat-add-confirm').addEventListener('click', () => {
        const presetKey = presetSel ? presetSel.value : '';
        const name = document.getElementById('combat-custom-name').value.trim();
        if (!name) { showToast('Enter a name first.', true); return; }
        pushCombatUndo();
        const mDef = (presetKey && XHAVEN_GH2.monsters) ? XHAVEN_GH2.monsters[presetKey] : null;
        const deckName = mDef ? mDef.deck : null;
        const rawDeck = (deckName && XHAVEN_GH2.decks) ? XHAVEN_GH2.decks[deckName] : null;
        const nHp = Math.max(1, Number(document.getElementById('combat-custom-hp').value) || 6);
        const eHp = Math.max(1, Number(document.getElementById('combat-custom-elite-hp').value) || 10);
        const sh = Math.max(0, Number(document.getElementById('combat-custom-shield').value) || 0);
        const ret = Math.max(0, Number(document.getElementById('combat-custom-retaliate').value) || 0);
        const newActorId = `${combatAddKind}-${Date.now()}`;
        const mDefAdd = presetKey && XHAVEN_GH2.monsters ? XHAVEN_GH2.monsters[presetKey] : null;
        const addStats = mDefAdd ? getMonsterLevelStats(mDefAdd, Number(combatState.level ?? 2), combatState.playerCount) : null;
        const isAddedBoss = Boolean(addStats && addStats.isBoss);
        combatState.actors.push({
          id: newActorId,
          kind: combatAddKind,
          monsterKey: presetKey || undefined,
          name,
          sub: combatAddKind === 'ally' ? 'Ally / Summon' : (isAddedBoss ? `Boss • Lv ${combatState.level ?? 2}` : `Lv ${combatState.level ?? 2}`),
          isBoss: isAddedBoss,
          flying: Boolean(addStats && addStats.flying),
          initiative: 50,
          done: false,
          normalStats: addStats ? addStats.normal : null,
          eliteStats: addStats ? addStats.elite : null,
          normalMaxHp: nHp,
          eliteMaxHp: eHp,
          baseShield: sh,
          baseRetaliate: ret,
          abilityDeck: Array.isArray(rawDeck) ? shuffleArr(rawDeck) : null,
          abilityDiscard: [],
          standees: (combatAddKind === 'ally' || isAddedBoss)
            ? [{ num: 1, elite: false, hp: nHp, maxHp: nHp, shield: sh, retaliate: ret, plague: 0, conditions: [], conditionsAddedThisTurn: [] }]
            : []
        });
        saveCombatState();
        renderCombat();
        addModal.classList.add('hidden');
        if (combatAddKind === 'monster' && !isAddedBoss && typeof window.__openStandeePicker === 'function') {
          window.__openStandeePicker(newActorId, false);
        }
      });

      document.getElementById('combat-start-scenario-btn').addEventListener('click', () => {
        const scNum = document.getElementById('combat-scenario-select').value;
        startScenarioInCombat(scNum);
      });
      const imbueCbEl = document.getElementById('combat-imbue-checkbox');
      const imbueAdvCbEl = document.getElementById('combat-imbue-adv-checkbox');
      if (imbueCbEl) {
        imbueCbEl.addEventListener('change', (e) => {
          setMonsterImbuement(e.target.checked ? 1 : 0);
        });
      }
      if (imbueAdvCbEl) {
        imbueAdvCbEl.addEventListener('change', (e) => {
          setMonsterImbuement(e.target.checked ? 2 : 1);
        });
      }
      const completeScBtnEl = document.getElementById('combat-complete-scenario-btn');
      if (completeScBtnEl) {
        completeScBtnEl.addEventListener('click', () => {
          const rawVal = String(document.getElementById('combat-scenario-select')?.value ?? combatState.scenarioNumber ?? '');
          const isNumSc = /^\d+$/.test(rawVal);
          const scNum = isNumSc ? Number(rawVal) : NaN;
          if (!isNumSc || Number.isNaN(scNum)) {
            showToast('Select a numbered scenario first to mark it Complete');
            return;
          }
          let sc = CAMPAIGN_SCENARIOS.find(x => x.entryType !== 'character' && Number(x.number) === scNum);
          if (!sc) {
            const title = (XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[String(scNum)]) || `Scenario ${scNum}`;
            sc = {
              id: `sc-${scNum}`,
              number: scNum,
              title,
              category: scNum <= 52 ? 'Main Quest' : 'Side Quest',
              status: 'unlocked',
              unlockedBy: 'Completed via Combat Tab',
              summary: [],
              locations: [],
              figures: [],
              rewards: []
            };
            CAMPAIGN_SCENARIOS.push(sc);
            if (Array.isArray(state.addedEntries) && !state.addedEntries.some(e => String(e.id) === String(sc.id))) {
              state.addedEntries.push(sc);
            }
          }
          if (isScenarioComplete(sc)) {
            showToast(`Scenario #${scNum}: ${sc.title} is already Complete`);
            return;
          }
          if (typeof window.openCompleteScenarioModal === 'function') {
            window.openCompleteScenarioModal(scNum);
            return;
          }
          state.completedNumbers.add(scNum);
          if (!Array.isArray(state.completedOrder)) state.completedOrder = [];
          if (!state.completedOrder.includes(scNum)) state.completedOrder.push(scNum);
          if (sc) {
            sc.status = 'complete';
            if (typeof moveScenarioToCompletedEnd === 'function') moveScenarioToCompletedEnd(sc);
          }
          saveUiState();
          render();
          showToast(`Scenario #${scNum}: ${sc.title} flagged Unlocked & Complete — Timeline & tracker updated`);
        });
      }
      document.getElementById('combat-scenario-select').addEventListener('change', (e) => {
        const scNum = e.target.value;
        startScenarioInCombat(scNum);
      });
      document.getElementById('combat-players-select').addEventListener('change', (e) => {
        pushCombatUndo();
        combatState.playerCount = Number(e.target.value) || 4;
        combatState.manualPlayerOverride = true;
        rescaleCombatMonstersToLevel(combatState.level ?? getPartyLevelSummary().recLevel);
        saveCombatState();
        renderCombat();
      });
      document.getElementById('combat-level-select').addEventListener('change', (e) => {
        pushCombatUndo();
        combatState.manualLevelOverride = true;
        rescaleCombatMonstersToLevel(Number(e.target.value));
        saveCombatState();
        renderCombat();
        showToast(`Scenario Level set to Lv ${combatState.level} — monster stats & rewards updated`);
      });
      function applyUndoSteps(steps = 1) {
        let count = 0;
        for (let k = 0; k < steps; k++) {
          if (!combatUndoStack.length) break;
          const entry = combatUndoStack.pop();
          const rawState = typeof entry === 'string' ? entry : entry.state;
          const lbl = typeof entry === 'string' ? 'Undo' : (entry.label || 'Action');
          combatRedoStack.push({ state: JSON.stringify(combatState), label: lbl, ts: Date.now() });
          if (combatRedoStack.length > 25) combatRedoStack.shift();
          combatState = JSON.parse(rawState);
          count++;
        }
        if (count > 0) {
          saveCombatState();
          renderCombat();
        }
      }
      function applyRedoStep() {
        if (!combatRedoStack.length) { showToast('Nothing to redo'); return; }
        const entry = combatRedoStack.pop();
        combatUndoStack.push({ state: JSON.stringify(combatState), label: entry.label || 'Redo', ts: Date.now() });
        combatState = JSON.parse(entry.state);
        saveCombatState();
        renderCombat();
      }
      document.getElementById('combat-undo-btn').addEventListener('click', () => {
        if (!combatUndoStack.length) { showToast('Nothing to undo'); return; }
        applyUndoSteps(1);
      });
      const redoBtnEl = document.getElementById('combat-redo-btn');
      if (redoBtnEl) redoBtnEl.addEventListener('click', applyRedoStep);
      const logBtnEl = document.getElementById('combat-log-btn');
      if (logBtnEl) {
        logBtnEl.addEventListener('click', () => {
          if (window.CombatDecksLog) {
            window.CombatDecksLog.openActionLogModal({
              undoStack: combatUndoStack,
              redoStack: combatRedoStack,
              onRollback: (steps) => { applyUndoSteps(steps); showToast(`Rolled back ${steps} action(s)`); },
              onRedo: applyRedoStep,
              escapeHtml
            });
          }
        });
      }
      function drawMonsterAbilityCard(a) {
        if (!a || a.kind !== 'monster') return;
        if (!Array.isArray(a.abilityDeck) || a.abilityDeck.length === 0) {
          if (Array.isArray(a.abilityDiscard) && a.abilityDiscard.length > 0) {
            a.abilityDeck = shuffleArr(a.abilityDiscard);
            a.abilityDiscard = [];
          } else {
            const mDef = XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[a.monsterKey];
            const deckName = (mDef && mDef.deck) || a.monsterKey;
            const rawDeck = XHAVEN_GH2.decks && XHAVEN_GH2.decks[deckName];
            if (Array.isArray(rawDeck) && rawDeck.length) {
              a.abilityDeck = shuffleArr(rawDeck);
              a.abilityDiscard = [];
            }
          }
        }
        if (Array.isArray(a.abilityDeck) && a.abilityDeck.length) {
          const card = a.abilityDeck.pop();
          a.abilityDiscard = a.abilityDiscard || [];
          a.abilityDiscard.push(card);
          const title = card[0] || '';
          const shuffleFlag = Boolean(card[2]);
          const init = Number(card[3] || 50);
          a.initiative = init;
          a.drawnCardData = { nr: card[1] || '', title, shuffle: shuffleFlag, init, lines: card.slice(4), baseStats: a.normalStats || { move: 2, attack: 2 } };
          a.drawnCard = `${init} · ${title}`;
          if (shuffleFlag) a.needsAbilityShuffle = true;
          if (window.CombatUX) window.CombatUX.markActorFlipped(a.id);
        } else {
          const init = Math.floor(Math.random() * 90) + 5;
          a.initiative = init;
          a.drawnCard = `Init ${init}`;
        }
      }

      function drawMonsterAbilityCards() {
        if (window.CombatUX && window.CombatUX.isLockedOut('round-transition', 320)) return;
        combatState.manualOrder = false;
        pushCombatUndo(`R${combatState.round} · Drew Monster Cards`);
        combatState.actors.forEach(a => {
          if (a.kind === 'monster' && !isMonsterInactive(a)) drawMonsterAbilityCard(a);
        });
        // X-Haven: activate first alive actor in initiative order
        const ordered = combatState.actors.slice().sort((a, b) => (Number(a.initiative) || 99) - (Number(b.initiative) || 99));
        let activated = false;
        ordered.forEach(a => {
          a.done = false;
          if (!activated && (a.standees || []).some(st => st.hp > 0)) {
            a.turnState = 'current';
            activated = true;
          } else {
            a.turnState = 'notDone';
          }
        });
        saveCombatState();
        renderCombat();
      }
      document.getElementById('combat-draw-btn').addEventListener('click', drawMonsterAbilityCards);
      function expireFigureConditions(fig) {
        const addedNow = new Set(fig.conditionsAddedThisTurn || []);
        fig.conditions = (fig.conditions || []).filter(c => !ROUND_END_CONDITIONS.has(c) || addedNow.has(c));
        fig.conditionsAddedThisTurn = [];
      }

      function expireActorConditions(actor) {
        (actor.standees || []).forEach(expireFigureConditions);
        (actor.summons || []).forEach(expireFigureConditions);
      }

      function advanceCombatTurn(targetActorId) {
        pushCombatUndo();
        const ordered = combatState.actors.slice().sort((a, b) => (Number(a.initiative) || 99) - (Number(b.initiative) || 99));
        let idx = targetActorId ? ordered.findIndex(a => a.id === targetActorId) : ordered.findIndex(a => a.turnState === 'current');
        if (idx < 0) idx = ordered.findIndex(a => !a.done && a.turnState !== 'done' && (a.standees || []).some(st => st.hp > 0));
        if (idx < 0) { showToast('All actors have completed their turns — click Next Round'); return; }

        const clicked = ordered[idx];
        // X-Haven setTurnDone: if clicked is current -> mark done & advance; else mark all before done and clicked current
        if (!targetActorId || clicked.turnState === 'current') {
          for (let i = 0; i <= idx; i++) {
            if (ordered[i].turnState !== 'done') {
              ordered[i].turnState = 'done';
              ordered[i].done = true;
              expireActorConditions(ordered[i]);
            }
          }
          let nextIdx = idx + 1;
          while (nextIdx < ordered.length && !(ordered[nextIdx].standees || []).some(st => st.hp > 0)) nextIdx++;
          if (nextIdx < ordered.length) {
            ordered[nextIdx].turnState = 'current';
            ordered[nextIdx].done = false;
          }
          for (let i = nextIdx + 1; i < ordered.length; i++) {
            ordered[i].turnState = 'notDone';
            ordered[i].done = false;
          }
        } else {
          for (let i = 0; i < idx; i++) {
            if (ordered[i].turnState !== 'done') {
              ordered[i].turnState = 'done';
              ordered[i].done = true;
              expireActorConditions(ordered[i]);
            }
          }
          clicked.turnState = 'current';
          clicked.done = false;
          for (let i = idx + 1; i < ordered.length; i++) {
            ordered[i].turnState = 'notDone';
            ordered[i].done = false;
          }
        }
        saveCombatState();
        renderCombat();
        if (window.CombatUX) window.CombatUX.scrollToActiveActor();
      }

      const nextTurnBtnEl = document.getElementById('combat-next-turn-btn');
      if (nextTurnBtnEl) nextTurnBtnEl.addEventListener('click', () => advanceCombatTurn(null));

      // Initiative Soft Numpad Modal (Single & Sequential Round Prompt)
      const numpadModal = document.getElementById('combat-numpad-modal');
      const numpadDisplay = document.getElementById('combat-numpad-display');
      const numpadTitle = document.getElementById('combat-numpad-title');
      const numpadSub = document.getElementById('combat-numpad-sub');
      const numpadSkipBtn = document.getElementById('combat-numpad-skip');
      let numpadActorId = null;
      let numpadBuffer = '';
      let initPromptQueue = [];
      let initPromptIdx = 0;

      function openNumpadForActor(actorId, keepQueue = false) {
        const a = combatState.actors.find(x => x.id === actorId);
        if (!a || !numpadModal) return;
        if (!keepQueue) {
          initPromptQueue = [];
          initPromptIdx = 0;
        }
        numpadActorId = actorId;
        numpadBuffer = '';
        const inQueue = initPromptQueue.length > 0;
        if (numpadTitle) {
          numpadTitle.textContent = inQueue
            ? `Round ${combatState.round} · ${a.name} (${initPromptIdx + 1}/${initPromptQueue.length})`
            : `Initiative · ${a.name}`;
        }
        if (numpadSub) {
          numpadSub.textContent = inQueue
            ? 'Set character initiative (2 digits auto-advances)'
            : 'Tap 2 digits (auto-applies)';
        }
        if (numpadSkipBtn) numpadSkipBtn.classList.toggle('hidden', !inQueue);
        if (numpadDisplay) numpadDisplay.textContent = inQueue ? '--' : String(a.initiative || 99).padStart(2, '0');
        numpadModal.classList.remove('hidden');
      }

      function openRoundInitPrompt() {
        const aliveChars = combatState.actors.filter(a => a.kind === 'character' && (a.standees || []).some(st => st.hp > 0));
        if (!aliveChars.length) return;
        initPromptQueue = aliveChars.map(a => a.id);
        initPromptIdx = 0;
        openNumpadForActor(initPromptQueue[0], true);
      }
      window.__openRoundInitPrompt = openRoundInitPrompt;

      function advanceInitQueueOrClose() {
        if (initPromptQueue.length > 0 && initPromptIdx + 1 < initPromptQueue.length) {
          initPromptIdx += 1;
          openNumpadForActor(initPromptQueue[initPromptIdx], true);
        } else {
          const wasQueue = initPromptQueue.length > 0;
          initPromptQueue = [];
          initPromptIdx = 0;
          if (numpadModal) numpadModal.classList.add('hidden');
          if (wasQueue) showToast(`Round ${combatState.round} initiatives set — click Draw Cards`);
        }
      }

      function applyNumpadValue(val) {
        const a = combatState.actors.find(x => x.id === numpadActorId);
        if (a) {
          pushCombatUndo();
          a.initiative = Math.max(1, Math.min(99, Number(val) || 99));
          saveCombatState();
          renderCombat();
        }
        advanceInitQueueOrClose();
      }

      if (numpadModal) {
        const closeNumpad = () => {
          initPromptQueue = [];
          initPromptIdx = 0;
          numpadModal.classList.add('hidden');
        };
        document.getElementById('combat-numpad-close').addEventListener('click', closeNumpad);
        numpadModal.addEventListener('click', (ev) => { if (ev.target === numpadModal) closeNumpad(); });
        numpadModal.querySelectorAll('[data-numpad-digit]').forEach(b => {
          b.addEventListener('click', () => {
            numpadBuffer += b.dataset.numpadDigit;
            if (numpadDisplay) numpadDisplay.textContent = numpadBuffer.padEnd(2, '_');
            if (numpadBuffer.length >= 2) {
              applyNumpadValue(numpadBuffer);
            }
          });
        });
        document.getElementById('combat-numpad-clear').addEventListener('click', () => {
          numpadBuffer = '';
          if (numpadDisplay) numpadDisplay.textContent = '--';
        });
        document.getElementById('combat-numpad-done').addEventListener('click', () => {
          applyNumpadValue(numpadBuffer || 99);
        });
        document.getElementById('combat-numpad-rest').addEventListener('click', () => {
          applyNumpadValue(99);
        });
        if (numpadSkipBtn) {
          numpadSkipBtn.addEventListener('click', () => advanceInitQueueOrClose());
        }
      }

      // Standee Number Grid Modal (1-10) — Manual & X-Haven Guided Room Queue
      const standeeModal = document.getElementById('combat-standee-modal');
      const standeeGrid = document.getElementById('combat-standee-grid');
      const standeeTitle = document.getElementById('combat-standee-title');
      const standeeSub = document.getElementById('combat-standee-sub');
      const standeeNormBtn = document.getElementById('combat-standee-mode-normal');
      const standeeEliteBtn = document.getElementById('combat-standee-mode-elite');
      const standeeAutoBtn = document.getElementById('combat-standee-autofill');
      const standeeDoneBtn = document.getElementById('combat-standee-done');
      let standeeActorId = null;
      let standeeEliteMode = false;
      let standeeQueue = [];
      let standeeQueueIdx = 0;
      let standeeQueueOnComplete = null;

      function addStandeeToActor(a, num, isElite) {
        const hp = isElite ? (a.eliteMaxHp || 10) : (a.normalMaxHp || 6);
        const sh = isElite && a.eliteStats ? (a.eliteStats.shield || 0) : (a.baseShield || 0);
        const ret = isElite && a.eliteStats ? (a.eliteStats.retaliate || 0) : (a.baseRetaliate || 0);
        a.standees.push({ num, elite: isElite, hp, maxHp: hp, shield: sh, retaliate: ret, plague: 0, conditions: [], conditionsAddedThisTurn: [] });
        a.standees.sort((x, y) => (x.elite === y.elite ? x.num - y.num : (x.elite ? -1 : 1)));
      }

      function finishStandeeModal() {
        const cb = standeeQueueOnComplete;
        standeeQueue = [];
        standeeQueueIdx = 0;
        standeeQueueOnComplete = null;
        if (standeeModal) standeeModal.classList.add('hidden');
        if (typeof cb === 'function') cb();
      }

      function advanceStandeeQueue() {
        if (standeeQueue.length > 0 && standeeQueueIdx + 1 < standeeQueue.length) {
          standeeQueueIdx += 1;
          const item = standeeQueue[standeeQueueIdx];
          standeeActorId = item.actorId;
          standeeEliteMode = item.needElite > item.addedElite;
          renderStandeeGrid();
        } else {
          finishStandeeModal();
        }
      }

      function openStandeePicker(actorId, eliteFirst = false) {
        standeeQueue = [];
        standeeQueueIdx = 0;
        standeeQueueOnComplete = null;
        standeeActorId = actorId;
        standeeEliteMode = Boolean(eliteFirst);
        renderStandeeGrid();
        if (standeeModal) standeeModal.classList.remove('hidden');
      }
      window.__openStandeePicker = openStandeePicker;

      function openStandeeQueue(queue, onComplete) {
        if (!Array.isArray(queue) || !queue.length) {
          if (typeof onComplete === 'function') onComplete();
          return;
        }
        standeeQueue = queue.map(item => ({
          ...item,
          roomName: item.roomName || 'Spawn',
          needElite: Number(item.needElite || 0),
          needNormal: Number(item.needNormal || 0),
          addedElite: Number(item.addedElite || 0),
          addedNormal: Number(item.addedNormal || 0)
        }));
        standeeQueueIdx = 0;
        standeeQueueOnComplete = onComplete || null;
        const first = standeeQueue[0];
        standeeActorId = first.actorId;
        standeeEliteMode = first.needElite > first.addedElite;
        renderStandeeGrid();
        if (standeeModal) standeeModal.classList.remove('hidden');
      }
      window.__openStandeeQueue = openStandeeQueue;

      function renderStandeeGrid() {
        const a = combatState.actors.find(x => x.id === standeeActorId);
        if (!a || !standeeGrid) return;
        const qItem = standeeQueue.length ? standeeQueue[standeeQueueIdx] : null;
        if (standeeTitle) {
          standeeTitle.textContent = qItem
            ? `${qItem.roomName} (${standeeQueueIdx + 1}/${standeeQueue.length}) · ${a.name}`
            : `Standees · ${a.name}`;
        }
        if (standeeSub) {
          if (qItem) {
            const remE = Math.max(0, qItem.needElite - qItem.addedElite);
            const remN = Math.max(0, qItem.needNormal - qItem.addedNormal);
            const parts = [];
            if (remE > 0) parts.push(`${remE} Elite`);
            if (remN > 0) parts.push(`${remN} Normal`);
            standeeSub.textContent = parts.length ? `Pick ${parts.join(' & ')} standee number(s)` : 'All standees placed!';
          } else {
            standeeSub.textContent = 'Tap standee numbers (1–10) to add or remove';
          }
        }
        if (standeeAutoBtn) standeeAutoBtn.classList.toggle('hidden', !qItem);
        if (standeeDoneBtn) standeeDoneBtn.textContent = (qItem && standeeQueueIdx + 1 < standeeQueue.length) ? 'Next →' : 'Done';
        if (standeeNormBtn && standeeEliteBtn) {
          standeeNormBtn.className = !standeeEliteMode
            ? 'flex-1 py-1.5 rounded-lg border border-stone-300 bg-stone-200 text-stone-950 text-xs font-bold'
            : 'flex-1 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 text-xs font-semibold';
          standeeEliteBtn.className = standeeEliteMode
            ? 'flex-1 py-1.5 rounded-lg border border-amber-300 bg-amber-500 text-stone-950 text-xs font-bold'
            : 'flex-1 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-amber-200 text-xs font-semibold';
        }
        const existingMap = new Map((a.standees || []).map(st => [st.num, st]));
        standeeGrid.innerHTML = Array.from({ length: 10 }, (_, i) => i + 1).map(n => {
          const ex = existingMap.get(n);
          const cls = ex
            ? (ex.elite ? 'bg-amber-500 text-stone-950 border-amber-300 ring-2 ring-amber-400/50' : 'bg-stone-200 text-stone-950 border-white ring-2 ring-white/40')
            : 'bg-[#211216] hover:bg-[#3f2027] text-stone-200 border-[#3f2027]';
          return `<button type="button" data-standee-pick="${n}" class="py-2.5 rounded-xl border text-sm font-bold transition-all ${cls}">${n}</button>`;
        }).join('');
      }

      if (standeeModal) {
        document.getElementById('combat-standee-close').addEventListener('click', finishStandeeModal);
        standeeModal.addEventListener('click', (ev) => { if (ev.target === standeeModal) finishStandeeModal(); });
        standeeNormBtn.addEventListener('click', () => { standeeEliteMode = false; renderStandeeGrid(); });
        standeeEliteBtn.addEventListener('click', () => { standeeEliteMode = true; renderStandeeGrid(); });
        const standeeQuickBtn = document.getElementById('combat-standee-quick-add');
        if (standeeQuickBtn) {
          standeeQuickBtn.addEventListener('click', () => {
            const a = combatState.actors.find(x => x.id === standeeActorId);
            if (!a) return;
            const qItem = standeeQueue.length ? standeeQueue[standeeQueueIdx] : null;
            pushCombatUndo();
            const used = new Set((a.standees || []).map(st => st.num));
            let nextNum = 1;
            while (used.has(nextNum)) nextNum++;
            addStandeeToActor(a, nextNum, standeeEliteMode);
            if (qItem) {
              if (standeeEliteMode) qItem.addedElite += 1;
              else qItem.addedNormal += 1;
              if (standeeEliteMode && qItem.addedElite >= qItem.needElite && qItem.addedNormal < qItem.needNormal) {
                standeeEliteMode = false;
              }
              if (qItem.addedElite >= qItem.needElite && qItem.addedNormal >= qItem.needNormal) {
                saveCombatState();
                renderCombat();
                advanceStandeeQueue();
                return;
              }
            }
            saveCombatState();
            renderCombat();
            renderStandeeGrid();
          });
        }
        if (standeeDoneBtn) standeeDoneBtn.addEventListener('click', advanceStandeeQueue);
        if (standeeAutoBtn) {
          standeeAutoBtn.addEventListener('click', () => {
            pushCombatUndo();
            for (let qi = standeeQueueIdx; qi < standeeQueue.length; qi++) {
              const item = standeeQueue[qi];
              const act = combatState.actors.find(x => x.id === item.actorId);
              if (!act) continue;
              const fillType = (count, isEl) => {
                for (let k = 0; k < count; k++) {
                  const used = new Set((act.standees || []).map(st => st.num));
                  let nxt = 1;
                  while (used.has(nxt)) nxt++;
                  addStandeeToActor(act, nxt, isEl);
                }
              };
              fillType(Math.max(0, item.needElite - item.addedElite), true);
              fillType(Math.max(0, item.needNormal - item.addedNormal), false);
            }
            saveCombatState();
            renderCombat();
            finishStandeeModal();
          });
        }
        standeeGrid.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-standee-pick]');
          if (!b) return;
          const num = Number(b.dataset.standeePick);
          const a = combatState.actors.find(x => x.id === standeeActorId);
          if (!a) return;
          const qItem = standeeQueue.length ? standeeQueue[standeeQueueIdx] : null;
          pushCombatUndo();
          const idx = (a.standees || []).findIndex(st => st.num === num);
          if (idx >= 0) {
            const removed = a.standees[idx];
            a.standees.splice(idx, 1);
            if (qItem) {
              if (removed.elite && qItem.addedElite > 0) qItem.addedElite -= 1;
              if (!removed.elite && qItem.addedNormal > 0) qItem.addedNormal -= 1;
            }
          } else {
            addStandeeToActor(a, num, standeeEliteMode);
            if (qItem) {
              if (standeeEliteMode) qItem.addedElite += 1;
              else qItem.addedNormal += 1;
              if (standeeEliteMode && qItem.addedElite >= qItem.needElite && qItem.addedNormal < qItem.needNormal) {
                standeeEliteMode = false;
              }
              if (qItem.addedElite >= qItem.needElite && qItem.addedNormal >= qItem.needNormal) {
                saveCombatState();
                renderCombat();
                advanceStandeeQueue();
                return;
              }
            }
          }
          saveCombatState();
          renderCombat();
          renderStandeeGrid();
        });
      }

      // X-Haven Add Summon Modal Logic
      const summonModal = document.getElementById('combat-summon-modal');
      const summonTitle = document.getElementById('combat-summon-title');
      const summonColorsEl = document.getElementById('combat-summon-colors');
      const summonNrsEl = document.getElementById('combat-summon-nrs');
      const summonListEl = document.getElementById('combat-summon-list');
      const summonShowAllCb = document.getElementById('combat-summon-show-all');
      const SUMMON_COLORS = ['blue', 'green', 'yellow', 'orange', 'white', 'purple', 'pink', 'red'];
      let summonOwnerId = null;
      let chosenSummonColor = 'blue';
      let chosenSummonNr = 1;

      function getActorClassName(actor) {
        if (!actor) return '';
        const m = (PARTY_MEMBERS.current || []).concat(PARTY_MEMBERS.previous || []).find(x => (`party-${x.id}` === actor.id) || (x.name === actor.name));
        if (m && m.charClass) return m.charClass;
        return String(actor.sub || '').replace(/^Lv\s*\d+\s*•\s*/i, '').trim();
      }

      function renderSummonModal() {
        const owner = combatState.actors.find(x => x.id === summonOwnerId);
        if (!owner || !summonModal) return;
        const clsName = getActorClassName(owner);
        const charLvl = Number(owner.level || 3);
        const showAll = Boolean(summonShowAllCb && summonShowAllCb.checked);
        if (summonTitle) summonTitle.textContent = `Add Summon · ${owner.name} (${clsName || 'Character'} Lv ${charLvl})`;

        summonColorsEl.innerHTML = SUMMON_COLORS.map(col => `
          <button type="button" data-summon-color="${col}" class="p-1 rounded-lg border transition-all flex items-center justify-center ${chosenSummonColor === col ? 'border-amber-300 bg-amber-500/25 ring-2 ring-amber-400/70 scale-105' : 'border-[#3f2027] bg-[#211216] opacity-75 hover:opacity-100'}">
            <img src="${getSummonImageUrl(col)}" alt="${col}" class="w-6 h-6 object-contain" />
          </button>
        `).join('');

        summonNrsEl.innerHTML = Array.from({ length: 8 }, (_, i) => i + 1).map(n => `
          <button type="button" data-summon-nr="${n}" class="py-1.5 rounded-lg border text-xs font-bold transition-all ${chosenSummonNr === n ? 'border-amber-300 bg-amber-500 text-stone-950' : 'border-[#3f2027] bg-[#211216] text-stone-200 hover:bg-[#3f2027]'}">${n}</button>
        `).join('');

        const clsData = XHAVEN_GH2.classes && XHAVEN_GH2.classes[clsName];
        const clsSummonsObj = (clsData && clsData.summons) || {};
        const currentSummons = owner.summons || [];
        const entries = [];

        Object.entries(clsSummonsObj).forEach(([sName, sDef]) => {
          const sLvl = Number(sDef.level || 1);
          if (!showAll && sLvl > charLvl) return;
          const maxStandees = Number(sDef.standees || 1);
          const displayName = (sDef.startingSummon && typeof getStartingSummonDisplayName === 'function')
            ? getStartingSummonDisplayName(owner, sName)
            : sName;
          const outCount = currentSummons.filter(x => x.name === displayName || x.name === sName || (sDef.startingSummon && x.startingSummon)).length;
          if (outCount >= maxStandees) return;
          entries.push({
            name: displayName,
            level: sLvl,
            health: typeof resolveSummonMaxHp === 'function'
              ? resolveSummonMaxHp(sDef, charLvl, combatState.playerCount || 4, combatState.level ?? 2)
              : evalSpecialHealth(sDef.health ?? 2, combatState.playerCount || 4, combatState.level ?? 2),
            move: Number(sDef.move || 0),
            attack: Number(sDef.attack || 0),
            range: Number(sDef.range || 0),
            gfx: sDef.gfx || '',
            standees: maxStandees,
            startingSummon: Boolean(sDef.startingSummon),
            isItem: false
          });
        });

        GH2E_ITEM_SUMMONS.forEach(it => {
          entries.push({
            ...it,
            health: evalSpecialHealth(it.health ?? 2, combatState.playerCount || 4, combatState.level ?? 2)
          });
        });

        summonListEl.innerHTML = entries.map((sm, idx) => {
          const useGfx = sm.gfx || chosenSummonColor;
          const showNr = !sm.gfx || sm.standees >= 2;
          return `
            <button type="button" data-pick-summon-idx="${idx}" class="w-full px-2.5 py-2 rounded-lg border border-[#3f2027] bg-[#1a0e11] hover:border-amber-400/70 hover:bg-[#261419] flex items-center justify-between gap-2 text-left transition-colors">
              <div class="flex items-center gap-2.5 min-w-0">
                <div class="relative w-9 h-9 rounded-full border border-sky-400/60 bg-black/70 overflow-hidden flex items-center justify-center shrink-0">
                  <img src="${getSummonImageUrl(useGfx)}" alt="${escapeHtml(sm.name)}" class="w-full h-full object-cover" />
                  ${showNr ? `<span class="absolute inset-0 flex items-center justify-center text-xs font-extrabold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.98)]">${chosenSummonNr}</span>` : ''}
                </div>
                <div class="min-w-0">
                  <div class="text-xs font-bold text-stone-100 truncate">${escapeHtml(sm.name)}</div>
                  <div class="text-[10px] text-stone-400">${sm.isItem ? 'Item Summon' : `Class Lv ${sm.level}`} · HP ${sm.health} · Move ${sm.move} · Atk ${sm.attack}${sm.range > 0 ? ` · Rng ${sm.range}` : ''}</div>
                </div>
              </div>
              <span class="px-2 py-0.5 rounded bg-sky-950/80 border border-sky-500/45 text-[10px] font-semibold text-sky-200 shrink-0">Add</span>
            </button>
          `;
        }).join('');
        summonListEl._entries = entries;
      }

      function addSummonToOwner(owner, smDef) {
        pushCombatUndo();
        owner.summons = owner.summons || [];
        const useGfx = smDef.gfx || chosenSummonColor;
        const num = (!smDef.gfx || (smDef.standees || 1) >= 2) ? chosenSummonNr : 0;
        const hp = Math.max(1, Number(smDef.health) || 2);
        owner.summons.push({
          id: `sum-${Date.now()}-${Math.random().toString(36).slice(2,5)}`,
          name: smDef.name || 'Summon',
          gfx: useGfx,
          num,
          hp,
          maxHp: hp,
          move: Number(smDef.move || 0),
          attack: Number(smDef.attack || 0),
          range: Number(smDef.range || 0),
          shield: 0,
          conditions: [],
          conditionsAddedThisTurn: [],
          startingSummon: Boolean(smDef.startingSummon),
          roundSummoned: (smDef.startingSummon && (combatState.round || 1) <= 1) ? 0 : combatState.round
        });
        saveCombatState();
        renderCombat();
        showToast(`Summoned ${smDef.name} for ${owner.name}`);
      }

      if (summonModal) {
        document.getElementById('combat-summon-close').addEventListener('click', () => summonModal.classList.add('hidden'));
        summonModal.addEventListener('click', (ev) => { if (ev.target === summonModal) summonModal.classList.add('hidden'); });
        if (summonShowAllCb) summonShowAllCb.addEventListener('change', renderSummonModal);
        summonColorsEl.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-summon-color]');
          if (!b) return;
          chosenSummonColor = b.dataset.summonColor;
          renderSummonModal();
        });
        summonNrsEl.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-summon-nr]');
          if (!b) return;
          chosenSummonNr = Number(b.dataset.summonNr) || 1;
          renderSummonModal();
        });
        summonListEl.addEventListener('click', (ev) => {
          const b = ev.target.closest('[data-pick-summon-idx]');
          if (!b) return;
          const entries = summonListEl._entries || [];
          const sm = entries[Number(b.dataset.pickSummonIdx)];
          const owner = combatState.actors.find(x => x.id === summonOwnerId);
          if (owner && sm) {
            addSummonToOwner(owner, sm);
            summonModal.classList.add('hidden');
          }
        });
        document.getElementById('combat-custom-summon-add').addEventListener('click', () => {
          const owner = combatState.actors.find(x => x.id === summonOwnerId);
          if (!owner) return;
          const name = (document.getElementById('combat-custom-summon-name').value || '').trim() || 'Custom Summon';
          const hp = Math.max(1, Number(document.getElementById('combat-custom-summon-hp').value) || 2);
          const move = Math.max(0, Number(document.getElementById('combat-custom-summon-move').value) || 0);
          const attack = Math.max(0, Number(document.getElementById('combat-custom-summon-atk').value) || 0);
          const range = Math.max(0, Number(document.getElementById('combat-custom-summon-rng').value) || 0);
          addSummonToOwner(owner, { name, health: hp, move, attack, range, gfx: '', standees: 8 });
          summonModal.classList.add('hidden');
        });
      }

      document.getElementById('combat-next-round-btn').addEventListener('click', () => {
        if (window.CombatUX && window.CombatUX.isLockedOut('round-transition', 320)) return;
        const endingRound = combatState.round;
        const endTimers = window.CombatUX ? window.CombatUX.getTimerNotesForRound(combatState.scenarioNumber, endingRound, false, combatState.playerCount, resolveTimerNoteForPlayers) : [];
        pushCombatUndo(`R${endingRound} → Next Round (${endingRound + 1})`);
        combatState.round += 1;
        const startTimers = window.CombatUX ? window.CombatUX.getTimerNotesForRound(combatState.scenarioNumber, combatState.round, true, combatState.playerCount, resolveTimerNoteForPlayers) : [];
        const tokenDeckNotes = window.CombatSections ? window.CombatSections.onRoundStart(combatState) : [];
        const allTimerNotes = endTimers.concat(startTimers, tokenDeckNotes);
        if (allTimerNotes.length) showToast(`Round ${combatState.round} Timer: ${allTimerNotes.join(' · ')}`);
        Object.keys(combatState.elements).forEach(k => {
          if (combatState.elements[k] > 0) combatState.elements[k] -= 1;
        });
        combatState.actors.forEach(a => {
          const wasDone = (a.turnState === 'done') || Boolean(a.done);
          if (!wasDone) {
            expireActorConditions(a);
          } else {
            (a.standees || []).forEach(st => { st.conditionsAddedThisTurn = []; });
            (a.summons || []).forEach(sm => { sm.conditionsAddedThisTurn = []; });
          }
          a.done = false;
          a.turnState = 'notDone';
          a.drawnCard = '';
          a.drawnCardData = null;
        });
        const reshuffledMonsters = window.CombatUX ? window.CombatUX.reshuffleMarkedMonsterDecks(combatState.actors, shuffleArr) : [];
        if (reshuffledMonsters.length) showToast(`Reshuffled ability deck: ${reshuffledMonsters.join(', ')}`);
        ['monsterDeck', 'allyDeck'].forEach(dk => {
          const d = combatState[dk];
          const shouldShuffle = Boolean(d && (
            d.needsShuffle
            || (d.discard || []).some(x => String(x).includes('Shuffle'))
            || (d.lastDrawn || []).some(x => String(x).includes('Shuffle'))
          ));
          if (shouldShuffle) {
            d.draw = shuffleArr((d.draw || []).concat((d.discard || []).filter(c => !isOneShotAmdCard(c))));
            d.discard = [];
            d.lastDrawn = [];
            d.needsShuffle = false;
          }
        });
        combatState.actors.forEach(a => {
          if (a.kind === 'character') a.initiative = 99;
        });
        const timedRes = getTimedSpawnQueueForRound(combatState.scenarioNumber, combatState.round);
        saveCombatState();
        renderCombat();
        if (timedRes.queue.length) {
          showToast(`Round ${combatState.round} Timed Spawn: ${timedRes.triggeredNames.join(', ')} — pick standees`);
          if (typeof window.__openStandeeQueue === 'function') {
            window.__openStandeeQueue(timedRes.queue, () => {
              saveCombatState();
              renderCombat();
            });
          } else {
            autoSpawnQueuedStandees(timedRes.queue);
            saveCombatState();
            renderCombat();
          }
        }
      });
      document.getElementById('combat-reset-btn').addEventListener('click', () => {
        pushCombatUndo();
        combatState.round = 1;
        combatState.openedRooms = [];
        combatState.openedSections = [];
        combatState.actors = [];
        combatState.manualLevelOverride = false;
        combatState.level = getPartyLevelSummary().recLevel;
        combatState.elements = { fire: 0, ice: 0, air: 0, earth: 0, light: 0, dark: 0 };
        combatState.imbuement = 0;
        combatState.monsterDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };
        combatState.allyDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [], needsShuffle: false };
        combatState.showAllyDeck = false;
        ensurePartyInCombat(true);
        saveCombatState();
        renderCombat();
      });

      combatEl.addEventListener('change', (e) => {
        const initInp = e.target.closest('input[data-combat-init]');
        if (initInp) {
          pushCombatUndo();
          const a = combatState.actors.find(x => x.id === initInp.dataset.combatInit);
          if (a) a.initiative = Number(initInp.value) || 99;
          saveCombatState();
          renderCombat();
        }
      });

      combatEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-combat-action]');
        if (!btn) return;
        const act = btn.dataset.combatAction;
        if (act === 'quick-spawn-scenario-monster') {
          const mKey = btn.dataset.monsterKey;
          const isElite = btn.dataset.elite === '1';
          if (!mKey) return;
          pushCombatUndo();
          const lvl = Number(combatState.level ?? 2);
          const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[mKey]) || {};
          const displayName = mDef.display || String(mKey).replace(/\s*\(2e\)$/i, '');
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
          saveCombatState();
          renderCombat();
          if (typeof window.__openStandeeQueue === 'function') {
            window.__openStandeeQueue([{ actorId: actor.id, roomName: 'Quick Spawn', name: displayName, needElite: isElite ? 1 : 0, needNormal: isElite ? 0 : 1, addedElite: 0, addedNormal: 0 }], () => {
              saveCombatState();
              renderCombat();
            });
          } else {
            const used = new Set((actor.standees || []).map(s => s.num));
            let nextNum = 1;
            while (used.has(nextNum)) nextNum++;
            const stStats = isElite ? eStats : nStats;
            actor.standees.push({ num: nextNum, elite: isElite, hp: stStats.health, maxHp: stStats.health, shield: stStats.shield || 0, retaliate: stStats.retaliate || 0, conditions: [], conditionsAddedThisTurn: [] });
            saveCombatState();
            renderCombat();
          }
          showToast(`Spawning ${isElite ? 'Elite' : 'Normal'} ${displayName}`);
          return;
        }
        if (act === 'spawn-special') {
          pushCombatUndo();
          const sType = btn.dataset.specialType || 'Escort';
          const sName = btn.dataset.specialName || sType;
          const sHp = Math.max(1, Number(btn.dataset.specialHp) || 6);
          const sInit = Number(btn.dataset.specialInit) || 99;
          combatState.actors.push({
            id: `special-${Date.now()}-${Math.random().toString(36).slice(2,5)}`,
            kind: 'ally',
            name: sName,
            sub: sType,
            initiative: sInit,
            done: false,
            normalMaxHp: sHp,
            eliteMaxHp: sHp,
            baseShield: 0,
            baseRetaliate: 0,
            standees: [{ num: 1, elite: false, hp: sHp, maxHp: sHp, shield: 0, retaliate: 0, conditions: [] }]
          });
          saveCombatState();
          renderCombat();
          showToast(`Added ${sType}: ${sName} (${sHp} HP)`);
          return;
        }
        if (act === 'spawn-special-ally-monster') {
          pushCombatUndo();
          const mKey = btn.dataset.monsterKey;
          const mDef = (XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[mKey]) || {};
          const displayName = mDef.display || String(mKey).replace(/\s*\(2e\)$/i, '');
          const stats = getMonsterLevelStats(mDef, Number(combatState.level ?? 2), combatState.playerCount);
          const nStats = stats ? stats.normal : { health: 6, move: 2, attack: 2, shield: 0, retaliate: 0 };
          combatState.actors.push({
            id: `ally-monster-${Date.now()}-${Math.random().toString(36).slice(2,5)}`,
            kind: 'ally',
            monsterKey: mKey,
            name: displayName,
            sub: `Scenario Ally • Lv ${combatState.level ?? 2}`,
            initiative: 50,
            done: false,
            normalMaxHp: nStats.health,
            eliteMaxHp: nStats.health,
            baseShield: nStats.shield || 0,
            baseRetaliate: nStats.retaliate || 0,
            standees: [{ num: 1, elite: false, hp: nStats.health, maxHp: nStats.health, shield: nStats.shield || 0, retaliate: nStats.retaliate || 0, conditions: [] }]
          });
          saveCombatState();
          renderCombat();
          showToast(`Added Scenario Ally: ${displayName}`);
          return;
        }
        if (act && act.startsWith('db-') && window.CombatSections) {
          const handled = window.CombatSections.handleCombatAction(act, btn, combatState, {
            pushUndo: pushCombatUndo,
            evalSpecialHealth,
            spawnRoomMonsters,
            saveAndRender: () => { saveCombatState(); renderCombat(); },
            showToast
          });
          if (handled) return;
        }
        if (act === 'open-room') {
          const roomsList = XHAVEN_GH2.rooms && XHAVEN_GH2.rooms[String(combatState.scenarioNumber)];
          const rIdx = Number(btn.dataset.roomIdx);
          if (roomsList && roomsList[rIdx]) {
            pushCombatUndo();
            const rName = Object.keys(roomsList[rIdx])[0];
            const n = spawnRoomMonsters(roomsList[rIdx][rName], rName);
            let dbMsg = '';
            if (window.ScenarioDB && window.CombatSections && window.ScenarioDB.getSection(combatState.scenarioNumber, rName)) {
              dbMsg = window.CombatSections.openDbSection(combatState, rName, { evalSpecialHealth, spawnRoomMonsters }) || '';
            }
            saveCombatState(); renderCombat();
            showToast(n > 0 ? `Opened ${rName} — pick ${n} standee(s)` : (dbMsg || `Opened ${rName}`));
          }
          return;
        }
        if (act === 'cycle-element') {
          pushCombatUndo();
          const el = btn.dataset.elem;
          combatState.elements[el] = ((combatState.elements[el] || 0) + 2) % 3;
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'amd-draw') { drawAmdCard(btn.dataset.deck, 1); return; }
        if (act === 'amd-adv') { drawAmdCard(btn.dataset.deck, 2); return; }
        if (act === 'amd-bless' || act === 'amd-curse') {
          const d = combatState[btn.dataset.deck];
          const cardLabel = act === 'amd-bless' ? 'Bless (+2x2)' : 'Curse (Null)';
          const existingCount = (d.draw || []).filter(c => c === cardLabel).length;
          if (existingCount >= 10) {
            showToast(act === 'amd-bless' ? 'Bless limit reached (10 max in deck)' : 'Monster Curse limit reached (10 max in deck)');
            return;
          }
          pushCombatUndo();
          d.draw.push(cardLabel);
          d.draw = shuffleArr(d.draw);
          saveCombatState(); renderCombat();
          showToast(act === 'amd-bless' ? `Added Bless (${existingCount + 1}/10 in deck)` : `Added Curse (${existingCount + 1}/10 in deck)`);
          return;
        }
        if (act === 'open-section') {
          const secKey = btn.dataset.sectionKey;
          const scMeta = XHAVEN_GH2.scenarioMeta && XHAVEN_GH2.scenarioMeta[String(combatState.scenarioNumber)];
          const secObj = scMeta && scMeta.sections && scMeta.sections[secKey];
          if (secKey) {
            pushCombatUndo(`Open Section ${secKey}`);
            combatState.openedSections = combatState.openedSections || [];
            if (!combatState.openedSections.includes(secKey)) combatState.openedSections.push(secKey);
            const added = [];
            const monList = (secObj && Array.isArray(secObj.monsters)) ? secObj.monsters : [];
            monList.forEach(mKey => {
              if (ensureMonsterActor(mKey)) added.push(String(mKey).replace(/\s*\(2e\)$/i, ''));
            });
            saveCombatState(); renderCombat();
            showToast(added.length ? `Opened ${secKey} — ready in Reserve: ${added.join(', ')}` : `Marked section ${secKey} opened`);
          }
          return;
        }
        if (act === 'set-difficulty') {
          const dVal = Number(btn.dataset.diff || 0);
          pushCombatUndo(`Set Difficulty (${dVal >= 0 ? '+' + dVal : dVal})`);
          combatState.difficulty = dVal;
          combatState.manualLevelOverride = false;
          const pSum = getPartyLevelSummary();
          const newLvl = Math.max(0, Math.min(7, pSum.recLevel + dVal + (combatState.soloMode ? 1 : 0)));
          rescaleCombatMonstersToLevel(newLvl);
          saveCombatState(); renderCombat();
          showToast(`Difficulty updated → Scenario Level ${newLvl}`);
          return;
        }
        if (act === 'toggle-solo') {
          pushCombatUndo('Toggle Solo +1');
          combatState.soloMode = !combatState.soloMode;
          combatState.manualLevelOverride = false;
          const pSum = getPartyLevelSummary();
          const newLvl = Math.max(0, Math.min(7, pSum.recLevel + Number(combatState.difficulty || 0) + (combatState.soloMode ? 1 : 0)));
          rescaleCombatMonstersToLevel(newLvl);
          saveCombatState(); renderCombat();
          showToast(`Solo +1 ${combatState.soloMode ? 'ON' : 'OFF'} → Scenario Level ${newLvl}`);
          return;
        }
        if (act === 'apply-rec-level') {
          pushCombatUndo('Sync Recommended Level');
          combatState.manualLevelOverride = false;
          const pSum = getPartyLevelSummary();
          const adjLvl = Math.max(0, Math.min(7, pSum.recLevel + Number(combatState.difficulty || 0) + (combatState.soloMode ? 1 : 0)));
          rescaleCombatMonstersToLevel(adjLvl);
          saveCombatState(); renderCombat();
          showToast(`Scenario Level synced to Lv ${combatState.level}`);
          return;
        }
        if (act === 'inspect-amd') {
          const dk = btn.dataset.deck || 'monsterDeck';
          if (window.CombatDecksLog) {
            window.CombatDecksLog.openAmdInspector({
              deckKey: dk,
              label: dk === 'allyDeck' ? 'Ally AMD' : 'Monster AMD',
              combatState,
              pushUndo: pushCombatUndo,
              saveState: saveCombatState,
              render: renderCombat,
              shuffleArr,
              isOneShotAmdCard,
              getAttackCardUrl,
              escapeHtml,
              showToast
            });
          }
          return;
        }
        if (act === 'inspect-ability-deck') {
          const abActor = combatState.actors.find(x => x.id === btn.dataset.actor);
          if (abActor && window.CombatDecksLog) {
            window.CombatDecksLog.openAbilityDeckInspector({
              actor: abActor,
              pushUndo: pushCombatUndo,
              saveState: saveCombatState,
              render: renderCombat,
              shuffleArr,
              escapeHtml,
              showToast
            });
          }
          return;
        }
        if (act === 'toggle-ally-amd') {
          pushCombatUndo();
          combatState.showAllyDeck = !combatState.showAllyDeck;
          if (!combatState.allyDeck) combatState.allyDeck = { draw: shuffleArr(STD_AMD_CARDS), discard: [], lastDrawn: [] };
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'amd-shuffle') {
          pushCombatUndo();
          const d = combatState[btn.dataset.deck];
          d.draw = shuffleArr((d.draw || []).concat((d.discard || []).filter(c => !isOneShotAmdCard(c))));
          d.discard = [];
          d.lastDrawn = [];
          d.needsShuffle = false;
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'toggle-ux-help') {
          if (window.CombatUX) window.CombatUX.toggleShortcutsPopover();
          return;
        }
        if (act === 'boss-specials') {
          const bossActor = combatState.actors.find(x => x.id === btn.dataset.actor);
          if (bossActor && window.CombatUX) {
            window.CombatUX.openBossSpecialsModal(bossActor, Number(combatState.level ?? 2), Number(combatState.playerCount || 4), renderAbilityCardContent, escapeHtml, getAbilityIconUrl);
          }
          return;
        }
        if (act === 'zoom-amd') {
          const cardLbl = btn.dataset.card || '';
          const zModal = document.getElementById('combat-zoom-modal');
          const zTitle = document.getElementById('combat-zoom-title');
          const zBody = document.getElementById('combat-zoom-body');
          if (zModal && zBody) {
            if (zTitle) zTitle.textContent = `Attack Modifier · ${cardLbl}`;
            zBody.innerHTML = `<img src="${getAttackCardUrl(cardLbl)}" alt="${escapeHtml(cardLbl)}" class="max-h-[75vh] w-auto rounded-2xl shadow-2xl border-2 border-amber-400/60 object-contain" />`;
            zModal.classList.remove('hidden');
          }
          return;
        }
        if (act === 'zoom-stat' || act === 'zoom-ability') {
          // Ignore clicks on inner action buttons (+ Normal / + Elite / draw)
          if (e.target.closest('button[data-combat-action="open-standee-grid"], button[data-combat-action="draw-single-monster"], button[data-combat-action="boss-specials"], button[data-combat-action="inspect-ability-deck"]')) return;
          const a = combatState.actors.find(x => x.id === btn.dataset.actor);
          const zModal = document.getElementById('combat-zoom-modal');
          const zTitle = document.getElementById('combat-zoom-title');
          const zBody = document.getElementById('combat-zoom-body');
          if (a && zModal && zBody) {
            const cardNode = btn;
            if (zTitle) zTitle.textContent = act === 'zoom-stat' ? `${a.name} — Stat Card` : `${a.name} — ${(a.drawnCardData && a.drawnCardData.title) || 'Ability Card'}`;
            const clone = cardNode.cloneNode(true);
            clone.removeAttribute('data-combat-action');
            clone.querySelectorAll('button').forEach(b => b.remove());
            clone.style.transform = 'scale(1.65)';
            clone.style.transformOrigin = 'center center';
            clone.style.margin = '72px 110px';
            zBody.innerHTML = '';
            zBody.appendChild(clone);
            zModal.classList.remove('hidden');
          }
          return;
        }
        if (act === 'edit-fig-note') {
          const a = combatState.actors.find(x => x.id === btn.dataset.actor);
          const idx = Number(btn.dataset.idx || 0);
          if (a && a.standees && a.standees[idx]) {
            window.__openFigNoteModal(a.id, idx, a.name + (a.kind === 'monster' ? ` #${a.standees[idx].num}` : ''), a.standees[idx].note || '');
          }
          return;
        }
        if (act === 'edit-note-row') {
          const a = combatState.actors.find(x => x.id === btn.dataset.actor);
          if (a) window.__openNoteRowModal(a);
          return;
        }
        const actor = combatState.actors.find(x => x.id === btn.dataset.actor);
        if (!actor) return;
        if (act === 'toggle-char-conds') {
          actor.showConds = !actor.showConds;
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'draw-single-monster') {
          pushCombatUndo();
          drawMonsterAbilityCard(actor);
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'open-summon-modal') {
          summonOwnerId = actor.id;
          chosenSummonColor = 'blue';
          chosenSummonNr = ((actor.summons || []).length % 8) + 1;
          renderSummonModal();
          if (summonModal) summonModal.classList.remove('hidden');
          return;
        }
        if (act === 'summon-hp-delta' || act === 'summon-shield-delta' || act === 'remove-summon' || act === 'toggle-summon-conds' || act === 'summon-toggle-cond') {
          const sIdx2 = Number(btn.dataset.sidx);
          const sm = actor.summons && actor.summons[sIdx2];
          if (!sm) return;
          if (act === 'toggle-summon-conds') {
            sm.showConds = !sm.showConds;
            saveCombatState(); renderCombat(); return;
          }
          pushCombatUndo();
          if (act === 'remove-summon') {
            actor.summons.splice(sIdx2, 1);
            saveCombatState(); renderCombat(); return;
          }
          if (act === 'summon-hp-delta') {
            const prevSmHp = sm.hp;
            sm.hp = Math.max(0, Math.min(sm.maxHp, sm.hp + Number(btn.dataset.delta || 0)));
            if (window.CombatUX && sm.hp !== prevSmHp) window.CombatUX.markHpFlash('sm:' + actor.id + ':' + sIdx2, sm.hp - prevSmHp);
            if (sm.hp === 0) {
              actor.summons.splice(sIdx2, 1);
              showToast(`${sm.name} defeated`);
              saveCombatState(); renderCombat(); return;
            }
            saveCombatState();
            if (typeof patchCombatHp !== 'function' || !patchCombatHp('summon', actor.id, sIdx2, sm.hp, sm.maxHp)) renderCombat();
            return;
          }
          if (act === 'summon-shield-delta') {
            sm.shield = Math.max(0, (sm.shield || 0) + Number(btn.dataset.delta || 0));
            saveCombatState();
            if (typeof patchCombatShield !== 'function' || !patchCombatShield('summon', actor.id, sIdx2, sm.shield)) renderCombat();
            return;
          }
          if (act === 'summon-toggle-cond') {
            const c = btn.dataset.cond;
            sm.conditions = sm.conditions || [];
            sm.conditionsAddedThisTurn = sm.conditionsAddedThisTurn || [];
            const ci = sm.conditions.indexOf(c);
            if (ci >= 0) {
              sm.conditions.splice(ci, 1);
              sm.conditionsAddedThisTurn = sm.conditionsAddedThisTurn.filter(x => x !== c);
            } else {
              sm.conditions.push(c);
              const tState = actor.turnState || (actor.done ? 'done' : 'notDone');
              if (tState !== 'notDone' && !sm.conditionsAddedThisTurn.includes(c)) {
                sm.conditionsAddedThisTurn.push(c);
              }
            }
            saveCombatState(); renderCombat(); return;
          }
        }
        if (act === 'open-numpad') { openNumpadForActor(actor.id); return; }
        if (act === 'open-standee-grid') {
          standeeActorId = actor.id;
          standeeEliteMode = btn.dataset.elite === '1';
          renderStandeeGrid();
          if (standeeModal) standeeModal.classList.remove('hidden');
          return;
        }
        if (act === 'toggle-done') {
          advanceCombatTurn(actor.id);
          return;
        }
        if (act === 'remove-actor') {
          pushCombatUndo();
          combatState.actors = combatState.actors.filter(x => x.id !== actor.id);
          saveCombatState(); renderCombat(); return;
        }
        const idx = Number(btn.dataset.idx);
        const st = actor.standees && actor.standees[idx];
        if (!st) return;
        if (act === 'toggle-standee-conds') {
          st.showConds = !st.showConds;
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'remove-standee') {
          pushCombatUndo();
          actor.standees.splice(idx, 1);
          if (actor.kind === 'monster' && actor.standees.length === 0) {
            actor.done = false;
            actor.turnState = 'notDone';
          }
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'hp-delta') {
          pushCombatUndo();
          const delta = Number(btn.dataset.delta);
          const prevHp = st.hp;
          st.hp = Math.max(0, Math.min(st.maxHp, st.hp + delta));
          if (window.CombatUX && st.hp !== prevHp) window.CombatUX.markHpFlash('st:' + actor.id + ':' + idx, st.hp - prevHp);
          saveCombatState();
          if (typeof patchCombatHp !== 'function' || !patchCombatHp('standee', actor.id, idx, st.hp, st.maxHp)) renderCombat();
          return;
        }
        if (act === 'shield-delta') {
          pushCombatUndo();
          const delta = Number(btn.dataset.delta);
          st.shield = Math.max(0, (st.shield || 0) + delta);
          saveCombatState();
          if (typeof patchCombatShield !== 'function' || !patchCombatShield('standee', actor.id, idx, st.shield)) renderCombat();
          return;
        }
        if (act === 'plague-delta') {
          pushCombatUndo();
          const delta = Number(btn.dataset.delta);
          st.plague = Math.max(0, Math.min(3, (st.plague || 0) + delta));
          saveCombatState();
          if (typeof patchCombatPlague !== 'function' || !patchCombatPlague(actor.id, idx, st.plague)) renderCombat();
          return;
        }
        if (act === 'toggle-cond') {
          pushCombatUndo();
          const c = btn.dataset.cond;
          st.conditions = st.conditions || [];
          st.conditionsAddedThisTurn = st.conditionsAddedThisTurn || [];
          const ci = st.conditions.indexOf(c);
          if (ci >= 0) {
            st.conditions.splice(ci, 1);
            st.conditionsAddedThisTurn = st.conditionsAddedThisTurn.filter(x => x !== c);
          } else {
            st.conditions.push(c);
            // X-Haven AddConditionCommand rule: only protect from expiring this turn if applied during or after this figure's turn
            const tState = actor.turnState || (actor.done ? 'done' : 'notDone');
            if (tState !== 'notDone' && !st.conditionsAddedThisTurn.includes(c)) {
              st.conditionsAddedThisTurn.push(c);
            }
          }
          saveCombatState(); renderCombat();
        }
      });
      if (window.CombatUX) {
        window.CombatUX.init({
          applyHpDelta: ({ type, actorId, idx, delta }) => {
            const actor = combatState.actors.find(x => x.id === actorId);
            if (!actor || !delta) return;
            if (type === 'summon') {
              const sm = actor.summons && actor.summons[idx];
              if (!sm) return;
              const nextHp = Math.max(0, Math.min(sm.maxHp, sm.hp + delta));
              if (nextHp === sm.hp) return;
              pushCombatUndo();
              sm.hp = nextHp;
              window.CombatUX.markHpFlash('sm:' + actor.id + ':' + idx, delta);
              if (sm.hp === 0) {
                actor.summons.splice(idx, 1);
                showToast(`${sm.name} defeated`);
                saveCombatState(); renderCombat();
              } else {
                saveCombatState();
                if (typeof patchCombatHp !== 'function' || !patchCombatHp('summon', actor.id, idx, sm.hp, sm.maxHp)) renderCombat();
              }
            } else {
              const st = actor.standees && actor.standees[idx];
              if (!st) return;
              const nextHp = Math.max(0, Math.min(st.maxHp, st.hp + delta));
              if (nextHp === st.hp) return;
              pushCombatUndo();
              st.hp = nextHp;
              window.CombatUX.markHpFlash('st:' + actor.id + ':' + idx, delta);
              saveCombatState();
              if (typeof patchCombatHp !== 'function' || !patchCombatHp('standee', actor.id, idx, st.hp, st.maxHp)) renderCombat();
            }
          },
          setElementHotkey: (elemId, waning) => {
            pushCombatUndo(`Element ${elemId}`);
            const cur = combatState.elements[elemId] || 0;
            combatState.elements[elemId] = waning ? (cur === 1 ? 0 : 1) : (cur === 2 ? 0 : 2);
            saveCombatState(); renderCombat();
          },
          prevTurn: () => {
            const ordered = combatState.actors.slice().sort((a, b) => (Number(a.initiative) || 99) - (Number(b.initiative) || 99));
            const curIdx = ordered.findIndex(a => a.turnState === 'current');
            if (curIdx <= 0) return;
            pushCombatUndo('Previous Turn');
            ordered[curIdx].turnState = 'notDone';
            ordered[curIdx].done = false;
            ordered[curIdx - 1].turnState = 'current';
            ordered[curIdx - 1].done = false;
            saveCombatState(); renderCombat();
            if (window.CombatUX) window.CombatUX.scrollToActiveActor();
          }
        });
      }

      // === Tap-to-Zoom Card Modal Close (Close button, backdrop tap, Escape) ===
      const zoomModalEl = document.getElementById('combat-zoom-modal');
      const zoomCloseBtn = document.getElementById('combat-zoom-close');
      const zoomBodyEl = document.getElementById('combat-zoom-body');
      const closeZoomModal = () => {
        if (!zoomModalEl) return;
        zoomModalEl.classList.add('hidden');
        if (zoomBodyEl) zoomBodyEl.innerHTML = '';
      };
      if (zoomCloseBtn) {
        zoomCloseBtn.addEventListener('click', (ev) => {
          ev.stopPropagation();
          closeZoomModal();
        });
      }
      if (zoomModalEl) {
        zoomModalEl.addEventListener('click', (ev) => {
          if (ev.target === zoomModalEl) closeZoomModal();
        });
      }
      document.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && zoomModalEl && !zoomModalEl.classList.contains('hidden')) {
          closeZoomModal();
        }
      });

      // === Combat UI Scale Slider (75% - 135%, unified Party + Enemies transform scale) ===
      const applyCombatScale = (pct) => {
        if (typeof applyCombatListScale === 'function') {
          applyCombatListScale(pct);
        }
      };
      const combatScaleSlider = document.getElementById('combat-scale-slider');
      if (combatScaleSlider) {
        combatScaleSlider.addEventListener('input', (ev) => {
          applyCombatScale(ev.target.value);
        });
        combatScaleSlider.addEventListener('change', (ev) => {
          applyCombatScale(ev.target.value);
          saveCombatState();
        });
      }

      // === Drag-to-Reorder Combat Actors (Desktop HTML5 DnD + Mobile Touch on ⋮⋮ handle) ===
      const actorsListEl = document.getElementById('combat-actors-list');
      if (actorsListEl) {
        let draggedActorId = null;

        const commitActorReorder = (fromId, toId, insertAfter) => {
          if (!fromId || !toId || fromId === toId) return;
          pushCombatUndo();
          // Sync actors array to current visual order first if previously initiative-sorted
          const currentOrdered = combatState.manualOrder
            ? combatState.actors.slice()
            : combatState.actors.slice().sort((a, b) => (Number(a.initiative) || 99) - (Number(b.initiative) || 99));
          const fromIdx = currentOrdered.findIndex(a => a.id === fromId);
          if (fromIdx < 0) return;
          const [moved] = currentOrdered.splice(fromIdx, 1);
          let toIdx = currentOrdered.findIndex(a => a.id === toId);
          if (toIdx < 0) return;
          if (insertAfter) toIdx += 1;
          currentOrdered.splice(toIdx, 0, moved);
          combatState.actors = currentOrdered;
          combatState.manualOrder = true;
          saveCombatState();
          renderCombat();
        };

        const clearDragHighlights = () => {
          actorsListEl.querySelectorAll('[data-drag-actor]').forEach(el => {
            el.classList.remove('opacity-50', 'ring-2', 'ring-amber-400', 'border-t-2', 'border-b-2', 'border-amber-400');
          });
        };

        actorsListEl.addEventListener('dragstart', (ev) => {
          if (ev.target.closest('button, input, select, textarea')) {
            ev.preventDefault();
            return;
          }
          const card = ev.target.closest('[data-drag-actor]');
          if (!card) return;
          draggedActorId = card.dataset.dragActor;
          card.classList.add('opacity-50');
          if (ev.dataTransfer) {
            ev.dataTransfer.effectAllowed = 'move';
            ev.dataTransfer.setData('text/plain', draggedActorId);
          }
        });

        actorsListEl.addEventListener('dragover', (ev) => {
          if (!draggedActorId) return;
          const targetCard = ev.target.closest('[data-drag-actor]');
          if (!targetCard || targetCard.dataset.dragActor === draggedActorId) return;
          ev.preventDefault();
          if (ev.dataTransfer) ev.dataTransfer.dropEffect = 'move';
          clearDragHighlights();
          const draggedEl = actorsListEl.querySelector(`[data-drag-actor="${CSS.escape(draggedActorId)}"]`);
          if (draggedEl) draggedEl.classList.add('opacity-50');
          targetCard.classList.add('ring-2', 'ring-amber-400');
        });

        actorsListEl.addEventListener('drop', (ev) => {
          if (!draggedActorId) return;
          ev.preventDefault();
          const targetCard = ev.target.closest('[data-drag-actor]');
          const fromId = draggedActorId;
          draggedActorId = null;
          clearDragHighlights();
          if (!targetCard) return;
          const toId = targetCard.dataset.dragActor;
          const rect = targetCard.getBoundingClientRect();
          const insertAfter = ev.clientY > (rect.top + rect.height / 2);
          commitActorReorder(fromId, toId, insertAfter);
        });

        actorsListEl.addEventListener('dragend', () => {
          draggedActorId = null;
          clearDragHighlights();
        });

        // Mobile touch drag via ⋮⋮ handle
        let touchDragId = null;
        let touchTargetId = null;
        let touchInsertAfter = false;
        actorsListEl.addEventListener('touchstart', (ev) => {
          const handle = ev.target.closest('[title*="Drag"]');
          if (!handle) return;
          const card = handle.closest('[data-drag-actor]');
          if (!card) return;
          touchDragId = card.dataset.dragActor;
          touchTargetId = null;
          card.classList.add('opacity-50');
        }, { passive: true });

        actorsListEl.addEventListener('touchmove', (ev) => {
          if (!touchDragId || !ev.touches.length) return;
          ev.preventDefault();
          const t = ev.touches[0];
          const el = document.elementFromPoint(t.clientX, t.clientY);
          const targetCard = el && el.closest ? el.closest('[data-drag-actor]') : null;
          clearDragHighlights();
          const draggedEl = actorsListEl.querySelector(`[data-drag-actor="${CSS.escape(touchDragId)}"]`);
          if (draggedEl) draggedEl.classList.add('opacity-50');
          if (targetCard && targetCard.dataset.dragActor !== touchDragId) {
            touchTargetId = targetCard.dataset.dragActor;
            const rect = targetCard.getBoundingClientRect();
            touchInsertAfter = t.clientY > (rect.top + rect.height / 2);
            targetCard.classList.add('ring-2', 'ring-amber-400');
          }
        }, { passive: false });

        actorsListEl.addEventListener('touchend', () => {
          if (!touchDragId) return;
          const fromId = touchDragId;
          const toId = touchTargetId;
          const after = touchInsertAfter;
          touchDragId = null;
          touchTargetId = null;
          clearDragHighlights();
          if (toId) commitActorReorder(fromId, toId, after);
        });
      }

      // === Inline Figure Note Modal & Custom Note Row Modal ===
      const figNoteModal = document.getElementById('combat-fig-note-modal');
      const figNoteTitle = document.getElementById('combat-fig-note-title');
      const figNoteInput = document.getElementById('combat-fig-note-input');
      let figNoteCtx = null;
      window.__openFigNoteModal = (actorId, standeeIdx, label, currentNote) => {
        if (!figNoteModal || !figNoteInput) return;
        figNoteCtx = { actorId, standeeIdx };
        if (figNoteTitle) figNoteTitle.textContent = `Note · ${label || 'Figure'}`;
        figNoteInput.value = currentNote || '';
        figNoteModal.classList.remove('hidden');
        setTimeout(() => figNoteInput.focus(), 30);
      };
      if (figNoteModal) {
        const closeFigNote = () => figNoteModal.classList.add('hidden');
        document.getElementById('combat-fig-note-close')?.addEventListener('click', closeFigNote);
        figNoteModal.addEventListener('click', (ev) => { if (ev.target === figNoteModal) closeFigNote(); });
        document.getElementById('combat-fig-note-clear')?.addEventListener('click', () => {
          if (!figNoteCtx) return;
          const a = combatState.actors.find(x => x.id === figNoteCtx.actorId);
          if (a && a.standees && a.standees[figNoteCtx.standeeIdx]) {
            pushCombatUndo();
            a.standees[figNoteCtx.standeeIdx].note = '';
            saveCombatState(); renderCombat();
          }
          closeFigNote();
        });
        document.getElementById('combat-fig-note-save')?.addEventListener('click', () => {
          if (!figNoteCtx) return;
          const a = combatState.actors.find(x => x.id === figNoteCtx.actorId);
          if (a && a.standees && a.standees[figNoteCtx.standeeIdx]) {
            pushCombatUndo();
            a.standees[figNoteCtx.standeeIdx].note = (figNoteInput?.value || '').trim();
            saveCombatState(); renderCombat();
          }
          closeFigNote();
        });
      }

      const noteRowModal = document.getElementById('combat-note-row-modal');
      const noteRowTitle = document.getElementById('combat-note-row-title');
      const noteRowInput = document.getElementById('combat-note-row-input');
      const noteRowColor = document.getElementById('combat-note-row-color');
      const noteRowInit = document.getElementById('combat-note-row-init');
      let editingNoteRowId = null;
      window.__openNoteRowModal = (existingActor) => {
        if (!noteRowModal || !noteRowInput) return;
        editingNoteRowId = existingActor ? existingActor.id : null;
        if (noteRowTitle) noteRowTitle.textContent = existingActor ? 'Edit Custom Note Row' : 'Add Custom Note Row';
        noteRowInput.value = existingActor ? (existingActor.text || '') : '';
        if (noteRowColor) noteRowColor.value = existingActor ? (existingActor.color || 'amber') : 'amber';
        if (noteRowInit) noteRowInit.value = existingActor ? String(existingActor.initiative ?? 0) : '0';
        noteRowModal.classList.remove('hidden');
        setTimeout(() => noteRowInput.focus(), 30);
      };
      document.getElementById('combat-add-note-btn')?.addEventListener('click', () => window.__openNoteRowModal(null));
      if (noteRowModal) {
        const closeNoteRow = () => noteRowModal.classList.add('hidden');
        document.getElementById('combat-note-row-close')?.addEventListener('click', closeNoteRow);
        noteRowModal.addEventListener('click', (ev) => { if (ev.target === noteRowModal) closeNoteRow(); });
        document.getElementById('combat-note-row-save')?.addEventListener('click', () => {
          const text = (noteRowInput?.value || '').trim();
          if (!text) { closeNoteRow(); return; }
          const color = noteRowColor?.value || 'amber';
          const init = Math.max(0, Math.min(99, Number(noteRowInit?.value || 0)));
          pushCombatUndo();
          if (editingNoteRowId) {
            const ex = combatState.actors.find(a => a.id === editingNoteRowId);
            if (ex) { ex.text = text; ex.color = color; ex.initiative = init; }
          } else {
            combatState.actors.push({
              id: `note-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              kind: 'note',
              name: text,
              text,
              color,
              initiative: init,
              done: false,
              standees: []
            });
          }
          saveCombatState(); renderCombat(); closeNoteRow();
        });
      }
    }
}
