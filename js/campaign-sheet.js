/**
 * Ex Cineribus — Dedicated Campaign Sheet Tab (Master & Player Views)
 * Mirrors the official 2025 Gloomhaven 2nd Edition Campaign Sheet in one City Phase hub:
 * - Party Name, Inspiration, First Retirement (§ 68.4), & Notes
 * - Faction Reputations (-10..+20) with exact proportionally aligned 31-tick hash meter starting at 0,
 *   +13 lock threshold, peaks, & milestone sections (+9/+16/+20)
 * - Full 9-Level Prosperity Track (Lv 1–9 with exact GH2e box counts & § 48.2/54.2/16.5/62.3 triggers)
 * - Compact Great Oak Sanctuary (10 rows, 80 donations) & Imbuement (8 rows, 64 checks) trackers
 * - All 7 Additional Reputation Unlocks (incl. C-57 at 13+ rep) live-checked against rep & scenarios
 * - Classes Unlocked & Event Deck Additions (all 12 unlockable classes)
 * - Master-only (EX_CINERIBUS_ROLE === 'gm') +/- and toggle controls synced live with Guilds & Factions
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

  function isGmMode() {
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'player') return false;
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'gm') return true;
    return typeof IS_GM !== 'undefined' ? Boolean(IS_GM) : Boolean(typeof document !== 'undefined' && document.getElementById('gm-tools-btn'));
  }

  const FACTION_TRACK_CONFIG = [
    {
      name: 'The Sect',
      milestones: [
        { rep: 9, section: '78.3' },
        { rep: 16, section: '73.3' },
        { rep: 20, section: '77.2' }
      ]
    },
    {
      name: "The Merchant's Guild",
      milestones: [
        { rep: 9, section: '77.3' },
        { rep: 16, section: '10.2' },
        { rep: 20, section: '20.1' }
      ]
    },
    {
      name: 'The Military',
      milestones: [
        { rep: 9, section: '83.3' },
        { rep: 16, section: '53.1' },
        { rep: 20, section: '31.5' }
      ]
    }
  ];

  // Official 2025 GH2e Campaign Sheet Prosperity Track (Levels 1–9)
  const PROSPERITY_TIERS = [
    { level: 1, boxesBefore: 0, checksToNext: 5, section: null },
    { level: 2, boxesBefore: 4, checksToNext: 7, section: null },
    { level: 3, boxesBefore: 6, checksToNext: 9, section: '48.2' },
    { level: 4, boxesBefore: 8, checksToNext: 10, section: '54.2' },
    { level: 5, boxesBefore: 9, checksToNext: 12, section: '16.5' },
    { level: 6, boxesBefore: 11, checksToNext: 13, section: '62.3' },
    { level: 7, boxesBefore: 12, checksToNext: 14, section: null },
    { level: 8, boxesBefore: 13, checksToNext: 15, section: null },
    { level: 9, boxesBefore: 14, checksToNext: 0, section: null }
  ];

  const IMBUEMENT_SECTIONS = ['133.2', '34.3', '102.2', '50.4', '2.5', '119.3', '135.6', '128.5'];

  const ADDITIONAL_REP_RULES = [
    { key: 'C-57', anyFactionMinRep: 13, scenarios: [], section: 'C-57', text: 'Add C-57 to the city event deck once you have at least 13 reputation with one faction.' },
    { key: '29.1', faction: 'The Sect', minRep: 6, scenarios: [11], section: '29.1', text: 'Read § 29.1 when you have at least 6 Sect reputation and have completed Scenario 11.' },
    { key: '133.5', faction: 'The Sect', minRep: 12, scenarios: [19, 20], section: '133.5', text: 'Read § 133.5 when you have 12 Sect reputation and have completed Scenarios 19 & 20.' },
    { key: '49.1', faction: "The Merchant's Guild", minRep: 6, scenarios: [8], section: '49.1', text: "Read § 49.1 when you have at least 6 Merchant's Guild reputation and have completed Scenario 8." },
    { key: '41.3', faction: "The Merchant's Guild", minRep: 12, scenarios: [21, 22], section: '41.3', text: "Read § 41.3 when you have 12 Merchant's Guild reputation and have completed Scenarios 21 & 22." },
    { key: '46.3', faction: 'The Military', minRep: 6, scenarios: [10], section: '46.3', text: 'Read § 46.3 when you have at least 6 Military reputation and have completed Scenario 10.' },
    { key: '39.3', faction: 'The Military', minRep: 12, scenarios: [17, 18], section: '39.3', text: 'Read § 39.3 when you have 12 Military reputation and have completed Scenarios 17 & 18.' }
  ];

  const UNLOCKABLE_CLASSES = [
    { id: 'Sunkeeper', label: 'Sunkeeper', events: ['R-50', 'R-51'] },
    { id: 'Quartermaster', label: 'Quartermaster', events: ['R-47', 'C-78'] },
    { id: 'Soultether', label: 'Soultether', events: ['R-44', 'R-45'] },
    { id: 'Nightshroud', label: 'Nightshroud', events: ['R-46', 'C-81'] },
    { id: 'Plagueherald', label: 'Plagueherald', events: ['C-76', 'C-77'] },
    { id: 'Berserker', label: 'Berserker', events: ['C-73', 'R-40'] },
    { id: 'Soothsinger', label: 'Soothsinger', events: ['R-49', 'C-80'] },
    { id: 'Doomstalker', label: 'Doomstalker', events: ['C-74', 'C-75'] },
    { id: 'Sawbones', label: 'Sawbones', events: ['R-48', 'C-79'] },
    { id: 'Elementalist', label: 'Elementalist', events: ['R-42', 'R-43'] },
    { id: 'Wildfury', label: 'Wildfury', events: ['R-52', 'R-53'] },
    { id: 'Bladeswarm', label: 'Bladeswarm', events: ['R-54'] }
  ];

  function ensureSheetObject() {
    if (typeof CAMPAIGN_SHEET === 'undefined' || !CAMPAIGN_SHEET || typeof CAMPAIGN_SHEET !== 'object') {
      window.CAMPAIGN_SHEET = {};
    }
    const s = CAMPAIGN_SHEET;
    if (!s.partyName) s.partyName = 'Ex Cineribus';
    if (s.inspiration === undefined) s.inspiration = 0;
    if (!s.reputationAdjustments) s.reputationAdjustments = { 'The Sect': 0, "The Merchant's Guild": 0, 'The Military': 0 };
    if (!s.reputationPeaks) s.reputationPeaks = {};
    if (!s.reputationLocksUnlocked) s.reputationLocksUnlocked = { 'The Sect': false, "The Merchant's Guild": false, 'The Military': false };
    if (!s.reputationMilestonesTriggered) s.reputationMilestonesTriggered = { 'The Sect': [], "The Merchant's Guild": [], 'The Military': [] };
    if (!Array.isArray(s.additionalReputationSections)) {
      s.additionalReputationSections = ADDITIONAL_REP_RULES.map((r) => ({
        faction: r.faction || 'Any',
        section: r.section,
        requirement: r.text,
        checked: false
      }));
    }
    if (!Array.isArray(s.classesUnlocked)) {
      s.classesUnlocked = ['Soultether', 'Plagueherald', 'Sawbones', 'Wildfury'];
    }
    if (!s.prosperity) s.prosperity = { level: 1, checksInCurrentTier: 0, checksNeededForNext: 5, nextLevel: 2, nextSection: '', triggeredSections: [] };
    if (!s.greatOakSanctuary) s.greatOakSanctuary = { donations: 0, goldDonated: 0, prosperityMilestonesClaimed: 0, checksTowardNext: 0, checksPerMilestone: 4 };
    if (!s.imbuement) s.imbuement = { checks: 0, checksTowardNext: 0, checksPerMilestone: 4, nextMilestone: '+1 Prosperity (at 4 checks)', nextSection: '133.2 (at 8 checks)' };
    return s;
  }

  function persistSheetChange() {
    if (typeof state !== 'undefined') {
      state.dirtyCampaign = true;
      if (state.savedCampaignSnapshot) {
        state.savedCampaignSnapshot.campaignSheet = CAMPAIGN_SHEET;
      }
    }
    if (typeof saveUiState === 'function') saveUiState();
    renderCampaignSheet();
    if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
  }

  function computeReputationBreakdown() {
    const scenarioTotals = new Map();
    if (typeof getCompletedScenarios === 'function') {
      getCompletedScenarios().forEach((sc) => {
        (sc.rewards || []).forEach((r) => {
          if (Array.isArray(r.reputationChanges)) {
            r.reputationChanges.forEach((rc) => {
              if (!rc || !rc.faction) return;
              scenarioTotals.set(rc.faction, (scenarioTotals.get(rc.faction) || 0) + Number(rc.delta || 0));
            });
          }
        });
      });
    }
    const sheet = ensureSheetObject();
    const adjMap = sheet.reputationAdjustments || {};
    const peakMap = sheet.reputationPeaks || {};
    const mileMap = sheet.reputationMilestonesTriggered || {};

    const result = {};
    FACTION_TRACK_CONFIG.forEach((cfg) => {
      const scSum = scenarioTotals.get(cfg.name) || 0;
      const adj = Number(adjMap[cfg.name] || 0);
      const total = Math.max(-10, Math.min(20, scSum + adj));
      const peak = peakMap[cfg.name] !== undefined ? Math.max(total, Number(peakMap[cfg.name])) : total;
      const triggered = Array.isArray(mileMap[cfg.name]) ? mileMap[cfg.name] : [];
      result[cfg.name] = { scSum, adj, total, peak, triggered };
    });
    return result;
  }

  function isCompletedScenarioNum(num) {
    if (typeof getCompletedScenarios !== 'function') return false;
    return getCompletedScenarios().some((sc) => sc && sc.entryType !== 'character' && Number(sc.number) === Number(num));
  }

  function renderReputationMeter(total, peak) {
    // Exact linear scale from -10 (0%) to +20 (100%); 0 sits at exact 10/30 = 33.3333%
    const pctOf = (val) => ((val + 10) / 30) * 100;
    const zeroPct = pctOf(0);
    const clamped = Math.max(-10, Math.min(20, Number(total || 0)));
    const valPct = pctOf(clamped);
    const fillLeft = clamped >= 0 ? zeroPct : valPct;
    const fillWidth = Math.abs(valPct - zeroPct);
    const fillBg = clamped > 0
      ? 'linear-gradient(90deg, #b45309 0%, #f59e0b 60%, #fde047 100%)'
      : clamped < 0
        ? 'linear-gradient(270deg, #991b1b 0%, #ef4444 60%, #fda4af 100%)'
        : '#78716c';
    const fillGlow = clamped > 0
      ? '0 0 8px rgba(251, 191, 36, 0.45)'
      : clamped < 0
        ? '0 0 8px rgba(244, 63, 94, 0.45)'
        : 'none';
    const peakClamped = peak !== undefined ? Math.max(-10, Math.min(20, Number(peak))) : clamped;
    const peakPct = pctOf(peakClamped);

    // Every integer hash mark from -10 to +20
    const majorSet = new Set([-10, -5, 0, 5, 9, 13, 16, 20]);
    const ticksHtml = [];
    for (let n = -10; n <= 20; n++) {
      const p = pctOf(n);
      const isZero = n === 0;
      const isMilestone = n === 9 || n === 16 || n === 20;
      const isLock = n === 13;
      const isMajor = majorSet.has(n);
      const h = isZero ? '100%' : (isMajor ? '75%' : '42%');
      const w = isZero ? '2px' : '1px';
      const color = isZero
        ? '#ffffff'
        : isLock
          ? '#f87171'
          : isMilestone
            ? 'rgba(253, 224, 71, 0.85)'
            : isMajor
              ? 'rgba(214, 211, 209, 0.55)'
              : 'rgba(168, 162, 158, 0.28)';
      ticksHtml.push(
        `<div style="position:absolute; bottom:0; left:${p.toFixed(3)}%; width:${w}; height:${h}; background:${color}; pointer-events:none;" title="${n > 0 ? '+' + n : n}"></div>`
      );
    }

    // Proportionally positioned labels aligned directly beneath their exact hash marks
    const labels = [
      { v: -10, txt: '-10', align: '0%' },
      { v: -5, txt: '-5', align: '-50%' },
      { v: 0, txt: '0', align: '-50%', bold: true },
      { v: 5, txt: '+5', align: '-50%' },
      { v: 9, txt: '+9', align: '-50%', gold: true },
      { v: 13, txt: '13', align: '-50%', lock: true },
      { v: 16, txt: '+16', align: '-50%', gold: true },
      { v: 20, txt: '+20', align: '-100%', gold: true }
    ];
    const labelsHtml = labels.map((l) => {
      const p = pctOf(l.v);
      const color = l.bold ? '#f5f5f4' : l.lock ? '#fca5a5' : l.gold ? '#fcd34d' : '#a8a29e';
      const weight = l.bold ? '800' : '600';
      return `<span style="position:absolute; left:${p.toFixed(3)}%; transform:translateX(${l.align}); color:${color}; font-weight:${weight}; font-size:9.5px; line-height:1;">${l.txt}</span>`;
    }).join('');

    return `
      <div style="padding-top:2px;">
        <div style="position:relative; height:16px; border-radius:6px; background:#12090b; border:1px solid #4a252d; overflow:hidden; box-shadow:inset 0 1px 3px rgba(0,0,0,0.8);">
          <!-- Subtle negative zone tint (-10 to 0) -->
          <div style="position:absolute; top:0; bottom:0; left:0; width:${zeroPct.toFixed(3)}%; background:rgba(127, 29, 29, 0.16); pointer-events:none;"></div>
          <!-- Dynamic fill starting strictly from 0 -->
          <div data-rep-meter-fill="1" style="position:absolute; top:0; bottom:0; left:${fillLeft.toFixed(3)}%; width:${fillWidth.toFixed(3)}%; background:${fillBg}; box-shadow:${fillGlow}; transition:left 200ms ease, width 200ms ease;"></div>
          <!-- 31 integer hash marks (-10 to +20) -->
          ${ticksHtml.join('')}
          ${peakClamped > clamped ? `<div style="position:absolute; top:0; bottom:0; left:${peakPct.toFixed(3)}%; width:2px; background:#34d399; z-index:2;" title="Peak +${peakClamped}"></div>` : ''}
          <!-- Current value marker -->
          <div style="position:absolute; top:0; bottom:0; left:${valPct.toFixed(3)}%; width:4px; margin-left:-2px; background:#ffffff; box-shadow:0 0 4px rgba(0,0,0,0.95); z-index:3; transition:left 200ms ease;"></div>
        </div>
        <div style="position:relative; height:14px; margin-top:4px;">
          ${labelsHtml}
        </div>
      </div>
    `;
  }

  function renderBoxes(filled, total, accent) {
    const fillStyle = accent === 'emerald'
      ? 'background:#10b981; border-color:#6ee7b7; color:#0c0a09;'
      : accent === 'purple'
        ? 'background:#a855f7; border-color:#d8b4fe; color:#ffffff;'
        : 'background:#fbbf24; border-color:#fde68a; color:#0c0a09;';
    let html = '<span class="inline-flex flex-wrap items-center gap-1">';
    for (let i = 0; i < total; i++) {
      const on = i < filled;
      html += `<span style="width:15px; height:15px; border-radius:3px; border:1px solid #3f2027; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; ${on ? fillStyle : 'background:#12090b; color:transparent;'}">${on ? '✓' : '·'}</span>`;
    }
    html += '</span>';
    return html;
  }

  function stepBtnHtml(action, delta, extraAttrs, ariaLabel) {
    const label = delta > 0 ? '+' : '−';
    return `<button type="button" data-csheet-action="${action}" data-delta="${delta}" ${extraAttrs || ''} aria-label="${esc(ariaLabel)}" class="w-6 h-6 rounded-md border border-[#3f2027] bg-[#211216] hover:border-amber-400/70 hover:bg-amber-950/50 text-amber-200 text-xs font-bold inline-flex items-center justify-center transition-colors">${label}</button>`;
  }

  function adjustReputation(factionName, delta) {
    const sheet = ensureSheetObject();
    const repData = computeReputationBreakdown();
    const cur = repData[factionName];
    if (!cur) return;
    const nextTotal = Math.max(-10, Math.min(20, cur.total + delta));
    const appliedDelta = nextTotal - cur.total;
    if (appliedDelta === 0) return;

    sheet.reputationAdjustments[factionName] = Number(sheet.reputationAdjustments[factionName] || 0) + appliedDelta;
    const prevPeak = Number(sheet.reputationPeaks[factionName] ?? cur.peak);
    if (nextTotal > prevPeak) sheet.reputationPeaks[factionName] = nextTotal;

    const cfg = FACTION_TRACK_CONFIG.find((c) => c.name === factionName);
    if (cfg) {
      sheet.reputationMilestonesTriggered[factionName] = sheet.reputationMilestonesTriggered[factionName] || [];
      cfg.milestones.forEach((m) => {
        const tag = `${m.rep} (Section ${m.section})`;
        if (nextTotal >= m.rep && !sheet.reputationMilestonesTriggered[factionName].some((t) => String(t).includes(m.section))) {
          sheet.reputationMilestonesTriggered[factionName].push(tag);
        }
      });
    }
    persistSheetChange();
    if (typeof showToast === 'function') showToast(`${factionName} Reputation → ${nextTotal >= 0 ? `+${nextTotal}` : nextTotal}`);
  }

  function adjustInspiration(delta) {
    const sheet = ensureSheetObject();
    sheet.inspiration = Math.max(0, Number(sheet.inspiration || 0) + delta);
    persistSheetChange();
    if (typeof showToast === 'function') showToast(`Inspiration → ${sheet.inspiration}`);
  }

  function adjustProsperity(delta) {
    const sheet = ensureSheetObject();
    const pr = sheet.prosperity;
    let level = Math.max(1, Math.min(9, Number(pr.level || 1)));
    let checks = Number(pr.checksInCurrentTier || 0) + delta;

    while (delta > 0 && level < 9) {
      const tier = PROSPERITY_TIERS.find((t) => t.level === level);
      const needed = tier ? tier.checksToNext : 9;
      if (checks >= needed) {
        checks -= needed;
        level += 1;
        const reached = PROSPERITY_TIERS.find((t) => t.level === level);
        if (reached && reached.section) {
          pr.triggeredSections = Array.isArray(pr.triggeredSections) ? pr.triggeredSections : [];
          const label = `${reached.section} (Prosperity ${level})`;
          if (!pr.triggeredSections.some((s) => String(s).includes(reached.section))) {
            pr.triggeredSections.push(label);
          }
        }
      } else {
        break;
      }
    }
    while (delta < 0 && checks < 0) {
      if (level <= 1) {
        checks = 0;
        break;
      }
      level -= 1;
      const prevTier = PROSPERITY_TIERS.find((t) => t.level === level);
      checks += (prevTier ? prevTier.checksToNext : 5);
    }

    const curTier = PROSPERITY_TIERS.find((t) => t.level === level) || PROSPERITY_TIERS[0];
    const nextTier = PROSPERITY_TIERS.find((t) => t.level === level + 1) || null;
    pr.level = level;
    pr.checksInCurrentTier = level >= 9 ? 0 : Math.max(0, checks);
    pr.checksNeededForNext = curTier.checksToNext;
    pr.nextLevel = nextTier ? nextTier.level : 9;
    pr.nextSection = nextTier && nextTier.section ? nextTier.section : '';

    persistSheetChange();
    if (typeof showToast === 'function') showToast(`Prosperity Lv ${pr.level}${pr.level < 9 ? ` (${pr.checksInCurrentTier}/${pr.checksNeededForNext})` : ' (MAX)'}`);
  }

  function adjustGreatOak(delta) {
    const sheet = ensureSheetObject();
    const oak = sheet.greatOakSanctuary;
    const prevDonations = Number(oak.donations || 0);
    const nextDonations = Math.max(0, Math.min(80, prevDonations + delta));
    if (nextDonations === prevDonations) return;
    oak.donations = nextDonations;
    oak.goldDonated = nextDonations * 10;
    oak.prosperityMilestonesClaimed = Math.floor(nextDonations / 4);
    oak.checksTowardNext = nextDonations % 4;
    oak.checksPerMilestone = 4;

    persistSheetChange();
    const crossedProsp = delta > 0 && nextDonations % 4 === 0;
    if (typeof showToast === 'function') {
      showToast(crossedProsp
        ? `Great Oak: ${nextDonations} donations (${oak.goldDonated}g) — +1 Prosperity milestone reached!`
        : `Great Oak Sanctuary: ${nextDonations} donations (${oak.goldDonated}g)`);
    }
  }

  function adjustImbuement(delta, silent = false) {
    const sheet = ensureSheetObject();
    const imb = sheet.imbuement;
    const prevChecks = Math.max(0, Number(imb.checks || 0));
    const nextChecks = Math.max(0, Math.min(64, prevChecks + Number(delta || 0)));
    const added = nextChecks - prevChecks;
    imb.checks = nextChecks;
    imb.checksPerMilestone = 4;
    imb.checksTowardNext = nextChecks % 4;
    const rowIdx = Math.min(IMBUEMENT_SECTIONS.length - 1, Math.floor(nextChecks / 8));
    const inRow = nextChecks % 8;
    const nextProspAt = rowIdx * 8 + 4;
    const nextSecAt = (rowIdx + 1) * 8;
    imb.nextMilestone = inRow < 4
      ? `+1 Prosperity (at ${nextProspAt} checks)`
      : `§ ${IMBUEMENT_SECTIONS[rowIdx]} (at ${nextSecAt} checks)`;
    imb.nextSection = `${IMBUEMENT_SECTIONS[rowIdx]} (at ${nextSecAt} checks)`;

    let prosperityGained = 0;
    const unlockedSections = [];
    if (added > 0) {
      for (let c = prevChecks + 1; c <= nextChecks; c++) {
        if (c % 8 === 4) {
          prosperityGained += 1;
        } else if (c % 8 === 0) {
          const secIdx = Math.floor(c / 8) - 1;
          if (IMBUEMENT_SECTIONS[secIdx]) unlockedSections.push(IMBUEMENT_SECTIONS[secIdx]);
        }
      }
      if (prosperityGained > 0 && typeof adjustProsperity === 'function') {
        adjustProsperity(prosperityGained);
      }
    }

    persistSheetChange();
    if (!silent && typeof showToast === 'function') {
      const extras = [];
      if (prosperityGained > 0) extras.push(`+${prosperityGained} Prosperity!`);
      if (unlockedSections.length) extras.push(`Read § ${unlockedSections.join(', § ')}!`);
      showToast(`Imbuement: ${nextChecks} checks${extras.length ? ' — ' + extras.join(' · ') : ''}`);
    }
    return { prevChecks, nextChecks, added, prosperityGained, unlockedSections };
  }

  function toggleAdditionalSection(secCode) {
    const sheet = ensureSheetObject();
    let entry = sheet.additionalReputationSections.find((a) => String(a.section) === String(secCode));
    if (!entry) {
      const rule = ADDITIONAL_REP_RULES.find((r) => r.section === secCode);
      entry = { faction: rule ? (rule.faction || 'Any') : 'Any', section: secCode, requirement: rule ? rule.text : '', checked: false };
      sheet.additionalReputationSections.push(entry);
    }
    entry.checked = !entry.checked;
    persistSheetChange();
  }

  function toggleRepLock(factionName) {
    const sheet = ensureSheetObject();
    sheet.reputationLocksUnlocked = sheet.reputationLocksUnlocked || {};
    sheet.reputationLocksUnlocked[factionName] = !sheet.reputationLocksUnlocked[factionName];
    persistSheetChange();
  }

  function toggleUnlockedClass(clsId) {
    const sheet = ensureSheetObject();
    const idx = sheet.classesUnlocked.indexOf(clsId);
    if (idx >= 0) sheet.classesUnlocked.splice(idx, 1);
    else sheet.classesUnlocked.push(clsId);
    persistSheetChange();
  }

  function toggleFirstRetirement() {
    const sheet = ensureSheetObject();
    sheet.firstRetirementTriggered = !sheet.firstRetirementTriggered;
    persistSheetChange();
  }

  function bindCampaignSheetEvents() {
    const container = document.getElementById('campaign-sheet-container');
    if (!container || container.dataset.csheetBound === '1') return;
    container.dataset.csheetBound = '1';

    container.addEventListener('click', (e) => {
      if (!isGmMode()) return;
      const btn = e.target.closest('[data-csheet-action]');
      if (!btn) return;
      const act = btn.dataset.csheetAction;
      const delta = Number(btn.dataset.delta || 0);

      if (act === 'rep-step') {
        adjustReputation(btn.dataset.faction, delta);
      } else if (act === 'inspiration-step') {
        adjustInspiration(delta);
      } else if (act === 'prosperity-step') {
        adjustProsperity(delta);
      } else if (act === 'oak-step') {
        adjustGreatOak(delta);
      } else if (act === 'imbuement-step') {
        adjustImbuement(delta);
      } else if (act === 'toggle-addl-sec') {
        toggleAdditionalSection(btn.dataset.section);
      } else if (act === 'toggle-rep-lock') {
        toggleRepLock(btn.dataset.faction);
      } else if (act === 'toggle-class') {
        toggleUnlockedClass(btn.dataset.classId);
      } else if (act === 'toggle-first-retire') {
        toggleFirstRetirement();
      } else if (act === 'save-notes') {
        const inp = document.getElementById('csheet-notes-input');
        if (inp) {
          const sheet = ensureSheetObject();
          sheet.notes = inp.value.trim();
          persistSheetChange();
          if (typeof showToast === 'function') showToast('Campaign Sheet notes updated');
        }
      }
    });

    container.addEventListener('keydown', (e) => {
      if (!isGmMode()) return;
      if (e.target && e.target.id === 'csheet-notes-input' && e.key === 'Enter') {
        e.preventDefault();
        const sheet = ensureSheetObject();
        sheet.notes = e.target.value.trim();
        persistSheetChange();
        if (typeof showToast === 'function') showToast('Campaign Sheet notes updated');
      }
    });
  }

  function renderCampaignSheet() {
    const container = document.getElementById('campaign-sheet-container');
    if (!container) return;
    bindCampaignSheetEvents();

    const gm = isGmMode();
    const sheet = ensureSheetObject();
    const repData = computeReputationBreakdown();
    const maxAnyRep = Math.max(...Object.values(repData).map((r) => r.total), 0);
    const orgByName = new Map((typeof ORGANIZATIONS !== 'undefined' && Array.isArray(ORGANIZATIONS) ? ORGANIZATIONS : []).map((o) => [o.name, o]));

    const pr = sheet.prosperity;
    const oak = sheet.greatOakSanctuary;
    const imb = sheet.imbuement;

    const oakDonations = Number(oak.donations || 0);
    const oakCompletedRows = Math.floor(oakDonations / 8);
    const oakActiveRowNum = Math.min(10, oakCompletedRows + 1);
    const oakInRow = oakDonations >= 80 ? 8 : (oakDonations % 8);
    const oakFirstHalf = Math.min(4, oakInRow);
    const oakSecondHalf = Math.max(0, oakInRow - 4);
    const oakRowBadges = [];
    for (let i = 1; i <= 10; i++) {
      const done = i <= oakCompletedRows;
      const active = i === oakActiveRowNum && oakDonations < 80;
      oakRowBadges.push(
        `<span class="text-[10px] px-2 py-0.5 rounded border ${done ? 'bg-emerald-950/75 border-emerald-400/55 text-emerald-200 font-bold' : active ? 'bg-[#211216] border-emerald-400/70 text-emerald-200 font-semibold' : 'bg-[#160b0e] border-[#3f2027] text-stone-500'}">R${i}${done ? ' ✓✓' : active ? ` (${oakInRow}/8)` : ''}</span>`
      );
    }

    const imbChecks = Number(imb.checks || 0);
    const imbRowIdx = Math.min(IMBUEMENT_SECTIONS.length - 1, Math.floor(imbChecks / 8));
    const imbInRow = imbChecks >= 64 ? 8 : (imbChecks % 8);
    const imbFirst = Math.min(4, imbInRow);
    const imbSecond = Math.max(0, imbInRow - 4);

    const savedAddl = Array.isArray(sheet.additionalReputationSections) ? sheet.additionalReputationSections : [];
    const addlMap = new Map(savedAddl.map((a) => [String(a.section), Boolean(a.checked)]));

    container.innerHTML = `
      <!-- Header Banner (Party Name + Inspiration + Quick Badges) -->
      <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div class="space-y-1">
          <div class="text-[11px] uppercase tracking-widest text-amber-400/90 font-semibold">Gloomhaven 2nd Edition · Campaign Sheet${gm ? ' (GM Editable)' : ''}</div>
          <h2 class="text-xl sm:text-2xl font-bold text-stone-100">${esc(sheet.partyName || 'Ex Cineribus')}</h2>
        </div>
        <div class="flex flex-wrap items-center gap-2 text-xs">
          <div class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#211216] border border-[#3f2027]">
            <span class="text-stone-400 font-medium">Inspiration:</span>
            ${gm ? stepBtnHtml('inspiration-step', -1, '', 'Decrease Inspiration') : ''}
            <strong class="text-amber-200 min-w-[1.25rem] text-center" data-csheet-inspiration>${esc(sheet.inspiration ?? 0)}</strong>
            ${gm ? stepBtnHtml('inspiration-step', 1, '', 'Increase Inspiration') : ''}
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-amber-950/55 border border-amber-500/50 text-amber-200 font-semibold">Prosperity Lv ${esc(pr.level ?? 1)} / 9</span>
          <span class="px-2.5 py-1 rounded-lg bg-emerald-950/55 border border-emerald-500/45 text-emerald-200 font-semibold">Great Oak: ${esc(oakDonations)} (${esc(oak.goldDonated ?? oakDonations * 10)}g)</span>
        </div>
      </div>

      <!-- 1. Faction Reputation Tracks with Aligned -10..+20 Hash Meter -->
      <div class="space-y-2.5">
        <h3 class="text-xs font-bold uppercase tracking-wider text-amber-400/90 flex items-center gap-2">
          <i data-lucide="shield" class="w-4 h-4"></i>
          <span>Faction Reputation</span>
        </h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${FACTION_TRACK_CONFIG.map((cfg) => {
            const info = repData[cfg.name] || { scSum: 0, adj: 0, total: 0, peak: 0, triggered: [] };
            const org = orgByName.get(cfg.name);
            const repText = info.total > 0 ? `+${info.total}` : String(info.total);
            const lockOpen = Boolean(sheet.reputationLocksUnlocked && sheet.reputationLocksUnlocked[cfg.name]);
            return `
              <div class="card-surface border border-[#3f2027] rounded-xl p-4 space-y-3" data-csheet-faction="${esc(cfg.name)}">
                <div class="flex items-center justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <div class="w-9 h-9 rounded-lg bg-[#211216] border border-[#3f2027] text-amber-300 flex items-center justify-center shrink-0">
                      ${org && org.hasIcon && org.iconSvg ? org.iconSvg : '<i data-lucide="shield" class="w-4 h-4"></i>'}
                    </div>
                    <div class="min-w-0">
                      <div class="text-sm font-bold text-stone-100 truncate">${esc(cfg.name)}</div>
                      <div class="text-[11px] text-stone-400">
                        Scenarios ${info.scSum >= 0 ? `+${info.scSum}` : info.scSum}${info.adj !== 0 ? ` · Events/Sheet ${info.adj >= 0 ? `+${info.adj}` : info.adj}` : ''}
                      </div>
                    </div>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0">
                    ${gm ? stepBtnHtml('rep-step', -1, `data-faction="${esc(cfg.name)}"`, `Decrease ${cfg.name} reputation`) : ''}
                    <span class="min-w-[2.5rem] text-center text-base font-extrabold px-2 py-0.5 rounded-lg border ${info.total > 0 ? 'bg-amber-950/60 border-amber-500/50 text-amber-200' : info.total < 0 ? 'bg-red-950/60 border-red-500/50 text-red-200' : 'bg-stone-900 border-stone-700 text-stone-300'}" data-csheet-rep-val="${esc(cfg.name)}">${esc(repText)}</span>
                    ${gm ? stepBtnHtml('rep-step', 1, `data-faction="${esc(cfg.name)}"`, `Increase ${cfg.name} reputation`) : ''}
                  </div>
                </div>

                ${renderReputationMeter(info.total, info.peak)}

                <!-- Reputation Section Milestones & +13 Lock -->
                <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#3f2027]/70">
                  ${info.peak > info.total ? `<span class="text-[10px] px-2 py-0.5 rounded border border-amber-500/40 bg-amber-950/35 text-amber-200 font-semibold">Peak +${esc(info.peak)}</span>` : ''}
                  ${cfg.milestones.map((m) => {
                    const hit = info.triggered.some((t) => String(t).includes(m.section)) || info.peak >= m.rep;
                    return `<span class="text-[10px] px-2 py-0.5 rounded border ${hit ? 'bg-emerald-950/65 border-emerald-400/55 text-emerald-200 font-bold' : 'bg-[#160b0e] border-[#3f2027] text-stone-400'}">+${m.rep} → § ${m.section}${hit ? ' ✓' : ''}</span>`;
                  }).join('')}
                  ${gm
                    ? `<button type="button" data-csheet-action="toggle-rep-lock" data-faction="${esc(cfg.name)}" class="text-[10px] px-2 py-0.5 rounded border transition-colors ${lockOpen ? 'bg-emerald-950/65 border-emerald-400/55 text-emerald-200 font-bold' : 'bg-[#160b0e] border-[#3f2027] hover:border-amber-400/50 text-stone-400'}" title="Toggle 13+ Reputation Lock">13+ ${lockOpen ? 'Unlocked ✓' : 'Locked 🔒'}</button>`
                    : `<span class="text-[10px] px-2 py-0.5 rounded border ${lockOpen ? 'bg-emerald-950/65 border-emerald-400/55 text-emerald-200 font-bold' : 'bg-[#160b0e] border-[#3f2027] text-stone-400'}">13+ ${lockOpen ? 'Unlocked ✓' : 'Locked 🔒'}</span>`
                  }
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 2. Full 9-Level Prosperity Track (Levels 1–9) -->
      <div class="card-surface border border-amber-500/35 rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <i data-lucide="crown" class="w-4 h-4 text-amber-300"></i>
            <h3 class="text-xs font-bold uppercase tracking-wider text-amber-300">Prosperity Track (Levels 1–9)</h3>
          </div>
          <div class="flex flex-wrap items-center gap-2 text-xs">
            <span class="px-2.5 py-0.5 rounded-lg bg-amber-950/75 border border-amber-400/60 text-amber-200 font-bold" data-csheet-prosperity-level>Level ${esc(pr.level ?? 1)} / 9</span>
            <span class="text-stone-300 font-medium">${Number(pr.level || 1) >= 9 ? 'Max Prosperity Reached' : `${esc(pr.checksInCurrentTier ?? 0)} / ${esc(pr.checksNeededForNext ?? 9)} checks toward Level ${esc(pr.nextLevel ?? 4)}${pr.nextSection ? ` (§ ${esc(pr.nextSection)})` : ''}`}</span>
            ${gm ? `<div class="inline-flex items-center gap-1 ml-1">${stepBtnHtml('prosperity-step', -1, '', 'Remove Prosperity check')}${stepBtnHtml('prosperity-step', 1, '', 'Add Prosperity check')}</div>` : ''}
          </div>
        </div>
        <!-- Active Tier Progress Bar -->
        ${(() => {
          const curLvl = Number(pr.level || 1);
          const nextTier = PROSPERITY_TIERS.find((t) => t.level === curLvl + 1);
          if (!nextTier) return '';
          const leadFilled = Math.min(nextTier.boxesBefore, Number(pr.checksInCurrentTier || 0));
          return `
            <div class="flex flex-wrap items-center gap-2 py-2 px-3 rounded-lg bg-[#160b0e]/85 border border-amber-500/35 text-[11px]">
              <span class="text-amber-300 font-bold shrink-0">Lv ${curLvl} → Lv ${nextTier.level}:</span>
              ${renderBoxes(leadFilled, nextTier.boxesBefore, 'amber')}
              <span class="px-2 py-0.5 rounded border border-amber-400/60 bg-amber-950/50 text-amber-200 text-[10px] font-bold">Lv ${nextTier.level}${nextTier.section ? ` (§ ${nextTier.section})` : ''}</span>
            </div>
          `;
        })()}
        <!-- All 9 Prosperity Levels Overview -->
        <div class="flex flex-wrap items-center gap-1.5">
          ${PROSPERITY_TIERS.map((tier) => {
            const curLvl = Number(pr.level || 1);
            const unlocked = tier.level <= curLvl;
            const isNext = tier.level === curLvl + 1;
            return `
              <span class="inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-bold ${unlocked ? 'bg-amber-950/55 border-amber-400/60 text-amber-200' : isNext ? 'bg-[#211216] border-amber-400/70 text-amber-100' : 'bg-[#140a0d] border-[#3f2027] text-stone-500'}">
                <span>Lv ${tier.level}${unlocked ? ' ✓' : ''}</span>
                ${tier.section ? `<span class="text-[10px] font-semibold ${unlocked ? 'text-emerald-300' : 'text-stone-400'}">§ ${tier.section}</span>` : ''}
              </span>
            `;
          }).join('')}
        </div>
      </div>

      <!-- 3. Great Oak Sanctuary (Compact) & Imbuement -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <!-- Great Oak Sanctuary -->
        <div class="card-surface border border-emerald-500/35 rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <i data-lucide="tree-deciduous" class="w-4 h-4 text-emerald-300"></i>
              <h3 class="text-xs font-bold uppercase tracking-wider text-emerald-300">Great Oak Sanctuary</h3>
            </div>
            <div class="flex items-center gap-1.5">
              ${gm ? stepBtnHtml('oak-step', -1, '', 'Remove Great Oak donation') : ''}
              <span class="px-2.5 py-0.5 rounded-lg bg-emerald-950/75 border border-emerald-400/55 text-emerald-200 text-xs font-bold" data-csheet-oak-count>${esc(oakDonations)} Donations (${esc(oak.goldDonated ?? oakDonations * 10)}g)</span>
              ${gm ? stepBtnHtml('oak-step', 1, '', 'Add Great Oak donation') : ''}
            </div>
          </div>
          <p class="text-xs text-stone-300">
            <strong class="text-emerald-200">${esc(oak.prosperityMilestonesClaimed ?? 0)}</strong> Prosperity milestones claimed · <strong class="text-stone-100">${esc(oak.checksTowardNext ?? 0)} / ${esc(oak.checksPerMilestone ?? 4)}</strong> checks toward next +1 Prosperity.
          </p>
          <div class="flex flex-wrap items-center gap-2 py-2 px-3 rounded-lg bg-[#160b0e]/80 border border-[#3f2027]/70 text-[11px]">
            <span class="text-stone-400 font-semibold w-10 shrink-0">Row ${oakActiveRowNum}</span>
            ${renderBoxes(oakFirstHalf, 4, 'emerald')}
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${oakFirstHalf >= 4 ? 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200' : 'bg-black/40 border-[#3f2027] text-stone-500'}">+1 Prosp${oakFirstHalf >= 4 ? ' ✓' : ''}</span>
            ${renderBoxes(oakSecondHalf, 4, 'emerald')}
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${oakSecondHalf >= 4 ? 'bg-emerald-950/80 border-emerald-400/60 text-emerald-200' : 'bg-black/40 border-[#3f2027] text-stone-500'}">+1 Prosp${oakSecondHalf >= 4 ? ' ✓' : ''}</span>
          </div>
          <div class="pt-1 space-y-1.5">
            <div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Sanctuary Rows (10 Rows · 2 Prosperity Each)</div>
            <div class="flex flex-wrap gap-1.5">
              ${oakRowBadges.join('')}
            </div>
          </div>
        </div>

        <!-- Imbuement -->
        <div class="card-surface border border-purple-500/35 rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <i data-lucide="sparkles" class="w-4 h-4 text-purple-300"></i>
              <h3 class="text-xs font-bold uppercase tracking-wider text-purple-300">Imbuement</h3>
            </div>
            <div class="flex items-center gap-1.5">
              ${gm ? stepBtnHtml('imbuement-step', -1, '', 'Remove Imbuement check') : ''}
              <span class="px-2.5 py-0.5 rounded-lg bg-purple-950/75 border border-purple-400/55 text-purple-200 text-xs font-bold" data-csheet-imb-count>${esc(imbChecks)} Checks</span>
              ${gm ? stepBtnHtml('imbuement-step', 1, '', 'Add Imbuement check') : ''}
            </div>
          </div>
          <p class="text-xs text-stone-300">
            <strong class="text-purple-200">${esc(imb.checksTowardNext ?? (imbChecks % 4))} / ${esc(imb.checksPerMilestone ?? 4)}</strong> checks toward <strong class="text-stone-100">${esc(imb.nextMilestone || '+1 Prosperity')}</strong> · Next section: <strong class="text-stone-100">§ ${esc(imb.nextSection || '133.2')}</strong>.
          </p>
          <div class="flex flex-wrap items-center gap-2 py-2 px-3 rounded-lg bg-[#160b0e]/80 border border-[#3f2027]/70 text-[11px]">
            <span class="text-stone-400 font-semibold w-10 shrink-0">Row ${imbRowIdx + 1}</span>
            ${renderBoxes(imbFirst, 4, 'purple')}
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${imbFirst >= 4 ? 'bg-purple-950/80 border-purple-400/60 text-purple-200' : 'bg-black/40 border-[#3f2027] text-stone-500'}">+1 Prosp${imbFirst >= 4 ? ' ✓' : ''}</span>
            ${renderBoxes(imbSecond, 4, 'purple')}
            <span class="px-1.5 py-0.5 rounded border text-[10px] font-bold ${imbSecond >= 4 ? 'bg-purple-950/80 border-purple-400/60 text-purple-200' : 'bg-black/40 border-[#3f2027] text-stone-500'}">§ ${IMBUEMENT_SECTIONS[imbRowIdx]}${imbSecond >= 4 ? ' ✓' : ''}</span>
          </div>
          <div class="pt-1 space-y-1.5">
            <div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Section Milestones (Rows 1–8)</div>
            <div class="flex flex-wrap gap-1.5">
              ${IMBUEMENT_SECTIONS.map((sec, idx) => {
                const done = imbChecks >= (idx + 1) * 8;
                return `<span class="text-[10px] px-2 py-0.5 rounded border ${done ? 'bg-purple-950/70 border-purple-400/55 text-purple-200 font-bold' : 'bg-[#160b0e] border-[#3f2027] text-stone-400'}">R${idx + 1} → § ${sec}${done ? ' ✓' : ''}</span>`;
              }).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- 4. Additional Reputation Unlocks (All 7) & Notes -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="lg:col-span-2 card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="book-open" class="w-4 h-4 text-sky-300"></i>
            <h3 class="text-xs font-bold uppercase tracking-wider text-sky-300">Additional Reputation Unlocks</h3>
          </div>
          <div class="space-y-2">
            ${ADDITIONAL_REP_RULES.map((rule) => {
              const checked = Boolean(addlMap.get(rule.section));
              const isAny = Boolean(rule.anyFactionMinRep);
              const curRep = isAny ? maxAnyRep : ((repData[rule.faction] && repData[rule.faction].total) || 0);
              const minReq = isAny ? rule.anyFactionMinRep : rule.minRep;
              const repMet = curRep >= minReq;
              const scMet = rule.scenarios.every(isCompletedScenarioNum);
              const ready = !checked && repMet && scMet;
              const boxTag = gm
                ? `<button type="button" data-csheet-action="toggle-addl-sec" data-section="${esc(rule.section)}" aria-label="Toggle ${esc(rule.section)}" style="width:16px; height:16px; margin-top:2px; border-radius:4px; border:1px solid ${checked ? '#6ee7b7' : '#3f2027'}; background:${checked ? '#10b981' : '#12090b'}; color:${checked ? '#0c0a09' : 'transparent'}; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${checked ? '✓' : '·'}</button>`
                : `<span style="width:16px; height:16px; margin-top:2px; border-radius:4px; border:1px solid ${checked ? '#6ee7b7' : '#3f2027'}; background:${checked ? '#10b981' : '#12090b'}; color:${checked ? '#0c0a09' : 'transparent'}; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${checked ? '✓' : '·'}</span>`;
              return `
                <div class="flex items-start justify-between gap-3 p-2.5 rounded-lg border ${checked ? 'bg-emerald-950/25 border-emerald-500/40' : ready ? 'bg-amber-950/35 border-amber-400/60' : 'bg-[#160b0e]/80 border-[#3f2027]/70'}">
                  <div class="flex items-start gap-2.5 text-xs">
                    ${boxTag}
                    <div>
                      <div class="text-stone-200 leading-snug">${esc(rule.text)}</div>
                      <div class="flex flex-wrap items-center gap-1.5 mt-1 text-[10px]">
                        <span class="px-1.5 py-0.5 rounded border ${repMet ? 'bg-emerald-950/60 border-emerald-500/45 text-emerald-200' : 'bg-black/40 border-[#3f2027] text-stone-400'}">${isAny ? 'Highest Rep' : 'Rep'} ${curRep >= 0 ? `+${curRep}` : curRep} / +${minReq}${repMet ? ' ✓' : ''}</span>
                        ${rule.scenarios.map((sn) => {
                          const done = isCompletedScenarioNum(sn);
                          return `<span class="px-1.5 py-0.5 rounded border ${done ? 'bg-emerald-950/60 border-emerald-500/45 text-emerald-200' : 'bg-black/40 border-[#3f2027] text-stone-400'}">Scenario ${sn}${done ? ' ✓' : ''}</span>`;
                        }).join('')}
                      </div>
                    </div>
                  </div>
                  ${ready ? '<span class="px-2 py-0.5 rounded bg-amber-400 text-stone-950 text-[10px] font-extrabold uppercase shrink-0">Ready!</span>' : ''}
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex items-center gap-2">
            <i data-lucide="sticky-note" class="w-4 h-4 text-amber-300"></i>
            <h3 class="text-xs font-bold uppercase tracking-wider text-amber-300">Campaign Notes &amp; Milestones</h3>
          </div>
          <div class="p-3 rounded-lg bg-[#160b0e] border border-[#3f2027] space-y-2">
            <div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Sheet Notes</div>
            ${gm ? `
              <div class="flex items-center gap-1.5">
                <input id="csheet-notes-input" type="text" value="${esc(sheet.notes || '')}" placeholder="e.g. 15 gold" class="flex-1 min-w-0 px-2.5 py-1.5 rounded-lg bg-[#211216] border border-[#3f2027] text-amber-100 text-xs focus:outline-none focus:border-amber-500/60" />
                <button type="button" data-csheet-action="save-notes" class="px-2.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-bold shrink-0">Save</button>
              </div>
            ` : `<div class="text-sm font-medium text-amber-100">${esc(sheet.notes || 'None recorded')}</div>`}
          </div>
          <div class="p-3 rounded-lg bg-[#160b0e] border border-[#3f2027] space-y-1.5 text-xs">
            <div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Retirement Milestone</div>
            <div class="flex items-center gap-2 text-stone-200">
              ${gm
                ? `<button type="button" data-csheet-action="toggle-first-retire" aria-label="Toggle first retirement milestone" style="width:16px; height:16px; border-radius:4px; border:1px solid ${sheet.firstRetirementTriggered ? '#6ee7b7' : '#3f2027'}; background:${sheet.firstRetirementTriggered ? '#10b981' : '#12090b'}; color:${sheet.firstRetirementTriggered ? '#0c0a09' : 'transparent'}; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${sheet.firstRetirementTriggered ? '✓' : '·'}</button>`
                : `<span style="width:16px; height:16px; border-radius:4px; border:1px solid ${sheet.firstRetirementTriggered ? '#6ee7b7' : '#3f2027'}; background:${sheet.firstRetirementTriggered ? '#10b981' : '#12090b'}; color:${sheet.firstRetirementTriggered ? '#0c0a09' : 'transparent'}; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${sheet.firstRetirementTriggered ? '✓' : '·'}</span>`}
              <span>When the first character retires, read § ${esc(sheet.firstRetirementSection || '68.4')}</span>
            </div>
          </div>
          <p class="text-[11px] text-stone-400 leading-relaxed">
            Changes sync live with <strong>Guilds and Factions</strong> (including <strong>Temple of the Great Oak</strong>) and <strong>Complete Scenario</strong>.
          </p>
        </div>
      </div>

      <!-- 5. Classes Unlocked & Event Deck Additions (All 12 Unlockable Classes) -->
      <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <i data-lucide="users" class="w-4 h-4 text-amber-300"></i>
            <h3 class="text-xs font-bold uppercase tracking-wider text-amber-300">Classes Unlocked &amp; Event Deck Additions</h3>
          </div>
          <span class="text-[11px] text-stone-400">${esc((sheet.classesUnlocked || []).length)} / 12 unlocked · Add listed Road (R) / City (C) events when unlocked</span>
        </div>
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-2">
          ${UNLOCKABLE_CLASSES.map((cls) => {
            const unlocked = (sheet.classesUnlocked || []).includes(cls.id);
            const iconSrc = `./assets/class-icons/${encodeURIComponent(cls.id)}.png`;
            const iconFilter = unlocked
              ? 'invert(84%) sepia(42%) saturate(650%) hue-rotate(355deg) brightness(102%) contrast(98%)'
              : 'invert(68%) opacity(0.55)';
            const eventsLabel = cls.events.join(' / ');
            const inner = `
              <div class="flex items-center justify-between gap-1 w-full">
                <span style="width:15px; height:15px; border-radius:3px; border:1px solid ${unlocked ? '#6ee7b7' : '#3f2027'}; background:${unlocked ? '#10b981' : '#12090b'}; color:${unlocked ? '#0c0a09' : 'transparent'}; font-size:10px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">${unlocked ? '✓' : '·'}</span>
                <img src="${iconSrc}" alt="Class symbol" data-csheet-class-icon="1" style="width:28px; height:28px; object-fit:contain; filter:${iconFilter};" />
              </div>
              <div style="width:100%; height:1px; background:${unlocked ? 'rgba(245,158,11,0.3)' : 'rgba(63,32,39,0.85)'}; margin:4px 0 3px;"></div>
              <div class="text-[10px] leading-tight text-center ${unlocked ? 'text-emerald-300/95 font-semibold' : 'text-stone-400 font-medium'}">${cls.events.map((ev) => `<div>${esc(ev)}</div>`).join('')}</div>
            `;
            return gm
              ? `<button type="button" data-csheet-action="toggle-class" data-class-id="${esc(cls.id)}" aria-label="Toggle class unlock (${esc(eventsLabel)})" class="flex flex-col items-center justify-between p-2 rounded-lg border transition-colors ${unlocked ? 'bg-amber-950/35 border-amber-500/50' : 'bg-[#160b0e]/80 border-[#3f2027] hover:border-amber-500/40'}">${inner}</button>`
              : `<div class="flex flex-col items-center justify-between p-2 rounded-lg border ${unlocked ? 'bg-amber-950/35 border-amber-500/50' : 'bg-[#160b0e]/80 border-[#3f2027]'}">${inner}</div>`;
          }).join('')}
        </div>
      </div>
    `;
  }

  window.renderCampaignSheet = renderCampaignSheet;
  window.renderReputationMeter = renderReputationMeter;
  window.CampaignSheetApi = { adjustReputation, adjustProsperity, adjustImbuement };
})();
