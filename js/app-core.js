const IS_GM = (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'player')
  ? false
  : ((typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'gm') || Boolean(typeof document !== 'undefined' && document.getElementById('gm-tools-btn')));
    const STORAGE_KEY = IS_GM ? 'gh2e_master_ui_v1' : 'gh2e_player_ui_v1';
    const LEGACY_STORAGE_KEY = 'gh2e_timeline_ui_v1';
    let state = {
      activeTab: 'home',
      search: '',
      pinnedOnly: false,
      expandedIds: new Set(),
      unlockExpandedIds: new Set(),
      partyExpandedIds: new Set(),
      mapMode: 'world',
      mapFilter: 'all',
      showMapJourney: false,
      showCityDistrictLabels: true,
      selectedCityLocation: null,
      mapZoom: 1,
      fcFilter: 'all',
      fcZoom: 1,
      fcPanX: 20,
      fcPanY: 20,
      fcInitialized: false,
      selectedFlowchartNode: null,
      mapPanX: 0,
      mapPanY: 0,
      selectedMapScenario: 42,
      builderClass: 'Sawbones',
      builderShowLocked: false,
      builderSelectedOnly: false,
      builderShowMat: false,
      builderSubTab: 'cards',
      builderActiveGuideId: null,
      builderHighlightGuide: false,
      builderLevel: 1,
      builderHandLimit: 10,
      builderCharName: '',
      builderSelectedCards: [],
      builderSavedBuilds: {},
      pinnedIds: new Set(),
      completedNumbers: new Set(),
      completedOrder: [],
      partyCustom: {},
      scenarioEdits: {},
      figureEdits: {},
      addedEntries: [],
      dirtyCampaign: false,
      savedCampaignSnapshot: null
    };

    try {
      let saved = localStorage.getItem(STORAGE_KEY);
      if (!saved && IS_GM) {
        saved = localStorage.getItem(LEGACY_STORAGE_KEY);
        if (saved) localStorage.setItem(STORAGE_KEY, saved);
      }
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.campaignVersion === 'number') CAMPAIGN_VERSION = parsed.campaignVersion;
        if (typeof parsed.campaignUpdatedAt === 'string') CAMPAIGN_UPDATED_AT = parsed.campaignUpdatedAt;
        if (parsed.savedCampaignSnapshot && Array.isArray(parsed.savedCampaignSnapshot.scenarios)) {
          state.savedCampaignSnapshot = parsed.savedCampaignSnapshot;
          CAMPAIGN_SCENARIOS = parsed.savedCampaignSnapshot.scenarios;
          if (Array.isArray(parsed.savedCampaignSnapshot.organizations)) ORGANIZATIONS = parsed.savedCampaignSnapshot.organizations;
          if (parsed.savedCampaignSnapshot.partyMembers && typeof parsed.savedCampaignSnapshot.partyMembers === 'object') PARTY_MEMBERS = parsed.savedCampaignSnapshot.partyMembers;
          if (parsed.savedCampaignSnapshot.figureBios && typeof parsed.savedCampaignSnapshot.figureBios === 'object') FIGURE_BIOS = parsed.savedCampaignSnapshot.figureBios;
          if (parsed.savedCampaignSnapshot.campaignSheet && typeof parsed.savedCampaignSnapshot.campaignSheet === 'object') CAMPAIGN_SHEET = parsed.savedCampaignSnapshot.campaignSheet;
          if (Array.isArray(parsed.savedCampaignSnapshot.readSections)) CAMPAIGN_READ_SECTIONS = parsed.savedCampaignSnapshot.readSections;
          if (parsed.savedCampaignSnapshot.eventDecks && typeof parsed.savedCampaignSnapshot.eventDecks === 'object') CAMPAIGN_EVENT_DECKS = parsed.savedCampaignSnapshot.eventDecks;
        }
        if (typeof parsed.dirtyCampaign === 'boolean') state.dirtyCampaign = parsed.dirtyCampaign;
        if (Array.isArray(parsed.pinnedIds)) {
          state.pinnedIds = new Set(parsed.pinnedIds);
        }
        if (Array.isArray(parsed.completedNumbers)) {
          state.completedNumbers = new Set(parsed.completedNumbers);
        }
        if (Array.isArray(parsed.completedOrder)) {
          state.completedOrder = parsed.completedOrder;
          if (!parsed.savedCampaignSnapshot) {
            state.completedOrder.forEach(num => {
              const sc = CAMPAIGN_SCENARIOS.find(x => x && x.entryType !== 'character' && Number(x.number) === Number(num));
              if (sc) moveScenarioToCompletedEnd(sc);
            });
          }
        }
        if (parsed.partyCustom && typeof parsed.partyCustom === 'object') {
          state.partyCustom = parsed.partyCustom;
        }
        if (parsed.scenarioEdits && typeof parsed.scenarioEdits === 'object') {
          state.scenarioEdits = parsed.scenarioEdits;
          Object.keys(state.scenarioEdits).forEach(id => {
            const sc = CAMPAIGN_SCENARIOS.find(x => String(x.id) === String(id));
            if (sc) Object.assign(sc, state.scenarioEdits[id]);
          });
        }
        if (parsed.figureEdits && typeof parsed.figureEdits === 'object') {
          state.figureEdits = parsed.figureEdits;
          Object.keys(state.figureEdits).forEach(name => {
            if (FIGURE_BIOS[name]) Object.assign(FIGURE_BIOS[name], state.figureEdits[name]);
          });
        }
        if (Array.isArray(parsed.addedEntries)) {
          state.addedEntries = parsed.addedEntries;
          state.addedEntries.forEach(entry => {
            if (!CAMPAIGN_SCENARIOS.some(x => String(x.id) === String(entry.id))) {
              CAMPAIGN_SCENARIOS.push(entry);
            }
          });
        }
      }
    } catch (e) {
      // Ignore storage errors in restricted environments
    }

    function hasUnsavedLocalEdits() {
      if (!IS_GM) return false;
      return Boolean(
        state.dirtyCampaign ||
        (state.completedNumbers && state.completedNumbers.size > 0) ||
        Object.keys(state.partyCustom || {}).length > 0 ||
        Object.keys(state.scenarioEdits || {}).length > 0 ||
        Object.keys(state.figureEdits || {}).length > 0 ||
        (state.addedEntries && state.addedEntries.length > 0)
      );
    }

    function saveUiState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({
          campaignVersion: CAMPAIGN_VERSION,
          campaignUpdatedAt: CAMPAIGN_UPDATED_AT,
          dirtyCampaign: Boolean(state.dirtyCampaign),
          savedCampaignSnapshot: state.savedCampaignSnapshot || null,
          pinnedIds: Array.from(state.pinnedIds),
          completedNumbers: Array.from(state.completedNumbers),
          completedOrder: state.completedOrder,
          partyCustom: state.partyCustom,
          scenarioEdits: state.scenarioEdits,
          figureEdits: state.figureEdits,
          addedEntries: state.addedEntries
        }));
      } catch (e) {
        // Ignore storage errors
      }
    }

    function isScenarioComplete(sc) {
      if (!sc) return false;
      if (sc.status === 'blocked' || sc.blocked === true) return false;
      return sc.status !== 'unlocked' || state.completedNumbers.has(sc.number);
    }

    function moveScenarioToCompletedEnd(sc) {
      if (!sc || !Array.isArray(CAMPAIGN_SCENARIOS)) return;
      const curIdx = CAMPAIGN_SCENARIOS.indexOf(sc);
      if (curIdx === -1) return;
      CAMPAIGN_SCENARIOS.splice(curIdx, 1);
      let lastCompletedIdx = -1;
      for (let i = 0; i < CAMPAIGN_SCENARIOS.length; i++) {
        const item = CAMPAIGN_SCENARIOS[i];
        if (item && isScenarioComplete(item)) {
          lastCompletedIdx = i;
        }
      }
      CAMPAIGN_SCENARIOS.splice(lastCompletedIdx + 1, 0, sc);
    }

    function getCompletedScenarios() {
      const base = CAMPAIGN_SCENARIOS.filter(sc => sc.status !== 'unlocked' && sc.status !== 'blocked' && sc.blocked !== true);
      const interactive = CAMPAIGN_SCENARIOS
        .filter(sc => sc.status === 'unlocked' && sc.blocked !== true && state.completedNumbers.has(sc.number))
        .sort((a, b) => state.completedOrder.indexOf(a.number) - state.completedOrder.indexOf(b.number));
      return base.concat(interactive);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function matchesSearch(text, query) {
      if (!query) return true;
      return text.toLowerCase().includes(query.toLowerCase());
    }

    function scenarioMatches(sc, query, pinnedOnly) {
      if (pinnedOnly && !state.pinnedIds.has(sc.id)) return false;
      if (!query) return true;
      const haystack = [
        (sc.number !== null && sc.number !== undefined ? String(sc.number) : ''),
        sc.title,
        sc.category,
        ...sc.locations,
        ...sc.figures.map(f => f.name + ' ' + f.affiliation + ' ' + f.details),
        ...sc.summary,
        (sc.number >= 0 && sc.number <= 52 ? 'Main Quest' : (sc.number >= 53 && sc.number <= 100 ? 'Side Quest' : '')),
        sc.mapCoord || '',
        sc.goals || '',
        ...(sc.conclusion ? sc.conclusion.events : []),
        ...(sc.alternateConclusion && !sc.alternateConclusion.pending ? sc.alternateConclusion.events : []),
        ...sc.rewards.map(r => r.type + ' ' + r.label + ' ' + (r.scenarioNumber ?? ''))
      ].join(' ');
      return matchesSearch(haystack, query);
    }

    function updateStats() {
      const unlockedSet = new Set();
      const figureSet = new Set();
      const locationSet = new Set();
      const completed = getCompletedScenarios();

      CAMPAIGN_SCENARIOS.forEach(sc => {
        if (sc.entryType !== 'character' && sc.number !== null && sc.number !== undefined) {
          unlockedSet.add(String(sc.number));
        }
        if (isScenarioComplete(sc)) {
          sc.rewards.forEach(r => {
            if (r.type === 'New Scenario') {
              unlockedSet.add(String(r.scenarioNumber));
            }
          });
          sc.figures.forEach(f => figureSet.add(f.name));
          sc.locations.forEach(l => locationSet.add(l));
        }
      });

      document.getElementById('stat-scenarios').textContent = completed.filter(sc => sc.entryType !== 'character').length;
      document.getElementById('stat-unlocked').textContent = unlockedSet.size;
      document.getElementById('stat-figures').textContent = figureSet.size;
      document.getElementById('stat-locations').textContent = locationSet.size;
    }

    function renderTimeline() {
      const container = document.getElementById('timeline-container');
      const empty = document.getElementById('timeline-empty');
      const filtered = getCompletedScenarios().filter(sc =>
        scenarioMatches(sc, state.search, state.pinnedOnly)
      ).slice().reverse();

      if (filtered.length === 0) {
        container.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }

      empty.classList.add('hidden');
      container.innerHTML = filtered.map((sc, idx) => {
        const isChar = sc.entryType === 'character';
        const hasDetails = Boolean(sc.goals || sc.locations.length || sc.summary.length || sc.figures.length || sc.conclusion || sc.rewards.length);
        const isExpanded = hasDetails && state.expandedIds.has(sc.id);
        const isPinned = state.pinnedIds.has(sc.id);
        const isLast = idx === filtered.length - 1;
        const hasNum = sc.number !== null && sc.number !== undefined;
        const skullSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M9 13.5V16h6v-2.5"/><circle cx="10" cy="9" r="0.8" fill="currentColor"/><circle cx="14" cy="9" r="0.8" fill="currentColor"/><path d="M5 20l14-4"/><path d="M19 20L5 16"/></svg>';
        const sproutSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20v-9"/><path d="M12 13c-3.8 0-6.5-2.5-6.5-6.5 3.8 0 6.5 2.5 6.5 6.5z"/><path d="M12 11c0-3.5 2.5-6 6.5-6 0 4-2.7 6-6.5 6z"/><path d="M8 20h8"/></svg>';
        const brainSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 4.5a3 3 0 0 0-3 3c-1.5.5-2.5 2-2.5 3.5a3.5 3.5 0 0 0 1.5 2.9A3 3 0 0 0 8 18.5c1 .8 2.5.5 3.5-.5V5a2.5 2.5 0 0 0-2-.5z"/><path d="M14.5 4.5a3 3 0 0 1 3 3c1.5.5 2.5 2 2.5 3.5a3.5 3.5 0 0 1-1.5 2.9 3 3 0 0 1-2.5 4.6c-1 .8-2.5.5-3.5-.5V5a2.5 2.5 0 0 1 2-.5z"/><path d="M8.5 9.5c1 0 1.5.5 1.5 1.5"/><path d="M15.5 9.5c-1 0-1.5.5-1.5 1.5"/></svg>';
        const bruiserSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M12 2.5L13.7 19l-1.7 1.5-1.7-1.5L12 2.5z"/><path d="M4.5 5.5c.3 3.2 1.2 4.8 3 5.8 1.5.8 2 1.8 2 4.2v3.8l-1.8-.8v-2.6c0-1.6-.4-2.4-1.7-3.1-1.9-1-2.3-2.9-1.5-7.3z"/><path d="M19.5 5.5c-.3 3.2-1.2 4.8-3 5.8-1.5.8-2 1.8-2 4.2v3.8l1.8-.8v-2.6c0-1.6.4-2.4 1.7-3.1 1.9-1 2.3-2.9 1.5-7.3z"/></svg>';
        const sawSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M3 16.5l11.8-9.8 2.4 2.9-1.1.9.7 1.6-1.5-.3-.6 1.5-1.4-.3-.6 1.5-1.4-.3-.6 1.5-1.4-.3-.6 1.5-1.5-.3L3 16.5zm12.8-10.7l2.6-2.1a1.5 1.5 0 0 1 2.1.2l1.2 1.5a1.5 1.5 0 0 1-.2 2.1l-2.6 2.1-3.1-3.8z"/></svg>';
        const swArm = '<path d="M12 9.5C13.6 7.4 14.3 4.8 13.5 2C15.2 4.3 15.1 7.6 13.2 10.2Z"/>';
        const spellweaverSvg = `<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">${[0,45,90,135,180,225,270,315].map(a => `<g transform="rotate(${a} 12 12)">${swArm}</g>`).join('')}</svg>`;
        const wildfurySvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M4.5 4l3.5 3 2-3.5 2 3 2-3 2 3.5 3.5-3-1 5.5 2 2.5-2.5 2.5.5 3.5-3.5-1.5L12 21l-3-4.5L5.5 18l.5-3.5L3.5 12l2-2.5L4.5 4zm4.5 7.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';
        const plagueheraldSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M12 2.5c-4.1 0-6.5 3-6.5 7 0 2.1.7 3.7 1.7 4.9v4.6l1.3-1.4 1.2 2.4 1.3-2 1 2.5 1-2.5 1.3 2 1.2-2.4 1.3 1.4v-4.6c1-1.2 1.7-2.8 1.7-4.9 0-4-2.4-7-6.5-7zm-2.4 7.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm4.8 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/></svg>';
        const gearTeeth = [0,45,90,135,180,225,270,315].map(a => `<rect x="10.4" y="2" width="3.2" height="3.2" rx="0.6" transform="rotate(${a} 12 12)"/>`).join('');
        const tinkererSvg = `<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">${gearTeeth}<path fill-rule="evenodd" d="M12 5.2a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 0 0 0-13.6zm0 2.5a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"/><circle cx="12" cy="12" r="2.7"/></svg>`;
        const soulthetherSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 12c0-1.1.9-2 2-2 1.7 0 3 1.3 3 3 0 2.5-2 4.5-4.5 4.5-3.3 0-6-2.7-6-6 0-4.1 3.4-7.5 7.5-7.5 4.7 0 8 3.6 8 8.2"/></svg>';
        const nodeClass = isChar
          ? (sc.icon === 'sprout'
              ? 'bg-emerald-950/90 border-2 border-emerald-500/80 text-emerald-400'
              : (sc.icon === 'brain'
                ? 'bg-sky-950/90 border-2 border-sky-400/80 text-sky-300'
                : (sc.icon === 'bruiser'
                  ? 'bg-[#211216] border-2 border-stone-400/80 text-stone-100'
                  : (sc.icon === 'saw'
                    ? 'bg-[#211216] border-2 border-rose-400/80 text-rose-200'
                    : (sc.icon === 'spellweaver'
                      ? 'bg-purple-950/90 border-2 border-purple-400/80 text-purple-300'
                      : (sc.icon === 'wildfury'
                        ? 'bg-orange-950/90 border-2 border-orange-400/80 text-orange-300'
                        : (sc.icon === 'plagueherald'
                          ? 'bg-lime-950/90 border-2 border-lime-400/80 text-lime-300'
                          : (sc.icon === 'tinkerer'
                            ? 'bg-[#211216] border-2 border-amber-400/80 text-amber-300'
                            : (sc.icon === 'soulthether'
                              ? 'bg-cyan-950/90 border-2 border-cyan-400/80 text-cyan-300'
                              : 'bg-[#211216] border-2 border-red-700/80 text-stone-200')))))))))
          : 'bg-amber-950 border-2 border-amber-500/80 text-amber-200';
        const nodeContent = isChar ? (sc.icon === 'sprout' ? sproutSvg : (sc.icon === 'brain' ? brainSvg : (sc.icon === 'bruiser' ? bruiserSvg : (sc.icon === 'saw' ? sawSvg : (sc.icon === 'spellweaver' ? spellweaverSvg : (sc.icon === 'wildfury' ? wildfurySvg : (sc.icon === 'plagueherald' ? plagueheraldSvg : (sc.icon === 'tinkerer' ? tinkererSvg : (sc.icon === 'soulthether' ? soulthetherSvg : skullSvg))))))))) : sc.number;

        return `
          <div class="relative pl-10 sm:pl-12">
            ${!isLast ? '<div class="timeline-spine absolute left-4 sm:left-5 top-10 bottom-[-24px] w-0.5"></div>' : ''}
            <div
              class="absolute left-0 sm:left-1 top-1.5 w-8 h-8 rounded-full ${nodeClass} font-bold text-sm flex items-center justify-center shadow"
              title="${isChar ? escapeHtml(sc.title) : `Scenario ${sc.number}`}"
            >
              ${nodeContent}
            </div>

            <article class="card-surface border rounded-xl overflow-hidden transition-colors">
              <div class="p-4 sm:p-5 flex flex-wrap items-start justify-between gap-3">
                <div class="min-w-0 flex-1">
                  <div class="flex flex-wrap items-center gap-2 mb-1.5">
                    <span class="${isChar ? 'bg-purple-950/60 text-purple-200 border-purple-700/60' : 'badge-crimson'} text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">
                      ${escapeHtml(sc.category)}
                    </span>
                    ${hasNum && sc.number >= 0 && sc.number <= 52
                      ? '<span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Main Quest</span>'
                      : (hasNum && sc.number >= 53 && sc.number <= 100
                        ? '<span class="bg-sky-950/50 text-sky-300 border-sky-700/50 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Side Quest</span>'
                        : '')}
                    ${!isScenarioComplete(sc) ? '<span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Unlocked — Not Yet Completed</span>' : ''}
                    ${sc.mapCoord ? `<button type="button" data-action="jump-to-map" data-number="${sc.number}" class="badge-slate hover:border-amber-500/60 hover:text-amber-200 transition-colors text-[11px] font-medium px-2 py-0.5 rounded border inline-flex items-center gap-1 cursor-pointer" title="Jump to Map ${escapeHtml(sc.mapCoord)}"><i data-lucide="map-pin" class="w-3 h-3"></i><span>Map ${escapeHtml(sc.mapCoord)}</span></button>` : ''}
                    ${sc.complexity ? `<span class="text-xs text-stone-400">Complexity ${escapeHtml(sc.complexity)}</span>` : ''}
                    ${sc.sourcePage ? `<span class="text-xs text-stone-500">${escapeHtml(sc.sourcePage)}</span>` : ''}
                    ${isPinned ? '<span class="badge-amber text-[11px] font-medium px-2 py-0.5 rounded border">Pinned</span>' : ''}
                  </div>
                  <h2 class="text-lg sm:text-xl font-bold text-stone-100">
                    ${hasNum ? `Scenario ${sc.number}: ${escapeHtml(sc.title)}` : escapeHtml(sc.title)}
                  </h2>
                  ${sc.unlockedBy || sc.designer ? `
                    <div class="text-xs text-stone-400 mt-1 flex flex-wrap gap-x-3 gap-y-1">
                      ${sc.unlockedBy ? `<span>Unlocked by: ${escapeHtml(sc.unlockedBy)}</span>` : ''}
                      ${sc.designer ? `<span>Designer: ${escapeHtml(sc.designer)}</span>` : ''}
                    </div>
                  ` : ''}
                </div>

                <div class="flex items-center gap-1.5">
${IS_GM ? `                  <button
                    type="button"
                    data-action="edit-scenario"
                    data-id="${sc.id}"
                    class="p-2 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-400 hover:text-amber-200 hover:border-amber-500/40 transition-colors"
                    title="Edit entry text"
                  >
                    <i data-lucide="pencil" class="w-4 h-4"></i>
                  </button>` : ''}
                  <button
                    type="button"
                    data-action="pin"
                    data-id="${sc.id}"
                    class="p-2 rounded-lg border ${isPinned ? 'border-amber-500/50 bg-amber-500/10 text-amber-300' : 'border-[#3f2027] bg-[#211216] text-stone-400 hover:text-stone-200'} transition-colors"
                    title="${isPinned ? 'Unpin scenario' : 'Pin scenario for quick reference'}"
                  >
                    <i data-lucide="pin" class="w-4 h-4"></i>
                  </button>
                  ${hasDetails ? `
                    <button
                      type="button"
                      data-action="toggle"
                      data-id="${sc.id}"
                      class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-white text-xs font-medium flex items-center gap-1.5 transition-colors"
                    >
                      <span>${isExpanded ? 'Hide' : 'Details'}</span>
                      <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-4 h-4"></i>
                    </button>
                  ` : ''}
                </div>
              </div>

              ${isExpanded ? `
                <div class="px-4 sm:px-5 pb-5 pt-2 border-t border-[#3f2027]/80 space-y-4">
                  <!-- Locations -->
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-xs font-semibold uppercase tracking-wider text-stone-400 mr-1">Locations:</span>
                    ${sc.locations.map(loc => `
                      <span class="badge-slate text-xs px-2.5 py-0.5 rounded-md border inline-flex items-center gap-1">
                        <i data-lucide="map-pin" class="w-3 h-3"></i>
                        ${escapeHtml(loc)}
                      </span>
                    `).join('')}
                  </div>

                  ${sc.goals ? `
                    <div class="p-3 rounded-lg bg-amber-950/20 border border-amber-800/40">
                      <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-1">Scenario Goals</div>
                      <p class="text-xs text-stone-300 leading-relaxed">${escapeHtml(sc.goals)}</p>
                    </div>
                  ` : ''}

                  <!-- Summary -->
                  <div>
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">${sc.conclusion ? 'Introduction' : 'Events'}</h3>
                    <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                      ${sc.summary.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                    </ul>
                  </div>

                  ${sc.conclusion ? `
                    <div class="p-3.5 rounded-lg bg-[#211216]/80 border border-[#3f2027]">
                      <h3 class="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-2">Conclusion (Section ${escapeHtml(sc.conclusion.section)})${!isScenarioComplete(sc) && sc.conclusion.pending ? ' — Pending Completion' : ''}</h3>
                      <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                        ${sc.conclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}

                  ${sc.alternateConclusion && !sc.alternateConclusion.pending ? `
                    <div class="p-3.5 rounded-lg bg-[#211216]/80 border border-red-900/40">
                      <h3 class="text-xs font-semibold uppercase tracking-wider text-red-300 mb-2">Alternate Conclusion (Section ${escapeHtml(sc.alternateConclusion.section)})${!isScenarioComplete(sc) && sc.alternateConclusion.pending ? ' — Pending Completion' : ''}</h3>
                      <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                        ${sc.alternateConclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                      </ul>
                    </div>
                  ` : ''}

                  <!-- Key Figures -->
                  ${sc.figures.length > 0 ? `
                    <div>
                      <h3 class="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-2">Key Figures</h3>
                      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                        ${sc.figures.map(fig => `
                          <div class="p-3 rounded-lg bg-[#211216]/75 border border-[#3f2027]">
                            <div class="font-semibold text-stone-100 text-sm">${escapeHtml(fig.name)}</div>
                            <div class="text-xs text-amber-300/90 mb-1.5">${escapeHtml(fig.affiliation)}</div>
                            <p class="text-xs text-stone-400 leading-relaxed">${escapeHtml(fig.details)}</p>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}

                  <!-- Rewards -->
                  ${sc.rewards.length > 0 ? `
                    <div>
                      <h3 class="text-xs font-semibold uppercase tracking-wider ${!isScenarioComplete(sc) && sc.rewardsPending ? 'text-stone-400' : 'text-amber-400/90'} mb-2">${!isScenarioComplete(sc) && sc.rewardsPending ? 'Rewards (Not Yet Earned — Scenario Incomplete)' : 'Rewards'}</h3>
                      <div class="flex flex-wrap gap-2">
                        ${sc.rewards.map(r => `
                          <div class="badge-amber px-3 py-1.5 rounded-lg border text-sm font-medium inline-flex items-center gap-2">
                            <i data-lucide="award" class="w-4 h-4"></i>
                            <span>${r.scenarioNumber !== undefined
                              ? `${escapeHtml(r.type)}: <strong>${r.label ? `${escapeHtml(r.label)} (${escapeHtml(r.scenarioNumber)})` : `Scenario ${escapeHtml(r.scenarioNumber)}`}</strong>${r.forceLinked ? ' — Force Linked (must be next scenario challenged)' : ''}${r.condition ? ` — ${escapeHtml(r.condition)}` : ''}`
                              : `${escapeHtml(r.label)}`
                            }</span>
                          </div>
                        `).join('')}
                      </div>
                    </div>
                  ` : ''}
                </div>
              ` : ''}
            </article>
          </div>
        `;
      }).join('');
    }

    function getClassIconBadge(icon) {
      const skullSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="9" r="5"/><path d="M9 13.5V16h6v-2.5"/><circle cx="10" cy="9" r="0.8" fill="currentColor"/><circle cx="14" cy="9" r="0.8" fill="currentColor"/><path d="M5 20l14-4"/><path d="M19 20L5 16"/></svg>';
      const brainSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 4.5a3 3 0 0 0-3 3c-1.5.5-2.5 2-2.5 3.5a3.5 3.5 0 0 0 1.5 2.9A3 3 0 0 0 8 18.5c1 .8 2.5.5 3.5-.5V5a2.5 2.5 0 0 0-2-.5z"/><path d="M14.5 4.5a3 3 0 0 1 3 3c1.5.5 2.5 2 2.5 3.5a3.5 3.5 0 0 1-1.5 2.9 3 3 0 0 1-2.5 4.6c-1 .8-2.5.5-3.5-.5V5a2.5 2.5 0 0 1 2-.5z"/><path d="M8.5 9.5c1 0 1.5.5 1.5 1.5"/><path d="M15.5 9.5c-1 0-1.5.5-1.5 1.5"/></svg>';
      const bruiserSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M12 2.5L13.7 19l-1.7 1.5-1.7-1.5L12 2.5z"/><path d="M4.5 5.5c.3 3.2 1.2 4.8 3 5.8 1.5.8 2 1.8 2 4.2v3.8l-1.8-.8v-2.6c0-1.6-.4-2.4-1.7-3.1-1.9-1-2.3-2.9-1.5-7.3z"/><path d="M19.5 5.5c-.3 3.2-1.2 4.8-3 5.8-1.5.8-2 1.8-2 4.2v3.8l1.8-.8v-2.6c0-1.6.4-2.4 1.7-3.1 1.9-1 2.3-2.9 1.5-7.3z"/></svg>';
      const sawSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M3 16.5l11.8-9.8 2.4 2.9-1.1.9.7 1.6-1.5-.3-.6 1.5-1.4-.3-.6 1.5-1.4-.3-.6 1.5-1.4-.3-.6 1.5-1.5-.3L3 16.5zm12.8-10.7l2.6-2.1a1.5 1.5 0 0 1 2.1.2l1.2 1.5a1.5 1.5 0 0 1-.2 2.1l-2.6 2.1-3.1-3.8z"/></svg>';
      const swArm = '<path d="M12 9.5C13.6 7.4 14.3 4.8 13.5 2C15.2 4.3 15.1 7.6 13.2 10.2Z"/>';
      const spellweaverSvg = `<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">${[0,45,90,135,180,225,270,315].map(a => `<g transform="rotate(${a} 12 12)">${swArm}</g>`).join('')}</svg>`;
      const wildfurySvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M4.5 4l3.5 3 2-3.5 2 3 2-3 2 3.5 3.5-3-1 5.5 2 2.5-2.5 2.5.5 3.5-3.5-1.5L12 21l-3-4.5L5.5 18l.5-3.5L3.5 12l2-2.5L4.5 4zm4.5 7.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm6 0a1 1 0 1 0 0 2 1 1 0 0 0 0-2z"/></svg>';
      const plagueheraldSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true"><path d="M12 2.5c-4.1 0-6.5 3-6.5 7 0 2.1.7 3.7 1.7 4.9v4.6l1.3-1.4 1.2 2.4 1.3-2 1 2.5 1-2.5 1.3 2 1.2-2.4 1.3 1.4v-4.6c1-1.2 1.7-2.8 1.7-4.9 0-4-2.4-7-6.5-7zm-2.4 7.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6zm4.8 0a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"/></svg>';
      const gearTeeth = [0,45,90,135,180,225,270,315].map(a => `<rect x="10.4" y="2" width="3.2" height="3.2" rx="0.6" transform="rotate(${a} 12 12)"/>`).join('');
      const tinkererSvg = `<svg viewBox="0 0 24 24" class="w-4 h-4 fill-current" aria-hidden="true">${gearTeeth}<path fill-rule="evenodd" d="M12 5.2a6.8 6.8 0 1 0 0 13.6 6.8 6.8 0 0 0 0-13.6zm0 2.5a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z"/><circle cx="12" cy="12" r="2.7"/></svg>`;
      const soulthetherSvg = '<svg viewBox="0 0 24 24" class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M12 12c0-1.1.9-2 2-2 1.7 0 3 1.3 3 3 0 2.5-2 4.5-4.5 4.5-3.3 0-6-2.7-6-6 0-4.1 3.4-7.5 7.5-7.5 4.7 0 8 3.6 8 8.2"/></svg>';

      const map = {
        saw: { cls: 'bg-[#211216] border-rose-400/80 text-rose-200', svg: sawSvg },
        plagueherald: { cls: 'bg-lime-950/90 border-lime-400/80 text-lime-300', svg: plagueheraldSvg },
        wildfury: { cls: 'bg-orange-950/90 border-orange-400/80 text-orange-300', svg: wildfurySvg },
        soulthether: { cls: 'bg-cyan-950/90 border-cyan-400/80 text-cyan-300', svg: soulthetherSvg },
        bruiser: { cls: 'bg-[#211216] border-stone-400/80 text-stone-100', svg: bruiserSvg },
        brain: { cls: 'bg-sky-950/90 border-sky-400/80 text-sky-300', svg: brainSvg },
        spellweaver: { cls: 'bg-purple-950/90 border-purple-400/80 text-purple-300', svg: spellweaverSvg },
        tinkerer: { cls: 'bg-[#211216] border-amber-400/80 text-amber-300', svg: tinkererSvg },
        skull: { cls: 'bg-[#211216] border-red-700/80 text-stone-200', svg: skullSvg }
      };
      return map[icon] || map.skull;
    }

    function parseMapCoord(coord) {
      if (!coord || typeof coord !== 'string') return null;
      const m = coord.trim().toUpperCase().match(/^([A-T])(\d{1,2})$/);
      if (!m) return null;
      const row = m[1].charCodeAt(0) - 65; // A=0 .. T=19
      const col = parseInt(m[2], 10);      // 1 .. 19
      if (row < 0 || row > 19 || col < 1 || col > 19) return null;
      // Calibrated percentage grid on world_map.webp (exact 1:1 framing with 2500x2500 GH2e board):
      // Columns 1..19 span x=82..933 (44.789px/col); Rows A..T span y=149..960 (40.55px/row)
      const leftPct = ((82 + (col - 0.5) * (851 / 19)) / 1000) * 100;
      const topPct = ((149 + (row + 0.5) * 40.55) / 1000) * 100;
      return { leftPct, topPct, rowLabel: m[1], col };
    }


    function showToast(msg, isError = false) {
      const el = document.getElementById('toast-banner');
      if (!el) return;
      el.textContent = msg;
      el.className = isError
        ? 'fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-lg border border-red-500/50 bg-[#211216]/95 text-red-200 text-xs font-medium shadow-xl backdrop-blur'
        : 'fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-lg border border-amber-500/40 bg-[#211216]/95 text-amber-100 text-xs font-medium shadow-xl backdrop-blur';
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => { el.classList.add('hidden'); }, 3200);
    }


    function focusMapPoint(leftPct, topPct, zoomLevel = 2.0) {
      const viewport = document.getElementById('world-map-viewport');
      const maxZ = (typeof WORLD_MAP_MAX_ZOOM === 'number') ? WORLD_MAP_MAX_ZOOM : 3;
      state.mapZoom = Math.max(1, Math.min(maxZ, zoomLevel));
      if (viewport) {
        const vw = viewport.clientWidth || 600;
        const vh = viewport.clientHeight || 600;
        state.mapPanX = (vw / 2) - (leftPct / 100) * vw * state.mapZoom;
        state.mapPanY = (vh / 2) - (topPct / 100) * vh * state.mapZoom;
      }
      applyMapTransform();
    }

    function jumpToWorldMap({ scenarioNumber = null, isGloomhavenCity = false, label = '' } = {}) {
      state.activeTab = 'map';
      if (isGloomhavenCity) {
        state.mapMode = 'city';
        state.mapFilter = 'all';
        const matched = (typeof matchCityLocationByLabel === 'function')
          ? matchCityLocationByLabel(label, scenarioNumber)
          : null;
        if (matched) {
          state.selectedCityLocation = matched.id;
          render();
          requestAnimationFrame(() => {
            focusMapPoint(matched.x, matched.y, 2.0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showToast(`${matched.shortName} — Gloomhaven City Map (${matched.district})`);
          });
        } else {
          state.mapZoom = 1;
          state.mapPanX = 0;
          state.mapPanY = 0;
          render();
          requestAnimationFrame(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            showToast(label ? `${label} — Gloomhaven City Map` : 'Gloomhaven City Map');
          });
        }
        return;
      }
      state.mapMode = 'world';
      if (scenarioNumber !== null && scenarioNumber !== undefined) {
        const sc = CAMPAIGN_SCENARIOS.find(x => Number(x.number) === Number(scenarioNumber));
        if (sc) {
          state.selectedMapScenario = sc.number;
          const comp = isScenarioComplete(sc);
          if ((state.mapFilter === 'unlocked' && comp) || (state.mapFilter === 'complete' && !comp)) {
            state.mapFilter = 'all';
          }
          render();
          requestAnimationFrame(() => {
            const pos = sc.mapCoord ? parseMapCoord(sc.mapCoord) : null;
            if (pos) focusMapPoint(pos.leftPct, pos.topPct, 2.0);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          });
          return;
        }
      }
      render();
    }

    function applyMapTransform() {
      const viewport = document.getElementById('world-map-viewport');
      const stage = document.getElementById('world-map-stage');
      const label = document.getElementById('map-zoom-label');
      const pinsEl = document.getElementById('world-map-pins');
      if (!viewport || !stage) return;

      const maxZ = (typeof WORLD_MAP_MAX_ZOOM === 'number') ? WORLD_MAP_MAX_ZOOM : 3;
      const z = Math.max(1, Math.min(maxZ, state.mapZoom));
      state.mapZoom = z;
      if (z <= 1.001) {
        state.mapPanX = 0;
        state.mapPanY = 0;
        viewport.classList.remove('cursor-grab', 'cursor-grabbing');
        viewport.classList.add('cursor-default');
      } else {
        const vw = viewport.clientWidth || 1;
        const vh = viewport.clientHeight || 1;
        const minX = -(vw * (z - 1));
        const minY = -(vh * (z - 1));
        state.mapPanX = Math.min(0, Math.max(minX, state.mapPanX));
        state.mapPanY = Math.min(0, Math.max(minY, state.mapPanY));
        viewport.classList.remove('cursor-default');
        viewport.classList.add('cursor-grab');
      }
      stage.style.transform = `translate(${state.mapPanX.toFixed(1)}px, ${state.mapPanY.toFixed(1)}px) scale(${z})`;
      if (label) label.textContent = `${Math.round(z * 100)}%`;
      if (pinsEl) pinsEl.style.setProperty('--pin-inv-scale', (1 / Math.pow(z, 0.55)).toFixed(3));
    }

    function applyCampaignPayload(data, resetOverrides = false, markDirty = false) {
      if (!data || !Array.isArray(data.scenarios)) return false;
      if (typeof data.version === 'number') CAMPAIGN_VERSION = data.version;
      if (typeof data.updatedAt === 'string') CAMPAIGN_UPDATED_AT = data.updatedAt;
      CAMPAIGN_SCENARIOS = data.scenarios;
      if (Array.isArray(data.organizations)) ORGANIZATIONS = data.organizations;
      if (data.partyMembers && typeof data.partyMembers === 'object') PARTY_MEMBERS = data.partyMembers;
      if (data.figureBios && typeof data.figureBios === 'object') FIGURE_BIOS = data.figureBios;
      if (data.campaignSheet && typeof data.campaignSheet === 'object') CAMPAIGN_SHEET = data.campaignSheet;
      if (Array.isArray(data.readSections)) CAMPAIGN_READ_SECTIONS = data.readSections;
      if (data.eventDecks && typeof data.eventDecks === 'object') CAMPAIGN_EVENT_DECKS = data.eventDecks;
      state.savedCampaignSnapshot = {
        version: CAMPAIGN_VERSION,
        updatedAt: CAMPAIGN_UPDATED_AT,
        scenarios: CAMPAIGN_SCENARIOS,
        organizations: ORGANIZATIONS,
        partyMembers: PARTY_MEMBERS,
        figureBios: FIGURE_BIOS,
        campaignSheet: CAMPAIGN_SHEET,
        readSections: typeof CAMPAIGN_READ_SECTIONS !== 'undefined' ? CAMPAIGN_READ_SECTIONS : [],
        eventDecks: typeof CAMPAIGN_EVENT_DECKS !== 'undefined' ? CAMPAIGN_EVENT_DECKS : { road: { inDeck: [], drawn: [], completed: [], log: [] }, city: { inDeck: [], drawn: [], completed: [], log: [] } }
      };
      state.dirtyCampaign = Boolean(markDirty);
      if (resetOverrides) {
        state.completedNumbers = new Set();
        state.completedOrder = [];
        state.undoneNumbers = new Set();
        state.partyCustom = {};
        state.scenarioEdits = {};
        state.figureEdits = {};
        state.addedEntries = [];
      }
      if (typeof saveUiState === 'function') saveUiState();
      if (typeof syncPartyLevelsToCombat === 'function') syncPartyLevelsToCombat();
      return true;
    }

    let __lastSyncCheck = 0;
    async function syncExternalCampaign(manual = false) {
      try {
        if (!window.location || !window.location.protocol.startsWith('http')) {
          if (manual) showToast('Live sync is active when hosted over HTTPS.');
          return;
        }
        __lastSyncCheck = Date.now();
        const res = await fetch('./campaign.json?t=' + Date.now(), { cache: 'no-store' });
        if (!res.ok) {
          if (manual) showToast('Could not reach campaign.json.', true);
          return;
        }
        const remote = await res.json();
        const remoteVer = (remote && typeof remote.version === 'number') ? remote.version : 0;
        const remoteUpd = (remote && typeof remote.updatedAt === 'string') ? remote.updatedAt : '';
        const isNewer = Boolean(
          remote && Array.isArray(remote.scenarios) && (
            remoteVer > CAMPAIGN_VERSION ||
            (remoteVer === CAMPAIGN_VERSION && remoteUpd && remoteUpd !== CAMPAIGN_UPDATED_AT)
          )
        );
        if (isNewer) {
          if (hasUnsavedLocalEdits()) {
            if (!manual) {
              // Never silently wipe unsaved GM edits on page load or tab switch!
              return;
            }
            const ok = window.confirm(`Remote campaign.json (v${remoteVer}) is newer than your synced baseline, but you have unsaved local GM edits. Discard local edits and load remote?`);
            if (!ok) return;
          }
          applyCampaignPayload(remote, true, false);
          render();
          showToast(IS_GM ? `Campaign synced to v${remoteVer}` : `Campaign updated to v${remoteVer}`);
        } else if (manual) {
          showToast(hasUnsavedLocalEdits() ? `Local GM edits pending publish (base v${CAMPAIGN_VERSION})` : `Up to date (v${CAMPAIGN_VERSION})`);
        }
      } catch (e) {
        if (manual) showToast('Offline — using cached campaign data.');
      }
    }


    const GH2E_BASE_CLASSES = [
      { name: 'Bruiser', code: 'BR2', hand: 10, base: true },
      { name: 'Tinkerer', code: 'TI2', hand: 12, base: true },
      { name: 'Spellweaver', code: 'SW2', hand: 8, base: true },
      { name: 'Silent Knife', code: 'SC2', hand: 9, base: true },
      { name: 'Cragheart', code: 'CH2', hand: 11, base: true },
      { name: 'Mindthief', code: 'MT2', hand: 10, base: true }
    ];
    const GH2E_UNLOCK_CLASS_META = {
      'Sawbones': { code: 'SB2', hand: 10 },
      'Plagueherald': { code: 'PH2', hand: 10 },
      'Wildfury': { code: 'WF2', hand: 10, altCodes: ['BT2'] },
      'Soultether': { code: 'ST2', hand: 12, altCodes: ['SU2', 'CI2'] },
      'Sunkeeper': { code: 'SK2', hand: 11 },
      'Quartermaster': { code: 'QM2', hand: 11 },
      'Nightshroud': { code: 'NS2', hand: 9 },
      'Berserker': { code: 'BE2', hand: 9 },
      'Soothsinger': { code: 'SS2', hand: 11 },
      'Doomstalker': { code: 'DS2', hand: 11 },
      'Elementalist': { code: 'EL2', hand: 10 },
      'Bladeswarm': { code: 'BS2', hand: 11 }
    };
    const CARD_INDEX_CACHE_KEY = 'gh2e_card_index_v2';
    const BUILDER_STORAGE_KEY = 'gh2e_char_builds_v1';
    let gh2eCardIndex = null;
    let gh2eCardFetchStatus = 'idle';

    try {
      const savedBuilds = localStorage.getItem(BUILDER_STORAGE_KEY);
      if (savedBuilds) state.builderSavedBuilds = JSON.parse(savedBuilds) || {};
      const cachedIdx = localStorage.getItem(CARD_INDEX_CACHE_KEY);
      if (cachedIdx) {
        gh2eCardIndex = JSON.parse(cachedIdx);
        gh2eCardFetchStatus = 'ready';
      }
    } catch (e) {}

    function saveBuilderBuilds() {
      try {
        localStorage.setItem(BUILDER_STORAGE_KEY, JSON.stringify(state.builderSavedBuilds));
      } catch (e) {}
    }

    function getUnlockedClassNames() {
      const unlocked = new Set(GH2E_BASE_CLASSES.map(c => c.name));
      getCompletedScenarios().forEach(sc => {
        (sc.rewards || []).forEach(r => {
          if (r.type === 'Class Unlock' && r.label) {
            const m = r.label.match(/Open envelope\s+([A-Za-z]+)/i);
            if (m) unlocked.add(m[1]);
          }
        });
      });
      ['current', 'previous'].forEach(g => {
        (PARTY_MEMBERS[g] || []).forEach(m => {
          if (m.charClass) unlocked.add(m.charClass);
        });
      });
      return unlocked;
    }

    function getBuilderClassesList() {
      const unlockedSet = getUnlockedClassNames();
      const list = [];
      const seen = new Set();
      GH2E_BASE_CLASSES.forEach(c => {
        seen.add(c.name);
        list.push({ ...c, unlocked: true });
      });
      Object.keys(GH2E_UNLOCK_CLASS_META).forEach(name => {
        if (seen.has(name)) return;
        const isUnlocked = unlockedSet.has(name);
        const allowBuilderSpoilers = window.EX_CINERIBUS_ROLE !== 'player' && Boolean(state.builderShowLocked);
        if (isUnlocked || allowBuilderSpoilers) {
          seen.add(name);
          list.push({ name, ...GH2E_UNLOCK_CLASS_META[name], base: false, unlocked: isUnlocked });
        }
      });
      if (gh2eCardIndex && gh2eCardIndex.folders && window.EX_CINERIBUS_ROLE !== 'player' && state.builderShowLocked) {
        Object.keys(gh2eCardIndex.folders).forEach(code => {
          if (!list.some(c => c.code === code || (c.altCodes && c.altCodes.includes(code)))) {
            list.push({ name: code, code, hand: 10, base: false, unlocked: false });
          }
        });
      }
      return list;
    }

    async function ensureCardIndexLoaded() {
      if (gh2eCardIndex || gh2eCardFetchStatus === 'loading') return;
      gh2eCardFetchStatus = 'loading';
      renderBuilder();
      try {
        const [imgRes, mainRes] = await Promise.all([
          fetch('https://api.github.com/repos/cmlenius/gloomhaven-card-browser/git/trees/images?recursive=1'),
          fetch('https://api.github.com/repos/cmlenius/gloomhaven-card-browser/git/trees/main?recursive=1').catch(() => null)
        ]);
        if (!imgRes.ok) throw new Error(`HTTP ${imgRes.status}`);
        const data = await imgRes.json();

        // Fetch card level metadata from main branch data files
        const levelMap = {};
        if (mainRes && mainRes.ok) {
          try {
            const mainTree = await mainRes.json();
            const cardDataFiles = (mainTree.tree || [])
              .filter(it => it.type === 'blob' && /^data\/character-ability-cards.*\.(?:json|js|ts)$/i.test(it.path))
              .slice(0, 6);
            const texts = await Promise.all(
              cardDataFiles.map(f =>
                fetch(`https://raw.githubusercontent.com/cmlenius/gloomhaven-card-browser/main/${f.path}`)
                  .then(r => r.ok ? r.text() : '')
                  .catch(() => '')
              )
            );
            texts.forEach(txt => {
              const objBlocks = txt.split(/\{\s*(?=[^}]*gloomhaven-2nd-edition)/i);
              objBlocks.forEach(blk => {
                const mImg = blk.match(/character-ability-cards\/gloomhaven-2nd-edition\/([^/'"]+\/[^/'"]+\.(?:jpeg|jpg|png))/i);
                const mLvl = blk.match(/(?:"level"|level)\s*:\s*['"]?([0-9]+|X)['"]?/i);
                if (mImg && mLvl) {
                  levelMap[mImg[1].toLowerCase()] = mLvl[1].toUpperCase();
                }
              });
            });
          } catch (e) {}
        }

        const folders = {};
        const mats = [];
        (data.tree || []).forEach(item => {
          if (item.type !== 'blob') return;
          const mCard = item.path.match(/^images\/character-ability-cards\/gloomhaven-2nd-edition\/([^/]+)\/([^/]+\.(?:jpeg|jpg|png))$/i);
          if (mCard) {
            const code = mCard[1];
            const file = mCard[2];
            const key = `${code}/${file}`.toLowerCase();
            if (!folders[code]) folders[code] = [];
            folders[code].push({
              file,
              level: levelMap[key] || null,
              name: file.replace(/\.(jpeg|jpg|png)$/i, '').replace(/^(?:gh2?-)?/i, '').replace(/-/g, ' ').replace(/\b\w/g, ch => ch.toUpperCase()),
              url: `https://raw.githubusercontent.com/cmlenius/gloomhaven-card-browser/images/${item.path}`
            });
          }
          if (/^images\/(?:character-mats|character-perks|character-sheets)\//i.test(item.path) && /gloomhaven-2|gh2/i.test(item.path) && /\.(?:jpeg|jpg|png)$/i.test(item.path)) {
            mats.push({
              path: item.path.toLowerCase(),
              url: `https://raw.githubusercontent.com/cmlenius/gloomhaven-card-browser/images/${item.path}`
            });
          }
        });
        const lvlRank = (l) => (l === '1' ? 1 : (l === 'X' ? 1.5 : (l ? Number(l) || 99 : 99)));
        Object.keys(folders).forEach(k => folders[k].sort((a, b) => (lvlRank(a.level) - lvlRank(b.level)) || a.name.localeCompare(b.name)));
        gh2eCardIndex = { folders, mats, fetchedAt: Date.now() };
        gh2eCardFetchStatus = 'ready';
        try { localStorage.setItem(CARD_INDEX_CACHE_KEY, JSON.stringify(gh2eCardIndex)); } catch (e) {}
      } catch (err) {
        gh2eCardFetchStatus = 'error';
      }
      if (state.activeTab === 'builder') renderBuilder();
      if (state.activeTab === 'flowchart' && typeof renderFlowchart === 'function') renderFlowchart();
      if (!IS_GM && state.activeTab === 'combat') state.activeTab = 'home';
    }

    function resolveClassFolder(clsObj) {
      if (!gh2eCardIndex || !gh2eCardIndex.folders) return { code: clsObj.code, cards: [] };
      const candidates = [clsObj.code, ...(clsObj.altCodes || [])];
      for (const c of candidates) {
        if (gh2eCardIndex.folders[c]) return { code: c, cards: gh2eCardIndex.folders[c] };
      }
      return { code: clsObj.code, cards: [] };
    }

    function renderBuilder() {
      const classListEl = document.getElementById('builder-class-list');
      const cardsGridEl = document.getElementById('builder-cards-grid');
      const statusEl = document.getElementById('builder-cards-status');
      const countEl = document.getElementById('builder-hand-count');
      const matPanelEl = document.getElementById('builder-mat-panel');
      const matGridEl = document.getElementById('builder-mat-grid');
      const savedEl = document.getElementById('builder-saved-builds');
      const extLink = document.getElementById('builder-external-link');
      if (!classListEl || !cardsGridEl) return;

      const classes = getBuilderClassesList();
      if (!classes.some(c => c.name === state.builderClass)) {
        state.builderClass = classes[0] ? classes[0].name : 'Bruiser';
      }
      const activeCls = classes.find(c => c.name === state.builderClass) || classes[0];

      classListEl.innerHTML = classes.map(c => {
        const active = c.name === activeCls.name;
        const badge = c.base ? '' : (c.unlocked ? ' • Unlocked' : ' • Locked');
        return `<button type="button" data-action="builder-select-class" data-class="${escapeHtml(c.name)}" class="px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${active ? 'bg-amber-600/20 text-amber-200 border-amber-500/40' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:text-white'}">${escapeHtml(c.name)}<span class="text-[10px] text-stone-400">${badge}</span></button>`;
      }).join('');

      const showLockedEl = document.getElementById('builder-show-locked');
      if (showLockedEl) showLockedEl.checked = Boolean(state.builderShowLocked);
      document.getElementById('builder-char-name').value = state.builderCharName || '';
      document.getElementById('builder-level').value = String(state.builderLevel || 1);
      document.getElementById('builder-hand-limit').value = String(state.builderHandLimit || activeCls.hand || 10);
      if (countEl) {
        const limit = Number(state.builderHandLimit || activeCls.hand || 10);
        const cur = state.builderSelectedCards.length;
        countEl.textContent = `Hand: ${cur} / ${limit}`;
        countEl.className = cur === limit
          ? 'badge-emerald text-xs font-semibold px-2.5 py-1.5 rounded-lg border'
          : 'badge-amber text-xs font-semibold px-2.5 py-1.5 rounded-lg border';
      }

      const selBtn = document.getElementById('builder-toggle-selected');
      if (selBtn) {
        selBtn.className = state.builderSelectedOnly
          ? 'px-2.5 py-1.5 text-xs rounded-lg border border-amber-500/40 bg-amber-600/20 text-amber-200'
          : 'px-2.5 py-1.5 text-xs rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-white';
      }
      const matBtn = document.getElementById('builder-toggle-mat');
      if (matBtn) {
        matBtn.className = state.builderShowMat
          ? 'px-2.5 py-1.5 text-xs rounded-lg border border-amber-500/40 bg-amber-600/20 text-amber-200'
          : 'px-2.5 py-1.5 text-xs rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-white';
      }
      const isGuidesTab = state.builderSubTab === 'guides';
      const subtabCardsBtn = document.getElementById('builder-subtab-cards');
      const subtabGuidesBtn = document.getElementById('builder-subtab-guides');
      const subtabBadge = document.getElementById('builder-subtab-guides-badge');
      if (subtabCardsBtn) {
        subtabCardsBtn.setAttribute('aria-selected', isGuidesTab ? 'false' : 'true');
        subtabCardsBtn.className = !isGuidesTab
          ? 'px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 text-stone-950 transition-colors'
          : 'px-3 py-1.5 text-xs font-medium rounded-lg text-stone-300 hover:text-white transition-colors';
      }
      if (subtabGuidesBtn) {
        subtabGuidesBtn.setAttribute('aria-selected', isGuidesTab ? 'true' : 'false');
        subtabGuidesBtn.className = isGuidesTab
          ? 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 text-stone-950 transition-colors'
          : 'inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg text-stone-300 hover:text-white transition-colors';
      }
      if (subtabBadge) {
        const clsGuideEntry = window.GH2E_CLASS_DECK_GUIDES && window.GH2E_CLASS_DECK_GUIDES[activeCls.name];
        const hasFull = Boolean(clsGuideEntry && Array.isArray(clsGuideEntry.guides) && clsGuideEntry.guides.some(g => g.hasFullDeck));
        if (clsGuideEntry) {
          subtabBadge.classList.remove('hidden');
          subtabBadge.textContent = hasFull ? 'Full Lv 1–9' : 'Wiki';
          subtabBadge.className = isGuidesTab
            ? 'px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-stone-950/25 text-stone-950'
            : (hasFull
                ? 'px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-500/40'
                : 'px-1.5 py-0.5 rounded-full text-[10px] font-semibold bg-stone-800/80 text-stone-300 border border-stone-600/50');
        } else {
          subtabBadge.classList.add('hidden');
        }
      }

      const savedKeys = Object.keys(state.builderSavedBuilds || {});
      if (savedEl) {
        savedEl.innerHTML = savedKeys.length
          ? '<span class="text-[11px] text-stone-400 mr-1">Saved Builds:</span>' + savedKeys.map(k => {
              const b = state.builderSavedBuilds[k];
              return `<button type="button" data-action="builder-load-build" data-key="${escapeHtml(k)}" class="px-2 py-1 rounded border border-[#3f2027] bg-[#211216] hover:border-amber-500/40 text-[11px] text-stone-200">${escapeHtml(b.charName || k)} (${escapeHtml(b.charClass)} Lv${b.level})</button>`;
            }).join('')
          : '<span class="text-[11px] text-stone-500">No saved builds yet — select cards and click Save Build.</span>';
      }

      const resolved = resolveClassFolder(activeCls);
      if (extLink) extLink.href = `https://www.gloomhavencards.com/gh2/characters/${encodeURIComponent(resolved.code)}`;

      window.__builderActiveResolved = { cls: activeCls, cards: resolved.cards };

      if (typeof window.renderBuilderGuides === 'function') {
        window.renderBuilderGuides(activeCls, resolved.cards);
      } else if (window.ExLazyLoader && typeof window.ExLazyLoader.ensureBuilderGuidesReady === 'function') {
        window.ExLazyLoader.ensureBuilderGuidesReady().then(() => {
          if (state.activeTab === 'builder' && typeof window.renderBuilderGuides === 'function') renderBuilder();
        }).catch(() => {});
      }

      if (isGuidesTab) {
        if (matPanelEl) matPanelEl.classList.add('hidden');
        if (statusEl) statusEl.classList.add('hidden');
        if (cardsGridEl) cardsGridEl.classList.add('hidden');
        if (gh2eCardFetchStatus === 'idle') ensureCardIndexLoaded();
        return;
      }
      if (cardsGridEl) cardsGridEl.classList.remove('hidden');

      if (matPanelEl && matGridEl) {
        matPanelEl.classList.toggle('hidden', !state.builderShowMat);
        if (state.builderShowMat && gh2eCardIndex && Array.isArray(gh2eCardIndex.mats)) {
          const slug = activeCls.name.toLowerCase().replace(/\s+/g, '-');
          const codeLow = resolved.code.toLowerCase();
          const altLows = (activeCls.altCodes || []).map(x => x.toLowerCase());
          const matchedMats = gh2eCardIndex.mats
            .filter(m => m.path.includes(slug) || m.path.includes(`/${codeLow}/`) || m.path.includes(`/${codeLow}.`) || m.path.includes(`-${codeLow}`) || altLows.some(ac => m.path.includes(`/${ac}/`)))
            .map(m => m.url);
          matGridEl.innerHTML = matchedMats.length
            ? matchedMats.map(u => `<img src="${u}" alt="${escapeHtml(activeCls.name)} Mat / Perk Sheet" class="w-full h-auto rounded-lg border border-[#3f2027]" loading="lazy" />`).join('')
            : `<p class="text-xs text-stone-400">Character mat / perk sheet not found in index — <a href="https://www.gloomhavencards.com/gh2/characters/${encodeURIComponent(resolved.code)}" target="_blank" rel="noopener noreferrer" class="text-amber-300 underline">view on GloomhavenCards</a>.</p>`;
        }
      }

      if (gh2eCardFetchStatus === 'idle') {
        ensureCardIndexLoaded();
        return;
      }
      if (gh2eCardFetchStatus === 'loading') {
        cardsGridEl.innerHTML = '';
        statusEl.classList.remove('hidden');
        statusEl.innerHTML = '<p>Loading Gloomhaven 2nd Edition ability card index...</p>';
        return;
      }
      if (gh2eCardFetchStatus === 'error') {
        cardsGridEl.innerHTML = '';
        statusEl.classList.remove('hidden');
        statusEl.innerHTML = `<p>Could not load card images right now (offline or GitHub API limit).</p><div class="flex justify-center gap-2"><button type="button" data-action="builder-retry" class="px-3 py-1.5 rounded-lg bg-amber-600 text-stone-950 font-semibold">Retry</button><a href="https://www.gloomhavencards.com/gh2/characters/${encodeURIComponent(resolved.code)}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg border border-stone-700 text-amber-200">Open GloomhavenCards ↗</a></div>`;
        return;
      }

      const selectedSet = new Set(state.builderSelectedCards || []);
      const maxLvl = Number(state.builderLevel || 1);
      const cards = resolved.cards.filter(c => {
        if (c.level && c.level !== 'X') {
          const numLvl = Number(c.level);
          if (!Number.isNaN(numLvl) && numLvl > maxLvl) return false;
        }
        if (state.builderSelectedOnly && !selectedSet.has(c.file)) return false;
        return matchesSearch(c.name, state.search);
      });

      if (!cards.length) {
        cardsGridEl.innerHTML = '';
        statusEl.classList.remove('hidden');
        statusEl.innerHTML = `<p>No cards found for ${escapeHtml(activeCls.name)} (${escapeHtml(resolved.code)}) matching your filter.</p>`;
        return;
      }

      statusEl.classList.add('hidden');
      const guideHighlightedSet = typeof window.getBuilderGuideHighlightedCardSet === 'function'
        ? window.getBuilderGuideHighlightedCardSet(activeCls, cards)
        : new Set();
      const hasAnySelected = selectedSet.size > 0;
      cardsGridEl.innerHTML = cards.map(c => {
        const isSel = selectedSet.has(c.file);
        const isGuidePick = guideHighlightedSet.has(c.file);
        const dimCls = hasAnySelected && !isSel && !isGuidePick ? 'opacity-55 hover:opacity-95' : '';
        const borderCls = isSel
          ? 'ring-2 ring-amber-400 border-amber-400 shadow-lg shadow-amber-950/50 -translate-y-1'
          : (isGuidePick ? 'ring-2 ring-emerald-400/80 border-emerald-400/80 shadow-md shadow-emerald-950/40' : 'border-[#3f2027] hover:border-stone-600');
        return `
          <button type="button" data-action="builder-toggle-card" data-file="${escapeHtml(c.file)}" class="group text-left rounded-xl border bg-[#221317]/90 overflow-hidden transition-all ${borderCls} ${dimCls}">
            <div class="relative aspect-[5/7] bg-stone-950 overflow-hidden">
              <img src="${c.url}" alt="${escapeHtml(c.name)}" loading="lazy" class="w-full h-full object-cover" />
              ${isGuidePick ? '<span class="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-emerald-500 text-stone-950 text-[10px] font-bold shadow">GUIDE</span>' : ''}
              ${isSel ? '<span class="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded bg-amber-500 text-stone-950 text-[10px] font-bold shadow">IN HAND</span>' : ''}
            </div>
            <div class="px-2.5 py-2 flex items-center justify-between gap-1.5">
              <span class="text-[11px] font-medium text-stone-200 truncate">${escapeHtml(c.name)}</span>
              ${c.level ? `<span class="text-[10px] font-semibold text-amber-300/90 shrink-0">Lv ${escapeHtml(c.level)}</span>` : ''}
            </div>
          </button>
        `;
      }).join('');
    }

    function resolvePortraitUrl(rawUrl) {
      if (!rawUrl) return '';
      const str = String(rawUrl).trim();
      if (!str || str.startsWith('artifacts/')) return '';
      if (str.startsWith('data:') || str.startsWith('http://') || str.startsWith('https://')) return str;
      const baseName = str.replace(/^\.?\/?assets\/(?:portraits\/)?/i, '').replace(/^\/+/, '');
      if (typeof PORTRAIT_IMAGE_MAP !== 'undefined' && PORTRAIT_IMAGE_MAP[baseName]) {
        return PORTRAIT_IMAGE_MAP[baseName];
      }
      return `./assets/${encodeURIComponent(baseName)}`;
    }
