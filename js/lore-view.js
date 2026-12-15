/**
 * Ex Cineribus — Unified Lore & Codex Module (Master & Player Views)
 * Consolidates Guilds & Factions, People of Interest, and Locations into one
 * strictly narrative, rulebook + scenario-timeline context-sensitive tab.
 *
 * Zero reputation numbers or donation counters are tracked here (Campaign Sheet
 * remains the sole mechanical source of truth).
 */
(function () {
  const loreState = {
    subTab: 'guilds',       // 'guilds' | 'people' | 'locations'
    query: '',
    peopleGroup: 'all',     // 'all' | 'military' | 'sect' | 'merchant' | 'university' | 'allies' | 'other'
    locationRegion: 'all'   // 'all' | 'city' | 'outlands'
  };

  let eventsBound = false;

  function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function isGmMode() {
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'player') return false;
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'gm') return true;
    return typeof IS_GM !== 'undefined' ? Boolean(IS_GM) : Boolean(typeof document !== 'undefined' && document.getElementById('gm-tools-btn'));
  }

  function combinedQuery() {
    const globalQ = (typeof state !== 'undefined' && state && state.search) ? String(state.search).trim() : '';
    const localQ = String(loreState.query || '').trim();
    return [globalQ, localQ].filter(Boolean).join(' ').toLowerCase();
  }

  function matchesLoreQuery(text) {
    const q = combinedQuery();
    if (!q) return true;
    const hay = String(text || '').toLowerCase();
    return q.split(/\s+/).every((tok) => hay.includes(tok));
  }

  function classifyAffiliation(aff) {
    const a = String(aff || '').toLowerCase();
    if (a.includes('military') || a.includes('city guard') || a.includes('first shield')) return 'military';
    if (a.includes('sect')) return 'sect';
    if (a.includes('merchant')) return 'merchant';
    if (a.includes('university')) return 'university';
    if (a.includes('great oak') || a.includes('councilwoman') || a.includes('gloomhaven') || a.includes('aesther') || a.includes('tinkerer')) return 'allies';
    return 'other';
  }

  function matchesGuildAffiliation(guildName, affiliation) {
    const g = String(guildName || '').toLowerCase();
    const a = String(affiliation || '').toLowerCase();
    if (!g || !a) return false;
    if (g.includes('military')) return a.includes('military') || a.includes('city guard') || a.includes('first shield');
    if (g.includes('merchant')) return a.includes('merchant');
    if (g.includes('sect')) return a.includes('sect');
    if (g.includes('great oak')) return a.includes('great oak');
    if (g.includes('vigil')) return a.includes('vigil');
    if (g.includes('sin-ra')) return a.includes('sin-ra') || a.includes('syndicate');
    return a.includes(g);
  }

  function getCompletedList() {
    if (typeof getCompletedScenarios === 'function') return getCompletedScenarios();
    return [];
  }

  function collectPeopleData() {
    const completed = getCompletedList();
    const bios = (typeof FIGURE_BIOS !== 'undefined' && FIGURE_BIOS) ? FIGURE_BIOS : {};
    const figureMap = new Map();

    completed.forEach((sc) => {
      (sc.figures || []).forEach((fig) => {
        if (!fig || !fig.name) return;
        const official = bios[fig.name];
        const displayName = official && official.displayName ? official.displayName : fig.name;
        const bioText = official && official.bio ? official.bio : (fig.details || '');
        const scLabel = (sc.number !== null && sc.number !== undefined)
          ? `Sc. ${sc.number}: ${sc.title}`
          : sc.title;

        if (!figureMap.has(fig.name)) {
          figureMap.set(fig.name, {
            key: fig.name,
            name: displayName,
            affiliation: fig.affiliation || 'Unaligned',
            group: classifyAffiliation(fig.affiliation),
            hasOfficialBio: Boolean(official && official.bio),
            details: bioText,
            scenarios: [scLabel]
          });
        } else {
          const entry = figureMap.get(fig.name);
          if (!entry.scenarios.includes(scLabel)) entry.scenarios.push(scLabel);
        }
      });
    });

    return Array.from(figureMap.values());
  }

  function collectLocationsData() {
    const completed = getCompletedList();
    const locMap = new Map();

    completed.forEach((sc) => {
      (sc.locations || []).forEach((loc) => {
        if (!loc) return;
        const scLabel = (sc.number !== null && sc.number !== undefined)
          ? `Sc. ${sc.number}: ${sc.title}`
          : sc.title;
        if (!locMap.has(loc)) {
          locMap.set(loc, {
            name: loc,
            isGloomhavenCity: /\(Gloomhaven\)|^Gloomhaven$/i.test(String(loc).trim()),
            scenarioNumber: sc.mapCoord ? sc.number : null,
            scenarios: [scLabel]
          });
        } else {
          const entry = locMap.get(loc);
          if (!entry.scenarios.includes(scLabel)) entry.scenarios.push(scLabel);
          if (sc.mapCoord && entry.scenarioNumber === null) entry.scenarioNumber = sc.number;
        }
      });
    });

    return Array.from(locMap.values());
  }

  function collectGuildsData(people) {
    const orgs = (typeof ORGANIZATIONS !== 'undefined' && Array.isArray(ORGANIZATIONS)) ? ORGANIZATIONS : [];
    const completed = getCompletedList();

    return orgs.map((org) => {
      const name = org.name || '';
      const lowerName = name.toLowerCase();
      const shortTerm = lowerName.replace(/^the\s+/i, '');

      const metFigures = people.filter((p) => matchesGuildAffiliation(name, p.affiliation));
      const encounters = [];

      completed.forEach((sc) => {
        if (sc.entryType === 'character') return;
        const scLabel = (sc.number !== null && sc.number !== undefined)
          ? `Sc. ${sc.number}: ${sc.title}`
          : sc.title;

        const hasRepMention = (sc.rewards || []).some((r) =>
          Array.isArray(r.reputationChanges) && r.reputationChanges.some((rc) => rc && rc.faction === name)
        );
        const hasFigMention = (sc.figures || []).some((f) => matchesGuildAffiliation(name, f && f.affiliation));
        const textBlob = [
          sc.title || '',
          ...(Array.isArray(sc.summary) ? sc.summary : []),
          ...(sc.conclusion && Array.isArray(sc.conclusion.events) ? sc.conclusion.events : [])
        ].join(' ').toLowerCase();
        const hasTextMention = shortTerm.length >= 4 && textBlob.includes(shortTerm);

        if (hasRepMention || hasFigMention || hasTextMention) {
          encounters.push({
            label: scLabel,
            number: sc.number
          });
        }
      });

      return {
        ...org,
        metFigures,
        encounters,
        isActiveInStory: metFigures.length > 0 || encounters.length > 0
      };
    });
  }

  function guildIconHtml(org) {
    if (org.hasIcon && org.iconSvg) {
      return `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-[#3f2027] text-amber-300 flex items-center justify-center shrink-0">${org.iconSvg}</div>`;
    }
    const lower = String(org.name || '').toLowerCase();
    if (lower.includes('great oak')) {
      // Custom stylized Oak Tree emblem (no official icon in GH2e Rulebook p. 71)
      const oakSvg = `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21v-7"/><path d="M9 21h6"/><path d="M12 14c-4.2 0-7-2.2-7-5.2 0-1.9 1.2-3.5 3-4.2C8.7 2.9 10.2 2 12 2s3.3.9 4 2.6c1.8.7 3 2.3 3 4.2 0 3-2.8 5.2-7 5.2z"/><path d="M12 11l-2.5-2"/><path d="M12 9.5l2.5-1.8"/></svg>`;
      return `<div class="w-9 h-9 rounded-lg bg-emerald-950/35 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0" title="Custom emblem (no official icon in rulebook)">${oakSvg}</div>`;
    }
    if (lower.includes('sin-ra')) {
      // Custom stylized Black Card emblem referencing Sin-Ra's rulebook Black Card identifier (p. 71)
      const sinRaSvg = `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 8l3 4-3 4-3-4 3-4z" fill="currentColor" stroke="none"/><circle cx="8" cy="6.5" r="0.8" fill="currentColor" stroke="none"/><circle cx="16" cy="17.5" r="0.8" fill="currentColor" stroke="none"/></svg>`;
      return `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-rose-500/40 text-rose-300 flex items-center justify-center shrink-0" title="Custom Black Card emblem (no official icon in rulebook)">${sinRaSvg}</div>`;
    }
    if (lower.includes('vigil')) {
      // Custom stylized Watchful Eye emblem referencing The Vigil secret society (p. 71)
      const vigilSvg = `<svg viewBox="0 0 24 24" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.7"/><path d="M12 3v1.5M12 19.5V21"/></svg>`;
      return `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-amber-500/40 text-amber-300 flex items-center justify-center shrink-0" title="Custom emblem (no official icon in rulebook)">${vigilSvg}</div>`;
    }
    return `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-[#3f2027] text-amber-300/80 flex items-center justify-center shrink-0"><i data-lucide="shield" class="w-4 h-4"></i></div>`;
  }

  function renderGuildsSubTab(guilds) {
    const filtered = guilds.filter((g) =>
      matchesLoreQuery(`${g.name} ${g.description} ${g.metFigures.map((f) => f.name).join(' ')} ${g.encounters.map((e) => e.label).join(' ')}`)
    );

    if (!filtered.length) {
      return `
        <div class="text-center py-12 border border-dashed border-[#3f2027] rounded-xl">
          <p class="text-stone-400 text-sm">No guilds or factions match your current search.</p>
        </div>`;
    }

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${filtered.map((org) => `
          <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3" data-lore-guild="${esc(org.name)}">
            <div class="space-y-3">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-2.5 min-w-0">
                  ${guildIconHtml(org)}
                  <h3 class="text-base font-bold text-stone-100 leading-tight">${esc(org.name)}</h3>
                </div>
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${org.isActiveInStory ? 'border-amber-500/45 bg-amber-950/35 text-amber-200' : 'border-[#3f2027] bg-[#160b0e] text-stone-400'}">
                  ${org.isActiveInStory ? 'Active in Chronicle' : 'Rulebook Lore'}
                </span>
              </div>

              <p class="text-sm text-stone-300 leading-relaxed">${esc(org.description)}</p>

              ${org.metFigures.length ? `
                <div class="space-y-1.5 pt-2 border-t border-[#3f2027]/70">
                  <div class="text-[10px] uppercase tracking-wider text-amber-400/85 font-semibold">Known Figures Met</div>
                  <div class="flex flex-wrap gap-1.5">
                    ${org.metFigures.map((fig) => `
                      <button type="button" data-lore-action="jump-person" data-person="${esc(fig.name)}" class="text-xs px-2.5 py-1 rounded-lg border border-amber-500/35 bg-[#211216] text-amber-200 hover:border-amber-500/50 transition-colors cursor-pointer inline-flex items-center gap-1">
                        <i data-lucide="user" class="w-3 h-3 text-amber-300/80"></i>
                        <span>${esc(fig.name)}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
              ` : ''}
            </div>

            ${org.encounters.length ? `
              <details class="pt-2 border-t border-[#3f2027]/70">
                <summary class="text-xs text-stone-400 hover:text-amber-200 cursor-pointer select-none flex items-center justify-between gap-2 list-none">
                  <span class="font-medium">Story Appearances (${org.encounters.length} ${org.encounters.length === 1 ? 'scenario' : 'scenarios'})</span>
                  <span class="text-[11px] text-stone-500">Toggle</span>
                </summary>
                <div class="mt-2 flex flex-wrap gap-1.5">
                  ${org.encounters.map((enc) => `
                    <span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${esc(enc.label)}</span>
                  `).join('')}
                </div>
              </details>
            ` : `
              <div class="pt-2 border-t border-[#3f2027]/70 text-xs text-stone-500 italic">
                No direct scenario encounters recorded yet.
              </div>
            `}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderPeopleSubTab(people) {
    const gm = isGmMode();
    const GROUPS = [
      { id: 'all', label: 'All' },
      { id: 'military', label: 'The Military' },
      { id: 'sect', label: 'The Sect' },
      { id: 'merchant', label: "Merchant's Guild" },
      { id: 'university', label: 'The University' },
      { id: 'allies', label: 'Gloomhaven & Allies' },
      { id: 'other', label: 'Other' }
    ];

    const groupCounts = new Map();
    GROUPS.forEach((g) => {
      groupCounts.set(g.id, g.id === 'all' ? people.length : people.filter((p) => p.group === g.id).length);
    });

    const filtered = people.filter((fig) => {
      if (loreState.peopleGroup !== 'all' && fig.group !== loreState.peopleGroup) return false;
      return matchesLoreQuery(`${fig.name} ${fig.affiliation} ${fig.details} ${fig.scenarios.join(' ')}`);
    });

    const filterBar = `
      <div class="flex flex-wrap items-center gap-1.5">
        ${GROUPS.filter((g) => g.id === 'all' || groupCounts.get(g.id) > 0).map((g) => {
          const active = loreState.peopleGroup === g.id;
          return `
            <button type="button" data-lore-action="people-group" data-group="${esc(g.id)}" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50 font-semibold' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:border-amber-500/40'}">
              ${esc(g.label)} <span class="text-[10px] opacity-80">(${groupCounts.get(g.id)})</span>
            </button>`;
        }).join('')}
      </div>
    `;

    if (!filtered.length) {
      return `
        <div class="space-y-4">
          ${filterBar}
          <div class="text-center py-12 border border-dashed border-[#3f2027] rounded-xl">
            <p class="text-stone-400 text-sm">No known people match your current filter.</p>
          </div>
        </div>`;
    }

    return `
      <div class="space-y-4">
        ${filterBar}
        <div id="lore-people-grid" class="grid grid-cols-1 md:grid-cols-2 gap-4">
          ${filtered.map((fig) => `
            <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-3" data-lore-person="${esc(fig.name)}">
              <div class="space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="min-w-0">
                    <div class="flex flex-wrap items-center gap-2">
                      <h3 class="text-base font-bold text-stone-100 leading-tight">${esc(fig.name)}</h3>
                      ${fig.hasOfficialBio ? '<span class="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-amber-500/35 bg-amber-950/35 text-amber-200 font-semibold">Appendix H</span>' : ''}
                    </div>
                    <p class="text-xs text-amber-300/90 mt-0.5">${esc(fig.affiliation)}</p>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    ${gm ? `<button type="button" data-action="edit-figure" data-name="${esc(fig.key)}" class="p-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-400 hover:text-amber-200 hover:border-amber-500/40 transition-colors cursor-pointer" title="Edit bio">
                      <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
                    </button>` : ''}
                    <div class="w-7 h-7 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-400 flex items-center justify-center">
                      <i data-lucide="user" class="w-3.5 h-3.5"></i>
                    </div>
                  </div>
                </div>
                <p class="text-sm text-stone-300 leading-relaxed">${esc(fig.details)}</p>
              </div>
              <div class="pt-2 border-t border-[#3f2027]/70 flex flex-wrap gap-1.5">
                ${fig.scenarios.map((s) => `<span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${esc(s)}</span>`).join('')}
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderLocationCard(loc) {
    const canJump = loc.isGloomhavenCity || loc.scenarioNumber !== null;
    const visitText = `${loc.scenarios.length} ${loc.scenarios.length === 1 ? 'visit' : 'visits'}`;
    return `
      <button
        type="button"
        ${canJump ? `data-action="jump-location-map" data-gloomhaven="${loc.isGloomhavenCity ? '1' : '0'}" data-number="${loc.scenarioNumber !== null ? loc.scenarioNumber : ''}" data-loc="${esc(loc.name)}"` : 'disabled'}
        data-lore-location="${esc(loc.name)}"
        class="w-full text-left card-surface border border-[#3f2027] ${canJump ? 'hover:border-amber-500/50 cursor-pointer' : 'opacity-80 cursor-default'} rounded-xl p-4 space-y-2.5 transition-colors group"
      >
        <div class="flex items-start justify-between gap-2">
          <div class="flex items-center gap-2 min-w-0">
            <div class="w-8 h-8 rounded-lg ${loc.isGloomhavenCity ? 'bg-amber-950/35 border-amber-500/35 text-amber-300' : 'bg-[#211216] border-[#3f2027] text-rose-300'} border flex items-center justify-center shrink-0">
              <i data-lucide="${loc.isGloomhavenCity ? 'building-2' : 'map-pin'}" class="w-4 h-4"></i>
            </div>
            <div class="min-w-0">
              <div class="font-bold text-sm text-stone-100 truncate">${esc(loc.name)}</div>
              <div class="text-[11px] text-stone-400">${loc.isGloomhavenCity ? 'Gloomhaven City' : 'Outlands & Wilderness'} · ${esc(visitText)}</div>
            </div>
          </div>
          ${canJump ? `<span class="text-[11px] font-semibold text-amber-300/85 group-hover:text-amber-200 shrink-0">${loc.isGloomhavenCity ? 'City Inset →' : 'World Map →'}</span>` : ''}
        </div>
        <div class="flex flex-wrap gap-1.5 pt-1 border-t border-[#3f2027]/70">
          ${loc.scenarios.map((s) => `<span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${esc(s)}</span>`).join('')}
        </div>
      </button>
    `;
  }

  function renderLocationsSubTab(locations) {
    const cityAll = locations.filter((l) => l.isGloomhavenCity);
    const outlandsAll = locations.filter((l) => !l.isGloomhavenCity);

    const filtered = locations.filter((loc) => {
      if (loreState.locationRegion === 'city' && !loc.isGloomhavenCity) return false;
      if (loreState.locationRegion === 'outlands' && loc.isGloomhavenCity) return false;
      return matchesLoreQuery(`${loc.name} ${loc.scenarios.join(' ')}`);
    });

    const REGIONS = [
      { id: 'all', label: 'All Locations', count: locations.length },
      { id: 'city', label: 'Gloomhaven City', count: cityAll.length },
      { id: 'outlands', label: 'Outlands & Wilderness', count: outlandsAll.length }
    ];

    const filterBar = `
      <div class="flex flex-wrap items-center gap-1.5">
        ${REGIONS.map((r) => {
          const active = loreState.locationRegion === r.id;
          return `
            <button type="button" data-lore-action="location-region" data-region="${esc(r.id)}" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50 font-semibold' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:border-amber-500/40'}">
              ${esc(r.label)} <span class="text-[10px] opacity-80">(${r.count})</span>
            </button>`;
        }).join('')}
      </div>
    `;

    if (!filtered.length) {
      return `
        <div class="space-y-4">
          ${filterBar}
          <div class="text-center py-12 border border-dashed border-[#3f2027] rounded-xl">
            <p class="text-stone-400 text-sm">No visited locations match your current filter.</p>
          </div>
        </div>`;
    }

    const cityList = filtered.filter((l) => l.isGloomhavenCity);
    const outlandsList = filtered.filter((l) => !l.isGloomhavenCity);

    const sections = [];
    if (cityList.length) {
      sections.push(`
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[#3f2027]/80">
            <h3 class="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2">
              <i data-lucide="building-2" class="w-4 h-4"></i>
              <span>Gloomhaven City &amp; Districts</span>
            </h3>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-amber-500/40 bg-amber-950/35 text-amber-200">${cityList.length}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${cityList.map(renderLocationCard).join('')}
          </div>
        </div>
      `);
    }
    if (outlandsList.length) {
      sections.push(`
        <div class="space-y-2.5">
          <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[#3f2027]/80">
            <h3 class="text-xs font-bold uppercase tracking-wider text-rose-300 flex items-center gap-2">
              <i data-lucide="compass" class="w-4 h-4"></i>
              <span>Outlands &amp; Wilderness</span>
            </h3>
            <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border border-rose-500/40 bg-rose-950/35 text-rose-200">${outlandsList.length}</span>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${outlandsList.map(renderLocationCard).join('')}
          </div>
        </div>
      `);
    }

    return `
      <div class="space-y-5">
        ${filterBar}
        ${sections.join('')}
      </div>
    `;
  }

  function bindLoreEvents(container) {
    if (eventsBound || !container) return;
    eventsBound = true;

    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lore-action]');
      if (!btn) return;
      const action = btn.dataset.loreAction;

      if (action === 'subtab') {
        loreState.subTab = btn.dataset.subtab || 'guilds';
        renderLoreView();
        return;
      }
      if (action === 'people-group') {
        loreState.peopleGroup = btn.dataset.group || 'all';
        renderLoreView();
        return;
      }
      if (action === 'location-region') {
        loreState.locationRegion = btn.dataset.region || 'all';
        renderLoreView();
        return;
      }
      if (action === 'jump-person') {
        loreState.subTab = 'people';
        loreState.peopleGroup = 'all';
        loreState.query = btn.dataset.person || '';
        renderLoreView();
        return;
      }
      if (action === 'clear-query') {
        loreState.query = '';
        renderLoreView();
        return;
      }
      if (action === 'open-campaign-sheet') {
        if (typeof state !== 'undefined') state.activeTab = 'campaign-sheet';
        if (typeof render === 'function') render();
      }
    });

    container.addEventListener('input', (e) => {
      const inp = e.target.closest('#lore-search-input');
      if (!inp) return;
      loreState.query = inp.value;
      const selStart = inp.selectionStart;
      const selEnd = inp.selectionEnd;
      renderLoreView();
      const refreshed = document.getElementById('lore-search-input');
      if (refreshed) {
        refreshed.focus();
        if (selStart !== null && selEnd !== null) {
          refreshed.setSelectionRange(selStart, selEnd);
        }
      }
    });
  }

  function renderLoreView() {
    const container = document.getElementById('lore-container');
    if (!container) return;
    bindLoreEvents(container);

    const people = collectPeopleData();
    const locations = collectLocationsData();
    const guilds = collectGuildsData(people);

    const subTabs = [
      { id: 'guilds', label: 'Guilds & Factions', count: guilds.length, icon: 'shield' },
      { id: 'people', label: 'People of Interest', count: people.length, icon: 'users' },
      { id: 'locations', label: 'Locations', count: locations.length, icon: 'map-pin' }
    ];

    const bodyHtml = loreState.subTab === 'people'
      ? renderPeopleSubTab(people)
      : loreState.subTab === 'locations'
        ? renderLocationsSubTab(locations)
        : renderGuildsSubTab(guilds);

    container.innerHTML = `
      <div class="space-y-5">
        <div class="book-folio card-surface border border-[#3f2027] rounded-2xl p-4 sm:p-5 space-y-4">
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-400/85">Ex Cineribus · World Codex</div>
              <h2 class="text-xl sm:text-2xl font-bold text-stone-100">Lore</h2>
              <p class="text-xs text-stone-400">Rulebook background and living campaign history — updating automatically as scenarios conclude. Mechanical standings live on the Campaign Sheet.</p>
            </div>
            <button type="button" data-lore-action="open-campaign-sheet" class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-500/45 bg-[#211216] text-amber-200 hover:border-amber-500/50 transition-colors cursor-pointer shrink-0">
              <i data-lucide="scroll-text" class="w-3.5 h-3.5"></i>
              <span>Campaign Sheet</span>
            </button>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Lore sections">
              ${subTabs.map((t) => {
                const active = loreState.subTab === t.id;
                return `
                  <button type="button" role="tab" aria-selected="${active ? 'true' : 'false'}" data-lore-action="subtab" data-subtab="${esc(t.id)}" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50' : 'bg-[#160b0e]/80 text-stone-300 border-[#3f2027] hover:border-amber-500/40 hover:text-stone-100'}">
                    <i data-lucide="${esc(t.icon)}" class="w-3.5 h-3.5"></i>
                    <span>${esc(t.label)}</span>
                    <span class="text-[11px] opacity-80">(${t.count})</span>
                  </button>`;
              }).join('')}
            </div>

            <div class="relative flex items-center min-w-[200px] flex-1 sm:flex-initial">
              <input
                id="lore-search-input"
                type="search"
                value="${esc(loreState.query)}"
                placeholder="Filter lore..."
                class="w-full sm:w-56 text-xs px-3 py-1.5 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-200 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
              />
              ${loreState.query ? `<button type="button" data-lore-action="clear-query" class="ml-1.5 text-xs px-2 py-1 rounded border border-[#3f2027] bg-[#211216] text-stone-400 hover:text-amber-200 cursor-pointer">Clear</button>` : ''}
            </div>
          </div>
        </div>

        <div id="lore-content">
          ${bodyHtml}
        </div>
      </div>
    `;

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  window.renderLoreView = renderLoreView;
  window.setLoreSubTab = function (subTab) {
    if (subTab === 'guilds' || subTab === 'people' || subTab === 'locations') {
      loreState.subTab = subTab;
    }
  };
})();
