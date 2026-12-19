/**
 * Ex Cineribus — Modular Books UI Shell (v2 — Bidirectional Sync & Physical Event Tracker)
 *
 * Renders the "Books" tab (#view-books / #books-container):
 *   - Scenario Book Reader (Complete / Unlocked / Blocked / Locked, bidirectional Unlock & Complete)
 *   - Section Book Reader (single-section lookup + Campaign-Triggered Sections + 1-click unlock/event sync)
 *   - Road & City Events (Database & Physical Card Tracker: In Deck / Completed)
 *   - Alignment Audit (GM-only cross-check against XHAVEN_GH2 combat data)
 */
(function () {
  const uiState = {
    subTab: 'scenarios',        // 'scenarios' | 'sections' | 'events' | 'audit'
    scenarioFilter: 'active',   // 'active' | 'unlocked' | 'complete' | 'locked'
    scenarioSearch: '',
    selectedScenario: 43,
    sectionQuery: '',
    sectionFilter: 'campaign',  // 'campaign' | 'active' | 'read' | 'standalone' | 'all'
    sectionSearch: '',
    selectedSection: '80.3',
    showSectionSpoilers: false,
    eventDeckType: 'road',      // 'road' | 'city'
    eventFilter: 'all',         // 'all' | 'in_deck' | 'completed'
    selectedEventKey: null,
    selectedEventOption: null,
    auditFilter: 'active'       // 'active' | 'ingested' | 'missing' | 'all'
  };

  function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function statusPillClass(status) {
    if (status === 'complete') return 'bg-emerald-950/70 text-emerald-300 border-emerald-500/40';
    if (status === 'unlocked') return 'bg-amber-950/70 text-amber-300 border-amber-500/45';
    if (status === 'blocked') return 'bg-stone-900/80 text-stone-400 border-stone-600/50';
    return 'bg-red-950/60 text-red-300 border-red-500/40';
  }

  function eventStatusPill(status) {
    if (status === 'completed') return '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950/75 text-emerald-300 border border-emerald-500/45">Completed</span>';
    if (status === 'in_deck') return '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-[#211216] text-stone-300 border border-[#3f2027]">In Deck</span>';
    return '<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-stone-900/80 text-stone-500 border border-stone-700/60">Untracked</span>';
  }

  function renderHeader(summary, isGm) {
    const tabs = [
      { id: 'scenarios', label: 'Scenario Book', icon: 'book-open' }
    ];
    if (isGm) {
      tabs.push({ id: 'sections', label: 'Section Book', icon: 'scroll-text' });
    }
    tabs.push({ id: 'events', label: 'Road & City Events', icon: 'layers' });
    tabs.push({ id: 'puzzlebook', label: 'Puzzle Book', icon: 'key-round' });
    tabs.push({ id: 'rulebook', label: 'Rulebook', icon: 'book-open' });
    if (isGm) {
      tabs.push({ id: 'audit', label: 'Alignment Audit', icon: 'shield' });
    }

    return `
      <div class="book-folio card-surface border rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/85">Gloomhaven 2nd Edition Reference</div>
            <h2 class="gh-display text-2xl sm:text-3xl text-amber-100 tracking-wide mt-0.5">Reference</h2>
            <p class="text-xs text-stone-400 mt-1">
              ${isGm
                ? 'Spoiler-gated Scenario Book, Section Book, and Road/City Event physical card tracker synced live with campaign progress.'
                : 'Spoiler-free Scenario Book and Road/City Event reference synced live with campaign progress.'}
            </p>
          </div>
          ${isGm ? `
          <div class="flex flex-wrap items-center gap-1.5 text-[11px]">
            <span class="px-2.5 py-1 rounded-lg border border-emerald-500/35 bg-emerald-950/40 text-emerald-200 font-medium">
              ${summary.fullScenarioBookCount} Full Scenarios
            </span>
            <span class="px-2.5 py-1 rounded-lg border border-amber-500/35 bg-amber-950/40 text-amber-200 font-medium">
              ${summary.verifiedSectionCount} Verified Sections
            </span>
            <span class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#1a0d10] text-stone-300 font-medium">
              ${summary.verifiedRoadEventsCount} Road · ${summary.verifiedCityEventsCount} City DB
            </span>
          </div>
          ` : ''}
        </div>

        <div class="flex flex-wrap items-center gap-1.5 bg-[#160b0e] p-1.5 rounded-xl border border-[#3f2027]">
          ${tabs.map((t) => {
            const active = uiState.subTab === t.id;
            const cls = active
              ? 'bg-red-900/50 text-amber-200 border-amber-500/50'
              : 'text-stone-400 hover:text-stone-200 border-transparent';
            return `
              <button type="button" data-books-subtab="${t.id}" class="px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors inline-flex items-center gap-1.5 ${cls}">
                <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
                <span>${esc(t.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  function formatRoomCounts(roomMonsters) {
    if (!roomMonsters || typeof roomMonsters !== 'object') return '';
    const entries = Object.keys(roomMonsters);
    if (entries.length === 0) return '<span class="text-stone-500">No monster spawns</span>';
    return entries.map((mName) => {
      const cfg = roomMonsters[mName] || {};
      const norm = Array.isArray(cfg.normal) ? cfg.normal : [0, 0, 0];
      const elit = Array.isArray(cfg.elite) ? cfg.elite : [0, 0, 0];
      const fmt = (idx) => {
        const parts = [];
        if (norm[idx]) parts.push(`${norm[idx]}N`);
        if (elit[idx]) parts.push(`${elit[idx]}E`);
        return parts.length ? parts.join('+') : '—';
      };
      return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[#211216] border border-[#3f2027] text-[11px] text-stone-200">
        <span class="font-medium text-amber-100">${esc(mName)}</span>
        <span class="text-stone-400">2P:${fmt(0)} · 3P:${fmt(1)} · 4P:${fmt(2)}</span>
      </span>`;
    }).join(' ');
  }

  function renderScenarioBookView(isGm) {
    const engine = window.BooksEngine;
    if (!isGm && uiState.scenarioFilter !== 'unlocked' && uiState.scenarioFilter !== 'complete') {
      uiState.scenarioFilter = 'unlocked';
    }
    const includeLocked = isGm && uiState.scenarioFilter === 'locked';
    let list = engine.listScenarios({ includeLocked });
    const unlockedCount = list.filter((s) => s.statusInfo.isUnlocked).length;
    const completeCount = list.filter((s) => s.statusInfo.isComplete).length;

    if (uiState.scenarioFilter === 'unlocked') {
      list = list.filter((s) => s.statusInfo.isUnlocked);
    } else if (uiState.scenarioFilter === 'complete') {
      list = list.filter((s) => s.statusInfo.isComplete);
    } else if (uiState.scenarioFilter === 'locked' && isGm) {
      list = list.filter((s) => s.statusInfo.isLocked);
    } else {
      list = list.filter((s) => !s.statusInfo.isLocked);
    }

    const q = uiState.scenarioSearch.trim().toLowerCase();
    if (q) {
      list = list.filter((s) =>
        String(s.number).includes(q) ||
        s.statusInfo.label.toLowerCase().includes(q) ||
        String(s.title || '').toLowerCase().includes(q)
      );
    }

    if (list.length > 0 && !list.some((s) => s.number === Number(uiState.selectedScenario))) {
      const preferred = list.find((s) => s.hasFullScenarioBook) || list[0];
      uiState.selectedScenario = preferred.number;
    }

    const selected = list.find((s) => s.number === Number(uiState.selectedScenario)) || null;

    const filterBtns = isGm
      ? [
          { id: 'active', label: 'Active' },
          { id: 'unlocked', label: 'Unlocked' },
          { id: 'complete', label: 'Complete' },
          { id: 'locked', label: 'Locked (Library)' }
        ]
      : [
          { id: 'unlocked', label: `Unlocked (${unlockedCount})` },
          { id: 'complete', label: `Complete (${completeCount})` }
        ];

    const listHtml = list.length === 0
      ? `<div class="text-xs text-stone-400 py-8 text-center">No scenarios match this filter.</div>`
      : list.map((s) => {
          const isSel = selected && selected.number === s.number;
          const rowCls = isSel
            ? 'bg-red-950/60 border-amber-500/60 text-amber-100'
            : 'bg-[#190d10]/80 border-[#3f2027] text-stone-200 hover:border-amber-500/35';
          const statusDot = isGm
            ? (s.hasFullScenarioBook
                ? '<span class="book-verified-tag text-[10px] px-1.5 py-0.5 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-500/35">Book</span>'
                : '<span class="book-verified-tag text-[10px] px-1.5 py-0.5 rounded bg-stone-900/80 text-stone-400 border border-stone-700/60">Pending</span>')
            : '';
          return `
            <button type="button" data-book-select-scenario="${s.number}" class="w-full text-left px-3 py-2 rounded-xl border transition-colors flex items-center justify-between gap-2 ${rowCls}">
              <div class="min-w-0 flex items-center gap-2">
                <span class="book-code-badge text-[10px] font-bold px-1.5 py-0.5 rounded border shrink-0 ${statusPillClass(s.statusInfo.status)}">${s.number === 0 ? 'Intro' : '#' + s.number}</span>
                <span class="text-xs font-medium truncate">${esc(s.title)}</span>
              </div>
              ${statusDot ? `<div class="shrink-0">${statusDot}</div>` : ''}
            </button>
          `;
        }).join('');

    let detailHtml = `
      <div class="card-surface border rounded-2xl p-6 text-center text-xs text-stone-400">
        Select a scenario from the Scenario Book index to inspect its page details.
      </div>
    `;

    if (selected) {
      const db = selected.dbEntry;
      const camp = selected.campaignEntry;
      const mapCoord = db?.mapCoord || camp?.mapCoord || camp?.coordinate || '—';
      const location = db?.location || camp?.location || (Array.isArray(camp?.locations) && camp.locations.length ? camp.locations.join(', ') : '—');
      const sourcePage = db?.sourcePage || camp?.sourcePage || '';
      const complexity = db?.complexity || camp?.complexity || '—';
      const designer = db?.designer || camp?.designer || '';
      const goals = db?.goals || camp?.goals || '';
      const unlockedBy = db?.unlockedBy || camp?.unlockedBy || '—';

      const introHtml = db && Array.isArray(db.variants) && db.variants.length > 0
        ? `
          <div class="space-y-3">
            ${db.variants.map((v) => `
              <div class="rounded-xl border border-amber-500/35 bg-[#140a0c] p-4 space-y-3">
                <div class="text-xs font-bold uppercase tracking-wider text-amber-300">${esc(v.label)}</div>
                ${isGm && v.goals ? `<div class="rounded-lg bg-[#1b0e11] border border-[#3f2027] px-3 py-2 text-xs"><span class="font-bold uppercase tracking-wider text-amber-400/90 mr-1.5">Goal:</span><span class="text-stone-200">${esc(v.goals)}</span></div>` : ''}
                ${Array.isArray(v.introduction) && v.introduction.length ? `<div class="space-y-2 text-sm text-stone-200 leading-relaxed">${v.introduction.map((p) => `<p>${esc(p)}</p>`).join('')}</div>` : ''}
                ${isGm && Array.isArray(v.specialRules) && v.specialRules.length ? `<div class="rounded-lg bg-purple-950/35 border border-purple-500/40 px-3 py-2.5 space-y-1"><div class="text-[10px] font-bold uppercase tracking-wider text-purple-300">Special Rules</div>${v.specialRules.map((r) => `<p class="text-xs text-stone-200">${esc(r)}</p>`).join('')}</div>` : ''}
              </div>
            `).join('')}
          </div>
        `
        : db && Array.isArray(db.introduction) && db.introduction.length > 0
        ? `
          <div class="space-y-2">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Introduction</h4>
            <div class="space-y-2.5 text-sm text-stone-200 leading-relaxed bg-[#140a0c] border border-[#3f2027]/90 rounded-xl p-4">
              ${db.introduction.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>
          </div>
        `
        : isGm
        ? `
          <div class="rounded-xl border border-dashed border-amber-500/35 bg-amber-950/15 p-4 space-y-1.5">
            <div class="text-xs font-semibold text-amber-200">Full Scenario Book Page Awaiting Ingestion</div>
            <p class="text-xs text-stone-400">
              No verbatim Scenario Book page has been uploaded for Scenario ${selected.number} yet. Upload its physical or Forteller page in a batch to populate the introduction, special rules, and linked sections.
            </p>
          </div>
        `
        : `
          <div class="rounded-xl border border-[#3f2027] bg-[#140a0c] p-4 text-xs text-stone-400">
            No scenario introduction recorded yet.
          </div>
        `;

      const linksHtml = isGm && db && Array.isArray(db.initialLinks) && db.initialLinks.length > 0
        ? `
          <div class="space-y-2">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Initial Section Links</h4>
            <div class="flex flex-wrap gap-2">
              ${db.initialLinks.map((lnk) => `
                <button type="button" data-book-jump-section="${esc(lnk.section)}" class="px-3 py-1.5 rounded-lg border border-amber-500/45 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-200 inline-flex items-center gap-1.5 transition-colors">
                  <i data-lucide="scroll-text" class="w-3.5 h-3.5"></i>
                  <span>§ ${esc(lnk.section)} — ${esc(lnk.label || 'Open Section')}</span>
                </button>
              `).join('')}
            </div>
          </div>
        `
        : '';

      const combatSectionChips = isGm && selected.combatSections.length > 0
        ? `
          <div class="space-y-2">
            <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">
              Combat-Referenced Sections (${selected.verifiedCombatSectionCount}/${selected.combatSections.length} Verified)
            </h4>
            <div class="flex flex-wrap gap-1.5">
              ${selected.combatSections.map((secCode) => {
                const access = engine.getSectionAccess(secCode, { allowSpoilers: isGm && uiState.showSectionSpoilers });
                const verified = access.exists;
                const btnCls = verified
                  ? 'border-emerald-500/45 bg-emerald-950/45 text-emerald-200 hover:bg-emerald-900/50'
                  : 'border-[#3f2027] bg-[#1a0d10] text-stone-400 hover:border-amber-500/40';
                return `
                  <button type="button" data-book-jump-section="${esc(secCode)}" class="px-2.5 py-1 rounded-lg border text-xs font-medium inline-flex items-center gap-1 transition-colors ${btnCls}">
                    <span>§ ${esc(secCode)}</span>
                    ${verified ? '<span class="text-[10px] opacity-80">✓</span>' : '<span class="text-[10px] opacity-60">•</span>'}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `
        : '';

      const combatRosterHtml = selected.hasCombatData && isGm
        ? `
          <div class="space-y-2 pt-3 border-t border-[#3f2027]">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Combat Cross-Check (X-Haven Data)</h4>
              <span class="text-[11px] text-stone-400">${selected.combatMonsters.length} monster types · ${selected.combatRooms.length} room entries</span>
            </div>
            ${selected.combatMonsters.length > 0
              ? `<div class="flex flex-wrap gap-1.5">${selected.combatMonsters.map((m) => `<span class="px-2 py-0.5 rounded-md text-[11px] bg-[#211216] border border-[#3f2027] text-stone-200">${esc(m)}</span>`).join('')}</div>`
              : ''}
            ${selected.combatRooms.length > 0
              ? `<div class="space-y-1.5 mt-2">
                  ${selected.combatRooms.map((rObj) => {
                    const rKey = Object.keys(rObj)[0];
                    return `
                      <div class="rounded-lg bg-[#140a0c] border border-[#3f2027]/80 px-3 py-2 flex flex-wrap items-center gap-2 text-xs">
                        <span class="font-semibold text-amber-300 min-w-[4.5rem]">${esc(rKey === 'start' ? 'Room 1 (Start)' : `§ ${rKey}`)}</span>
                        <div class="flex flex-wrap gap-1.5 flex-1">${formatRoomCounts(rObj[rKey])}</div>
                      </div>
                    `;
                  }).join('')}
                </div>`
              : ''}
          </div>
        `
        : '';

      const gmActionsHtml = isGm
        ? `
          <div class="flex flex-wrap items-center gap-2 pt-2">
            ${selected.statusInfo.isLocked ? `
              <button type="button" data-book-unlock-scenario="${selected.number}" class="px-3 py-1.5 rounded-lg border border-amber-500/50 bg-amber-600/20 hover:bg-amber-600/30 text-xs font-semibold text-amber-200 inline-flex items-center gap-1.5 transition-colors">
                <i data-lucide="unlock" class="w-3.5 h-3.5"></i>
                <span>Unlock Scenario</span>
              </button>
            ` : `
              <button type="button" data-book-open-combat="${selected.number}" class="px-3 py-1.5 rounded-lg border border-amber-500/45 bg-amber-600/15 hover:bg-amber-600/25 text-xs font-semibold text-amber-200 inline-flex items-center gap-1.5 transition-colors">
                <i data-lucide="swords" class="w-3.5 h-3.5"></i>
                <span>Open in Combat</span>
              </button>
            `}
            ${selected.statusInfo.isUnlocked ? `
              <button type="button" data-book-complete-scenario="${selected.number}" class="px-3 py-1.5 rounded-lg border border-emerald-500/45 bg-emerald-950/50 hover:bg-emerald-900/55 text-xs font-semibold text-emerald-200 inline-flex items-center gap-1.5 transition-colors">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
                <span>Complete Scenario</span>
              </button>
            ` : ''}
          </div>
        `
        : '';

      const displayRewards = (selected.statusInfo.isComplete && Array.isArray(camp?.rewards) && camp.rewards.length > 0)
        ? camp.rewards
        : (Array.isArray(db?.rewards) && db.rewards.length > 0 ? db.rewards : []);

      detailHtml = `
        <div class="book-folio card-surface border rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#3f2027]">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="book-code-badge text-xs font-bold px-2 py-0.5 rounded border ${statusPillClass(selected.statusInfo.status)}">${esc(selected.statusInfo.label)}</span>
                ${isGm && sourcePage ? `<span class="text-xs text-amber-300/80">· ${esc(sourcePage)}</span>` : ''}
                ${isGm && designer ? `<span class="text-xs text-stone-400">· ${esc(designer)}</span>` : ''}
              </div>
              <h3 class="gh-display text-2xl text-amber-100 mt-1">${selected.number === 0 ? esc(selected.title) : `Scenario ${selected.number}: ${esc(selected.title)}`}</h3>
            </div>
            ${gmActionsHtml}
          </div>

          <div class="grid grid-cols-2 ${isGm ? 'sm:grid-cols-4' : 'sm:grid-cols-3'} gap-2 text-xs">
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] px-3 py-2">
              <div class="text-[10px] uppercase tracking-wider text-stone-500">Map Coord</div>
              <div class="font-semibold text-amber-200 mt-0.5">${esc(mapCoord)}</div>
            </div>
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] px-3 py-2">
              <div class="text-[10px] uppercase tracking-wider text-stone-500">Location</div>
              <div class="font-semibold text-stone-200 mt-0.5 truncate">${esc(location)}</div>
            </div>
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] px-3 py-2">
              <div class="text-[10px] uppercase tracking-wider text-stone-500">Unlocked By</div>
              <div class="font-semibold text-stone-200 mt-0.5 truncate">${esc(unlockedBy)}</div>
            </div>
            ${isGm ? `
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] px-3 py-2">
              <div class="text-[10px] uppercase tracking-wider text-stone-500">Complexity / Tiles</div>
              <div class="font-semibold text-stone-200 mt-0.5 truncate">${esc(complexity)}${Array.isArray(db?.mapLayout) ? ` · ${db.mapLayout.join(', ')}` : ''}</div>
            </div>
            ` : ''}
          </div>

          ${isGm && goals ? `<div class="rounded-xl bg-[#160b0e] border border-[#3f2027] px-3.5 py-2.5 text-xs"><span class="font-bold uppercase tracking-wider text-amber-400/90 mr-2">Goal:</span><span class="text-stone-200">${esc(goals)}</span></div>` : ''}
          ${isGm && Array.isArray(db?.scenarioEffects) && db.scenarioEffects.length > 0 ? `
            <div class="rounded-xl bg-teal-950/35 border border-teal-500/40 px-3.5 py-2.5 text-xs">
              <span class="font-bold uppercase tracking-wider text-teal-300 mr-2">Scenario Effects:</span>
              <span class="text-stone-200">${db.scenarioEffects.map((ef) => esc(ef)).join(' ')}</span>
            </div>
          ` : ''}
          ${isGm && Array.isArray(db?.specialRules) && db.specialRules.length > 0 ? `
            <div class="rounded-xl bg-purple-950/35 border border-purple-500/40 px-3.5 py-3 space-y-1.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-purple-300">Special Rules</div>
              ${db.specialRules.map((rule) => `<p class="text-xs text-stone-200 leading-relaxed">${esc(rule)}</p>`).join('')}
            </div>
          ` : ''}
          ${isGm && db?.scenarioKey ? `
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] p-3.5 space-y-2.5">
              <div class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Scenario Key</div>
              ${Array.isArray(db.scenarioKey.monsters) && db.scenarioKey.monsters.length > 0 ? `
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[10px] uppercase tracking-wider text-stone-500 mr-1">Monsters:</span>
                  ${db.scenarioKey.monsters.map((m) => `<span class="px-2 py-0.5 rounded-md text-[11px] bg-red-950/50 border border-red-500/35 text-red-100 font-medium">${esc(m)}</span>`).join('')}
                </div>
              ` : ''}
              ${Array.isArray(db.scenarioKey.overlays) && db.scenarioKey.overlays.length > 0 ? `
                <div class="flex flex-wrap items-center gap-1.5">
                  <span class="text-[10px] uppercase tracking-wider text-stone-500 mr-1">Overlays:</span>
                  ${db.scenarioKey.overlays.map((ov) => `<span class="px-2 py-0.5 rounded-md text-[11px] bg-[#211216] border border-[#3f2027] text-stone-200">${esc(ov.name)} <span class="text-amber-300 font-semibold">×${ov.count}</span></span>`).join('')}
                </div>
              ` : ''}
            </div>
          ` : ''}
          ${introHtml}
          ${selected.statusInfo.isComplete && camp?.conclusion && !camp.conclusion.pending && Array.isArray(camp.conclusion.events) && camp.conclusion.events.length ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">Recorded Conclusion${isGm && camp.conclusion.section ? ` (§ ${esc(camp.conclusion.section)})` : ''}</h4>
              <div class="space-y-1.5 text-xs text-stone-200 bg-emerald-950/20 border border-emerald-500/30 rounded-xl p-3.5">
                ${camp.conclusion.events.map((ev) => `<p>${esc(ev)}</p>`).join('')}
              </div>
            </div>
          ` : ''}
          ${displayRewards.length > 0 ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">Rewards</h4>
              <div class="flex flex-wrap gap-1.5">
                ${displayRewards.map((rw) => {
                  const lbl = typeof rw === 'string' ? rw : (rw.label || '');
                  const typ = typeof rw === 'object' && rw && rw.type && rw.type !== 'Reward' ? `${rw.type}: ` : '';
                  return `<span class="px-2.5 py-1 rounded-lg bg-emerald-950/45 border border-emerald-500/40 text-xs text-emerald-200">${esc(typ + lbl)}</span>`;
                }).join('')}
              </div>
            </div>
          ` : ''}
          ${linksHtml}
          ${combatSectionChips}
          ${combatRosterHtml}
        </div>
      `;
    }

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 card-surface border rounded-2xl p-3.5 space-y-3">
          <div class="flex flex-wrap gap-1">
            ${filterBtns.map((b) => {
              const active = uiState.scenarioFilter === b.id;
              return `<button type="button" data-book-sc-filter="${b.id}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50' : 'bg-[#160b0e] text-stone-400 border-[#3f2027] hover:text-stone-200'}">${esc(b.label)}</button>`;
            }).join('')}
          </div>
          <div class="relative">
            <i data-lucide="search" class="w-3.5 h-3.5 text-stone-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input id="book-scenario-search" type="text" value="${esc(uiState.scenarioSearch)}" placeholder="Search # or title..." class="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60" />
          </div>
          <div class="space-y-1.5 max-h-[520px] overflow-y-auto pr-0.5">
            ${listHtml}
          </div>
        </div>
        <div class="lg:col-span-8">
          ${detailHtml}
        </div>
      </div>
    `;
  }

  function renderSectionBookView(isGm) {
    const engine = window.BooksEngine;
    const accessible = engine.listAccessibleSections({ allowSpoilers: isGm && uiState.showSectionSpoilers });
    const triggeredMap = engine.getCampaignTriggeredSections();
    const targetCode = engine.normalizeSectionCode(uiState.selectedSection || (accessible[0]?.code || ''));
    const access = targetCode ? engine.getSectionAccess(targetCode, { allowSpoilers: isGm && uiState.showSectionSpoilers }) : null;

    let readerHtml = `
      <div class="card-surface border rounded-2xl p-6 text-center text-xs text-stone-400">
        Enter a section number (for example, <span class="text-amber-200 font-semibold">80.3</span> or <span class="text-amber-200 font-semibold">132.4</span>) or select an unlocked section from the index.
      </div>
    `;

    if (access && access.accessible && access.entry) {
      const sec = access.entry;
      const narrative = Array.isArray(sec.narrative) ? sec.narrative : (Array.isArray(sec.text) ? sec.text : []);
      const rules = Array.isArray(sec.rules) ? sec.rules : [];
      const rewards = Array.isArray(sec.rewards) ? sec.rewards : [];
      const nextLinks = Array.isArray(sec.nextLinks) ? sec.nextLinks : (Array.isArray(sec.choices) ? sec.choices : []);
      const unlocks = Array.isArray(sec.unlocks) ? sec.unlocks : [];
      const eventsAdded = Array.isArray(sec.eventsAdded) ? sec.eventsAdded : [];
      const markedRead = engine.isSectionMarkedRead(sec.code);

      readerHtml = `
        <div class="book-section-card card-surface border rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#3f2027]">
            <div>
              <div class="flex flex-wrap items-center gap-2 text-xs">
                <span class="px-2 py-0.5 rounded bg-amber-950/70 border border-amber-500/45 text-amber-200 font-bold">§ ${esc(sec.code)}</span>
                ${sec.scenarioNumber != null ? `<button type="button" data-book-jump-scenario="${sec.scenarioNumber}" class="text-stone-400 hover:text-amber-200 underline decoration-dotted">Scenario ${sec.scenarioNumber}${sec.scenarioTitle ? `: ${esc(sec.scenarioTitle)}` : ''}</button>` : '<span class="text-stone-400">Standalone Section</span>'}
                ${sec.isConclusion ? '<span class="px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-[10px] font-semibold">Conclusion</span>' : ''}
                ${access.triggeredBy ? `<span class="px-2 py-0.5 rounded bg-sky-950/50 border border-sky-500/35 text-sky-200 text-[10px] font-medium">${esc(access.triggeredBy)}</span>` : ''}
              </div>
              <h3 class="gh-display text-2xl text-amber-100 mt-1">${esc(sec.title || `Section ${sec.code}`)}</h3>
            </div>
            ${isGm ? `
              <button type="button" data-book-toggle-sec-read="${esc(sec.code)}" class="px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors ${markedRead ? 'border-emerald-500/45 bg-emerald-950/50 text-emerald-200' : 'border-[#3f2027] bg-[#1a0d10] text-stone-300 hover:border-amber-500/45'}">
                ${markedRead ? 'Read ✓' : 'Mark Read'}
              </button>
            ` : '<span class="text-[11px] text-stone-400">Single-section view</span>'}
          </div>

          ${narrative.length > 0 ? `
            <div class="space-y-2.5 text-sm text-stone-200 leading-relaxed bg-[#140a0c] border border-[#3f2027]/90 rounded-xl p-4">
              ${narrative.map((p) => `<p>${esc(p)}</p>`).join('')}
            </div>
          ` : ''}

          ${rules.length > 0 ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Rules &amp; Effects</h4>
              <ul class="space-y-1.5 text-xs text-stone-200 bg-[#180c0f] border border-[#3f2027] rounded-xl p-3.5 list-disc pl-6">
                ${rules.map((r) => `<li>${esc(r)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${rewards.length > 0 ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-emerald-400/90">Rewards</h4>
              <div class="flex flex-wrap gap-1.5">
                ${rewards.map((rw) => `<span class="px-2.5 py-1 rounded-lg bg-emerald-950/45 border border-emerald-500/40 text-xs text-emerald-200">${esc(rw.label || rw)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${(unlocks.length > 0 || eventsAdded.length > 0) && isGm ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Sync Outcomes to Campaign</h4>
              <div class="flex flex-wrap gap-2">
                ${unlocks.filter((u) => u && u.number != null).map((u) => {
                  const st = engine.getScenarioStatusInfo(u.number);
                  const already = !st.isLocked;
                  return already
                    ? `<span class="px-2.5 py-1 rounded-lg border border-emerald-500/40 bg-emerald-950/40 text-xs text-emerald-200">Scenario ${u.number} (${esc(st.label)}) ✓</span>`
                    : `<button type="button" data-book-unlock-scenario="${u.number}" data-book-unlock-source="Section § ${esc(sec.code)}" class="px-3 py-1 rounded-lg border border-amber-500/50 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-200">+ Unlock Scenario ${u.number}</button>`;
                }).join('')}
                ${eventsAdded.map((ev) => {
                  const evSt = engine.getEventCardStatus(ev.deck, ev.number);
                  const prefix = ev.deck === 'city' ? 'CE' : 'RE';
                  const key = engine.normalizeEventKey(ev.number);
                  return evSt !== 'untracked'
                    ? `<span class="px-2.5 py-1 rounded-lg border border-emerald-500/40 bg-emerald-950/40 text-xs text-emerald-200">${prefix}-${key} Tracked ✓</span>`
                    : `<button type="button" data-book-add-event-deck="${esc(ev.deck)}" data-book-add-event-num="${esc(ev.number)}" class="px-3 py-1 rounded-lg border border-amber-500/50 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-200">+ Add ${prefix}-${key} to Deck</button>`;
                }).join('')}
              </div>
            </div>
          ` : ''}

          ${nextLinks.length > 0 ? `
            <div class="space-y-1.5">
              <h4 class="text-[11px] font-bold uppercase tracking-wider text-amber-400/90">Branching / Follow-Up Sections</h4>
              <div class="flex flex-wrap gap-2">
                ${nextLinks.map((lnk) => {
                  const target = lnk.section || lnk.targetSection || '';
                  return `
                    <button type="button" data-book-jump-section="${esc(target)}" class="px-3 py-1.5 rounded-lg border border-amber-500/45 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-200 inline-flex items-center gap-1.5 transition-colors">
                      <span>→ § ${esc(target)}</span>
                      ${lnk.label ? `<span class="font-normal text-stone-300">(${esc(lnk.label)})</span>` : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `;
    } else if (access) {
      readerHtml = `
        <div class="card-surface border rounded-2xl p-6 space-y-2 text-center">
          <div class="w-10 h-10 rounded-full mx-auto flex items-center justify-center ${access.spoilerLocked ? 'bg-red-950/60 border border-red-500/40 text-red-300' : 'bg-amber-950/50 border border-amber-500/40 text-amber-300'}">
            <i data-lucide="${access.spoilerLocked ? 'lock' : 'scroll-text'}" class="w-5 h-5"></i>
          </div>
          <h3 class="text-base font-bold text-stone-100">§ ${esc(access.code)}</h3>
          <p class="text-xs text-stone-400 max-w-md mx-auto">${esc(access.reason)}</p>
        </div>
      `;
    }

    const classifyStandaloneGroup = (s) => {
      const cat = String(s.category || '').toLowerCase();
      const t = String(s.title || '');
      if (cat === 'event' || /^[CR]-\d+/i.test(t) || /Resolution$/i.test(t)) return 'Event Resolutions';
      if (/Imbuement|Puzzle Book/i.test(t)) return 'Imbuement & Puzzle Book';
      if (cat === 'retirement' || /Retires|Personal Quest/i.test(t)) return 'Retirements & Quests';
      if (cat === 'reputation' || cat === 'town' || /Reputation|Prosperity/i.test(t)) return 'Reputation & Town';
      if (/Random Scenario|Challenger/i.test(t) || s.code === 'S') return 'Random & Secret Scenarios';
      return 'Other Standalone';
    };

    const enriched = accessible.map((s) => {
      const isRead = engine.isSectionMarkedRead(s.code);
      const isTriggered = triggeredMap.has(s.code);
      const scInfo = s.scenarioNumber != null ? engine.getScenarioStatusInfo(s.scenarioNumber) : null;
      const isActiveScen = Boolean(scInfo && scInfo.isUnlocked && !scInfo.isComplete);
      const isCompleteScen = Boolean(scInfo && scInfo.isComplete);
      const inCampaign = Boolean(isActiveScen || isCompleteScen || isTriggered || isRead);
      return { sec: s, isRead, isTriggered, scInfo, isActiveScen, isCompleteScen, inCampaign };
    });

    const secCounts = {
      campaign: enriched.filter((x) => x.inCampaign).length,
      active: enriched.filter((x) => x.isActiveScen).length,
      read: enriched.filter((x) => x.isRead).length,
      standalone: enriched.filter((x) => x.sec.scenarioNumber == null).length,
      all: enriched.length
    };

    const secFilterTabs = [
      { id: 'campaign', label: `Campaign (${secCounts.campaign})` },
      { id: 'active', label: `Active (${secCounts.active})` },
      { id: 'read', label: `Read (${secCounts.read})` },
      { id: 'standalone', label: `Standalone (${secCounts.standalone})` },
      { id: 'all', label: `All (${secCounts.all})` }
    ];

    const q = (uiState.sectionSearch || '').trim().toLowerCase();
    const filtered = enriched.filter((x) => {
      if (uiState.sectionFilter === 'campaign' && !x.inCampaign) return false;
      if (uiState.sectionFilter === 'active' && !x.isActiveScen) return false;
      if (uiState.sectionFilter === 'read' && !x.isRead) return false;
      if (uiState.sectionFilter === 'standalone' && x.sec.scenarioNumber != null) return false;
      if (q) {
        const hay = `${x.sec.code} ${x.sec.title || ''} ${x.sec.scenarioNumber != null ? `scenario ${x.sec.scenarioNumber}` : 'standalone'} ${x.sec.category || ''} ${classifyStandaloneGroup(x.sec)}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    // Group sections cleanly by Scenario (Active first, then Completed, then Locked) or Standalone Type
    const groupMap = new Map();
    filtered.forEach((item) => {
      const s = item.sec;
      let gKey, gLabel, gOrder, gBadge = '';
      if (s.scenarioNumber != null) {
        const num = Number(s.scenarioNumber);
        gKey = `sc-${num}`;
        const scName = s.scenarioTitle || (item.scInfo && item.scInfo.title) || s.title || `Scenario ${num}`;
        gLabel = `Scenario ${num} · ${scName}`;
        if (item.isActiveScen) {
          gOrder = 1000 + num;
          gBadge = 'Active';
        } else if (item.isCompleteScen) {
          gOrder = 2000 + num;
          gBadge = 'Complete';
        } else {
          gOrder = 3000 + num;
          gBadge = 'Locked';
        }
      } else {
        const catLabel = classifyStandaloneGroup(s);
        gKey = `st-${catLabel}`;
        gLabel = catLabel;
        gOrder = 4000 + ['Event Resolutions', 'Retirements & Quests', 'Reputation & Town', 'Imbuement & Puzzle Book', 'Random & Secret Scenarios', 'Other Standalone'].indexOf(catLabel);
      }
      if (!groupMap.has(gKey)) {
        groupMap.set(gKey, { key: gKey, label: gLabel, order: gOrder, badge: gBadge, items: [] });
      }
      groupMap.get(gKey).items.push(item);
    });

    const groups = Array.from(groupMap.values()).sort((a, b) => a.order - b.order);
    const hasSelectedGroup = groups.some((g) => g.items.some((x) => x.sec.code === targetCode));

    const groupedListHtml = groups.length === 0
      ? '<div class="text-xs text-stone-500 py-4 text-center">No sections match this filter.</div>'
      : groups.map((g, idx) => {
          const containsSel = g.items.some((x) => x.sec.code === targetCode);
          const readInGroup = g.items.filter((x) => x.isRead).length;
          const allRead = readInGroup === g.items.length && g.items.length > 0;
          const openAttr = (q.length > 0 || containsSel || (!hasSelectedGroup && idx === 0)) ? 'open' : '';
          const badgeClass = g.badge === 'Active'
            ? 'bg-amber-950/70 text-amber-300 border-amber-500/40'
            : g.badge === 'Complete'
              ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/35'
              : 'bg-[#1c1014] text-stone-400 border-[#3f2027]';

          return `
            <details ${openAttr} class="rounded-xl border border-[#3f2027] bg-[#160b0e]/90 overflow-hidden">
              <summary class="cursor-pointer select-none px-2.5 py-2 flex items-center justify-between gap-2 hover:bg-[#221116] transition-colors list-none">
                <div class="min-w-0 flex items-center gap-1.5">
                  <span class="text-[10px] text-amber-400/80">▸</span>
                  <span class="text-[11px] font-semibold text-stone-100 truncate">${esc(g.label)}</span>
                </div>
                <div class="flex items-center gap-1 shrink-0">
                  ${g.badge ? `<span class="px-1.5 py-0.5 rounded border text-[9px] font-semibold ${badgeClass}">${esc(g.badge)}</span>` : ''}
                  <span class="px-1.5 py-0.5 rounded text-[10px] font-medium ${allRead ? 'bg-emerald-950/60 text-emerald-300' : 'bg-[#221116] text-stone-400'}">${readInGroup}/${g.items.length}${allRead ? ' ✓' : ''}</span>
                </div>
              </summary>
              <div class="border-t border-[#3f2027]/70 divide-y divide-[#3f2027]/40">
                ${g.items.map(({ sec: s, isRead, isTriggered }) => {
                  const isSel = s.code === targetCode;
                  return `
                    <button type="button" data-book-jump-section="${esc(s.code)}" class="w-full text-left px-2.5 py-1.5 transition-colors flex items-center justify-between gap-2 ${isSel ? 'bg-red-950/70 text-amber-100' : 'hover:bg-[#211116] text-stone-200'}">
                      <div class="min-w-0 flex items-center gap-1.5">
                        <span class="text-[11px] font-bold shrink-0 ${isSel ? 'text-amber-300' : 'text-amber-400/90'}">§ ${esc(s.code)}</span>
                        <span class="text-[11px] truncate ${isRead && !isSel ? 'text-stone-400' : 'text-stone-200'}">${esc(s.title || 'Section')}</span>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        ${s.isConclusion ? '<span class="px-1 py-0.2 rounded bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-[9px] font-semibold">Concl</span>' : ''}
                        ${isTriggered && !isRead ? '<span class="w-1.5 h-1.5 rounded-full bg-sky-400" title="Triggered in campaign"></span>' : ''}
                        ${isRead ? '<span class="text-[10px] font-bold text-emerald-400" title="Marked Read">✓</span>' : ''}
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>
            </details>
          `;
        }).join('');

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 card-surface border rounded-2xl p-3.5 space-y-2.5">
          <form id="book-section-lookup-form" class="flex items-center gap-1.5">
            <input id="book-section-input" type="text" value="${esc(uiState.sectionQuery || uiState.selectedSection)}" placeholder="Jump to § (e.g. 80.3)" class="flex-1 px-3 py-1.5 text-xs rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60" />
            <button type="submit" class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold">Open</button>
          </form>

          <div class="flex flex-wrap gap-1">
            ${secFilterTabs.map((b) => {
              const active = uiState.sectionFilter === b.id;
              return `<button type="button" data-book-sec-filter="${b.id}" class="px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50' : 'bg-[#160b0e] text-stone-400 border-[#3f2027] hover:text-stone-200'}">${esc(b.label)}</button>`;
            }).join('')}
          </div>

          <div class="relative">
            <i data-lucide="search" class="w-3.5 h-3.5 text-stone-500 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"></i>
            <input id="book-section-search" type="text" value="${esc(uiState.sectionSearch)}" placeholder="Filter §, title, scenario, or type..." class="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60" />
          </div>

          ${isGm ? `
            <label class="inline-flex items-center gap-2 text-[11px] text-stone-300 cursor-pointer select-none">
              <input id="book-section-spoilers-toggle" type="checkbox" ${uiState.showSectionSpoilers ? 'checked' : ''} class="accent-amber-500" />
              <span>GM: Reveal locked/conclusion sections</span>
            </label>
          ` : ''}

          <div class="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-stone-400">
            <span>${filtered.length} Section${filtered.length === 1 ? '' : 's'} · ${groups.length} Group${groups.length === 1 ? '' : 's'}</span>
            <span class="text-emerald-400/90">${secCounts.read} Read ✓</span>
          </div>

          <div class="space-y-1.5 max-h-[420px] overflow-y-auto pr-0.5">
            ${groupedListHtml}
          </div>
        </div>
        <div class="lg:col-span-8">
          ${readerHtml}
        </div>
      </div>
    `;
  }

  function renderEventsView(isGm) {
    const engine = window.BooksEngine;
    const deckType = uiState.eventDeckType === 'city' ? 'city' : 'road';
    const deckLabel = deckType === 'city' ? 'City Events' : 'Road Events';
    const prefix = deckType === 'city' ? 'CE' : 'RE';
    const bucket = engine.getDeckState(deckType);
    const db = engine.getEventDatabase(deckType);
    const verifiedCount = Object.keys(db).length;

    let tracked = engine.listTrackedEvents(deckType);
    if (!isGm) {
      // Player view: show only Completed cards (never spoil unseen In Deck order/cards)
      tracked = tracked.filter((c) => c.status === 'completed');
    } else if (uiState.eventFilter !== 'all') {
      tracked = tracked.filter((c) => c.status === uiState.eventFilter);
    }

    if (tracked.length > 0 && (!uiState.selectedEventKey || !tracked.some((c) => c.key === uiState.selectedEventKey))) {
      uiState.selectedEventKey = tracked[0].key;
    }
    const selCard = tracked.find((c) => c.key === uiState.selectedEventKey) || null;

    const filterBtns = isGm
      ? [
          { id: 'all', label: 'All' },
          { id: 'in_deck', label: `In Deck (${bucket.inDeck.length})` },
          { id: 'completed', label: `Completed (${bucket.completed.length})` }
        ]
      : [];

    let detailHtml = `
      <div class="event-card-stage card-surface border rounded-2xl p-6 text-center space-y-2.5">
        <div class="w-11 h-11 rounded-full bg-amber-950/50 border border-amber-500/40 text-amber-300 flex items-center justify-center mx-auto">
          <i data-lucide="layers" class="w-5 h-5"></i>
        </div>
        <h3 class="gh-display text-xl text-amber-100">${esc(deckLabel)} Database &amp; Tracker</h3>
        <p class="text-xs text-stone-400 max-w-md mx-auto">
          ${isGm
            ? `Track your physical ${deckLabel.toLowerCase()} cards as In Deck or Completed. Add a card number on the left to add it to the deck or open it to resolve.`
            : `Completed ${deckLabel.toLowerCase()} logged by the GM appear here for campaign reference.`}
        </p>
      </div>
    `;

    if (selCard) {
      const cardData = selCard.card;
      const recordedChoice = selCard.recordedChoice || (typeof engine.getEventRecordedChoice === 'function' ? engine.getEventRecordedChoice(deckType, selCard.key) : null);
      const chosenOpt = recordedChoice && recordedChoice.optionKey ? recordedChoice.optionKey : null;
      const chosenNote = recordedChoice && recordedChoice.optionNote ? recordedChoice.optionNote : (recordedChoice && recordedChoice.option ? String(recordedChoice.option) : '');
      const hasNonOptionResolution = Boolean(chosenNote && !chosenOpt);
      const opt = (!isGm && chosenOpt)
        ? chosenOpt
        : (uiState.selectedEventOption || (selCard.status === 'completed' && chosenOpt ? chosenOpt : (selCard.status === 'completed' && hasNonOptionResolution ? 'A' : null)));
      const gmTrackBar = isGm ? `
        <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-[#3f2027]">
          <span class="text-[11px] font-semibold text-stone-400 mr-1">Physical Card Status:</span>
          <button type="button" data-ev-mark="in_deck" data-ev-key="${esc(selCard.key)}" class="px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${selCard.status === 'in_deck' ? 'bg-amber-600 text-stone-950 border-amber-400' : 'border-amber-500/45 bg-amber-950/40 hover:bg-amber-900/50 text-amber-200'}">Add to Deck</button>
          <button type="button" data-ev-mark="completed" data-ev-key="${esc(selCard.key)}" class="px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors ${selCard.status === 'completed' ? 'bg-emerald-600 text-stone-950 border-emerald-400' : 'bg-emerald-950/45 text-emerald-200 border-emerald-500/45 hover:bg-emerald-900/55'}">Mark Completed</button>
          <button type="button" data-ev-mark="returned" data-ev-key="${esc(selCard.key)}" class="px-2.5 py-1.5 rounded-lg border border-[#3f2027] bg-[#1a0d10] hover:border-amber-500/45 text-xs font-semibold text-stone-200">Return to Bottom (In Deck)</button>
        </div>
      ` : '';

      const cardOptions = cardData
        ? (Array.isArray(cardData.options) && cardData.options.length > 0
            ? cardData.options
            : [
                ...(cardData.optionA ? [{ label: 'A', prompt: cardData.optionA.prompt, outcomes: cardData.optionA.outcomes || [] }] : []),
                ...(cardData.optionB ? [{ label: 'B', prompt: cardData.optionB.prompt, outcomes: cardData.optionB.outcomes || [] }] : []),
                ...(cardData.optionC ? [{ label: 'C', prompt: cardData.optionC.prompt, outcomes: cardData.optionC.outcomes || [] }] : []),
                ...(cardData.optionD ? [{ label: 'D', prompt: cardData.optionD.prompt, outcomes: cardData.optionD.outcomes || [] }] : [])
              ])
        : [];
      const activeOptObj = opt ? cardOptions.find((o) => o.label === opt) || null : null;
      const optGridClass = cardOptions.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2';

      const cardBodyHtml = cardData ? `
        <div class="space-y-3">
          <div class="space-y-2 text-sm text-stone-200 leading-relaxed bg-[#140a0c] border border-[#3f2027] rounded-xl p-4">
            ${(cardData.front || []).map((p) => `<p class="whitespace-pre-line">${esc(p)}</p>`).join('')}
          </div>
          <div class="grid ${optGridClass} gap-3">
            ${cardOptions.map((o) => {
              const heading = o.label === 'Flip' ? 'Flip Card / Resolve' : `Option ${o.label}`;
              const isChosen = Boolean(chosenOpt && o.label === chosenOpt);
              const isPlayerLockedOut = !isGm && !isChosen;
              const isSelected = opt === o.label;
              const cls = isChosen
                ? 'bg-emerald-950/45 border-emerald-400 text-emerald-100 ring-1 ring-emerald-400/40'
                : isSelected
                  ? 'bg-amber-950/55 border-amber-400 text-amber-100'
                  : isPlayerLockedOut
                    ? 'bg-[#140a0c] border-[#2d171c] text-stone-500 opacity-60 cursor-default'
                    : 'bg-[#1a0d10] border-[#3f2027] text-stone-200 hover:border-amber-500/45';
              const badge = isChosen
                ? '<span class="px-1.5 py-0.5 rounded bg-emerald-600 text-stone-950 text-[10px] font-extrabold uppercase">Chosen ✓</span>'
                : (isPlayerLockedOut ? '<span class="text-[10px] uppercase tracking-wider text-stone-500">Not chosen</span>' : '');
              return `
                <button type="button" ${isPlayerLockedOut ? 'disabled' : `data-ev-opt="${esc(o.label)}"`} class="text-left p-3.5 rounded-xl border transition-colors ${cls}">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <span class="text-[11px] font-bold uppercase tracking-wider ${isChosen ? 'text-emerald-300' : isPlayerLockedOut ? 'text-stone-500' : 'text-amber-400'}">${esc(heading)}</span>
                    ${badge}
                  </div>
                  <div class="text-xs leading-relaxed whitespace-pre-line">${esc(o.prompt || heading)}</div>
                </button>
              `;
            }).join('')}
          </div>
          ${activeOptObj ? `
            <div class="rounded-xl border border-emerald-500/40 bg-emerald-950/20 p-4 space-y-3">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <span class="text-[11px] font-bold uppercase tracking-wider text-emerald-300">Outcome — ${activeOptObj.label === 'Flip' ? 'Card Back' : `Option ${esc(activeOptObj.label)}`}</span>
                ${chosenOpt && activeOptObj.label === chosenOpt ? `<span class="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-400/50 text-emerald-200 text-[10px] font-bold">Party Choice Recorded ✓${chosenNote && chosenNote !== chosenOpt ? ` · ${esc(chosenNote)}` : ''}</span>` : (hasNonOptionResolution ? `<span class="px-2 py-0.5 rounded bg-emerald-950/70 border border-emerald-400/50 text-emerald-200 text-[10px] font-bold">Party Resolution ✓ · ${esc(chosenNote)}</span>` : '')}
              </div>
              ${(activeOptObj.outcomes || []).map((oc, ocIdx) => {
                const condLabel = oc.condition
                  ? (/^(otherwise|if\s)/i.test(oc.condition) ? `${oc.condition}:` : `If ${oc.condition}:`)
                  : '';
                const dispBadge = oc.disposition === 'bottom'
                  ? '<span class="px-2 py-0.5 rounded bg-sky-950/60 border border-sky-500/40 text-sky-200 text-[10px] font-semibold">Return to Bottom of Deck</span>'
                  : (oc.disposition === 'remove'
                      ? '<span class="px-2 py-0.5 rounded bg-red-950/60 border border-red-500/40 text-red-200 text-[10px] font-semibold">Remove from Game</span>'
                      : '');
                return `
                  <div class="space-y-1.5 text-xs text-stone-200 pb-2 last:pb-0 border-b border-emerald-500/15 last:border-b-0">
                    ${condLabel ? `<div class="font-semibold text-amber-300">${esc(condLabel)}</div>` : ''}
                    ${(oc.narrative || []).map((p) => `<p class="leading-relaxed whitespace-pre-line">${esc(p)}</p>`).join('')}
                    ${(Array.isArray(oc.effects) && oc.effects.length) || dispBadge ? `
                      <div class="flex flex-wrap items-center gap-1.5 pt-1">
                        ${(oc.effects || []).map((ef) => `<span class="px-2 py-0.5 rounded bg-[#160b0e] border border-emerald-500/35 text-emerald-200">${esc(ef)}</span>`).join('')}
                        ${dispBadge}
                      </div>
                    ` : ''}
                    ${isGm && Array.isArray(oc.sectionLinks) && oc.sectionLinks.length ? `
                      <div class="flex flex-wrap gap-1.5 pt-1">
                        ${oc.sectionLinks.map((secCode) => `<button type="button" data-book-jump-section="${esc(secCode)}" class="px-2.5 py-1 rounded-lg border border-amber-500/45 bg-amber-950/40 hover:bg-amber-900/50 text-[11px] font-semibold text-amber-200">→ § ${esc(secCode)}</button>`).join('')}
                      </div>
                    ` : ''}
                    ${isGm && typeof engine.extractCampaignEffectsFromOutcome === 'function' ? (() => {
                      const ce = engine.extractCampaignEffectsFromOutcome(oc);
                      const syncParts = [
                        ...ce.reputation.map((r) => `${r.delta > 0 ? `+${r.delta}` : r.delta} ${r.faction}`),
                        ...(ce.prosperity ? [`${ce.prosperity > 0 ? `+${ce.prosperity}` : ce.prosperity} Prosperity`] : []),
                        ...ce.unlocksScenarios.map((n) => `Unlock Scenario ${n}`),
                        ...ce.addsEvents.map((e) => `Add ${e.code}`),
                        ...ce.removesEvents.map((e) => `Remove ${e.code}`)
                      ];
                      if (syncParts.length === 0) return '';
                      const btnLabel = oc.disposition === 'bottom'
                        ? 'Apply to Campaign Sheet & Return to Bottom'
                        : 'Apply to Campaign Sheet & Mark Completed';
                      return `
                        <div class="pt-2 mt-1.5 border-t border-emerald-500/20 flex flex-wrap items-center justify-between gap-2">
                          <span class="text-[11px] text-amber-200/90">Auto-sync: <strong>${esc(syncParts.join(' · '))}</strong></span>
                          <button type="button" data-ev-apply-outcome="${ocIdx}" data-ev-key="${esc(selCard.key)}" data-ev-opt-label="${esc(activeOptObj.label)}" class="px-3 py-1.5 rounded-lg border border-emerald-400/70 bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-[11px] font-bold transition-colors">
                            ${esc(btnLabel)}
                          </button>
                        </div>
                      `;
                    })() : ''}
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </div>
      ` : `
        <div class="rounded-xl border border-dashed border-amber-500/35 bg-amber-950/15 p-4 text-xs text-stone-300 space-y-1.5">
          <div class="font-semibold text-amber-200">Physical Card Tracker (${esc(selCard.code)})</div>
          <p class="text-stone-400">No verbatim card text is ingested yet for <strong>${esc(selCard.code)}</strong>. Use your physical card at the table and mark it <strong>Completed</strong> or <strong>Return to Bottom</strong> below to keep your campaign synced.</p>
          ${isGm ? `
            <div class="flex items-center gap-1.5 pt-1">
              <span class="text-[11px] text-stone-400">Optional choice tag:</span>
              <button type="button" data-ev-opt="A" class="px-2 py-0.5 rounded border text-[11px] font-semibold ${opt === 'A' ? 'bg-amber-600 text-stone-950 border-amber-400' : 'bg-[#1a0d10] text-stone-300 border-[#3f2027]'}">Option A</button>
              <button type="button" data-ev-opt="B" class="px-2 py-0.5 rounded border text-[11px] font-semibold ${opt === 'B' ? 'bg-amber-600 text-stone-950 border-amber-400' : 'bg-[#1a0d10] text-stone-300 border-[#3f2027]'}">Option B</button>
            </div>
          ` : ''}
        </div>
      `;

      detailHtml = `
        <div class="event-card-stage card-surface border border-amber-500/40 rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#3f2027]">
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-0.5 rounded bg-amber-950/70 border border-amber-500/45 text-amber-200 text-xs font-bold">${esc(selCard.code)}</span>
              ${eventStatusPill(selCard.status)}
            </div>
            <span class="text-[11px] text-stone-400">${esc(deckLabel)}${isGm ? ' · Synced to Campaign JSON' : ''}</span>
          </div>
          ${cardBodyHtml}
          ${gmTrackBar}
        </div>
      `;
    }

    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div class="lg:col-span-4 card-surface border rounded-2xl p-4 space-y-3.5">
          <div class="grid grid-cols-2 gap-1.5 bg-[#160b0e] p-1 rounded-xl border border-[#3f2027]">
            <button type="button" data-event-deck-switch="road" class="py-1.5 rounded-lg text-xs font-semibold border transition-colors ${deckType === 'road' ? 'bg-red-900/50 text-amber-200 border-amber-500/50' : 'text-stone-400 border-transparent hover:text-stone-200'}">Road Events</button>
            <button type="button" data-event-deck-switch="city" class="py-1.5 rounded-lg text-xs font-semibold border transition-colors ${deckType === 'city' ? 'bg-red-900/50 text-amber-200 border-amber-500/50' : 'text-stone-400 border-transparent hover:text-stone-200'}">City Events</button>
          </div>

          <div class="grid grid-cols-2 gap-2 text-center text-xs">
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] p-2">
              <div class="text-[10px] text-stone-400 uppercase">In Deck</div>
              <div class="text-base font-bold text-stone-200">${bucket.inDeck.length}</div>
            </div>
            <div class="rounded-xl bg-[#160b0e] border border-[#3f2027] p-2">
              <div class="text-[10px] text-stone-400 uppercase">Completed</div>
              <div class="text-base font-bold text-emerald-300">${bucket.completed.length}</div>
            </div>
          </div>

          ${isGm ? `
            <div class="space-y-2">
              <form id="event-add-card-form" class="flex items-center gap-1.5">
                <input id="event-card-num-input" type="number" min="1" max="150" placeholder="Card # (e.g. 14)" class="flex-1 px-2.5 py-1.5 text-xs rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60" />
                <button type="submit" class="px-2.5 py-1.5 rounded-lg border border-amber-500/45 bg-amber-950/40 hover:bg-amber-900/50 text-xs font-semibold text-amber-200">+ In Deck</button>
                <button type="button" id="event-quick-open-btn" class="px-2.5 py-1.5 rounded-lg border border-amber-500/45 bg-amber-600 hover:bg-amber-500 text-xs font-semibold text-stone-950">Open</button>
              </form>
              ${bucket.inDeck.length === 0 && bucket.drawn.length === 0 && bucket.completed.length === 0 ? `
                <button type="button" data-event-action="seed-starting" class="w-full px-3 py-1.5 rounded-lg border border-dashed border-amber-500/40 bg-amber-950/15 hover:bg-amber-950/30 text-[11px] font-medium text-amber-200">
                  Initialize Starting Deck Numbers (01–20)
                </button>
              ` : ''}
              <div class="flex flex-wrap gap-1">
                ${filterBtns.map((f) => `
                  <button type="button" data-ev-filter="${f.id}" class="px-2 py-1 rounded-lg text-[10px] font-semibold border transition-colors ${uiState.eventFilter === f.id ? 'bg-red-900/45 text-amber-200 border-amber-500/50' : 'bg-[#160b0e] text-stone-400 border-[#3f2027] hover:text-stone-200'}">${esc(f.label)}</button>
                `).join('')}
              </div>
            </div>
          ` : `
            <p class="text-[11px] text-stone-400">Showing Completed ${deckLabel.toLowerCase()}.</p>
          `}

          <div class="space-y-1 max-h-60 overflow-y-auto pr-0.5">
            ${tracked.length === 0
              ? '<div class="text-xs text-stone-500 py-4 text-center">No cards tracked in this view yet.</div>'
              : tracked.map((c) => `
                  <button type="button" data-ev-select="${esc(c.key)}" class="w-full text-left px-2.5 py-1.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${selCard && selCard.key === c.key ? 'bg-red-950/60 border-amber-500/60 text-amber-100' : 'bg-[#190d10]/80 border-[#3f2027] text-stone-200 hover:border-amber-500/35'}">
                    <span class="text-xs font-semibold flex items-center gap-1.5">
                      <span>${esc(c.code)}</span>
                      ${c.recordedChoice && c.recordedChoice.option ? `<span class="px-1.5 py-0.5 rounded bg-emerald-950/60 border border-emerald-500/40 text-emerald-200 text-[9px] font-bold">${c.recordedChoice.option === 'Flip' ? 'Flip' : `Opt ${esc(c.recordedChoice.option)}`}</span>` : ''}
                    </span>
                    ${eventStatusPill(c.status)}
                  </button>
                `).join('')}
          </div>

          ${(() => {
            const visibleLog = isGm ? bucket.log : bucket.log.filter((item) => item && item.action !== 'added');
            const recentLog = visibleLog.slice(0, 3);
            return recentLog.length > 0 ? `
            <div class="pt-2 border-t border-[#3f2027] space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-wider text-stone-400">Recent Activity</div>
              <div class="space-y-1">
                ${recentLog.map((item) => `
                  <div class="flex items-center justify-between gap-2 text-[11px] px-2 py-1 rounded-lg bg-[#160b0e] border border-[#3f2027]">
                    <span class="font-semibold text-amber-200">${esc(item.code)}</span>
                    <span class="text-stone-400 capitalize">${esc(item.action)}${item.option ? ` (Opt ${esc(item.option)})` : ''}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : '';
          })()}
        </div>

        <div class="lg:col-span-8">
          ${detailHtml}
        </div>
      </div>
    `;
  }

  function renderAuditView() {
    const engine = window.BooksEngine;
    let rows = engine.listScenarios({ includeLocked: true });
    if (uiState.auditFilter === 'active') {
      rows = rows.filter((r) => !r.statusInfo.isLocked);
    } else if (uiState.auditFilter === 'ingested') {
      rows = rows.filter((r) => r.hasFullScenarioBook);
    } else if (uiState.auditFilter === 'missing') {
      rows = rows.filter((r) => !r.hasFullScenarioBook);
    }

    const filters = [
      { id: 'active', label: 'Campaign Active' },
      { id: 'ingested', label: 'Full Book Ingested' },
      { id: 'missing', label: 'Awaiting Page Scan' },
      { id: 'all', label: 'All GH2e' }
    ];

    return `
      <div class="card-surface border rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-sm font-bold text-amber-200">Combat &amp; Book Ingestion Alignment Audit</h3>
            <p class="text-xs text-stone-400 mt-0.5">Cross-checks every GH2e scenario in X-Haven combat data against Campaign State, Scenario Book pages, and Section Book entries.</p>
          </div>
          <div class="flex flex-wrap gap-1">
            ${filters.map((f) => `
              <button type="button" data-book-audit-filter="${f.id}" class="px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-colors ${uiState.auditFilter === f.id ? 'bg-red-900/45 text-amber-200 border-amber-500/50' : 'bg-[#160b0e] text-stone-400 border-[#3f2027] hover:text-stone-200'}">${esc(f.label)}</button>
            `).join('')}
          </div>
        </div>

        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-[#3f2027] text-[10px] uppercase tracking-wider text-stone-400">
                <th class="py-2 pr-3">#</th>
                <th class="py-2 pr-3">Status</th>
                <th class="py-2 pr-3">Scenario</th>
                <th class="py-2 pr-3">Book Page</th>
                <th class="py-2 pr-3">Combat § Sections</th>
                <th class="py-2">Monsters</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#3f2027]/60">
              ${rows.map((r) => {
                const secTotal = r.combatSections.length;
                const secOk = r.verifiedCombatSectionCount;
                const secBadge = secTotal === 0
                  ? '<span class="text-stone-500">—</span>'
                  : `<span class="${secOk === secTotal ? 'text-emerald-300 font-semibold' : 'text-amber-300'}">${secOk}/${secTotal}</span>`;
                return `
                  <tr class="hover:bg-[#1f1014]/70">
                    <td class="py-2 pr-3 whitespace-nowrap font-bold text-amber-200">
                      <button type="button" data-book-jump-scenario="${r.number}" class="hover:underline">#${r.number}</button>
                    </td>
                    <td class="py-2 pr-3 whitespace-nowrap">
                      <span class="book-code-badge text-[10px] font-bold px-1.5 py-0.5 rounded border ${statusPillClass(r.statusInfo.status)}">${esc(r.statusInfo.label)}</span>
                    </td>
                    <td class="py-2 pr-3 font-medium text-stone-200">${esc(r.title)}</td>
                    <td class="py-2 pr-3 whitespace-nowrap">
                      ${r.hasFullScenarioBook
                        ? '<span class="text-emerald-300 font-semibold">Verified</span>'
                        : '<span class="text-stone-500">Pending</span>'}
                    </td>
                    <td class="py-2 pr-3 whitespace-nowrap">${secBadge}</td>
                    <td class="py-2 text-stone-400">${r.combatMonsters.length}</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function bindBooksEvents(container, isGm) {
    container.querySelectorAll('[data-books-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.subTab = btn.dataset.booksSubtab;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-sc-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.scenarioFilter = btn.dataset.bookScFilter;
        renderBooksView();
      });
    });

    const scSearch = container.querySelector('#book-scenario-search');
    if (scSearch) {
      scSearch.addEventListener('input', (e) => {
        uiState.scenarioSearch = e.target.value;
        renderBooksView();
        const re = document.getElementById('book-scenario-search');
        if (re) {
          re.focus();
          re.setSelectionRange(re.value.length, re.value.length);
        }
      });
    }

    container.querySelectorAll('[data-book-select-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.selectedScenario = Number(btn.dataset.bookSelectScenario);
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-jump-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scNum = Number(btn.dataset.bookJumpScenario);
        const info = window.BooksEngine.getScenarioStatusInfo(scNum);
        uiState.subTab = 'scenarios';
        uiState.selectedScenario = scNum;
        uiState.scenarioFilter = isGm
          ? (info.isLocked ? 'locked' : 'active')
          : (info.isComplete ? 'complete' : 'unlocked');
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-unlock-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scNum = Number(btn.dataset.bookUnlockScenario);
        const src = btn.dataset.bookUnlockSource || 'Unlocked from Reference';
        window.BooksEngine.unlockScenarioInCampaign(scNum, src);
        uiState.scenarioFilter = 'active';
        uiState.selectedScenario = scNum;
        renderBooksView();
        if (typeof showToast === 'function') showToast(`Scenario ${scNum} unlocked and synced across campaign`);
      });
    });

    container.querySelectorAll('[data-book-jump-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!isGm) return;
        uiState.subTab = 'sections';
        uiState.selectedSection = btn.dataset.bookJumpSection;
        uiState.sectionQuery = btn.dataset.bookJumpSection;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-toggle-sec-read]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BooksEngine.toggleSectionRead(btn.dataset.bookToggleSecRead);
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-add-event-deck]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BooksEngine.addCardToDeck(btn.dataset.bookAddEventDeck, btn.dataset.bookAddEventNum);
        renderBooksView();
        if (typeof showToast === 'function') showToast('Event card added to physical deck tracker');
      });
    });

    const secForm = container.querySelector('#book-section-lookup-form');
    if (secForm) {
      secForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = container.querySelector('#book-section-input');
        uiState.sectionQuery = inp ? inp.value.trim() : '';
        uiState.selectedSection = uiState.sectionQuery;
        renderBooksView();
      });
    }

    container.querySelectorAll('[data-book-sec-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.sectionFilter = btn.dataset.bookSecFilter;
        renderBooksView();
      });
    });

    const secSearch = container.querySelector('#book-section-search');
    if (secSearch) {
      secSearch.addEventListener('input', (e) => {
        uiState.sectionSearch = e.target.value;
        renderBooksView();
        const re = document.getElementById('book-section-search');
        if (re) {
          re.focus();
          re.setSelectionRange(re.value.length, re.value.length);
        }
      });
    }

    const secSpoilers = container.querySelector('#book-section-spoilers-toggle');
    if (secSpoilers) {
      secSpoilers.addEventListener('change', (e) => {
        uiState.showSectionSpoilers = Boolean(e.target.checked);
        renderBooksView();
      });
    }

    container.querySelectorAll('[data-book-open-combat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scNum = String(btn.dataset.bookOpenCombat);
        const combatTabBtn = document.getElementById('tab-combat');
        if (combatTabBtn) combatTabBtn.click();
        const sel = document.getElementById('combat-scenario-select');
        if (sel) {
          sel.value = scNum;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    });

    container.querySelectorAll('[data-book-complete-scenario]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const scNum = Number(btn.dataset.bookCompleteScenario);
        if (typeof window.openCompleteScenarioModal === 'function') {
          window.openCompleteScenarioModal(scNum);
        } else {
          const openBtn = document.getElementById('complete-scenario-open-btn');
          if (openBtn) openBtn.click();
        }
      });
    });

    container.querySelectorAll('[data-event-deck-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.eventDeckType = btn.dataset.eventDeckSwitch;
        uiState.selectedEventKey = null;
        uiState.selectedEventOption = null;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-event-action="seed-starting"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.BooksEngine.seedDeckRange(uiState.eventDeckType, 1, 20);
        renderBooksView();
      });
    });

    const addCardForm = container.querySelector('#event-add-card-form');
    if (addCardForm) {
      addCardForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const inp = container.querySelector('#event-card-num-input');
        if (inp && inp.value) {
          const key = window.BooksEngine.normalizeEventKey(inp.value);
          window.BooksEngine.addCardToDeck(uiState.eventDeckType, inp.value);
          uiState.selectedEventKey = key;
          uiState.selectedEventOption = null;
          renderBooksView();
        }
      });
    }

    const quickOpenBtn = container.querySelector('#event-quick-open-btn');
    if (quickOpenBtn) {
      quickOpenBtn.addEventListener('click', () => {
        const inp = container.querySelector('#event-card-num-input');
        if (inp && inp.value) {
          const key = window.BooksEngine.normalizeEventKey(inp.value);
          uiState.eventFilter = 'all';
          uiState.selectedEventKey = key;
          uiState.selectedEventOption = null;
          renderBooksView();
        }
      });
    }

    container.querySelectorAll('[data-ev-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.eventFilter = btn.dataset.evFilter;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-ev-select]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.selectedEventKey = btn.dataset.evSelect;
        uiState.selectedEventOption = null;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-ev-opt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.selectedEventOption = btn.dataset.evOpt;
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-ev-apply-outcome]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.evKey;
        const optLabel = btn.dataset.evOptLabel;
        const ocIdx = parseInt(btn.dataset.evApplyOutcome, 10);
        if (window.BooksEngine && typeof window.BooksEngine.applyEventOutcomeToCampaign === 'function') {
          window.BooksEngine.applyEventOutcomeToCampaign(uiState.eventDeckType, key, optLabel, ocIdx);
          renderBooksView();
        }
      });
    });

    container.querySelectorAll('[data-ev-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.evMark;
        const key = btn.dataset.evKey;
        if (action === 'in_deck') window.BooksEngine.addCardToDeck(uiState.eventDeckType, key);
        else if (action === 'completed') window.BooksEngine.markEventCompleted(uiState.eventDeckType, key, uiState.selectedEventOption);
        else if (action === 'returned') window.BooksEngine.returnEventToBottom(uiState.eventDeckType, key, uiState.selectedEventOption);
        renderBooksView();
      });
    });

    container.querySelectorAll('[data-book-audit-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        uiState.auditFilter = btn.dataset.bookAuditFilter;
        renderBooksView();
      });
    });
  }

  function getRequiredPacksForSubTab(subTab, isGm) {
    if (subTab === 'scenarios') return ['scenarios'];
    if (subTab === 'sections') return isGm ? ['sections'] : [];
    if (subTab === 'events') return ['events'];
    if (subTab === 'puzzlebook') return ['puzzlebook'];
    if (subTab === 'rulebook') return ['rulebook'];
    if (subTab === 'audit') return isGm ? ['scenarios', 'sections', 'combat'] : [];
    return [];
  }

  function renderBooksView() {
    const container = document.getElementById('books-container');
    if (!container || !window.BooksEngine) return;
    const isGm = window.BooksEngine.isGmMode();
    if (!isGm && (uiState.subTab === 'audit' || uiState.subTab === 'sections')) uiState.subTab = 'scenarios';
    if (!isGm && uiState.scenarioFilter !== 'unlocked' && uiState.scenarioFilter !== 'complete') {
      uiState.scenarioFilter = 'unlocked';
    }

    const reqPacks = getRequiredPacksForSubTab(uiState.subTab, isGm);
    if (window.ExLazyLoader && reqPacks.some((p) => !window.ExLazyLoader.isPackLoaded(p))) {
      const label = reqPacks.map((p) => window.ExLazyLoader.getPackLabel(p)).join(' & ');
      container.innerHTML = `<div class="book-folio card-surface border rounded-2xl p-6 text-center space-y-2">
        <div class="gh-display text-lg text-amber-200 tracking-wide">Loading ${esc(label)}…</div>
        <p class="text-xs text-stone-400">Preparing offline reference pack on demand.</p>
      </div>`;
      const targetTab = uiState.subTab;
      window.ExLazyLoader.loadPacks(reqPacks).then(() => {
        if (uiState.subTab === targetTab) renderBooksView();
      });
      return;
    }

    const summary = window.BooksEngine.getIngestionSummary();
    let bodyHtml = '';
    if (uiState.subTab === 'scenarios') bodyHtml = renderScenarioBookView(isGm);
    else if (uiState.subTab === 'sections' && isGm) bodyHtml = renderSectionBookView(isGm);
    else if (uiState.subTab === 'events') bodyHtml = renderEventsView(isGm);
    else if (uiState.subTab === 'puzzlebook' && typeof window.renderPuzzleBookSubTab === 'function') bodyHtml = window.renderPuzzleBookSubTab(isGm);
    else if (uiState.subTab === 'rulebook' && typeof window.renderRulebookSubTab === 'function') bodyHtml = window.renderRulebookSubTab(isGm);
    else if (uiState.subTab === 'audit' && isGm) bodyHtml = renderAuditView();

    container.innerHTML = `<div class="space-y-4">${renderHeader(summary, isGm)}${bodyHtml}</div>`;
    bindBooksEvents(container, isGm);
    if (uiState.subTab === 'puzzlebook' && typeof window.bindPuzzleBookEvents === 'function') window.bindPuzzleBookEvents(container, isGm);
    if (uiState.subTab === 'rulebook' && typeof window.bindRulebookEvents === 'function') window.bindRulebookEvents(container, isGm);

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function openScenarioInBooks(scNum) {
    const num = Number(scNum);
    if (!Number.isFinite(num) || !window.BooksEngine) return;
    if (window.ExLazyLoader && !window.ExLazyLoader.isPackLoaded('scenarios')) {
      uiState.subTab = 'scenarios';
      uiState.selectedScenario = num;
      const tabBtn = document.getElementById('tab-books');
      if (tabBtn) tabBtn.click();
      else if (typeof state !== 'undefined') { state.activeTab = 'books'; if (typeof render === 'function') render(); }
      window.ExLazyLoader.loadPack('scenarios').then(() => openScenarioInBooks(num));
      return;
    }
    const info = window.BooksEngine.getScenarioStatusInfo(num);
    uiState.subTab = 'scenarios';
    uiState.selectedScenario = num;
    const isGm = window.BooksEngine.isGmMode();
    uiState.scenarioFilter = isGm
      ? (info.isLocked ? 'locked' : 'active')
      : (info.isComplete ? 'complete' : 'unlocked');
    const tabBtn = document.getElementById('tab-books');
    if (tabBtn) tabBtn.click();
    else {
      if (typeof state !== 'undefined') state.activeTab = 'books';
      if (typeof render === 'function') render();
      else renderBooksView();
    }
  }
  function openPuzzleBookInReference() {
    uiState.subTab = 'puzzlebook';
    const tabBtn = document.getElementById('tab-books');
    if (tabBtn) tabBtn.click();
    else {
      if (typeof state !== 'undefined') state.activeTab = 'books';
      if (typeof render === 'function') render();
      else renderBooksView();
    }
  }
  function openSectionInBooks(sectionCode) {
    if (!window.BooksEngine || !window.BooksEngine.isGmMode()) return;
    const code = String(sectionCode || '').trim();
    if (!code) return;
    uiState.subTab = 'sections';
    uiState.selectedSection = code;
    uiState.sectionQuery = code;
    const tabBtn = document.getElementById('tab-books');
    if (tabBtn && typeof state !== 'undefined' && state.activeTab !== 'books') {
      tabBtn.click();
    } else {
      if (typeof state !== 'undefined') state.activeTab = 'books';
      renderBooksView();
    }
  }
  window.openSectionInBooks = openSectionInBooks;
  window.openPuzzleBookInReference = openPuzzleBookInReference;
  window.openScenarioInBooks = openScenarioInBooks;
  window.renderBooksView = renderBooksView;
})();
