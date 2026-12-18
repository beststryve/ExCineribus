/* Ex Cineribus — Timeline, Party, Figures, Locations, Achievements & Factions Renderer (extracted in v81) */
// renderWorldMap() and dual-map touch/mouse interactions are modularized in js/world-map.js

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
      if (state.activeTab === 'combat') {
        if (typeof renderCombat === 'function') {
          renderCombat();
        } else if (window.ExLazyLoader && typeof window.ExLazyLoader.ensureCombatReady === 'function') {
          const listEl = document.getElementById('combat-actors-list');
          if (listEl && !listEl.dataset.lazyLoading) {
            listEl.dataset.lazyLoading = '1';
            listEl.innerHTML = '<div class="card-surface border border-[#3f2027] rounded-xl p-6 text-center text-sm text-amber-200/90">Loading Combat Tracker &amp; X-Haven data…</div>';
          }
          window.ExLazyLoader.ensureCombatReady().then((ok) => {
            if (listEl) delete listEl.dataset.lazyLoading;
            if (ok && state.activeTab === 'combat' && typeof renderCombat === 'function') {
              renderCombat();
              if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
            }
          });
        }
      }
      if (window.lucide && typeof window.lucide.createIcons === 'function') {
        window.lucide.createIcons();
      }
    }

