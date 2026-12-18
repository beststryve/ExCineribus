function renderWorldMap() {
      const pinsEl = document.getElementById('world-map-pins');
      const journeyEl = document.getElementById('world-map-journey');
      const journeyBtn = document.getElementById('map-journey-btn');
      const detailEl = document.getElementById('world-map-detail');

      if (journeyBtn) {
        journeyBtn.className = state.showMapJourney
          ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-600/20 text-amber-200 border border-amber-500/40 inline-flex items-center gap-1.5 transition-colors'
          : 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#221317]/90 text-stone-300 hover:text-stone-100 border border-[#3f2027] inline-flex items-center gap-1.5 transition-colors';
      }

      if (journeyEl) {
        if (!state.showMapJourney) {
          journeyEl.innerHTML = '';
        } else {
          const journeyPts = getCompletedScenarios()
            .filter(sc => sc.entryType !== 'character' && sc.mapCoord && parseMapCoord(sc.mapCoord))
            .map(sc => ({ sc, pos: parseMapCoord(sc.mapCoord) }));
          if (journeyPts.length >= 2) {
            const ptsStr = journeyPts.map(p => `${p.pos.leftPct.toFixed(2)},${p.pos.topPct.toFixed(2)}`).join(' ');
            const arrows = [];
            for (let i = 0; i < journeyPts.length - 1; i++) {
              const a = journeyPts[i].pos;
              const b = journeyPts[i + 1].pos;
              const dx = b.leftPct - a.leftPct;
              const dy = b.topPct - a.topPct;
              const dist = Math.hypot(dx, dy);
              if (dist >= 2.2) {
                const mx = (a.leftPct + b.leftPct) / 2;
                const my = (a.topPct + b.topPct) / 2;
                const angle = Math.atan2(dy, dx) * (180 / Math.PI);
                arrows.push(`<polygon points="-0.75,-0.55 0.9,0 -0.75,0.55" fill="#fbbf24" stroke="rgba(12,10,9,0.85)" stroke-width="0.22" transform="translate(${mx.toFixed(2)},${my.toFixed(2)}) rotate(${angle.toFixed(1)})" />`);
              }
            }
            journeyEl.innerHTML = `
              <polyline points="${ptsStr}" fill="none" stroke="rgba(12, 10, 9, 0.8)" stroke-width="0.85" stroke-linecap="round" stroke-linejoin="round" />
              <polyline points="${ptsStr}" fill="none" stroke="#fbbf24" stroke-width="0.42" stroke-dasharray="1.15 0.65" stroke-linecap="round" stroke-linejoin="round" />
              ${arrows.join('')}
            `;
          } else {
            journeyEl.innerHTML = '';
          }
        }
      }

      document.querySelectorAll('.map-filter-btn').forEach(btn => {
        const active = btn.dataset.mapFilter === state.mapFilter;
        btn.className = active
          ? 'map-filter-btn px-2.5 py-1 rounded text-xs font-medium bg-red-900/45 text-amber-200 border border-amber-500/50'
          : 'map-filter-btn px-2.5 py-1 rounded text-xs font-medium text-stone-400 hover:text-stone-200 border border-transparent';
      });

      const forceLinkedNums = new Set();
      getCompletedScenarios().forEach(sc => {
        sc.rewards.forEach(r => {
          if (r.type === 'New Scenario' && r.forceLinked && r.scenarioNumber !== undefined) {
            forceLinkedNums.add(r.scenarioNumber);
          }
        });
      });

      const mapScenarios = CAMPAIGN_SCENARIOS
        .filter(sc => sc.entryType !== 'character' && sc.mapCoord && parseMapCoord(sc.mapCoord))
        .filter(sc => {
          const comp = isScenarioComplete(sc);
          if (state.mapFilter === 'complete' && !comp) return false;
          if (state.mapFilter === 'unlocked' && comp) return false;
          return scenarioMatches(sc, state.search, state.pinnedOnly);
        });

      pinsEl.innerHTML = mapScenarios.map(sc => {
        const pos = parseMapCoord(sc.mapCoord);
        const comp = isScenarioComplete(sc);
        const isSelected = state.selectedMapScenario === sc.number;
        const isForceLinked = !comp && forceLinkedNums.has(sc.number);
        const bgCls = comp
          ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-white/90'
          : 'bg-amber-500 hover:bg-amber-400 text-stone-950 border-stone-950/90';
        const ringCls = isSelected
          ? 'ring-2 ring-white shadow-lg shadow-black/70 active'
          : (isForceLinked ? 'ring-2 ring-red-500 shadow-md shadow-black/60' : 'shadow-md shadow-black/60');

        return `
          <button
            type="button"
            data-action="select-map-pin"
            data-number="${escapeHtml(sc.number)}"
            style="left: ${pos.leftPct.toFixed(2)}%; top: ${pos.topPct.toFixed(2)}%;"
            class="map-pin absolute w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-[1.5px] flex items-center justify-center ${bgCls} ${ringCls}"
            title="Scenario ${escapeHtml(sc.number)} (${escapeHtml(sc.mapCoord)}): ${escapeHtml(sc.title)} — ${comp ? 'Complete' : 'Unlocked'}"
            aria-label="Scenario ${escapeHtml(sc.number)}: ${escapeHtml(sc.title)}"
          ></button>
        `;
      }).join('');

      const selected = mapScenarios.find(sc => sc.number === state.selectedMapScenario) || mapScenarios[0];
      if (!selected) {
        detailEl.innerHTML = '<p class="text-sm text-stone-400">No mapped scenarios match your current filter.</p>';
        return;
      }
      state.selectedMapScenario = selected.number;

      const comp = isScenarioComplete(selected);
      const isForceLinked = !comp && forceLinkedNums.has(selected.number);
      const questBadge = selected.number >= 0 && selected.number <= 52
        ? '<span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Main Quest</span>'
        : '<span class="bg-sky-950/50 text-sky-300 border-sky-700/50 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Side Quest</span>';

      detailEl.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${questBadge}
              <span class="badge-slate text-[11px] font-medium px-2 py-0.5 rounded border">Grid ${escapeHtml(selected.mapCoord)}</span>
            </div>
            <span class="${comp ? 'badge-emerald' : 'badge-amber'} text-[11px] font-semibold px-2 py-0.5 rounded border">
              ${comp ? 'Complete' : 'Unlocked'}
            </span>
          </div>

          <div>
            <h3 class="text-lg font-bold text-stone-100">Scenario ${escapeHtml(selected.number)}: ${escapeHtml(selected.title)}</h3>
            ${selected.unlockedBy ? `<p class="text-xs text-stone-400 mt-0.5">Unlocked by: ${escapeHtml(selected.unlockedBy)}</p>` : ''}
            ${isForceLinked ? '<p class="text-xs font-medium text-red-300 mt-1">Force Linked — must be next scenario challenged</p>' : ''}
          </div>

          ${selected.goals ? `
            <div class="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/40">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-0.5">Scenario Goals</div>
              <p class="text-xs text-stone-300 leading-relaxed">${escapeHtml(selected.goals)}</p>
            </div>
          ` : ''}

          <div>
            <div class="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-1.5">Introduction</div>
            <ul class="space-y-1.5 text-xs text-stone-300 leading-relaxed list-disc list-inside">
              ${selected.summary.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
            </ul>
          </div>

          ${comp && selected.conclusion ? `
            <div class="p-3 rounded-lg bg-[#211216]/80 border border-[#3f2027]">
              <div class="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-1.5">Conclusion (Section ${escapeHtml(selected.conclusion.section)})</div>
              <ul class="space-y-1.5 text-xs text-stone-300 leading-relaxed list-disc list-inside">
                ${selected.conclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      `;
      applyMapTransform();
    }

    function renderParty() {
      const currentEl = document.getElementById('party-current-container');
      const previousEl = document.getElementById('party-previous-container');

      const getEffectiveMember = (m) => {
        const custom = (state.partyCustom && state.partyCustom[m.id]) || {};
        return {
          ...m,
          level: custom.level !== undefined ? Number(custom.level) : Number(m.level || 3),
          profileImage: custom.profileImage !== undefined ? custom.profileImage : m.profileImage,
          bio: custom.bio !== undefined ? custom.bio : m.bio
        };
      };

      const filterList = (list) => list.map(getEffectiveMember).filter(m =>
        matchesSearch(`${m.name} ${m.charClass} ${m.status} ${m.notes} ${m.bio || ''}`, state.search)
      );

      const renderMemberCard = (m, isCurrent) => {
        const badge = getClassIconBadge(m.icon);
        const statusCls = isCurrent
          ? 'badge-emerald'
          : (m.status === 'KIA' ? 'badge-crimson' : 'badge-slate');
        const isExpanded = state.partyExpandedIds.has(m.id);
        const img = resolvePortraitUrl(m.profileImage || '');
        const bioText = m.bio || '';

        return `
          <div class="card-surface border rounded-xl overflow-hidden transition-colors">
            <div class="p-4 sm:p-5 space-y-2.5">
              <div class="flex items-start justify-between gap-3">
                <div class="flex items-center gap-3 min-w-0">
                  ${img
                    ? `<img src="${img}" alt="${escapeHtml(m.name)}" class="w-10 h-10 rounded-full border-2 border-amber-400/75 object-cover shadow-md shrink-0" />`
                    : `<div class="w-9 h-9 rounded-full border-2 ${badge.cls} flex items-center justify-center shrink-0">${badge.svg}</div>`
                  }
                  <div class="min-w-0">
                    <h3 class="text-base font-bold text-stone-100">${escapeHtml(m.name)}</h3>
                    <p class="text-xs text-amber-300/90">${escapeHtml(m.charClass)}</p>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                  ${isCurrent ? (IS_GM ? `
                    <label class="inline-flex items-center gap-1 px-2 py-0.5 rounded border border-amber-500/45 bg-[#211216] text-[11px] font-semibold text-amber-200" title="Character Level (links directly to Combat HP & Scenario Level)">
                      <span>Lv</span>
                      <select data-action="party-level" data-id="${escapeHtml(m.id)}" class="bg-transparent text-amber-200 font-bold focus:outline-none cursor-pointer">
                        ${[1,2,3,4,5,6,7,8,9].map(lv => `<option value="${lv}" class="bg-stone-950 text-stone-100" ${Number(m.level || 3) === lv ? 'selected' : ''}>${lv}</option>`).join('')}
                      </select>
                    </label>
                  ` : `<span class="badge-amber text-[11px] font-semibold px-2 py-0.5 rounded border shrink-0">Lv ${Number(m.level || 3)}</span>`) : ''}
                  <span class="${statusCls} text-[11px] font-semibold px-2 py-0.5 rounded border">
                    ${escapeHtml(m.status)}
                  </span>
                  <button
                    type="button"
                    data-action="toggle-party"
                    data-id="${escapeHtml(m.id)}"
                    class="px-2.5 py-1 rounded-md border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-white text-[11px] font-medium inline-flex items-center gap-1 transition-colors"
                  >
                    <span>${isExpanded ? 'Hide' : 'Details'}</span>
                    <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-3 h-3"></i>
                  </button>
                </div>
              </div>
              <p class="text-sm text-stone-300 leading-relaxed">${escapeHtml(m.notes)}</p>
            </div>
            ${isExpanded ? `
              <div class="px-4 sm:px-5 pb-4 pt-3 border-t border-[#3f2027]/80 space-y-3">
                <div class="flex flex-col sm:flex-row gap-4 items-start">
                  ${img ? `
                    <img
                      src="${img}"
                      alt="${escapeHtml(m.name)} portrait"
                      class="w-32 h-32 sm:w-36 sm:h-36 object-cover rounded-xl border border-stone-700 shrink-0 max-w-full"
                    />
                  ` : ''}
                  <div class="flex-1 min-w-0 space-y-2">
                    ${bioText ? `
                      <div>
                        <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-1">Bio / Notes</div>
                        <p class="text-sm text-stone-200 leading-relaxed whitespace-pre-line">${escapeHtml(bioText)}</p>
                      </div>
                    ` : (!img ? '<p class="text-xs text-stone-400">No bio or portrait added yet.</p>' : '')}
                  </div>
                </div>
                ${IS_GM ? `<div class="pt-3 border-t border-[#3f2027]/70 space-y-2.5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <label class="text-xs font-semibold uppercase tracking-wider text-stone-400" for="bio-${escapeHtml(m.id)}">Bio / Notes</label>
                    <label class="px-2.5 py-1 rounded-md border border-stone-700 bg-[#211216] text-stone-300 hover:text-white text-[11px] font-medium inline-flex items-center gap-1.5 cursor-pointer transition-colors">
                      <i data-lucide="image-plus" class="w-3.5 h-3.5"></i>
                      <span>${img ? 'Change Photo' : 'Add Photo'}</span>
                      <input type="file" accept="image/*" data-action="party-photo" data-id="${escapeHtml(m.id)}" class="hidden" />
                    </label>
                  </div>
                  <textarea
                    id="bio-${escapeHtml(m.id)}"
                    rows="3"
                    data-action="party-bio"
                    data-id="${escapeHtml(m.id)}"
                    placeholder="Add character bio or session notes..."
                    class="w-full px-3 py-2 text-xs rounded-lg bg-[#211216] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/60"
                  >${escapeHtml(bioText)}</textarea>
                </div>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      };

      const cur = filterList(PARTY_MEMBERS.current);
      const prev = filterList(PARTY_MEMBERS.previous);

      currentEl.innerHTML = cur.length
        ? cur.map(m => renderMemberCard(m, true)).join('')
        : '<p class="text-sm text-stone-400 col-span-full">No current party members match your filter.</p>';

      previousEl.innerHTML = prev.length
        ? prev.map(m => renderMemberCard(m, false)).join('')
        : '<p class="text-sm text-stone-400 col-span-full">No previous party members match your filter.</p>';
    }

    function renderFigures() {
      const container = document.getElementById('figures-container');
      const empty = document.getElementById('figures-empty');
      if (!container || !empty) return;

      const figureMap = new Map();
      getCompletedScenarios().forEach(sc => {
        sc.figures.forEach(fig => {
          const official = FIGURE_BIOS[fig.name];
          const displayName = official ? official.displayName : fig.name;
          const bioText = official ? official.bio : fig.details;
          if (!figureMap.has(fig.name)) {
            figureMap.set(fig.name, {
              ...fig,
              key: fig.name,
              name: displayName,
              details: bioText,
              scenarios: [`Scenario ${sc.number}: ${sc.title}`]
            });
          } else {
            figureMap.get(fig.name).scenarios.push(`Scenario ${sc.number}: ${sc.title}`);
          }
        });
      });

      const items = Array.from(figureMap.values()).filter(f =>
        matchesSearch(`${f.name} ${f.affiliation} ${f.details} ${f.scenarios.join(' ')}`, state.search)
      );

      if (items.length === 0) {
        container.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }

      empty.classList.add('hidden');
      container.innerHTML = items.map(fig => `
        <div class="card-surface border rounded-xl p-4 sm:p-5 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="text-base font-bold text-stone-100">${escapeHtml(fig.name)}</h3>
              <p class="text-xs text-amber-300/90">${escapeHtml(fig.affiliation)}</p>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              ${IS_GM ? `<button type="button" data-action="edit-figure" data-name="${escapeHtml(fig.key)}" class="p-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-400 hover:text-amber-200 hover:border-amber-500/40 transition-colors" title="Edit bio">
                <i data-lucide="pencil" class="w-3.5 h-3.5"></i>
              </button>` : ''}
              <i data-lucide="user" class="w-4 h-4 text-stone-500"></i>
            </div>
          </div>
          <p class="text-sm text-stone-300 leading-relaxed">${escapeHtml(fig.details)}</p>
          <div class="pt-2 border-t border-[#3f2027]/80 flex flex-wrap gap-1.5">
            ${fig.scenarios.map(s => `
              <span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${escapeHtml(s)}</span>
            `).join('')}
          </div>
        </div>
      `).join('');
    }

    function renderLocationsAndUnlocks() {
      const unlocksEl = document.getElementById('unlocks-container');
      const completedEl = document.getElementById('completed-scenarios-container');
      const otherUnlocksEl = document.getElementById('other-unlocks-container');
      const locationsEl = document.getElementById('locations-container');

      const unlockMap = new Map();
      const otherUnlocks = [];
      const loggedNumbers = new Set(getCompletedScenarios().filter(s => s.number !== null && s.number !== undefined).map(s => s.number));
      const locMap = new Map();
      const locTargetMap = new Map();

      CAMPAIGN_SCENARIOS.forEach(sc => {
        const completed = isScenarioComplete(sc);
        if (sc.entryType !== 'character' && sc.number !== null && sc.number !== undefined && !unlockMap.has(sc.number)) {
          unlockMap.set(sc.number, {
            number: sc.number,
            title: sc.title || `Scenario ${sc.number}`,
            unlockedIn: sc.unlockedBy || 'Campaign Event',
            isLogged: completed
          });
        }

        sc.rewards.forEach(r => {
          if (completed && r.type === 'New Scenario') {
            unlockMap.set(r.scenarioNumber, {
              number: r.scenarioNumber,
              title: r.label || `Scenario ${r.scenarioNumber}`,
              unlockedIn: r.condition ? `${(sc.number !== null && sc.number !== undefined) ? `Scenario ${sc.number}: ${sc.title}` : sc.title} (${r.condition})` : `${(sc.number !== null && sc.number !== undefined) ? `Scenario ${sc.number}: ${sc.title}` : sc.title}`,
              forceLinked: Boolean(r.forceLinked),
              isLogged: loggedNumbers.has(r.scenarioNumber)
            });
          } else if (completed && (r.type === 'Global Achievement' || r.type === 'Party Achievement' || r.type === 'Class Unlock')) {
            otherUnlocks.push({
              type: r.type,
              label: r.label,
              source: (sc.number !== null && sc.number !== undefined) ? `Scenario ${sc.number}: ${sc.title}` : sc.title
            });
          }
        });

        if (completed && sc.entryType === 'character') {
          const t = sc.title || '';
          let charMilestoneType = null;
          if (/\bkia\b/i.test(t)) charMilestoneType = 'Character Milestone — KIA';
          else if (/\bretires\b/i.test(t)) charMilestoneType = 'Character Milestone — Retired';
          else if (/\bjoins the party\b/i.test(t)) charMilestoneType = 'Character Milestone — Joined Party';
          else if (/\bcompletes personal quest\b/i.test(t)) charMilestoneType = 'Character Milestone — Personal Quest';

          if (charMilestoneType) {
            otherUnlocks.push({
              type: charMilestoneType,
              label: sc.title,
              source: sc.sourcePage ? `${sc.sourcePage}` : 'Campaign Timeline'
            });
          }
        }

        if (completed) {
          sc.locations.forEach(loc => {
            if (!locMap.has(loc)) locMap.set(loc, []);
            locMap.get(loc).push(`Scenario ${sc.number}: ${sc.title}`);
            if (!locTargetMap.has(loc)) {
              locTargetMap.set(loc, {
                isGloomhavenCity: /\(Gloomhaven\)|^Gloomhaven$/i.test(loc.trim()),
                scenarioNumber: sc.mapCoord ? sc.number : null
              });
            } else if (sc.mapCoord && locTargetMap.get(loc).scenarioNumber === null) {
              locTargetMap.get(loc).scenarioNumber = sc.number;
            }
          });
        }
      });

      const unlocks = Array.from(unlockMap.values()).sort((a, b) => a.number - b.number);
      const filteredUnlocks = unlocks.filter(u =>
        matchesSearch(`${u.number} ${u.title} ${u.unlockedIn}`, state.search)
      );

      const renderScenarioCard = (u) => {
        const sc = CAMPAIGN_SCENARIOS.find(s => s.number === u.number);
        const isBlocked = Boolean(!u.isLogged && sc && (sc.status === 'blocked' || sc.blocked === true));
        const hasIntro = Boolean(sc && Array.isArray(sc.summary) && sc.summary.length > 0);
        const hasConclusion = Boolean(u.isLogged && sc && sc.conclusion && Array.isArray(sc.conclusion.events) && sc.conclusion.events.length > 0);
        const isExpanded = hasIntro && state.unlockExpandedIds.has(u.number);
        const hasActions = IS_GM ? Boolean((IS_GM && !u.isLogged && !isBlocked) || (sc && sc.status === 'unlocked') || hasIntro) : Boolean(hasIntro);

        return `
          <div class="card-surface border rounded-xl overflow-hidden transition-colors flex flex-col justify-between ${isBlocked ? 'opacity-75 border-red-900/50' : ''} ${isExpanded ? 'sm:col-span-2 lg:col-span-3' : ''}">
            <div class="p-4 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs uppercase tracking-wider ${u.isLogged ? 'text-emerald-400' : (isBlocked ? 'text-red-400' : 'text-amber-400')} font-semibold">Scenario ${escapeHtml(u.number)}</span>
                <span class="${u.isLogged ? 'badge-emerald' : (isBlocked ? 'badge-crimson' : 'badge-amber')} text-[11px] font-medium px-2 py-0.5 rounded border shrink-0">
                  ${u.isLogged ? 'Complete' : (isBlocked ? 'Blocked' : 'Unlocked')}
                </span>
              </div>
              <div>
                <div class="text-base font-bold text-stone-100 leading-snug">${escapeHtml(u.title)}</div>
                <div class="text-xs text-stone-400 mt-1 leading-relaxed">From ${escapeHtml(u.unlockedIn)}</div>
                ${isBlocked && Array.isArray(sc.blockedBy) && sc.blockedBy.length ? `<div class="text-[11px] font-medium text-red-300 mt-1.5">${escapeHtml(sc.blockedBy.join(' • '))}</div>` : ''}
                ${u.forceLinked && !u.isLogged && !isBlocked ? '<div class="text-[11px] font-medium text-red-300 mt-1.5">Force Linked — must be next scenario challenged</div>' : ''}
              </div>
              ${hasActions ? `
                <div class="pt-2.5 border-t border-[#3f2027]/70 flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-1.5">
                    ${IS_GM && sc && sc.status === 'unlocked' && !isBlocked ? `
                      <button
                        type="button"
                        data-action="toggle-complete"
                        data-number="${escapeHtml(u.number)}"
                        class="px-2 py-1 rounded-md border text-[11px] font-medium inline-flex items-center gap-1 transition-colors ${u.isLogged
                          ? 'border-stone-700 bg-[#211216] text-stone-400 hover:text-stone-200'
                          : 'border-emerald-700/60 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/50'}"
                        title="${u.isLogged ? 'Revert to Unlocked' : 'Open guided Complete Scenario workflow'}"
                      >
                        <i data-lucide="${u.isLogged ? 'rotate-ccw' : 'check'}" class="w-3 h-3"></i>
                        <span>${u.isLogged ? 'Undo' : 'Complete'}</span>
                      </button>
                    ` : ''}
                    ${IS_GM && !u.isLogged && !isBlocked ? `
                      <button
                        type="button"
                        data-action="open-in-combat"
                        data-number="${escapeHtml(u.number)}"
                        class="px-2 py-1 rounded-md border border-red-700/60 bg-red-950/55 hover:bg-red-900/55 text-red-200 text-[11px] font-medium inline-flex items-center gap-1 transition-colors"
                        title="Open Scenario ${escapeHtml(u.number)} in Combat"
                      >
                        <i data-lucide="swords" class="w-3 h-3"></i>
                        <span>Open in Combat</span>
                      </button>
                    ` : ''}
                  </div>
                  ${hasIntro ? `
                    <button
                      type="button"
                      data-action="toggle-unlock"
                      data-number="${escapeHtml(u.number)}"
                      class="px-2 py-1 rounded-md border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-white text-[11px] font-medium inline-flex items-center gap-1 transition-colors"
                    >
                      <span>${isExpanded ? 'Hide' : 'Details'}</span>
                      <i data-lucide="${isExpanded ? 'chevron-up' : 'chevron-down'}" class="w-3 h-3"></i>
                    </button>
                  ` : ''}
                </div>
              ` : ''}
            </div>
            ${isExpanded ? `
              <div class="px-4 pb-4 pt-3 border-t border-[#3f2027]/80 space-y-3">
                <div>
                  <h3 class="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-1.5">Introduction</h3>
                  <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                    ${sc.summary.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                  </ul>
                </div>
                ${hasConclusion ? `
                  <div class="p-3 rounded-lg bg-[#211216]/80 border border-[#3f2027]">
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-1.5">Conclusion (Section ${escapeHtml(sc.conclusion.section)})</h3>
                    <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                      ${sc.conclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
                ${u.isLogged && sc && sc.alternateConclusion && !sc.alternateConclusion.pending ? `
                  <div class="p-3 rounded-lg bg-[#211216]/80 border border-red-900/40">
                    <h3 class="text-xs font-semibold uppercase tracking-wider text-red-300 mb-1.5">Alternate Conclusion (Section ${escapeHtml(sc.alternateConclusion.section)})</h3>
                    <ul class="space-y-1.5 text-sm text-stone-300 leading-relaxed list-disc list-inside">
                      ${sc.alternateConclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
                    </ul>
                  </div>
                ` : ''}
              </div>
            ` : ''}
          </div>
        `;
      };

      const pendingUnlocks = filteredUnlocks.filter(u => !u.isLogged);
      const completedScenarios = filteredUnlocks.filter(u => u.isLogged);

      if (unlocksEl) {
        unlocksEl.innerHTML = pendingUnlocks.length
          ? pendingUnlocks.map(renderScenarioCard).join('')
          : '<p class="text-sm text-stone-400 col-span-full">No unlocked scenarios match your filter.</p>';
      }
      if (completedEl) {
        completedEl.innerHTML = completedScenarios.length
          ? completedScenarios.map(renderScenarioCard).join('')
          : '<p class="text-sm text-stone-400 col-span-full">No completed scenarios match your filter.</p>';
      }

      const filteredOther = otherUnlocks.filter(o =>
        matchesSearch(`${o.type} ${o.label} ${o.source}`, state.search)
      );

      const GH2E_GLOBAL_ACHIEVEMENT_BANNERS = [
        { id: 'G2AT',   name: 'Ancient Technology',        file: './assets/achievements/G2AT.webp',   maxPieces: 5, rx: /ancient technology/i },
        { id: 'G2ATD',  name: 'Activating the Device',     file: './assets/achievements/G2ATD.webp',  maxPieces: 1, rx: /activating the device/i },
        { id: 'G2AUP',  name: 'An Uneasy Peace',           file: './assets/achievements/G2AUP.webp',  maxPieces: 1, rx: /an uneasy peace/i },
        { id: 'G2CRD',  name: 'City Rule: Demons',         file: './assets/achievements/G2CRD.webp',  maxPieces: 1, rx: /city rule:\s*demons/i },
        { id: 'G2CRME', name: 'City Rule: Merchants',      file: './assets/achievements/G2CRME.webp', maxPieces: 1, rx: /city rule:\s*merchants/i },
        { id: 'G2CRMI', name: 'City Rule: Military',       file: './assets/achievements/G2CRMI.webp', maxPieces: 1, rx: /city rule:\s*military/i },
        { id: 'G2EM',   name: 'Elements Mastered',         file: './assets/achievements/G2EM.webp',   maxPieces: 6, rx: /elements mastered/i },
        { id: 'G2EOC',  name: 'End of Corruption',         file: './assets/achievements/G2EOC.webp',  maxPieces: 3, rx: /end of corruption/i },
        { id: 'G2EOG',  name: 'End of Gloom',              file: './assets/achievements/G2EOG.webp',  maxPieces: 1, rx: /end of gloom/i },
        { id: 'G2HW',   name: 'Hallowed Waters',           file: './assets/achievements/G2HW.webp',   maxPieces: 1, rx: /hallowed waters/i },
        { id: 'G2ITD',  name: 'Into the Depths',           file: './assets/achievements/G2ITD.webp',  maxPieces: 1, rx: /into the depths/i },
        { id: 'G2PTB',  name: 'Peace Through Bloodshed',   file: './assets/achievements/G2PTB.webp',  maxPieces: 1, rx: /peace through bloodshed/i },
        { id: 'G2TCE',  name: 'The Candle Extinguished',   file: './assets/achievements/G2TCE.webp',  maxPieces: 1, rx: /candle extinguished/i },
        { id: 'G2TCK',  name: 'The Candle Kept',           file: './assets/achievements/G2TCK.webp',  maxPieces: 1, rx: /candle kept/i },
        { id: 'G2TDA',  name: 'The Drake Aided',           file: './assets/achievements/G2TDA.webp',  maxPieces: 1, rx: /drake aided/i },
        { id: 'G2TDR',  name: 'The Darkness Retreats',     file: './assets/achievements/G2TDR.webp',  maxPieces: 1, rx: /darkness retreats/i },
        { id: 'G2TDS',  name: 'The Drake Slain',           file: './assets/achievements/G2TDS.webp',  maxPieces: 1, rx: /drake slain/i },
        { id: 'G2TPE',  name: 'The Power of Enhancement',  file: './assets/achievements/G2TPE.webp',  maxPieces: 1, rx: /power of enhancement/i },
        { id: 'G2TVF',  name: 'The Voice Freed',           file: './assets/achievements/G2TVF.webp',  maxPieces: 1, rx: /voice freed/i },
        { id: 'G2TVS',  name: 'The Voice Silenced',        file: './assets/achievements/G2TVS.webp',  maxPieces: 1, rx: /voice silenced/i }
      ];

      function matchGlobalAchievementBanner(label) {
        const text = String(label || '');
        return GH2E_GLOBAL_ACHIEVEMENT_BANNERS.find(b => b.rx.test(text)) || null;
      }

      const ACHIEVEMENT_CATEGORIES = [
        {
          key: 'global',
          title: 'Global Achievements',
          icon: 'trophy',
          match: (o) => o.type === 'Global Achievement',
          headerCls: 'text-amber-300',
          countCls: 'bg-amber-950/70 text-amber-200 border-amber-500/50',
          cardCls: 'border-amber-500/35 border-l-4 border-l-amber-400 bg-amber-950/15',
          badgeCls: 'bg-amber-950/70 text-amber-200 border-amber-500/45'
        },
        {
          key: 'party',
          title: 'Party Achievements',
          icon: 'shield',
          match: (o) => o.type === 'Party Achievement',
          headerCls: 'text-teal-300',
          countCls: 'bg-teal-950/70 text-teal-200 border-teal-500/50',
          cardCls: 'border-teal-500/35 border-l-4 border-l-teal-400 bg-teal-950/15',
          badgeCls: 'bg-teal-950/70 text-teal-200 border-teal-500/45'
        },
        {
          key: 'class',
          title: 'Class Unlocks',
          icon: 'sparkles',
          match: (o) => o.type === 'Class Unlock',
          headerCls: 'text-violet-300',
          countCls: 'bg-violet-950/70 text-violet-200 border-violet-500/50',
          cardCls: 'border-violet-500/35 border-l-4 border-l-violet-400 bg-violet-950/15',
          badgeCls: 'bg-violet-950/70 text-violet-200 border-violet-500/45'
        },
        {
          key: 'character',
          title: 'Character Milestones',
          icon: 'users',
          match: (o) => o.type.startsWith('Character Milestone'),
          headerCls: 'text-rose-300',
          countCls: 'bg-rose-950/70 text-rose-200 border-rose-500/50',
          cardCls: 'border-rose-500/35 border-l-4 border-l-rose-400 bg-rose-950/15',
          badgeCls: 'bg-rose-950/70 text-rose-200 border-rose-500/45'
        }
      ];

      if (!filteredOther.length) {
        otherUnlocksEl.innerHTML = '<p class="text-sm text-stone-400">No achievements or character milestones match your filter.</p>';
      } else {
        const rendered = new Set();
        const sectionsHtml = [];
        ACHIEVEMENT_CATEGORIES.forEach(cat => {
          const rawItems = filteredOther.filter((o, idx) => !rendered.has(idx) && cat.match(o));
          if (!rawItems.length) return;
          filteredOther.forEach((o, idx) => { if (cat.match(o)) rendered.add(idx); });

          // Group multi-piece Global Achievements (e.g. Ancient Technology 1/5..5/5) into a single banner card
          let items = rawItems;
          if (cat.key === 'global') {
            const grouped = [];
            const byBannerId = new Map();
            rawItems.forEach(o => {
              const banner = matchGlobalAchievementBanner(o.label);
              if (banner && banner.maxPieces > 1) {
                if (!byBannerId.has(banner.id)) {
                  const entry = {
                    type: o.type,
                    label: o.label,
                    sources: [o.source],
                    banner,
                    pieceCount: 1
                  };
                  byBannerId.set(banner.id, entry);
                  grouped.push(entry);
                } else {
                  const entry = byBannerId.get(banner.id);
                  entry.pieceCount += 1;
                  if (!entry.sources.includes(o.source)) entry.sources.push(o.source);
                }
              } else {
                grouped.push({
                  type: o.type,
                  label: o.label,
                  sources: [o.source],
                  banner,
                  pieceCount: 1
                });
              }
            });
            items = grouped;
          }

          sectionsHtml.push(`
            <div class="space-y-2.5" data-achievement-cat="${cat.key}">
              <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[#3f2027]/80">
                <h3 class="text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${cat.headerCls}">
                  <i data-lucide="${cat.icon}" class="w-4 h-4"></i>
                  <span>${escapeHtml(cat.title)}</span>
                </h3>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border ${cat.countCls}">${items.length}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${items.map(o => {
                  if (cat.key === 'global') {
                    const b = o.banner;
                    const maxP = b ? b.maxPieces : 1;
                    const earnedP = Math.min(o.pieceCount || 1, maxP);
                    const isPartial = maxP > 1 && earnedP < maxP;
                    const uncollectedPct = isPartial ? Math.round(((maxP - earnedP) / maxP) * 100) : 0;
                    const displayTitle = b ? b.name : o.label;
                    const showSubtext = b && String(o.label || '').trim().toLowerCase() !== b.name.toLowerCase();
                    const sourceLine = (o.sources || [o.source]).join(' • ');
                    return `
                      <div class="card-surface border rounded-xl p-3.5 flex items-start gap-3.5 ${cat.cardCls}">
                        ${b ? `
                          <div class="relative w-16 sm:w-[74px] shrink-0 rounded-md overflow-hidden bg-[#140a0c]/70 border border-amber-500/30 p-1 flex items-center justify-center">
                            <img src="${escapeHtml(b.file)}" alt="${escapeHtml(b.name)} sticker banner" data-achievement-banner="${escapeHtml(b.id)}" class="w-full h-auto object-contain drop-shadow" loading="lazy" />
                            ${isPartial ? `<div class="pointer-events-none absolute inset-x-0 bottom-0 bg-[#12090b]/70 backdrop-blur-[1px] border-t border-amber-400/50" style="height:${uncollectedPct}%" title="${earnedP} of ${maxP} sticker pieces earned"></div>` : ''}
                            ${maxP > 1 ? `<span class="absolute top-1 right-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-[#12090b]/90 text-amber-200 border border-amber-500/50 leading-none">${earnedP}/${maxP}</span>` : ''}
                          </div>
                        ` : ''}
                        <div class="min-w-0 flex-1 space-y-1.5">
                          <div class="flex flex-wrap items-center gap-1.5">
                            <span class="inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border ${cat.badgeCls}">Global Achievement</span>
                            ${maxP > 1 ? `<span class="inline-block text-[10px] font-semibold px-2 py-0.5 rounded border ${isPartial ? 'bg-amber-950/60 text-amber-300 border-amber-500/40' : 'bg-emerald-950/70 text-emerald-200 border-emerald-500/45'}">${earnedP} / ${maxP} Pieces</span>` : ''}
                          </div>
                          <div class="text-sm font-semibold text-stone-100 leading-snug">${escapeHtml(displayTitle)}</div>
                          ${showSubtext ? `<div class="text-xs text-stone-300/90 leading-relaxed">${escapeHtml(o.label)}</div>` : ''}
                          ${maxP > 1 ? `
                            <div class="flex items-center gap-1 pt-0.5" aria-label="${earnedP} of ${maxP} pieces collected">
                              ${Array.from({ length: maxP }, (_, idx) => `<span class="h-1.5 flex-1 rounded-full ${idx < earnedP ? 'bg-amber-400' : 'bg-stone-700/70'}"></span>`).join('')}
                            </div>
                          ` : ''}
                          <div class="text-xs text-stone-400">From ${escapeHtml(sourceLine)}</div>
                        </div>
                      </div>
                    `;
                  }
                  let itemBadgeCls = cat.badgeCls;
                  let itemCardCls = cat.cardCls;
                  let badgeLabel = o.type;
                  if (o.type === 'Character Milestone — Joined Party') {
                    itemBadgeCls = 'bg-emerald-950/75 text-emerald-200 border-emerald-500/50';
                    itemCardCls = 'border-emerald-500/35 border-l-4 border-l-emerald-400 bg-emerald-950/15';
                    badgeLabel = 'Joined Party';
                  } else if (o.type === 'Character Milestone — Personal Quest') {
                    itemBadgeCls = 'bg-indigo-950/75 text-indigo-200 border-indigo-500/50';
                    itemCardCls = 'border-indigo-500/35 border-l-4 border-l-indigo-400 bg-indigo-950/15';
                    badgeLabel = 'Personal Quest Completed';
                  } else if (o.type === 'Character Milestone — KIA') {
                    itemBadgeCls = 'bg-red-950/80 text-red-200 border-red-500/55';
                    itemCardCls = 'border-red-500/40 border-l-4 border-l-red-500 bg-red-950/20';
                    badgeLabel = 'KIA';
                  } else if (o.type === 'Character Milestone — Retired') {
                    itemBadgeCls = 'bg-rose-950/75 text-rose-200 border-rose-400/50';
                    itemCardCls = 'border-rose-400/35 border-l-4 border-l-rose-400 bg-rose-950/15';
                    badgeLabel = 'Retired';
                  }
                  return `
                    <div class="card-surface border rounded-xl p-4 space-y-1.5 ${itemCardCls}">
                      <span class="inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border ${itemBadgeCls}">${escapeHtml(badgeLabel)}</span>
                      <div class="text-sm font-medium text-stone-100">${escapeHtml(o.label)}</div>
                      <div class="text-xs text-stone-400">From ${escapeHtml(o.source)}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          `);
        });
        const leftovers = filteredOther.filter((_, idx) => !rendered.has(idx));
        if (leftovers.length) {
          sectionsHtml.push(`
            <div class="space-y-2.5">
              <div class="flex items-center justify-between gap-2 pb-1.5 border-b border-[#3f2027]/80">
                <h3 class="text-xs font-bold uppercase tracking-wider flex items-center gap-2 text-stone-300">
                  <i data-lucide="award" class="w-4 h-4"></i>
                  <span>Other Unlocks</span>
                </h3>
                <span class="text-[11px] font-semibold px-2 py-0.5 rounded-full border bg-stone-900 text-stone-300 border-stone-600">${leftovers.length}</span>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                ${leftovers.map(o => `
                  <div class="card-surface border border-stone-600/40 border-l-4 border-l-stone-400 rounded-xl p-4 space-y-1.5">
                    <span class="inline-block text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded border bg-stone-900 text-stone-300 border-stone-600">${escapeHtml(o.type)}</span>
                    <div class="text-sm font-medium text-stone-100">${escapeHtml(o.label)}</div>
                    <div class="text-xs text-stone-400">From ${escapeHtml(o.source)}</div>
                  </div>
                `).join('')}
              </div>
            </div>
          `);
        }
        otherUnlocksEl.innerHTML = sectionsHtml.join('');
      }

      const filteredLocations = Array.from(locMap.entries()).filter(([loc, scs]) =>
        matchesSearch(`${loc} ${scs.join(' ')}`, state.search)
      );

      if (locationsEl) locationsEl.innerHTML = filteredLocations.length
        ? filteredLocations.map(([loc, scs]) => {
            const target = locTargetMap.get(loc) || { isGloomhavenCity: false, scenarioNumber: null };
            const canJump = target.isGloomhavenCity || target.scenarioNumber !== null;
            return `
            <button
              type="button"
              ${canJump ? `data-action="jump-location-map" data-gloomhaven="${target.isGloomhavenCity ? '1' : '0'}" data-number="${target.scenarioNumber !== null ? target.scenarioNumber : ''}" data-loc="${escapeHtml(loc)}"` : 'disabled'}
              class="w-full text-left card-surface border ${canJump ? 'hover:border-amber-500/50 cursor-pointer' : 'opacity-80 cursor-default'} rounded-xl p-4 space-y-2 transition-colors group"
            >
              <div class="font-semibold text-stone-100 flex items-center justify-between gap-2">
                <span class="flex items-center gap-2 min-w-0">
                  <i data-lucide="map-pin" class="w-4 h-4 text-amber-400/80 shrink-0"></i>
                  <span class="truncate">${escapeHtml(loc)}</span>
                </span>
                ${canJump ? `<span class="text-[11px] font-medium text-amber-300/80 group-hover:text-amber-200 shrink-0">${target.isGloomhavenCity ? 'City Inset →' : 'View on Map →'}</span>` : ''}
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${scs.map(s => `<span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${escapeHtml(s)}</span>`).join('')}
              </div>
            </button>`;
          }).join('')
        : '<p class="text-sm text-stone-400 col-span-full">No locations match your filter.</p>';
    }

    function updateControls() {
      if (state.activeTab === 'figures' || state.activeTab === 'recorded-locations' || state.activeTab === 'factions') {
        const sub = state.activeTab === 'figures' ? 'people' : state.activeTab === 'recorded-locations' ? 'locations' : 'guilds';
        if (typeof window.setLoreSubTab === 'function') window.setLoreSubTab(sub);
        state.activeTab = 'lore';
      }
      document.querySelectorAll('.tab-btn').forEach(btn => {
        const active = btn.dataset.tab === state.activeTab;
        btn.className = active
          ? 'tab-btn whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors bg-red-900/45 text-amber-200 border border-amber-500/50'
          : 'tab-btn whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors text-stone-400 hover:text-stone-200 border border-transparent';
      });

      const _vh = document.getElementById('view-home'); if (_vh) _vh.classList.toggle('hidden', state.activeTab !== 'home');
      document.getElementById('view-timeline').classList.toggle('hidden', state.activeTab !== 'timeline');
      const _vs = document.getElementById('view-story'); if (_vs) _vs.classList.toggle('hidden', state.activeTab !== 'story');
      const _vf = document.getElementById('view-figures'); if (_vf) _vf.classList.toggle('hidden', state.activeTab !== 'figures');
      document.getElementById('view-party').classList.toggle('hidden', state.activeTab !== 'party');
      document.getElementById('view-map').classList.toggle('hidden', state.activeTab !== 'map');
      document.getElementById('view-flowchart').classList.toggle('hidden', state.activeTab !== 'flowchart');
      document.getElementById('view-builder').classList.toggle('hidden', state.activeTab !== 'builder');
      if (!IS_GM && state.activeTab === 'combat') state.activeTab = 'home';
      const _vc = document.getElementById('view-combat'); if (_vc) _vc.classList.toggle('hidden', state.activeTab !== 'combat');
      if (state.activeTab === 'locations') state.activeTab = 'books';
      const _vloc = document.getElementById('view-locations'); if (_vloc) _vloc.classList.toggle('hidden', state.activeTab !== 'locations');
      const _vrl = document.getElementById('view-recorded-locations'); if (_vrl) _vrl.classList.toggle('hidden', state.activeTab !== 'recorded-locations');
      const _vcs = document.getElementById('view-campaign-sheet'); if (_vcs) _vcs.classList.toggle('hidden', state.activeTab !== 'campaign-sheet');
      const _vb = document.getElementById('view-books'); if (_vb) _vb.classList.toggle('hidden', state.activeTab !== 'books');
      document.getElementById('view-achievements').classList.toggle('hidden', state.activeTab !== 'achievements');
      const _vfac = document.getElementById('view-factions'); if (_vfac) _vfac.classList.toggle('hidden', state.activeTab !== 'factions');
      const _vlore = document.getElementById('view-lore'); if (_vlore) _vlore.classList.toggle('hidden', state.activeTab !== 'lore');

      const pinBtn = document.getElementById('toggle-pinned-only');
      pinBtn.className = state.pinnedOnly
        ? 'px-3 py-1.5 text-sm rounded-lg border border-amber-500/50 bg-amber-500/15 text-amber-200 transition-colors flex items-center gap-1.5'
        : 'px-3 py-1.5 text-sm rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:border-stone-700 transition-colors flex items-center gap-1.5';

      const allExpanded = getCompletedScenarios().filter(sc => sc.entryType !== 'character').every(sc => state.expandedIds.has(sc.id));
      document.getElementById('toggle-expand-all').textContent = allExpanded ? 'Collapse All' : 'Expand All';
      document.getElementById('clear-search').classList.toggle('hidden', !state.search);
      if (typeof window.updateHomeNavUI === 'function') window.updateHomeNavUI();
    }

    function renderFactions() {
      const container = document.getElementById('factions-container');
      const empty = document.getElementById('factions-empty');
      if (!container || !empty) return;

      const repTotals = new Map();
      const repSources = new Map();
      getCompletedScenarios().forEach(sc => {
        sc.rewards.forEach(r => {
          if (Array.isArray(r.reputationChanges)) {
            r.reputationChanges.forEach(rc => {
              repTotals.set(rc.faction, (repTotals.get(rc.faction) || 0) + rc.delta);
              if (!repSources.has(rc.faction)) repSources.set(rc.faction, []);
              repSources.get(rc.faction).push(`Scenario ${sc.number}: ${sc.title} (${rc.delta >= 0 ? '+' : ''}${rc.delta})`);
            });
          }
        });
      });

      const sheetRepAdj = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.reputationAdjustments) ? CAMPAIGN_SHEET.reputationAdjustments : {};
      const sheetRepPeaks = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.reputationPeaks) ? CAMPAIGN_SHEET.reputationPeaks : {};
      const sheetRepMiles = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.reputationMilestonesTriggered) ? CAMPAIGN_SHEET.reputationMilestonesTriggered : {};
      Object.entries(sheetRepAdj).forEach(([fac, adj]) => {
        const delta = Number(adj || 0);
        if (delta !== 0) {
          repTotals.set(fac, (repTotals.get(fac) || 0) + delta);
          if (!repSources.has(fac)) repSources.set(fac, []);
          repSources.get(fac).push(`Campaign Sheet / Events (${delta >= 0 ? '+' : ''}${delta})`);
        }
      });

      const items = ORGANIZATIONS.filter(org =>
        matchesSearch(`${org.name} ${org.description}`, state.search)
      );

      if (items.length === 0) {
        container.innerHTML = '';
        empty.classList.remove('hidden');
        return;
      }

      empty.classList.add('hidden');
      const oakData = (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && CAMPAIGN_SHEET.greatOakSanctuary) ? CAMPAIGN_SHEET.greatOakSanctuary : null;

      container.innerHTML = items.map(org => {
        const isGreatOak = org.name === 'Temple of the Great Oak';
        const isTrackedRep = org.name === 'The Sect' || org.name === "The Merchant's Guild" || org.name === 'The Military';
        const rep = repTotals.get(org.name) || 0;
        const peak = sheetRepPeaks[org.name];
        const sources = repSources.get(org.name) || [];
        const repBadgeClass = isGreatOak
          ? 'badge-emerald'
          : (rep > 0 ? 'badge-amber' : rep < 0 ? 'badge-crimson' : 'badge-slate');
        const oakDonations = oakData ? Number(oakData.donations || 0) : 0;
        const oakGold = oakData ? Number(oakData.goldDonated ?? oakDonations * 10) : 0;
        const repText = isGreatOak && oakData
          ? `${oakDonations} Donations (${oakGold}g)`
          : (rep > 0 ? `+${rep} Reputation` : `${rep} Reputation`);
        const meterHtml = (isTrackedRep && typeof window.renderReputationMeter === 'function')
          ? window.renderReputationMeter(rep, peak)
          : '';
        const oakSyncHtml = (isGreatOak && oakData)
          ? `<div class="flex flex-wrap items-center gap-1.5 pt-1">
               <span class="text-[11px] px-2 py-0.5 rounded border border-emerald-500/45 bg-emerald-950/35 text-emerald-200 font-semibold">${escapeHtml(oakData.prosperityMilestonesClaimed ?? Math.floor(oakDonations / 4))} Prosperity Claimed</span>
               <span class="text-[11px] px-2 py-0.5 rounded border border-[#3f2027] bg-[#160b0e] text-stone-300">${escapeHtml(oakData.checksTowardNext ?? (oakDonations % 4))} / ${escapeHtml(oakData.checksPerMilestone ?? 4)} toward next +1 Prosperity</span>
             </div>`
          : '';

        return `
          <div class="card-surface border rounded-xl p-4 sm:p-5 space-y-3" data-faction-card="${escapeHtml(org.name)}">
            <div class="flex items-start justify-between gap-3">
              <div class="flex items-center gap-2.5">
                ${org.hasIcon
                  ? `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-[#3f2027] text-amber-300 flex items-center justify-center shrink-0">${org.iconSvg}</div>`
                  : `<div class="w-9 h-9 rounded-lg bg-[#211216] border border-[#3f2027] text-stone-500 flex items-center justify-center shrink-0"><i data-lucide="${isGreatOak ? 'tree-deciduous' : 'shield'}" class="w-4 h-4 ${isGreatOak ? 'text-emerald-300' : ''}"></i></div>`
                }
                <h3 class="text-base font-bold text-stone-100">${escapeHtml(org.name)}</h3>
              </div>
              <span class="${repBadgeClass} text-xs font-semibold px-2.5 py-1 rounded border shrink-0">
                ${escapeHtml(repText)}
              </span>
            </div>
            ${meterHtml}
            ${oakSyncHtml}
            <p class="text-sm text-stone-300 leading-relaxed">${escapeHtml(org.description)}</p>
            ${(() => {
              const peak = sheetRepPeaks[org.name];
              const miles = Array.isArray(sheetRepMiles[org.name]) ? sheetRepMiles[org.name] : [];
              const extraPills = [];
              if (peak !== undefined && Number(peak) > rep) {
                extraPills.push(`<span class="text-[11px] px-2 py-0.5 rounded border border-amber-500/40 bg-amber-950/35 text-amber-200 font-medium">Peak +${escapeHtml(peak)}</span>`);
              }
              miles.forEach(m => {
                extraPills.push(`<span class="text-[11px] px-2 py-0.5 rounded border border-emerald-500/45 bg-emerald-950/35 text-emerald-200 font-semibold">Milestone ✓ ${escapeHtml(m)}</span>`);
              });
              if (!sources.length && !extraPills.length) return '';
              return `
              <div class="pt-2 border-t border-[#3f2027]/80 flex flex-wrap gap-1.5">
                ${extraPills.join('')}
                ${sources.map(s => `<span class="badge-slate text-[11px] px-2 py-0.5 rounded border">${escapeHtml(s)}</span>`).join('')}
              </div>`;
            })()}
          </div>
        `;
      }).join('');
    }

    function render() {
      updateStats();
      updateControls();
      renderTimeline();
      renderFigures();
      renderParty();
      renderWorldMap();
      renderLocationsAndUnlocks();
      renderFactions();
      if (state.activeTab === 'home' && typeof window.renderHomeView === 'function') window.renderHomeView();
      if (state.activeTab === 'campaign-sheet' && typeof window.renderCampaignSheet === 'function') window.renderCampaignSheet();
      if (state.activeTab === 'lore' && typeof window.renderLoreView === 'function') window.renderLoreView();
      if (state.activeTab === 'books' && typeof window.renderBooksView === 'function') window.renderBooksView();
      if (state.activeTab === 'builder') renderBuilder();
      if (state.activeTab === 'flowchart') renderFlowchart();
      if (state.activeTab === 'story' && typeof renderStory === 'function') renderStory();
      if (state.activeTab === 'combat' && typeof renderCombat === 'function') renderCombat();
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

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
        combatState.scenarioNumber = num;
        saveCombatState();
        state.activeTab = 'combat';
        render();
        renderCombat();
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
            }
            saveCombatState(); renderCombat(); return;
          }
          if (act === 'summon-shield-delta') {
            sm.shield = Math.max(0, (sm.shield || 0) + Number(btn.dataset.delta || 0));
            saveCombatState(); renderCombat(); return;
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
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'shield-delta') {
          pushCombatUndo();
          const delta = Number(btn.dataset.delta);
          st.shield = Math.max(0, (st.shield || 0) + delta);
          saveCombatState(); renderCombat(); return;
        }
        if (act === 'plague-delta') {
          pushCombatUndo();
          const delta = Number(btn.dataset.delta);
          st.plague = Math.max(0, Math.min(3, (st.plague || 0) + delta));
          saveCombatState(); renderCombat(); return;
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
              }
              saveCombatState(); renderCombat();
            } else {
              const st = actor.standees && actor.standees[idx];
              if (!st) return;
              const nextHp = Math.max(0, Math.min(st.maxHp, st.hp + delta));
              if (nextHp === st.hp) return;
              pushCombatUndo();
              st.hp = nextHp;
              window.CombatUX.markHpFlash('st:' + actor.id + ':' + idx, delta);
              saveCombatState(); renderCombat();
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


    // Campaign Flowchart pan/zoom & reliable click/tap interaction listeners
    (() => {
      const vp = document.getElementById('flowchart-viewport');
      const g = document.getElementById('flowchart-panzoom-group');
      const detailEl = document.getElementById('flowchart-detail');
      if (!vp || !g) return;

      const selectFlowchartNode = (nodeId, shouldFocus = false) => {
        if (!nodeId) return;
        state.selectedFlowchartNode = nodeId;
        renderFlowchart();
        if (shouldFocus) focusFlowchartNode(nodeId);
        if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
        // On stacked mobile/tablet layouts, smoothly bring the detail card into view if it's below the fold
        if (detailEl && window.innerWidth < 1024) {
          const r = detailEl.getBoundingClientRect();
          if (r.top > window.innerHeight - 80 || r.top < 0) {
            detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      };

      document.querySelectorAll('.fc-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.fcFilter = btn.dataset.fcFilter;
          renderFlowchart();
          if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
        });
      });

      document.querySelectorAll('[data-fc-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.fcZoom;
          if (act === 'in') {
            state.fcZoom = Math.min(2.2, state.fcZoom * 1.2);
            applyFlowchartTransform();
          } else if (act === 'out') {
            state.fcZoom = Math.max(0.3, state.fcZoom / 1.2);
            applyFlowchartTransform();
          } else {
            fitFlowchartToViewport();
          }
        });
      });

      const activePointers = new Map();
      let dragging = false;
      let moved = false;
      let capturedId = null;
      let downNodeId = null;
      let lastTapHandledAt = 0;
      let startX = 0, startY = 0, origPanX = 0, origPanY = 0;
      let pinchStartDist = 0, pinchStartZoom = 1, pinchMidX = 0, pinchMidY = 0, pinchOrigPanX = 0, pinchOrigPanY = 0;

      const getNodeIdFromTarget = (target) => {
        if (!target || typeof target.closest !== 'function') return null;
        const el = target.closest('[data-fc-node]');
        return el ? el.getAttribute('data-fc-node') : null;
      };

      vp.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 1) {
          dragging = true;
          moved = false;
          capturedId = null;
          downNodeId = getNodeIdFromTarget(e.target);
          startX = e.clientX;
          startY = e.clientY;
          origPanX = state.fcPanX;
          origPanY = state.fcPanY;
        } else if (activePointers.size === 2) {
          // Switch cleanly to 2-finger pinch zoom
          dragging = false;
          moved = true;
          downNodeId = null;
          const pts = Array.from(activePointers.values());
          const rect = vp.getBoundingClientRect();
          pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          pinchStartZoom = state.fcZoom;
          pinchMidX = (pts[0].x + pts[1].x) / 2 - rect.left;
          pinchMidY = (pts[0].y + pts[1].y) / 2 - rect.top;
          pinchOrigPanX = state.fcPanX;
          pinchOrigPanY = state.fcPanY;
        }
      });

      vp.addEventListener('pointermove', (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          const nextZ = Math.max(0.3, Math.min(2.2, pinchStartZoom * (dist / pinchStartDist)));
          state.fcPanX = pinchMidX - (pinchMidX - pinchOrigPanX) * (nextZ / pinchStartZoom);
          state.fcPanY = pinchMidY - (pinchMidY - pinchOrigPanY) * (nextZ / pinchStartZoom);
          state.fcZoom = nextZ;
          applyFlowchartTransform();
          return;
        }

        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 8) {
          moved = true;
          // Only capture pointer AFTER drag threshold is exceeded so clicks/taps keep original SVG target
          if (vp.setPointerCapture) {
            try { vp.setPointerCapture(e.pointerId); capturedId = e.pointerId; } catch (_) {}
          }
        }
        if (moved) {
          state.fcPanX = origPanX + dx;
          state.fcPanY = origPanY + dy;
          applyFlowchartTransform();
        }
      });

      const endPointer = (e, isCancel) => {
        activePointers.delete(e.pointerId);
        if (capturedId === e.pointerId && vp.hasPointerCapture && vp.hasPointerCapture(e.pointerId)) {
          try { vp.releasePointerCapture(e.pointerId); } catch (_) {}
          capturedId = null;
        }
        if (dragging && !isCancel && !moved) {
          const tappedId = downNodeId || getNodeIdFromTarget(e.target);
          if (tappedId) {
            lastTapHandledAt = Date.now();
            selectFlowchartNode(tappedId, false);
          }
        }
        if (activePointers.size === 0) {
          dragging = false;
          downNodeId = null;
        }
      };

      vp.addEventListener('pointerup', (e) => endPointer(e, false));
      vp.addEventListener('pointercancel', (e) => endPointer(e, true));

      vp.addEventListener('wheel', (e) => {
        e.preventDefault();
        const rect = vp.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const prevZ = state.fcZoom;
        const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        const nextZ = Math.max(0.3, Math.min(2.2, prevZ * factor));
        state.fcPanX = mx - (mx - state.fcPanX) * (nextZ / prevZ);
        state.fcPanY = my - (my - state.fcPanY) * (nextZ / prevZ);
        state.fcZoom = nextZ;
        applyFlowchartTransform();
      }, { passive: false });

      // Fallback click listener (for keyboard or synthetic clicks without double-firing after pointerup)
      vp.addEventListener('click', (e) => {
        if (moved || (Date.now() - lastTapHandledAt < 350)) return;
        const nodeId = getNodeIdFromTarget(e.target);
        if (nodeId) selectFlowchartNode(nodeId, false);
      });

      if (detailEl) {
        detailEl.addEventListener('click', (e) => {
          const selBtn = e.target.closest('[data-fc-select]');
          if (selBtn) {
            selectFlowchartNode(selBtn.dataset.fcSelect, true);
            return;
          }
          const mapBtn = e.target.closest('[data-fc-jump-map]');
          if (mapBtn) {
            const num = Number(mapBtn.dataset.fcJumpMap);
            state.selectedMapScenario = num;
            state.mapFilter = 'all';
            state.activeTab = 'map';
            render();
            if (typeof focusMapOnScenario === 'function') focusMapOnScenario(num);
            return;
          }
          const combatBtn = e.target.closest('[data-fc-jump-combat]');
          if (combatBtn) {
            const num = Number(combatBtn.dataset.fcJumpCombat);
            combatState.scenarioNumber = num;
            saveCombatState();
            state.activeTab = 'combat';
            render();
            renderCombat();
          }
        });
      }
    })();

    document.getElementById('world-map-pins').addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action="select-map-pin"]');
      if (!btn) return;
      state.selectedMapScenario = Number(btn.dataset.number);
      render();
    });

    document.querySelectorAll('[data-map-zoom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const action = btn.dataset.mapZoom;
        if (action === 'in') state.mapZoom = Math.min(2.5, state.mapZoom + 0.25);
        else if (action === 'out') state.mapZoom = Math.max(1, state.mapZoom - 0.25);
        else { state.mapZoom = 1; state.mapPanX = 0; state.mapPanY = 0; }
        applyMapTransform();
      });
    });

    const mapViewport = document.getElementById('world-map-viewport');
    if (mapViewport) {
      let dragging = false;
      let startX = 0, startY = 0, origPanX = 0, origPanY = 0, moved = false;
      mapViewport.addEventListener('pointerdown', (e) => {
        if (state.mapZoom <= 1) return;
        if (e.target.closest('button[data-action="select-map-pin"]')) return;
        dragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        origPanX = state.mapPanX;
        origPanY = state.mapPanY;
        mapViewport.classList.add('cursor-grabbing');
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
        if (moved) {
          state.mapPanX = origPanX + dx;
          state.mapPanY = origPanY + dy;
          applyMapTransform();
        }
      });
      window.addEventListener('pointerup', () => {
        if (!dragging) return;
        dragging = false;
        mapViewport.classList.remove('cursor-grabbing');
      });
      mapViewport.addEventListener('wheel', (e) => {
        if (state.activeTab !== 'map') return;
        e.preventDefault();
        const delta = e.deltaY < 0 ? 0.25 : -0.25;
        state.mapZoom = Math.max(1, Math.min(2.5, state.mapZoom + delta));
        applyMapTransform();
      }, { passive: false });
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
