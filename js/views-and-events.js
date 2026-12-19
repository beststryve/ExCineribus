/* Ex Cineribus — Core App Event Wiring, GM Modals, GitHub Sync & Boot Sequence (modularized in v81) */
    // Event Listeners
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        render();
      });
    });

    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', (e) => {
      state.search = e.target.value;
      render();
    });

    document.getElementById('clear-search').addEventListener('click', () => {
      state.search = '';
      searchInput.value = '';
      render();
    });

    document.getElementById('toggle-pinned-only').addEventListener('click', () => {
      state.pinnedOnly = !state.pinnedOnly;
      render();
    });

    document.getElementById('toggle-expand-all').addEventListener('click', () => {
      const allExpanded = getCompletedScenarios().filter(sc => sc.entryType !== 'character').every(sc => state.expandedIds.has(sc.id));
      if (allExpanded) {
        state.expandedIds.clear();
      } else {
        getCompletedScenarios().forEach(sc => state.expandedIds.add(sc.id));
      }
      render();
    });

    const handleScenarioCardClick = (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const num = Number(btn.dataset.number);

      if (action === 'toggle-unlock') {
        if (state.unlockExpandedIds.has(num)) {
          state.unlockExpandedIds.delete(num);
        } else {
          state.unlockExpandedIds.add(num);
        }
        render();
      } else if (action === 'toggle-complete') {
        if (state.completedNumbers.has(num)) {
          state.completedNumbers.delete(num);
          state.completedOrder = state.completedOrder.filter(n => n !== num);
          const sc = CAMPAIGN_SCENARIOS.find(x => x && x.entryType !== 'character' && Number(x.number) === num);
          if (sc) sc.status = 'unlocked';
          saveUiState();
          render();
        } else if (typeof window.openCompleteScenarioModal === 'function') {
          window.openCompleteScenarioModal(num);
        } else {
          state.completedNumbers.add(num);
          if (!state.completedOrder.includes(num)) {
            state.completedOrder.push(num);
          }
          const scFb = CAMPAIGN_SCENARIOS.find(x => x && x.entryType !== 'character' && Number(x.number) === num);
          if (scFb) {
            scFb.status = 'complete';
            if (typeof moveScenarioToCompletedEnd === 'function') moveScenarioToCompletedEnd(scFb);
          }
          saveUiState();
          render();
        }
      } else if (action === 'open-in-combat') {
        const launchCombat = () => {
          if (typeof combatState !== 'undefined') {
            combatState.scenarioNumber = num;
            if (typeof saveCombatState === 'function') saveCombatState();
          }
          state.activeTab = 'combat';
          render();
          if (typeof renderCombat === 'function') renderCombat();
        };
        if (typeof renderCombat === 'function') {
          launchCombat();
        } else if (window.ExLazyLoader && typeof window.ExLazyLoader.ensureCombatReady === 'function') {
          state.activeTab = 'combat';
          render();
          window.ExLazyLoader.ensureCombatReady().then((ok) => {
            if (ok) launchCombat();
          });
        }
      }
    };
    const _uel = document.getElementById('unlocks-container'); if (_uel) _uel.addEventListener('click', handleScenarioCardClick);
    const _cel = document.getElementById('completed-scenarios-container'); if (_cel) _cel.addEventListener('click', handleScenarioCardClick);

    document.getElementById('timeline-container').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;
      if (action === 'toggle') {
        if (state.expandedIds.has(id)) {
          state.expandedIds.delete(id);
        } else {
          state.expandedIds.add(id);
        }
        render();
      } else if (action === 'pin') {
        if (state.pinnedIds.has(id)) {
          state.pinnedIds.delete(id);
        } else {
          state.pinnedIds.add(id);
        }
        saveUiState();
        render();
      }
    });

    const handlePartyClick = (e) => {
      const btn = e.target.closest('button[data-action="toggle-party"]');
      if (!btn) return;
      const id = btn.dataset.id;
      if (state.partyExpandedIds.has(id)) {
        state.partyExpandedIds.delete(id);
      } else {
        state.partyExpandedIds.add(id);
      }
      render();
    };
    function compressPortraitDataUrl(rawDataUrl, maxDim = 320, quality = 0.82) {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          try {
            const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
            const w = Math.max(1, Math.round((img.width || maxDim) * scale));
            const h = Math.max(1, Math.round((img.height || maxDim) * scale));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL('image/jpeg', quality));
          } catch (err) {
            resolve(rawDataUrl);
          }
        };
        img.onerror = () => resolve(rawDataUrl);
        img.src = rawDataUrl;
      });
    }

    const handlePartyInput = (e) => {
      const ta = e.target.closest('textarea[data-action="party-bio"]');
      if (!ta) return;
      const id = ta.dataset.id;
      if (!state.partyCustom[id]) state.partyCustom[id] = {};
      state.partyCustom[id].bio = ta.value;
      const mem = [...(PARTY_MEMBERS.current || []), ...(PARTY_MEMBERS.previous || [])].find(x => x.id === id);
      if (mem) mem.bio = ta.value;
      saveUiState();
    };
    const handlePartyChange = (e) => {
      const lvlSel = e.target.closest('select[data-action="party-level"]');
      if (lvlSel) {
        const id = lvlSel.dataset.id;
        const lv = Math.max(1, Math.min(9, Number(lvlSel.value) || 3));
        if (!state.partyCustom[id]) state.partyCustom[id] = {};
        state.partyCustom[id].level = lv;
        const mem = [...(PARTY_MEMBERS.current || []), ...(PARTY_MEMBERS.previous || [])].find(x => x.id === id);
        if (mem) mem.level = lv;
        saveUiState();
        syncPartyLevelsToCombat();
        const pSum = getPartyLevelSummary();
        showToast(`${mem ? mem.name : 'Character'} set to Level ${lv} (Recommended Scenario Lv ${pSum.recLevel})`);
        return;
      }
      const inp = e.target.closest('input[data-action="party-photo"]');
      if (!inp || !inp.files || !inp.files[0]) return;
      const id = inp.dataset.id;
      const reader = new FileReader();
      reader.onload = async () => {
        const compressed = await compressPortraitDataUrl(reader.result, 320, 0.82);
        if (!state.partyCustom[id]) state.partyCustom[id] = {};
        state.partyCustom[id].profileImage = compressed;
        const mem = [...(PARTY_MEMBERS.current || []), ...(PARTY_MEMBERS.previous || [])].find(x => x.id === id);
        if (mem) mem.profileImage = compressed;
        saveUiState();
        if (typeof syncPartyLevelsToCombat === 'function') syncPartyLevelsToCombat();
        render();
        showToast(`Updated photo for ${mem ? mem.name : 'character'} — publish via GM Tools to sync with players`);
      };
      reader.readAsDataURL(inp.files[0]);
    };
    const partyEl = document.getElementById('view-party');
    partyEl.addEventListener('click', handlePartyClick);
    partyEl.addEventListener('input', handlePartyInput);
    partyEl.addEventListener('change', handlePartyChange);

    document.getElementById('map-journey-btn').addEventListener('click', () => {
      state.showMapJourney = !state.showMapJourney;
      if (state.showMapJourney && state.mapFilter === 'unlocked') {
        state.mapFilter = 'complete';
      }
      render();
    });
    document.querySelectorAll('.map-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.mapFilter = btn.dataset.mapFilter;
        render();
      });
    });
    document.getElementById('main-content').addEventListener('click', (e) => {
      const jumpMapBtn = e.target.closest('button[data-action="jump-to-map"]');
      if (jumpMapBtn) {
        jumpToWorldMap({ scenarioNumber: Number(jumpMapBtn.dataset.number) });
        return;
      }
      const jumpLocBtn = e.target.closest('button[data-action="jump-location-map"]');
      if (jumpLocBtn) {
        const isCity = jumpLocBtn.dataset.gloomhaven === '1';
        const numStr = jumpLocBtn.dataset.number;
        jumpToWorldMap({
          scenarioNumber: numStr !== '' ? Number(numStr) : null,
          isGloomhavenCity: isCity,
          label: jumpLocBtn.dataset.loc || ''
        });
        return;
      }
      if (e.target.closest('button[data-action="open-puzzle-book"]')) {
        if (typeof window.openPuzzleBookInReference === 'function') window.openPuzzleBookInReference();
        return;
      }
      const refEventsBtn = e.target.closest('button[data-action="open-reference-events"]');
      if (refEventsBtn) {
        state.activeTab = 'books';
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });


    const builderEl = document.getElementById('view-builder');
    if (builderEl) {
      builderEl.addEventListener('click', (e) => {
        const clsBtn = e.target.closest('button[data-action="builder-select-class"]');
        if (clsBtn) {
          state.builderClass = clsBtn.dataset.class;
          const clsObj = getBuilderClassesList().find(c => c.name === state.builderClass);
          state.builderHandLimit = clsObj ? clsObj.hand : 10;
          state.builderSelectedCards = [];
          state.builderActiveGuideId = null;
          renderBuilder();
          return;
        }
        const guideBtn = e.target.closest('button[data-action="builder-select-guide"]');
        if (guideBtn) {
          state.builderActiveGuideId = guideBtn.dataset.guideId || null;
          renderBuilder();
          return;
        }
        if (e.target.closest('button[data-action="builder-load-guide-deck"]')) {
          const ctx = window.__builderActiveResolved;
          if (ctx && typeof window.loadBuilderGuideDeckIntoHand === 'function') {
            window.loadBuilderGuideDeckIntoHand(ctx.cls, ctx.cards);
          }
          return;
        }
        if (e.target.closest('button[data-action="builder-toggle-guide-highlight"]')) {
          state.builderHighlightGuide = !state.builderHighlightGuide;
          if (state.builderHighlightGuide && state.builderSubTab === 'guides') {
            state.builderSubTab = 'cards';
          }
          renderBuilder();
          return;
        }
        const cardBtn = e.target.closest('button[data-action="builder-toggle-card"]');
        if (cardBtn) {
          const f = cardBtn.dataset.file;
          const idx = state.builderSelectedCards.indexOf(f);
          if (idx >= 0) {
            state.builderSelectedCards.splice(idx, 1);
          } else {
            if (state.builderSelectedCards.length >= Number(state.builderHandLimit || 10)) {
              showToast(`Hand limit reached (${state.builderHandLimit} cards)`, true);
              return;
            }
            state.builderSelectedCards.push(f);
          }
          renderBuilder();
          return;
        }
        const loadBtn = e.target.closest('button[data-action="builder-load-build"]');
        if (loadBtn) {
          const b = state.builderSavedBuilds[loadBtn.dataset.key];
          if (b) {
            state.builderClass = b.charClass;
            state.builderCharName = b.charName || '';
            state.builderLevel = b.level || 1;
            state.builderHandLimit = b.handLimit || 10;
            state.builderSelectedCards = Array.isArray(b.cards) ? b.cards.slice() : [];
            renderBuilder();
            showToast(`Loaded build: ${b.charName || b.charClass}`);
          }
          return;
        }
        if (e.target.closest('button[data-action="builder-retry"]')) {
          gh2eCardFetchStatus = 'idle';
          ensureCardIndexLoaded();
        }
      });
      const builderShowLockedEl = document.getElementById('builder-show-locked');
      if (builderShowLockedEl) {
        builderShowLockedEl.addEventListener('change', (e) => {
          state.builderShowLocked = e.target.checked;
          renderBuilder();
        });
      }
      document.getElementById('builder-char-name').addEventListener('input', (e) => {
        state.builderCharName = e.target.value;
      });
      document.getElementById('builder-level').addEventListener('change', (e) => {
        state.builderLevel = Number(e.target.value);
        renderBuilder();
      });
      document.getElementById('builder-hand-limit').addEventListener('change', (e) => {
        state.builderHandLimit = Math.max(1, Math.min(20, Number(e.target.value) || 10));
        renderBuilder();
      });
      document.getElementById('builder-toggle-selected').addEventListener('click', () => {
        state.builderSelectedOnly = !state.builderSelectedOnly;
        renderBuilder();
      });
      document.getElementById('builder-toggle-mat').addEventListener('click', () => {
        state.builderShowMat = !state.builderShowMat;
        renderBuilder();
      });
      const builderSubtabCardsBtn = document.getElementById('builder-subtab-cards');
      if (builderSubtabCardsBtn) {
        builderSubtabCardsBtn.addEventListener('click', () => {
          state.builderSubTab = 'cards';
          renderBuilder();
        });
      }
      const builderSubtabGuidesBtn = document.getElementById('builder-subtab-guides');
      if (builderSubtabGuidesBtn) {
        builderSubtabGuidesBtn.addEventListener('click', () => {
          state.builderSubTab = 'guides';
          renderBuilder();
        });
      }
      document.getElementById('builder-clear-hand').addEventListener('click', () => {
        state.builderSelectedCards = [];
        renderBuilder();
      });
      document.getElementById('builder-save-build').addEventListener('click', () => {
        const key = (state.builderCharName || state.builderClass).trim();
        state.builderSavedBuilds[key] = {
          charName: state.builderCharName.trim(),
          charClass: state.builderClass,
          level: state.builderLevel,
          handLimit: state.builderHandLimit,
          cards: state.builderSelectedCards.slice()
        };
        saveBuilderBuilds();
        renderBuilder();
        showToast(`Saved build for ${key}`);
      });
    }


    if (typeof initCombatEvents === 'function') {
      initCombatEvents();
    }

    if (typeof initFlowchartEvents === 'function') {
      initFlowchartEvents();
    }


    if (typeof initWorldMapInteractions === 'function') {
      initWorldMapInteractions();
    }

    if (IS_GM) {
    const exportBtn = document.getElementById('export-json-btn');
    const importBtn = document.getElementById('import-json-btn');
    const importInput = document.getElementById('import-json-input');

    function buildCampaignPayload(bumpVersion = false) {
      const completedSet = new Set(getCompletedScenarios().map(sc => sc.number));
      const exportedScenarios = CAMPAIGN_SCENARIOS.map(sc => {
        if (sc.entryType === 'character') return Object.assign({}, sc);
        const isBlk = sc.status === 'blocked' || sc.blocked === true;
        return Object.assign({}, sc, { status: completedSet.has(sc.number) ? 'complete' : (isBlk ? 'blocked' : 'unlocked') });
      });
      const exportedParty = JSON.parse(JSON.stringify(PARTY_MEMBERS));
      Object.keys(state.partyCustom || {}).forEach(id => {
        const custom = state.partyCustom[id];
        ['current', 'previous'].forEach(group => {
          const list = exportedParty[group] || [];
          const found = list.find(m => m.id === id);
          if (found) {
            if (custom.bio !== undefined) found.bio = custom.bio;
            if (custom.profileImage !== undefined) found.profileImage = custom.profileImage;
            if (custom.level !== undefined) {
              const lv = Math.max(1, Math.min(9, Number(custom.level) || 3));
              found.level = lv;
            }
          }
        });
      });
      (exportedParty.current || []).forEach(m => {
        if (typeof getEffectivePartyLevel === 'function') {
          m.level = getEffectivePartyLevel(m);
        }
      });
      if (bumpVersion) CAMPAIGN_VERSION = (CAMPAIGN_VERSION || 1) + 1;
      return {
        version: CAMPAIGN_VERSION,
        updatedAt: new Date().toISOString(),
        scenarios: exportedScenarios,
        organizations: ORGANIZATIONS,
        partyMembers: exportedParty,
        figureBios: FIGURE_BIOS,
        campaignSheet: typeof CAMPAIGN_SHEET !== 'undefined' ? CAMPAIGN_SHEET : null,
        readSections: typeof CAMPAIGN_READ_SECTIONS !== 'undefined' ? CAMPAIGN_READ_SECTIONS : [],
        eventDecks: typeof CAMPAIGN_EVENT_DECKS !== 'undefined' ? CAMPAIGN_EVENT_DECKS : { road: { inDeck: [], drawn: [], completed: [], log: [] }, city: { inDeck: [], drawn: [], completed: [], log: [] } }
      };
    }

    let __activeEditTarget = null;
    function openScenarioEditModal(id) {
      const sc = CAMPAIGN_SCENARIOS.find(x => String(x.id) === String(id));
      if (!sc) return;
      __activeEditTarget = { type: 'scenario', id: sc.id };
      document.getElementById('master-edit-title').textContent = sc.number !== null && sc.number !== undefined ? `Edit Scenario ${sc.number}` : 'Edit Timeline Event';
      const concEvents = sc.conclusion && Array.isArray(sc.conclusion.events) ? sc.conclusion.events.join('\n') : '';
      const rewLabels = Array.isArray(sc.rewards) ? sc.rewards.map(r => r.label).join('\n') : '';
      document.getElementById('master-edit-body').innerHTML = `
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div class="sm:col-span-2">
            <label class="block text-xs text-stone-400 mb-1">Title</label>
            <input id="edit-sc-title" type="text" value="${escapeHtml(sc.title || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div>
            <label class="block text-xs text-stone-400 mb-1">Category</label>
            <input id="edit-sc-category" type="text" value="${escapeHtml(sc.category || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div>
            <label class="block text-xs text-stone-400 mb-1">Map Coordinate (e.g. K1)</label>
            <input id="edit-sc-map" type="text" value="${escapeHtml(sc.mapCoord || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div>
            <label class="block text-xs text-stone-400 mb-1">Unlocked By</label>
            <input id="edit-sc-unlocked" type="text" value="${escapeHtml(sc.unlockedBy || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div>
            <label class="block text-xs text-stone-400 mb-1">Designer</label>
            <input id="edit-sc-designer" type="text" value="${escapeHtml(sc.designer || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs text-stone-400 mb-1">Goals</label>
            <input id="edit-sc-goals" type="text" value="${escapeHtml(sc.goals || '')}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs text-stone-400 mb-1">Introduction / Summary (one paragraph per line)</label>
            <textarea id="edit-sc-summary" rows="4" class="w-full px-3 py-2 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60">${escapeHtml((sc.summary || []).join('\n'))}</textarea>
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs text-stone-400 mb-1">Conclusion Events (one per line)</label>
            <textarea id="edit-sc-conclusion" rows="3" class="w-full px-3 py-2 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60">${escapeHtml(concEvents)}</textarea>
          </div>
          <div class="sm:col-span-2">
            <label class="block text-xs text-stone-400 mb-1">Rewards (one per line; preserves existing reward types/icons)</label>
            <textarea id="edit-sc-rewards" rows="3" class="w-full px-3 py-2 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60">${escapeHtml(rewLabels)}</textarea>
          </div>
        </div>
      `;
      document.getElementById('master-edit-modal').classList.remove('hidden');
    }

    function openFigureEditModal(name) {
      const bioObj = FIGURE_BIOS[name];
      if (!bioObj) return;
      __activeEditTarget = { type: 'figure', name };
      document.getElementById('master-edit-title').textContent = `Edit Bio — ${name}`;
      document.getElementById('master-edit-body').innerHTML = `
        <div class="space-y-3">
          <div>
            <label class="block text-xs text-stone-400 mb-1">Display Name</label>
            <input id="edit-fig-name" type="text" value="${escapeHtml(bioObj.displayName || name)}" class="w-full px-3 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60" />
          </div>
          <div>
            <label class="block text-xs text-stone-400 mb-1">Bio</label>
            <textarea id="edit-fig-bio" rows="5" class="w-full px-3 py-2 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 text-xs focus:outline-none focus:border-amber-500/60">${escapeHtml(bioObj.bio || '')}</textarea>
          </div>
        </div>
      `;
      document.getElementById('master-edit-modal').classList.remove('hidden');
    }

    document.getElementById('master-edit-close').addEventListener('click', () => document.getElementById('master-edit-modal').classList.add('hidden'));
    document.getElementById('master-edit-cancel').addEventListener('click', () => document.getElementById('master-edit-modal').classList.add('hidden'));
    document.getElementById('master-edit-save').addEventListener('click', () => {
      if (!__activeEditTarget) return;
      if (__activeEditTarget.type === 'scenario') {
        const sc = CAMPAIGN_SCENARIOS.find(x => String(x.id) === String(__activeEditTarget.id));
        if (sc) {
          sc.title = document.getElementById('edit-sc-title').value.trim();
          sc.category = document.getElementById('edit-sc-category').value.trim();
          sc.mapCoord = document.getElementById('edit-sc-map').value.trim() || undefined;
          sc.unlockedBy = document.getElementById('edit-sc-unlocked').value.trim() || undefined;
          sc.designer = document.getElementById('edit-sc-designer').value.trim() || undefined;
          sc.goals = document.getElementById('edit-sc-goals').value.trim() || undefined;
          sc.summary = document.getElementById('edit-sc-summary').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          const concLines = document.getElementById('edit-sc-conclusion').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          if (concLines.length > 0) {
            if (!sc.conclusion) sc.conclusion = { heading: 'Conclusion', events: [] };
            sc.conclusion.events = concLines;
          } else {
            sc.conclusion = null;
          }
          const rewLines = document.getElementById('edit-sc-rewards').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          sc.rewards = rewLines.map((lbl, idx) => {
            const prev = (sc.rewards && sc.rewards[idx]) ? Object.assign({}, sc.rewards[idx]) : { type: 'Note' };
            prev.label = lbl;
            return prev;
          });
          state.scenarioEdits[sc.id] = {
            title: sc.title, category: sc.category, mapCoord: sc.mapCoord,
            unlockedBy: sc.unlockedBy, designer: sc.designer, goals: sc.goals,
            summary: sc.summary, conclusion: sc.conclusion, rewards: sc.rewards
          };
          saveUiState();
          render();
          showToast('Saved entry changes (click Export JSON or Publish to share)');
        }
      } else if (__activeEditTarget.type === 'figure') {
        const name = __activeEditTarget.name;
        if (name) {
          if (!FIGURE_BIOS[name]) FIGURE_BIOS[name] = { displayName: name, bio: '' };
          FIGURE_BIOS[name].displayName = document.getElementById('edit-fig-name').value.trim() || name;
          FIGURE_BIOS[name].bio = document.getElementById('edit-fig-bio').value.trim();
          state.figureEdits[name] = { displayName: FIGURE_BIOS[name].displayName, bio: FIGURE_BIOS[name].bio };
          saveUiState();
          render();
          showToast(`Updated bio for ${name}`);
        }
      }
      document.getElementById('master-edit-modal').classList.add('hidden');
    });

    document.getElementById('main-content').addEventListener('click', (e) => {
      const editScBtn = e.target.closest('button[data-action="edit-scenario"]');
      if (editScBtn) {
        openScenarioEditModal(editScBtn.dataset.id);
        return;
      }
      const editFigBtn = e.target.closest('button[data-action="edit-figure"]');
      if (editFigBtn) {
        openFigureEditModal(editFigBtn.dataset.name);
      }
    });


    const addEntryBtn = document.getElementById('add-entry-btn');
    const addEntryModal = document.getElementById('add-entry-modal');
    if (addEntryBtn && addEntryModal) {
      let addMode = 'character';
      const btnSc = document.getElementById('add-type-scenario');
      const btnCh = document.getElementById('add-type-character');
      const fieldsSc = document.getElementById('add-scenario-fields');
      const fieldsCh = document.getElementById('add-character-fields');
      const setAddMode = (mode) => {
        addMode = mode;
        const activeCls = 'px-3 py-1 rounded font-medium bg-red-900/45 text-amber-200 border border-amber-500/50';
        const idleCls = 'px-3 py-1 rounded font-medium text-stone-400 hover:text-stone-200 border border-transparent';
        btnSc.className = mode === 'scenario' ? activeCls : idleCls;
        btnCh.className = mode === 'character' ? activeCls : idleCls;
        fieldsSc.classList.toggle('hidden', mode !== 'scenario');
        fieldsCh.classList.toggle('hidden', mode !== 'character');
      };
      btnSc.addEventListener('click', () => setAddMode('scenario'));
      btnCh.addEventListener('click', () => setAddMode('character'));
      let addMatchedDbEntry = null;
      const addScHintEl = document.getElementById('add-sc-db-hint');
      const clearAddForms = () => {
        addMatchedDbEntry = null;
        ['add-sc-number', 'add-sc-title', 'add-sc-map', 'add-sc-complexity', 'add-sc-unlocked', 'add-sc-designer', 'add-sc-goals', 'add-sc-summary', 'add-ch-title', 'add-ch-source', 'add-ch-unlocks-sc', 'add-ch-summary'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.value = '';
        });
        if (addScHintEl) { addScHintEl.textContent = ''; addScHintEl.classList.add('hidden'); }
      };

      const prefillScenarioFromDb = (rawVal) => {
        const key = String(rawVal || '').trim();
        const dbItem = (typeof SCENARIO_DATABASE !== 'undefined' && SCENARIO_DATABASE[key]) ? SCENARIO_DATABASE[key] : null;
        if (dbItem) {
          addMatchedDbEntry = dbItem;
          document.getElementById('add-sc-title').value = dbItem.title || '';
          document.getElementById('add-sc-map').value = dbItem.mapCoord || '';
          document.getElementById('add-sc-complexity').value = dbItem.complexity || '';
          document.getElementById('add-sc-unlocked').value = dbItem.unlockedBy || '';
          document.getElementById('add-sc-designer').value = dbItem.designer || '';
          document.getElementById('add-sc-goals').value = dbItem.goals || '';
          document.getElementById('add-sc-summary').value = Array.isArray(dbItem.summary) ? dbItem.summary.join('\n') : '';
          if (addScHintEl) {
            addScHintEl.textContent = `✓ Auto-populated from Scenario Database (#${key}: ${dbItem.title})`;
            addScHintEl.classList.remove('hidden');
          }
          return;
        }
        if (addMatchedDbEntry) {
          addMatchedDbEntry = null;
          ['add-sc-title', 'add-sc-map', 'add-sc-complexity', 'add-sc-unlocked', 'add-sc-designer', 'add-sc-goals', 'add-sc-summary'].forEach(id => {
            const el = document.getElementById(id);
            if (el) el.value = '';
          });
        }
        const xhTitle = (typeof XHAVEN_GH2 !== 'undefined' && XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[key]) || '';
        if (xhTitle) {
          document.getElementById('add-sc-title').value = xhTitle;
          if (addScHintEl) {
            addScHintEl.textContent = `Title pre-filled from GH2e index (#${key})`;
            addScHintEl.classList.remove('hidden');
          }
        } else if (addScHintEl) {
          addScHintEl.textContent = '';
          addScHintEl.classList.add('hidden');
        }
      };

      const addScNumberInput = document.getElementById('add-sc-number');
      if (addScNumberInput) {
        addScNumberInput.addEventListener('input', (ev) => prefillScenarioFromDb(ev.target.value));
        addScNumberInput.addEventListener('change', (ev) => prefillScenarioFromDb(ev.target.value));
      }

      addEntryBtn.addEventListener('click', () => {
        clearAddForms();
        setAddMode('character');
        addEntryModal.classList.remove('hidden');
      });
      document.getElementById('add-entry-close').addEventListener('click', () => addEntryModal.classList.add('hidden'));
      document.getElementById('add-entry-cancel').addEventListener('click', () => addEntryModal.classList.add('hidden'));
      document.getElementById('add-entry-save').addEventListener('click', () => {
        let entry;
        if (addMode === 'scenario') {
          const numRaw = document.getElementById('add-sc-number').value.trim();
          const title = document.getElementById('add-sc-title').value.trim();
          if (!numRaw || !title) {
            showToast('Please enter both Scenario # and Title.', true);
            return;
          }
          const num = Number(numRaw);
          if (CAMPAIGN_SCENARIOS.some(x => x && x.entryType !== 'character' && Number(x.number) === num)) {
            showToast(`Scenario #${num} is already in the campaign.`, true);
            return;
          }
          const dbSrc = (addMatchedDbEntry && Number(addMatchedDbEntry.number) === num) ? addMatchedDbEntry : null;
          const pendingConclusion = (dbSrc && dbSrc.conclusion)
            ? Object.assign({}, JSON.parse(JSON.stringify(dbSrc.conclusion)), { pending: true })
            : null;
          const pendingRewards = (dbSrc && Array.isArray(dbSrc.rewards))
            ? JSON.parse(JSON.stringify(dbSrc.rewards))
            : [];
          entry = {
            id: dbSrc ? (dbSrc.id || `scenario-${num}`) : `scenario-${num}`,
            number: num,
            title,
            category: 'Scenario',
            status: 'unlocked',
            mapCoord: document.getElementById('add-sc-map').value.trim() || undefined,
            complexity: document.getElementById('add-sc-complexity').value.trim() || undefined,
            unlockedBy: document.getElementById('add-sc-unlocked').value.trim() || 'Campaign Event',
            designer: document.getElementById('add-sc-designer').value.trim() || undefined,
            sourcePage: dbSrc && dbSrc.sourcePage ? dbSrc.sourcePage : undefined,
            goals: document.getElementById('add-sc-goals').value.trim() || undefined,
            summary: document.getElementById('add-sc-summary').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
            locations: dbSrc && Array.isArray(dbSrc.locations) ? dbSrc.locations.slice() : [],
            figures: dbSrc && Array.isArray(dbSrc.figures) ? JSON.parse(JSON.stringify(dbSrc.figures)) : [],
            conclusion: pendingConclusion,
            ...(pendingRewards.length ? { rewardsPending: true } : {}),
            rewards: pendingRewards
          };
        } else {
          const title = document.getElementById('add-ch-title').value.trim();
          if (!title) {
            showToast('Please enter an Event title.', true);
            return;
          }
          const unlocksRaw = (document.getElementById('add-ch-unlocks-sc')?.value || '').trim();
          const eventRewards = [];
          if (unlocksRaw && /^\d+$/.test(unlocksRaw)) {
            const uNum = Number(unlocksRaw);
            const uDb = (typeof SCENARIO_DATABASE !== 'undefined' && SCENARIO_DATABASE[String(uNum)]) ? SCENARIO_DATABASE[String(uNum)] : null;
            const uTitle = (uDb && uDb.title) || (typeof XHAVEN_GH2 !== 'undefined' && XHAVEN_GH2.scenarioNames && XHAVEN_GH2.scenarioNames[String(uNum)]) || `Scenario ${uNum}`;
            eventRewards.push({ type: 'New Scenario', label: uTitle, scenarioNumber: uNum });
            if (!CAMPAIGN_SCENARIOS.some(x => x && x.entryType !== 'character' && Number(x.number) === uNum)) {
              const unlockedStub = {
                id: `scenario-${uNum}`,
                number: uNum,
                status: 'unlocked',
                title: uTitle,
                category: 'Scenario',
                mapCoord: (uDb && uDb.mapCoord) || undefined,
                unlockedBy: (document.getElementById('add-ch-source').value.trim() ? `${title} (${document.getElementById('add-ch-source').value.trim()})` : title),
                locations: (uDb && Array.isArray(uDb.locations)) ? uDb.locations.slice() : [],
                figures: (uDb && Array.isArray(uDb.figures)) ? JSON.parse(JSON.stringify(uDb.figures)) : [],
                summary: (uDb && Array.isArray(uDb.summary)) ? uDb.summary.slice() : [],
                conclusion: (uDb && uDb.conclusion) ? Object.assign({}, JSON.parse(JSON.stringify(uDb.conclusion)), { pending: true }) : null,
                ...(uDb && Array.isArray(uDb.rewards) && uDb.rewards.length ? { rewardsPending: true } : {}),
                rewards: (uDb && Array.isArray(uDb.rewards)) ? JSON.parse(JSON.stringify(uDb.rewards)) : []
              };
              CAMPAIGN_SCENARIOS.push(unlockedStub);
              state.addedEntries.push(unlockedStub);
            }
          }
          entry = {
            id: `custom-char-${Date.now()}`,
            entryType: 'character',
            icon: document.getElementById('add-ch-icon').value,
            number: null,
            title,
            category: 'Character Event',
            status: 'complete',
            sourcePage: document.getElementById('add-ch-source').value.trim() || undefined,
            summary: document.getElementById('add-ch-summary').value.split(/\r?\n/).map(x => x.trim()).filter(Boolean),
            locations: [],
            figures: [],
            conclusion: null,
            rewards: eventRewards
          };
        }
        CAMPAIGN_SCENARIOS.push(entry);
        state.addedEntries.push(entry);
        state.dirtyCampaign = true;
        if (typeof buildCampaignPayload === 'function') {
          state.savedCampaignSnapshot = buildCampaignPayload(false);
        }
        saveUiState();
        render();
        addEntryModal.classList.add('hidden');
        showToast(addMode === 'scenario' ? `Unlocked Scenario #${entry.number}: ${entry.title}` : `Logged Event: ${entry.title}`);
      });
    }

    const editJsonBtn = document.getElementById('edit-json-btn');
    const jsonModal = document.getElementById('json-editor-modal');
    const jsonTextarea = document.getElementById('json-editor-textarea');
    if (editJsonBtn && jsonModal && jsonTextarea) {
      editJsonBtn.addEventListener('click', () => {
        jsonTextarea.value = JSON.stringify(buildCampaignPayload(false), null, 2);
        jsonModal.classList.remove('hidden');
      });
      document.getElementById('json-editor-close').addEventListener('click', () => jsonModal.classList.add('hidden'));
      document.getElementById('json-editor-cancel').addEventListener('click', () => jsonModal.classList.add('hidden'));
      document.getElementById('json-replace-all-btn').addEventListener('click', () => {
        const findVal = document.getElementById('json-find-input').value;
        const repVal = document.getElementById('json-replace-input').value;
        if (!findVal) return;
        const count = jsonTextarea.value.split(findVal).length - 1;
        jsonTextarea.value = jsonTextarea.value.split(findVal).join(repVal);
        showToast(`Replaced ${count} occurrence(s)`);
      });
      document.getElementById('json-editor-apply').addEventListener('click', () => {
        try {
          const parsed = JSON.parse(jsonTextarea.value);
          if (!applyCampaignPayload(parsed, true, true)) {
            showToast('Invalid campaign JSON structure.', true);
            return;
          }
          state.scenarioEdits = {};
          state.figureEdits = {};
          state.addedEntries = [];
          saveUiState();
          render();
          jsonModal.classList.add('hidden');
          showToast('Applied JSON changes in Master');
        } catch (err) {
          showToast('JSON syntax error: ' + err.message, true);
        }
      });
    }

    const publishGhBtn = document.getElementById('publish-gh-btn');
    const ghModal = document.getElementById('github-publish-modal');
    if (publishGhBtn && ghModal) {
      const GH_CFG_KEY = 'gh2e_github_cfg_v1';
      publishGhBtn.addEventListener('click', () => {
        try {
          const cfg = JSON.parse(localStorage.getItem(GH_CFG_KEY) || '{}');
          if (cfg.repo) document.getElementById('gh-repo-input').value = cfg.repo;
          if (cfg.branch) document.getElementById('gh-branch-input').value = cfg.branch;
          if (cfg.path) document.getElementById('gh-path-input').value = cfg.path;
          if (cfg.token) document.getElementById('gh-token-input').value = cfg.token;
        } catch (e) {}
        document.getElementById('gh-publish-status').textContent = '';
        ghModal.classList.remove('hidden');
      });
      document.getElementById('gh-publish-close').addEventListener('click', () => ghModal.classList.add('hidden'));
      document.getElementById('gh-publish-cancel').addEventListener('click', () => ghModal.classList.add('hidden'));
      document.getElementById('gh-publish-submit').addEventListener('click', async () => {
        const rawRepo = document.getElementById('gh-repo-input').value.trim();
        const repo = rawRepo
          .replace(/^https?:\/\/(?:www\.)?github\.com\//i, '')
          .replace(/\.git$/i, '')
          .replace(/^\/+|\/+$/g, '');
        const branch = document.getElementById('gh-branch-input').value.trim() || 'main';
        const path = (document.getElementById('gh-path-input').value.trim() || 'campaign.json').replace(/^\/+/, '');
        const token = document.getElementById('gh-token-input').value.trim();
        const message = document.getElementById('gh-msg-input').value.trim() || 'Update campaign.json';
        const statusEl = document.getElementById('gh-publish-status');
        if (!repo || !repo.includes('/') || !token) {
          statusEl.textContent = 'Please enter repository as owner/repo (e.g. beststryve/ExCineribus) and a fine-grained GitHub token.';
          statusEl.className = 'text-[11px] text-red-400';
          return;
        }
        try {
          localStorage.setItem(GH_CFG_KEY, JSON.stringify({ repo, branch, path, token }));
        } catch (e) {}
        statusEl.textContent = 'Publishing to GitHub...';
        statusEl.className = 'text-[11px] text-amber-300';
        try {
          const apiBase = `https://api.github.com/repos/${repo}/contents/${path}`;
          const headers = {
            'Authorization': `Bearer ${token}`,
            'Accept': 'application/vnd.github+json',
            'Content-Type': 'application/json',
            'X-GitHub-Api-Version': '2022-11-28'
          };
          let sha = undefined;
          let remoteVersion = 0;
          const getRes = await fetch(`${apiBase}?ref=${encodeURIComponent(branch)}&_t=${Date.now()}`, {
            headers,
            cache: 'no-store'
          });
          if (getRes.ok) {
            const metaText = await getRes.text();
            let meta = {};
            try { meta = JSON.parse(metaText); } catch (pe) {}
            sha = meta.sha;
            try {
              if (meta.content) {
                const rawB64 = String(meta.content).replace(/\s+/g, '');
                const binStr = atob(rawB64);
                const u8 = new Uint8Array(binStr.length);
                for (let i = 0; i < binStr.length; i++) u8[i] = binStr.charCodeAt(i);
                const remoteObj = JSON.parse(new TextDecoder().decode(u8));
                if (remoteObj && typeof remoteObj.version === 'number') remoteVersion = remoteObj.version;
              }
            } catch (parseErr) {}
          } else if (getRes.status !== 404) {
            const errTxt = await getRes.text().catch(() => '');
            let errMsg = `HTTP ${getRes.status}`;
            try { const ej = JSON.parse(errTxt); if (ej.message) errMsg = `${ej.message} (HTTP ${getRes.status})`; } catch (_) {}
            throw new Error(errMsg);
          }
          CAMPAIGN_VERSION = Math.max(CAMPAIGN_VERSION || 1, remoteVersion || 0);
          const payload = buildCampaignPayload(true);
          const jsonStr = JSON.stringify(payload, null, 2);
          const bytes = new TextEncoder().encode(jsonStr);
          const chunks = [];
          for (let i = 0; i < bytes.length; i += 0x8000) {
            chunks.push(String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)));
          }
          const contentB64 = btoa(chunks.join(''));
          const putRes = await fetch(apiBase, {
            method: 'PUT',
            headers,
            cache: 'no-store',
            body: JSON.stringify({ message, content: contentB64, branch, ...(sha ? { sha } : {}) })
          });
          if (!putRes.ok) {
            const errTxt = await putRes.text().catch(() => '');
            let errMsg = `HTTP ${putRes.status}`;
            try { const ej = JSON.parse(errTxt); if (ej.message) errMsg = `${ej.message} (HTTP ${putRes.status})`; } catch (_) {}
            throw new Error(errMsg);
          }
          applyCampaignPayload(payload, true, false);
          render();
          ghModal.classList.add('hidden');
          showToast(`Published campaign.json (v${payload.version}) to GitHub!`);
        } catch (err) {
          statusEl.textContent = `Publish failed: ${err.message}`;
          statusEl.className = 'text-[11px] text-red-400';
        }
      });
    }

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const payload = buildCampaignPayload(true);
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'campaign.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast(`Exported campaign.json (v${CAMPAIGN_VERSION})`);
      });
    }
    if (importBtn && importInput) {
      importBtn.addEventListener('click', () => importInput.click());
      importInput.addEventListener('change', () => {
        const file = importInput.files && importInput.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const parsed = JSON.parse(reader.result);
            if (!applyCampaignPayload(parsed, true, true)) {
              showToast('Invalid campaign JSON file.', true);
              return;
            }
            render();
            showToast(`Imported campaign.json (v${CAMPAIGN_VERSION})`);
          } catch (err) {
            showToast('Could not parse JSON file.', true);
          } finally {
            importInput.value = '';
          }
        };
        reader.readAsText(file);
      });
    }

    }

    render();

    const gmToolsBtn = document.getElementById('gm-tools-btn');
    const gmToolsMenu = document.getElementById('gm-tools-menu');
    if (gmToolsBtn && gmToolsMenu) {
      gmToolsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        gmToolsMenu.classList.toggle('hidden');
      });
      gmToolsMenu.addEventListener('click', () => gmToolsMenu.classList.add('hidden'));
      document.addEventListener('click', () => gmToolsMenu.classList.add('hidden'));
    }

    const syncBtn = document.getElementById('sync-campaign-btn');
    if (syncBtn) {
      syncBtn.addEventListener('click', () => syncExternalCampaign(true));
    }
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && Date.now() - __lastSyncCheck > 15000) {
        syncExternalCampaign(false);
      }
    });

    function hideSplash() {
      const splash = document.getElementById('app-splash');
      if (!splash || splash.dataset.dismissed) return;
      splash.dataset.dismissed = '1';
      splash.style.opacity = '0';
      splash.style.pointerEvents = 'none';
      setTimeout(() => { splash.style.display = 'none'; }, 220);
    }

    async function initWithSplash() {
      const splash = document.getElementById('app-splash');
      const isEmbedded = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
      if (isEmbedded || !window.location || !window.location.protocol.startsWith('http')) {
        if (splash) { splash.dataset.dismissed = '1'; splash.style.display = 'none'; }
        return;
      }
      setTimeout(hideSplash, 850);
      try {
        const minWait = new Promise(r => setTimeout(r, 180));
        const maxWait = new Promise(r => setTimeout(r, 700));
        await Promise.race([
          Promise.all([syncExternalCampaign(false), minWait]),
          maxWait
        ]);
      } finally {
        hideSplash();
      }
    }

    const gmLockBtn = document.getElementById('gm-lock-btn');
    const gmPinModal = document.getElementById('gm-pin-modal');
    if (gmLockBtn && gmPinModal) {
      gmLockBtn.addEventListener('click', () => {
        document.getElementById('gm-new-pin-input').value = '';
        document.getElementById('gm-pin-modal-msg').textContent = '';
        gmPinModal.classList.remove('hidden');
      });
      document.getElementById('gm-pin-modal-close').addEventListener('click', () => gmPinModal.classList.add('hidden'));
      document.getElementById('gm-pin-modal-cancel').addEventListener('click', () => gmPinModal.classList.add('hidden'));
      document.getElementById('gm-lock-now-btn').addEventListener('click', () => {
        try {
          sessionStorage.removeItem(GM_UNLOCKED_KEY);
          localStorage.removeItem(GM_UNLOCKED_KEY);
        } catch (e) {}
        gmPinModal.classList.add('hidden');
        const gate = document.getElementById('gm-pin-gate');
        if (gate) {
          gate.style.display = 'flex';
          const err = document.getElementById('gm-pin-error');
          if (err) err.textContent = '';
          const dots = document.getElementById('gm-pin-dots');
          if (dots) Array.from(dots.children).forEach(d => d.className = 'w-3.5 h-3.5 rounded-full border border-stone-600 bg-[#211216]');
        }
      });
      document.getElementById('gm-save-pin-btn').addEventListener('click', () => {
        const val = document.getElementById('gm-new-pin-input').value.trim();
        const msgEl = document.getElementById('gm-pin-modal-msg');
        if (!/^\d{4}$/.test(val)) {
          msgEl.textContent = 'PIN must be exactly 4 digits.';
          msgEl.className = 'text-[11px] text-red-400';
          return;
        }
        const nh = hashGmPin(val);
        try {
          localStorage.setItem(GM_PIN_HASH_KEY, nh);
          sessionStorage.setItem(GM_UNLOCKED_KEY, nh);
        } catch (e) {}
        gmPinModal.classList.add('hidden');
        showToast('GM PIN updated');
      });
    }

    if (typeof syncPartyLevelsToCombat === 'function') syncPartyLevelsToCombat();
    if (typeof populateCombatScenarioPicker === 'function') populateCombatScenarioPicker();
    initWithSplash();
