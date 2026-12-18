/* Ex Cineribus — Dual Map (GH2e World Map + Jaws of the Lion Gloomhaven City Map) & Touchscreen Controller */

const WORLD_MAP_MIN_ZOOM = 1;
const WORLD_MAP_MAX_ZOOM = 3;

const WORLD_MAP_ASSETS = {
  world: {
    src: './assets/world_map.webp',
    alt: 'Gloomhaven Second Edition World Map'
  },
  city: {
    src: './assets/city_map.webp',
    alt: 'City of Gloomhaven Map (Jaws of the Lion)'
  }
};

// Official GH2e City of Gloomhaven district labels calibrated to city_map.webp (JotL 2486x1905 layout)
const GLOOMHAVEN_CITY_DISTRICTS = [
  { name: 'Northern Barracks', x: 17.5, y: 20.2 },
  { name: 'The University', x: 28.0, y: 15.6 },
  { name: 'The Void', x: 33.5, y: 20.0 },
  { name: "Traveler's District", x: 43.5, y: 14.5 },
  { name: 'Mixed District', x: 26.5, y: 34.5 },
  { name: 'Horn District', x: 11.5, y: 34.0 },
  { name: 'Ward of Scales', x: 20.0, y: 39.5 },
  { name: "Boiler's District", x: 11.0, y: 52.0 },
  { name: 'West Barracks', x: 14.5, y: 72.5 },
  { name: 'The Sinking Market', x: 22.5, y: 60.5 },
  { name: 'Hook Coast', x: 33.0, y: 78.0 },
  { name: 'Gloomhaven Square', x: 43.0, y: 37.0 },
  { name: 'Old Docks', x: 48.0, y: 51.0 },
  { name: 'New Market', x: 62.0, y: 27.2 },
  { name: 'Coin District', x: 70.5, y: 23.0 },
  { name: 'East Barracks', x: 84.5, y: 31.5 },
  { name: 'New Docks', x: 77.5, y: 56.0 }
];

// Campaign city locations from campaign.json mapped to exact coordinates on city_map.webp
const GLOOMHAVEN_CITY_LOCATIONS = [
  {
    id: 'boilers-district',
    name: "Boiler's District (Gloomhaven)",
    shortName: "Boiler's District",
    district: "Boiler's District",
    grid: 'C1–D1',
    x: 12.5,
    y: 48.0,
    approx: false,
    note: 'Industrial western quarter south of Horn District and north of West Barracks.'
  },
  {
    id: 'sleeping-lion',
    name: 'The Sleeping Lion Inn (Gloomhaven)',
    shortName: 'Sleeping Lion Inn',
    district: "Boiler's District / Sinking Market Edge",
    grid: 'C2',
    x: 19.5,
    y: 45.5,
    approx: true,
    note: 'Approx. canon location — not labeled on the printed board; canon clues place the tavern near the Boiler\'s District and Sinking Market border.'
  },
  {
    id: 'crooked-bone',
    name: 'The Crooked Bone (Sinking Market, Gloomhaven)',
    shortName: 'The Crooked Bone',
    district: 'The Sinking Market',
    grid: 'D2',
    x: 22.5,
    y: 56.5,
    approx: false,
    note: 'Curio shop and meeting point inside the Sinking Market along the southwest bay.'
  },
  {
    id: 'west-barracks',
    name: 'West Barracks (Gloomhaven)',
    shortName: 'West Barracks',
    district: 'West Barracks',
    grid: 'E2',
    x: 14.5,
    y: 68.5,
    approx: false,
    note: 'Fortified military garrison guarding Gloomhaven\'s southwest wall and harbor approach.'
  },
  {
    id: 'hook-coast',
    name: 'Hook Coast',
    shortName: 'Hook Coast',
    district: 'Hook Coast',
    grid: 'E3',
    x: 32.5,
    y: 74.0,
    approx: false,
    note: 'Waterfront shanties and piers jutting out along the southern shore outside West Barracks.'
  },
  {
    id: 'mixed-district',
    name: 'Mixed District (Gloomhaven)',
    shortName: 'Mixed District',
    district: 'Mixed District',
    grid: 'B3',
    x: 27.5,
    y: 31.5,
    approx: false,
    note: 'Dense residential and artisan quarter east of the Still River and south of The University.'
  },
  {
    id: 'the-university',
    name: 'The University (Gloomhaven)',
    shortName: 'The University',
    district: 'The University',
    grid: 'A3–B3',
    x: 27.0,
    y: 21.5,
    approx: false,
    note: 'Walled center of scholarship and arcane research just west of The Void.'
  },
  {
    id: 'quatryl-home-lab',
    name: "Quatryl Researcher's Home Lab (Gloomhaven)",
    shortName: "Quatryl Researcher's Lab",
    district: 'The University Quarter',
    grid: 'B3',
    x: 31.5,
    y: 25.5,
    approx: false,
    note: 'Private alchemical workshop associated with the University researcher in the northern academic quarter.'
  },
  {
    id: 'brown-door',
    name: 'The Brown Door (Old Docks District, Gloomhaven)',
    shortName: 'The Brown Door',
    district: 'Old Docks',
    grid: 'C5',
    x: 47.5,
    y: 47.0,
    approx: false,
    note: 'Discreet tavern and contact point nestled in the Old Docks waterfront below Gloomhaven Square.'
  },
  {
    id: 'coin-district-penthouse',
    name: 'Coin District Penthouse (Gloomhaven)',
    shortName: 'Coin District Penthouse',
    district: 'Coin District',
    grid: 'B7',
    x: 70.5,
    y: 27.0,
    approx: false,
    note: 'Wealthy merchant estate quarter in eastern Gloomhaven above the New Docks.'
  },
  {
    id: 'temple-great-oak',
    name: 'Temple of the Great Oak (Gloomhaven)',
    shortName: 'Temple of the Great Oak',
    district: 'Coin District (Domed Temple)',
    grid: 'B7–C7',
    x: 74.0,
    y: 33.5,
    approx: false,
    note: 'Prominent green-domed sanctuary in eastern Gloomhaven (unlabeled landmark on the printed board).'
  },
  {
    id: 'new-docks',
    name: 'New Docks District (Gloomhaven)',
    shortName: 'New Docks District',
    district: 'New Docks',
    grid: 'D8',
    x: 77.5,
    y: 52.0,
    approx: false,
    note: 'Busy eastern commercial harbor and deep-water piers along Merchant\'s Bay.'
  },
  {
    id: 'eastern-wall-cave',
    name: "Shallow Cave (Below Gloomhaven's Eastern Wall)",
    shortName: 'Eastern Wall Cave',
    district: 'East Barracks / Eastern Wall',
    grid: 'B8–C8',
    x: 87.8,
    y: 37.5,
    approx: false,
    note: 'Hidden hollow tucked beneath the outer eastern wall near the East Barracks.'
  }
];

function getCityLocationScenarios(cityLoc) {
  const target = String(cityLoc.name || '').toLowerCase();
  return CAMPAIGN_SCENARIOS.filter(sc => {
    if (sc.entryType === 'character' || !Array.isArray(sc.locations)) return false;
    return sc.locations.some(loc => String(loc || '').toLowerCase() === target);
  });
}

function matchCityLocationByLabel(label = '', scenarioNumber = null) {
  const norm = String(label || '').trim().toLowerCase();
  if (norm) {
    const exact = GLOOMHAVEN_CITY_LOCATIONS.find(c =>
      c.name.toLowerCase() === norm ||
      c.shortName.toLowerCase() === norm ||
      c.district.toLowerCase() === norm
    );
    if (exact) return exact;
    const partial = GLOOMHAVEN_CITY_LOCATIONS.find(c =>
      c.name.toLowerCase().includes(norm) ||
      norm.includes(c.shortName.toLowerCase()) ||
      norm.includes(c.district.toLowerCase())
    );
    if (partial) return partial;
  }
  if (scenarioNumber !== null && scenarioNumber !== undefined) {
    const num = Number(scenarioNumber);
    const byScenario = GLOOMHAVEN_CITY_LOCATIONS.find(c =>
      getCityLocationScenarios(c).some(sc => Number(sc.number) === num)
    );
    if (byScenario) return byScenario;
  }
  return null;
}

function getScenarioCityLocations(sc) {
  if (!sc || !Array.isArray(sc.locations)) return [];
  const locSet = new Set(sc.locations.map(l => String(l || '').toLowerCase()));
  return GLOOMHAVEN_CITY_LOCATIONS.filter(c => locSet.has(c.name.toLowerCase()));
}

function renderWorldMap() {
  const imgEl = document.getElementById('world-map-img');
  const pinsEl = document.getElementById('world-map-pins');
  const labelsEl = document.getElementById('world-map-labels');
  const journeyEl = document.getElementById('world-map-journey');
  const journeyBtn = document.getElementById('map-journey-btn');
  const districtLabelsBtn = document.getElementById('map-district-labels-btn');
  const detailEl = document.getElementById('world-map-detail');
  const legendForceEl = document.getElementById('map-legend-force');
  const legendJourneyEl = document.getElementById('map-legend-journey');
  const legendApproxEl = document.getElementById('map-legend-approx');

  const isCityMode = state.mapMode === 'city';

  // Update mode toggle buttons
  document.querySelectorAll('.map-mode-btn').forEach(btn => {
    const active = btn.dataset.mapMode === (isCityMode ? 'city' : 'world');
    btn.className = active
      ? 'map-mode-btn px-2.5 py-1 rounded text-xs font-semibold bg-amber-600/25 text-amber-200 border border-amber-500/50 inline-flex items-center gap-1.5 transition-colors'
      : 'map-mode-btn px-2.5 py-1 rounded text-xs font-medium text-stone-400 hover:text-stone-200 border border-transparent inline-flex items-center gap-1.5 transition-colors';
  });

  // Update filter buttons
  document.querySelectorAll('.map-filter-btn').forEach(btn => {
    const active = btn.dataset.mapFilter === state.mapFilter;
    btn.className = active
      ? 'map-filter-btn px-2.5 py-1 rounded text-xs font-medium bg-red-900/45 text-amber-200 border border-amber-500/50'
      : 'map-filter-btn px-2.5 py-1 rounded text-xs font-medium text-stone-400 hover:text-stone-200 border border-transparent';
  });

  // Swap map image source cleanly if mode changed
  if (imgEl) {
    const asset = isCityMode ? WORLD_MAP_ASSETS.city : WORLD_MAP_ASSETS.world;
    if (imgEl.getAttribute('src') !== asset.src) {
      imgEl.setAttribute('src', asset.src);
      imgEl.setAttribute('alt', asset.alt);
    }
  }

  // Show/hide mode-specific controls & legend items
  if (journeyBtn) {
    journeyBtn.classList.toggle('hidden', isCityMode);
    if (!isCityMode) {
      journeyBtn.className = state.showMapJourney
        ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-600/20 text-amber-200 border border-amber-500/40 inline-flex items-center gap-1.5 transition-colors'
        : 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#221317]/90 text-stone-300 hover:text-stone-100 border border-[#3f2027] inline-flex items-center gap-1.5 transition-colors';
    }
  }
  if (districtLabelsBtn) {
    districtLabelsBtn.classList.toggle('hidden', !isCityMode);
    if (isCityMode) {
      districtLabelsBtn.className = state.showCityDistrictLabels
        ? 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-amber-600/20 text-amber-200 border border-amber-500/40 inline-flex items-center gap-1.5 transition-colors'
        : 'px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#221317]/90 text-stone-300 hover:text-stone-100 border border-[#3f2027] inline-flex items-center gap-1.5 transition-colors';
    }
  }
  if (legendForceEl) legendForceEl.classList.toggle('hidden', isCityMode);
  if (legendJourneyEl) legendJourneyEl.classList.toggle('hidden', isCityMode);
  if (legendApproxEl) legendApproxEl.classList.toggle('hidden', !isCityMode);

  if (isCityMode) {
    renderGloomhavenCityMap(pinsEl, labelsEl, journeyEl, detailEl);
    applyMapTransform();
    return;
  }

  // World Map Mode
  if (labelsEl) labelsEl.innerHTML = '';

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
        class="map-pin absolute w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-[1.5px] flex items-center justify-center ${bgCls} ${ringCls}"
        title="Scenario ${escapeHtml(sc.number)} (${escapeHtml(sc.mapCoord)}): ${escapeHtml(sc.title)} — ${comp ? 'Complete' : 'Unlocked'}"
        aria-label="Scenario ${escapeHtml(sc.number)}: ${escapeHtml(sc.title)}"
      ></button>
    `;
  }).join('');

  const selected = mapScenarios.find(sc => sc.number === state.selectedMapScenario) || mapScenarios[0];
  if (!selected) {
    detailEl.innerHTML = '<p class="text-sm text-stone-400">No mapped scenarios match your current filter.</p>';
    applyMapTransform();
    return;
  }
  state.selectedMapScenario = selected.number;

  const comp = isScenarioComplete(selected);
  const isForceLinked = !comp && forceLinkedNums.has(selected.number);
  const questBadge = selected.number >= 0 && selected.number <= 52
    ? '<span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Main Quest</span>'
    : '<span class="bg-sky-950/50 text-sky-300 border-sky-700/50 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Side Quest</span>';

  const linkedCityLocs = getScenarioCityLocations(selected);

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

      ${linkedCityLocs.length ? `
        <div class="p-2.5 rounded-lg bg-[#221317]/80 border border-[#4a2630] space-y-1.5">
          <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-300">Gloomhaven City Ties</div>
          <div class="flex flex-wrap gap-1.5">
            ${linkedCityLocs.map(loc => `
              <button
                type="button"
                data-action="open-city-location"
                data-city-id="${escapeHtml(loc.id)}"
                class="px-2 py-1 rounded-md text-[11px] font-medium bg-amber-950/40 hover:bg-amber-900/50 text-amber-200 border border-amber-600/40 transition-colors"
              >${escapeHtml(loc.shortName)} →</button>
            `).join('')}
          </div>
        </div>
      ` : ''}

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

function renderGloomhavenCityMap(pinsEl, labelsEl, journeyEl, detailEl) {
  if (journeyEl) journeyEl.innerHTML = '';

  if (labelsEl) {
    if (state.showCityDistrictLabels) {
      labelsEl.innerHTML = GLOOMHAVEN_CITY_DISTRICTS.map(d => `
        <span
          class="city-district-label absolute pointer-events-none select-none"
          style="left: ${d.x.toFixed(1)}%; top: ${d.y.toFixed(1)}%;"
        >${escapeHtml(d.name)}</span>
      `).join('');
    } else {
      labelsEl.innerHTML = '';
    }
  }

  const query = String(state.search || '').trim().toLowerCase();

  const cityEntries = GLOOMHAVEN_CITY_LOCATIONS.map(loc => {
    const scenarios = getCityLocationScenarios(loc);
    const completed = scenarios.filter(sc => isScenarioComplete(sc));
    const hasCompleted = completed.length > 0;
    const hasUnlocked = scenarios.some(sc => !isScenarioComplete(sc));
    return { loc, scenarios, completed, hasCompleted, hasUnlocked };
  }).filter(entry => {
    if (entry.scenarios.length === 0) return false;
    if (state.mapFilter === 'complete' && !entry.hasCompleted) return false;
    if (state.mapFilter === 'unlocked' && !entry.hasUnlocked) return false;
    if (query) {
      const hay = `${entry.loc.name} ${entry.loc.shortName} ${entry.loc.district} ${entry.loc.grid} ${entry.loc.note}`.toLowerCase();
      const scMatch = entry.scenarios.some(sc => scenarioMatches(sc, state.search, state.pinnedOnly));
      if (!hay.includes(query) && !scMatch) return false;
    }
    return true;
  });

  pinsEl.innerHTML = cityEntries.map(entry => {
    const { loc, scenarios, hasCompleted } = entry;
    const isSelected = state.selectedCityLocation === loc.id;
    const bgCls = hasCompleted
      ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-white/90'
      : 'bg-amber-500 hover:bg-amber-400 text-stone-950 border-stone-950/90';
    const ringCls = isSelected
      ? 'ring-2 ring-white shadow-lg shadow-black/80 active'
      : (loc.approx ? 'ring-2 ring-sky-400/90 shadow-md shadow-black/70' : 'shadow-md shadow-black/70');

    return `
      <button
        type="button"
        data-action="select-city-pin"
        data-city-id="${escapeHtml(loc.id)}"
        style="left: ${loc.x.toFixed(2)}%; top: ${loc.y.toFixed(2)}%;"
        class="map-pin map-pin-city absolute w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full border-[1.5px] flex items-center justify-center text-[9px] font-bold ${bgCls} ${ringCls}"
        title="${escapeHtml(loc.shortName)} (${escapeHtml(loc.district)}, Grid ${escapeHtml(loc.grid)}) — ${scenarios.length} linked scenario${scenarios.length === 1 ? '' : 's'}${loc.approx ? ' (Approx. canon location)' : ''}"
        aria-label="${escapeHtml(loc.shortName)} in ${escapeHtml(loc.district)}"
      >${scenarios.length > 1 ? escapeHtml(String(scenarios.length)) : ''}</button>
    `;
  }).join('');

  const selectedEntry = cityEntries.find(e => e.loc.id === state.selectedCityLocation) || cityEntries[0];
  if (!selectedEntry) {
    detailEl.innerHTML = '<p class="text-sm text-stone-400">No Gloomhaven City locations match your current filter.</p>';
    return;
  }
  state.selectedCityLocation = selectedEntry.loc.id;

  const { loc, scenarios, hasCompleted } = selectedEntry;

  detailEl.innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-1.5">
          <span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Gloomhaven City</span>
          <span class="badge-slate text-[11px] font-medium px-2 py-0.5 rounded border">Grid ${escapeHtml(loc.grid)}</span>
        </div>
        <span class="${hasCompleted ? 'badge-emerald' : 'badge-amber'} text-[11px] font-semibold px-2 py-0.5 rounded border">
          ${hasCompleted ? 'Visited' : 'Unlocked Lead'}
        </span>
      </div>

      <div>
        <h3 class="text-lg font-bold text-stone-100">${escapeHtml(loc.shortName)}</h3>
        <p class="text-xs text-stone-400 mt-0.5">District: <span class="text-stone-200 font-medium">${escapeHtml(loc.district)}</span></p>
      </div>

      <div class="p-2.5 rounded-lg ${loc.approx ? 'bg-sky-950/30 border border-sky-700/50' : 'bg-[#211216]/75 border border-[#3f2027]'}">
        ${loc.approx ? '<div class="text-[11px] font-semibold uppercase tracking-wider text-sky-300 mb-0.5">Approx. Canon Location</div>' : ''}
        <p class="text-xs text-stone-300 leading-relaxed">${escapeHtml(loc.note)}</p>
      </div>

      <div class="space-y-2">
        <div class="text-xs font-semibold uppercase tracking-wider text-stone-400">Linked Campaign Scenarios (${scenarios.length})</div>
        <div class="space-y-2">
          ${scenarios.map(sc => {
            const comp = isScenarioComplete(sc);
            const hasWorldCoord = Boolean(sc.mapCoord && parseMapCoord(sc.mapCoord));
            return `
              <div class="p-2.5 rounded-lg bg-[#211216]/85 border border-[#3f2027] space-y-1.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-bold text-stone-100">Scenario ${escapeHtml(sc.number)}: ${escapeHtml(sc.title)}</span>
                  <span class="${comp ? 'badge-emerald' : 'badge-amber'} text-[10px] font-semibold px-1.5 py-0.5 rounded border">
                    ${comp ? 'Complete' : 'Unlocked'}
                  </span>
                </div>
                ${sc.summary && sc.summary[0] ? `<p class="text-xs text-stone-300 leading-relaxed">${escapeHtml(sc.summary[0])}</p>` : ''}
                ${hasWorldCoord ? `
                  <div class="pt-0.5">
                    <button
                      type="button"
                      data-action="jump-to-world-scenario"
                      data-number="${escapeHtml(sc.number)}"
                      class="text-[11px] font-medium text-amber-300 hover:text-amber-200 underline underline-offset-2"
                    >View on World Map (Grid ${escapeHtml(sc.mapCoord)}) →</button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="pt-1 border-t border-[#3f2027]/70 flex flex-wrap items-center justify-between gap-2">
        <span class="text-[11px] text-stone-400">${cityEntries.length} mapped city locations</span>
        <button
          type="button"
          data-action="switch-to-world-map"
          class="text-xs font-medium text-amber-300 hover:text-amber-200 transition-colors"
        >← Back to World Map</button>
      </div>
    </div>
  `;
}

function zoomMapAroundClientPoint(viewport, newZoom, clientX, clientY) {
  const rect = viewport.getBoundingClientRect();
  if (!rect.width || !rect.height) {
    state.mapZoom = Math.max(WORLD_MAP_MIN_ZOOM, Math.min(WORLD_MAP_MAX_ZOOM, newZoom));
    applyMapTransform();
    return;
  }
  const prevZoom = state.mapZoom || 1;
  const clampedZoom = Math.max(WORLD_MAP_MIN_ZOOM, Math.min(WORLD_MAP_MAX_ZOOM, newZoom));
  if (Math.abs(clampedZoom - prevZoom) < 0.001) return;

  const localX = clientX - rect.left;
  const localY = clientY - rect.top;
  const contentX = (localX - state.mapPanX) / prevZoom;
  const contentY = (localY - state.mapPanY) / prevZoom;

  state.mapZoom = clampedZoom;
  state.mapPanX = localX - contentX * clampedZoom;
  state.mapPanY = localY - contentY * clampedZoom;
  applyMapTransform();
}

function initWorldMapInteractions() {
  if (window.__worldMapInteractionsBound) return;
  window.__worldMapInteractionsBound = true;

  // Mode toggle: World Map <-> Gloomhaven City
  document.querySelectorAll('.map-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const nextMode = btn.dataset.mapMode === 'city' ? 'city' : 'world';
      if (state.mapMode === nextMode) return;
      state.mapMode = nextMode;
      state.mapZoom = 1;
      state.mapPanX = 0;
      state.mapPanY = 0;
      render();
    });
  });

  // District labels toggle (City mode)
  const districtBtn = document.getElementById('map-district-labels-btn');
  if (districtBtn) {
    districtBtn.addEventListener('click', () => {
      state.showCityDistrictLabels = !state.showCityDistrictLabels;
      render();
    });
  }

  // Zoom toolbar buttons
  document.querySelectorAll('[data-map-zoom]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.mapZoom;
      const viewport = document.getElementById('world-map-viewport');
      if (action === 'reset') {
        state.mapZoom = 1;
        state.mapPanX = 0;
        state.mapPanY = 0;
        applyMapTransform();
        return;
      }
      const nextZoom = action === 'in'
        ? Math.min(WORLD_MAP_MAX_ZOOM, state.mapZoom + 0.35)
        : Math.max(WORLD_MAP_MIN_ZOOM, state.mapZoom - 0.35);
      if (viewport) {
        const rect = viewport.getBoundingClientRect();
        zoomMapAroundClientPoint(viewport, nextZoom, rect.left + rect.width / 2, rect.top + rect.height / 2);
      } else {
        state.mapZoom = nextZoom;
        applyMapTransform();
      }
    });
  });

  // Detail card cross-navigation (World <-> City)
  const detailEl = document.getElementById('world-map-detail');
  if (detailEl) {
    detailEl.addEventListener('click', (e) => {
      const cityBtn = e.target.closest('button[data-action="open-city-location"]');
      if (cityBtn) {
        const loc = GLOOMHAVEN_CITY_LOCATIONS.find(c => c.id === cityBtn.dataset.cityId);
        if (loc) {
          state.mapMode = 'city';
          state.selectedCityLocation = loc.id;
          render();
          requestAnimationFrame(() => focusMapPoint(loc.x, loc.y, 2.0));
        }
        return;
      }
      const worldScBtn = e.target.closest('button[data-action="jump-to-world-scenario"]');
      if (worldScBtn) {
        jumpToWorldMap({ scenarioNumber: Number(worldScBtn.dataset.number), isGloomhavenCity: false });
        return;
      }
      const backBtn = e.target.closest('button[data-action="switch-to-world-map"]');
      if (backBtn) {
        state.mapMode = 'world';
        state.mapZoom = 1;
        state.mapPanX = 0;
        state.mapPanY = 0;
        render();
      }
    });
  }

  // Unified Pointer-Events Touch & Mouse Controller (1-finger pan, 2-finger pinch, double-tap, wheel, tap-vs-drag)
  const mapViewport = document.getElementById('world-map-viewport');
  const pinsEl = document.getElementById('world-map-pins');
  let suppressNextPinClick = false;

  if (pinsEl) {
    pinsEl.addEventListener('click', (e) => {
      if (suppressNextPinClick) {
        suppressNextPinClick = false;
        e.preventDefault();
        return;
      }
      const worldPin = e.target.closest('button[data-action="select-map-pin"]');
      if (worldPin) {
        state.selectedMapScenario = Number(worldPin.dataset.number);
        render();
        return;
      }
      const cityPin = e.target.closest('button[data-action="select-city-pin"]');
      if (cityPin) {
        state.selectedCityLocation = cityPin.dataset.cityId;
        render();
      }
    });
  }

  if (!mapViewport) return;

  const DRAG_THRESHOLD_PX = 8;
  const activePointers = new Map();
  let panState = null;
  let pinchState = null;
  let lastTapTime = 0;
  let lastTapX = 0;
  let lastTapY = 0;

  const getTwoPointers = () => {
    const pts = Array.from(activePointers.values());
    return pts.length >= 2 ? [pts[0], pts[1]] : null;
  };

  const beginPinch = () => {
    const pair = getTwoPointers();
    if (!pair) return;
    const [a, b] = pair;
    const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const midX = (a.x + b.x) / 2;
    const midY = (a.y + b.y) / 2;
    const rect = mapViewport.getBoundingClientRect();
    const localMidX = midX - rect.left;
    const localMidY = midY - rect.top;
    pinchState = {
      startDist: dist,
      startZoom: state.mapZoom || 1,
      contentX: (localMidX - state.mapPanX) / (state.mapZoom || 1),
      contentY: (localMidY - state.mapPanY) / (state.mapZoom || 1)
    };
    panState = null;
    suppressNextPinClick = true;
    mapViewport.classList.remove('cursor-grabbing');
  };

  mapViewport.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, pointerType: e.pointerType });

    try {
      if (mapViewport.setPointerCapture && !e.target.closest('button')) {
        mapViewport.setPointerCapture(e.pointerId);
      }
    } catch (_) {}

    if (activePointers.size === 2) {
      beginPinch();
      return;
    }

    if (activePointers.size === 1) {
      panState = {
        pointerId: e.pointerId,
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.mapPanX,
        origPanY: state.mapPanY,
        moved: false,
        startedOnPin: Boolean(e.target.closest('button'))
      };
      if (state.mapZoom > 1.001 && !panState.startedOnPin) {
        mapViewport.classList.add('cursor-grabbing');
      }
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const prev = activePointers.get(e.pointerId);
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY, pointerType: prev.pointerType });

    if (pinchState && activePointers.size >= 2) {
      const pair = getTwoPointers();
      if (!pair) return;
      const [a, b] = pair;
      const dist = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const midX = (a.x + b.x) / 2;
      const midY = (a.y + b.y) / 2;
      const rect = mapViewport.getBoundingClientRect();
      const localMidX = midX - rect.left;
      const localMidY = midY - rect.top;

      const nextZoom = Math.max(
        WORLD_MAP_MIN_ZOOM,
        Math.min(WORLD_MAP_MAX_ZOOM, pinchState.startZoom * (dist / pinchState.startDist))
      );
      state.mapZoom = nextZoom;
      state.mapPanX = localMidX - pinchState.contentX * nextZoom;
      state.mapPanY = localMidY - pinchState.contentY * nextZoom;
      applyMapTransform();
      return;
    }

    if (panState && panState.pointerId === e.pointerId) {
      const dx = e.clientX - panState.startX;
      const dy = e.clientY - panState.startY;
      if (!panState.moved && Math.hypot(dx, dy) > DRAG_THRESHOLD_PX) {
        panState.moved = true;
        suppressNextPinClick = true;
        if (state.mapZoom > 1.001) mapViewport.classList.add('cursor-grabbing');
      }
      if (panState.moved && state.mapZoom > 1.001) {
        state.mapPanX = panState.origPanX + dx;
        state.mapPanY = panState.origPanY + dy;
        applyMapTransform();
      }
    }
  });

  const endPointer = (e) => {
    if (!activePointers.has(e.pointerId)) return;
    const info = activePointers.get(e.pointerId);
    activePointers.delete(e.pointerId);

    // Double-tap zoom on touch canvas (not on pins)
    if (
      info && info.pointerType === 'touch' &&
      panState && panState.pointerId === e.pointerId &&
      !panState.moved && !panState.startedOnPin && !pinchState &&
      activePointers.size === 0
    ) {
      const now = Date.now();
      const dt = now - lastTapTime;
      const dist = Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY);
      if (dt > 0 && dt < 320 && dist < 36) {
        const targetZoom = state.mapZoom > 1.15 ? 1 : 2.0;
        zoomMapAroundClientPoint(mapViewport, targetZoom, e.clientX, e.clientY);
        lastTapTime = 0;
      } else {
        lastTapTime = now;
        lastTapX = e.clientX;
        lastTapY = e.clientY;
      }
    }

    if (activePointers.size < 2) {
      pinchState = null;
    }

    if (activePointers.size === 1) {
      // Seamlessly hand off remaining finger to 1-finger pan
      const [remId, remPt] = Array.from(activePointers.entries())[0];
      panState = {
        pointerId: remId,
        startX: remPt.x,
        startY: remPt.y,
        origPanX: state.mapPanX,
        origPanY: state.mapPanY,
        moved: true,
        startedOnPin: false
      };
    } else if (activePointers.size === 0) {
      if (panState && panState.moved) {
        setTimeout(() => { suppressNextPinClick = false; }, 50);
      } else {
        suppressNextPinClick = false;
      }
      panState = null;
      mapViewport.classList.remove('cursor-grabbing');
    }
  };

  window.addEventListener('pointerup', endPointer);
  window.addEventListener('pointercancel', endPointer);

  // Desktop cursor-anchored wheel zoom
  mapViewport.addEventListener('wheel', (e) => {
    if (state.activeTab !== 'map') return;
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    zoomMapAroundClientPoint(mapViewport, state.mapZoom + delta, e.clientX, e.clientY);
  }, { passive: false });
}
