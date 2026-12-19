/* Ex Cineribus — Gloomhaven 2nd Edition Puzzle Book Open-Book Spread Viewer (v86)
 * Lazy-loaded via js/lazy-loader.js ('puzzlebook' pack) inside Reference -> Puzzle Book.
 * - Renders physical facing pages side-by-side as an open book (Cover, 2-3, 4-5, ..., 14-15, Back Cover).
 * - Strictly spoiler-gated for Player View (player.html) based on campaign progress (default: Pages 4-5).
 * - Spoiler-free for GM View (index.html) as well: zero puzzle solution codes, examples, or target
 *   section numbers are displayed on unsolved spreads. The 3-digit Solution Code checker strictly
 *   validates against the active spread's verified code(s), displaying a popup notification on both
 *   incorrect guesses and correct solves (with a direct link to the unlocked Section Book entry).
 */
(function () {
  const STORAGE_KEY = 'ex_cineribus_puzzlebook_state_v2';
  const DEFAULT_SOLVED_SPREADS = ['p2-3']; // Party has solved Pages 2-3 and is actively on Pages 4-5
  const DEFAULT_SOLVED_CODES = ['512'];
  const DEFAULT_CAMPAIGN_UNLOCKED_PAGE = 5;

  const CEPHALOFAIR_HINT_URL = 'https://cephalofairgames.github.io/Gloomhaven-2e-Puzzle-Book-Hint-Guide/';
  const CEPHALOFAIR_HUB_URL = 'https://cephalofair.com/pages/gloomhaven';

  // Internal spread progression & verified code -> section mapping (NEVER displayed before solved).
  const SPREADS = [
    {
      id: 'cover',
      label: 'Cover',
      shortLabel: 'Cover',
      minUnlockPage: 1,
      nextUnlockPage: 3,
      solvable: false,
      single: true,
      solveSections: [],
      pages: [{ num: 1, label: 'Front Cover', src: './assets/puzzlebook/cover.webp' }]
    },
    {
      id: 'p2-3',
      label: 'Pages 2–3',
      shortLabel: '2–3',
      minUnlockPage: 3,
      nextUnlockPage: 5,
      solvable: true,
      single: false,
      solveSections: [
        { code: '512', section: '51.2', label: 'Page 3 Solve', unlocksScenarios: [] }
      ],
      pages: [
        { num: 2, label: 'Page 2', src: './assets/puzzlebook/page-02.webp' },
        { num: 3, label: 'Page 3', src: './assets/puzzlebook/page-03.webp' }
      ]
    },
    {
      id: 'p4-5',
      label: 'Pages 4–5',
      shortLabel: '4–5',
      minUnlockPage: 5,
      nextUnlockPage: 7,
      solvable: true,
      single: false,
      solveSections: [
        { code: '253', section: '25.3', label: 'Page 5 Solve', unlocksScenarios: [75] }
      ],
      pages: [
        { num: 4, label: 'Page 4', src: './assets/puzzlebook/page-04.webp' },
        { num: 5, label: 'Page 5', src: './assets/puzzlebook/page-05.webp' }
      ]
    },
    {
      id: 'p6-7',
      label: 'Pages 6–7',
      shortLabel: '6–7',
      minUnlockPage: 7,
      nextUnlockPage: 11, // Solving Page 7 opens Pages 8, 9, 10, and 11 simultaneously
      solvable: true,
      single: false,
      solveSections: [
        { code: '156', section: '15.6', label: 'Page 7 Solve', unlocksScenarios: [76] }
      ],
      pages: [
        { num: 6, label: 'Page 6', src: './assets/puzzlebook/page-06.webp' },
        { num: 7, label: 'Page 7', src: './assets/puzzlebook/page-07.webp' }
      ]
    },
    {
      id: 'p8-9',
      label: 'Pages 8–9',
      shortLabel: '8–9',
      minUnlockPage: 9,
      nextUnlockPage: 11,
      solvable: true,
      single: false,
      solveSections: [
        { code: '624', section: '62.4', label: 'Page 8 (1)', unlocksScenarios: [] },
        { code: '795', section: '79.5', label: 'Page 8 (2)', unlocksScenarios: [] },
        { code: '312', section: '31.2', label: 'Page 9 (1)', unlocksScenarios: [] },
        { code: '385', section: '38.5', label: 'Page 9 (2)', unlocksScenarios: [] }
      ],
      pages: [
        { num: 8, label: 'Page 8', src: './assets/puzzlebook/page-08.webp' },
        { num: 9, label: 'Page 9', src: './assets/puzzlebook/page-09.webp' }
      ]
    },
    {
      id: 'p10-11',
      label: 'Pages 10–11',
      shortLabel: '10–11',
      minUnlockPage: 11,
      nextUnlockPage: 13,
      solvable: true,
      single: false,
      solveSections: [
        { code: '561', section: '56.1', label: 'Page 10 Solve', unlocksScenarios: [] },
        { code: '265', section: '26.5', label: 'Page 11 Solve', unlocksScenarios: [] },
        { code: '971', section: '97.1', label: '6th Device Achievement', unlocksScenarios: [] }
      ],
      pages: [
        { num: 10, label: 'Page 10', src: './assets/puzzlebook/page-10.webp' },
        { num: 11, label: 'Page 11', src: './assets/puzzlebook/page-11.webp' }
      ]
    },
    {
      id: 'p12-13',
      label: 'Pages 12–13',
      shortLabel: '12–13',
      minUnlockPage: 13,
      nextUnlockPage: 15,
      solvable: true,
      single: false,
      solveSections: [
        { code: '941', section: '94.1', label: 'Page 13 Solve', unlocksScenarios: [77] }
      ],
      pages: [
        { num: 12, label: 'Page 12', src: './assets/puzzlebook/page-12.webp' },
        { num: 13, label: 'Page 13', src: './assets/puzzlebook/page-13.webp' }
      ]
    },
    {
      id: 'p14-15',
      label: 'Pages 14–15',
      shortLabel: '14–15',
      minUnlockPage: 15,
      nextUnlockPage: 16,
      solvable: true,
      single: false,
      solveSections: [
        { code: '872', section: '87.2', label: 'Page 15 Solve', unlocksScenarios: [78] },
        { code: '853', section: '85.3', label: 'Follow-Up Section', unlocksScenarios: [78] }
      ],
      pages: [
        { num: 14, label: 'Page 14', src: './assets/puzzlebook/page-14.webp' },
        { num: 15, label: 'Page 15', src: './assets/puzzlebook/page-15.webp' }
      ]
    },
    {
      id: 'back',
      label: 'Back Cover',
      shortLabel: 'Back',
      minUnlockPage: 16,
      nextUnlockPage: 16,
      solvable: false,
      single: true,
      solveSections: [],
      pages: [{ num: 16, label: 'Back Cover', src: './assets/puzzlebook/back-cover.webp' }]
    }
  ];

  const SOLVABLE_IDS = new Set(SPREADS.filter((s) => s.solvable).map((s) => s.id));
  const ALL_VALID_CODES = new Set(
    SPREADS.flatMap((s) => (s.solveSections || []).map((e) => e.code))
  );

  const pbState = {
    spreadIndex: null,
    gmShowLocked: false,
    zoomedSpreadIndex: null,
    codeModal: null // { ok: boolean, title: string, message: string, sectionCode?: string, unlockedScenarios?: number[], nextSpreadLabel?: string }
  };

  let keyListenerBound = false;

  function esc(s) {
    if (typeof window.escapeHtml === 'function') return window.escapeHtml(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function resolveAssetSrc(src) {
    if (window.__PUZZLEBOOK_DATA_URIS__ && window.__PUZZLEBOOK_DATA_URIS__[src]) {
      return window.__PUZZLEBOOK_DATA_URIS__[src];
    }
    return src;
  }

  function getCampaignSheetRef() {
    if (typeof CAMPAIGN_SHEET !== 'undefined' && CAMPAIGN_SHEET && typeof CAMPAIGN_SHEET === 'object') {
      return CAMPAIGN_SHEET;
    }
    if (window.CAMPAIGN_SHEET && typeof window.CAMPAIGN_SHEET === 'object') {
      return window.CAMPAIGN_SHEET;
    }
    return null;
  }

  function computeMinUnlockedFromSolved(solvedList) {
    let unlocked = 3; // Pages 2-3 always unlocked once Puzzle Book is obtained
    const solvedSet = new Set(solvedList);
    SPREADS.forEach((sp) => {
      if (sp.solvable && solvedSet.has(sp.id)) {
        unlocked = Math.max(unlocked, sp.nextUnlockPage);
      }
    });
    return unlocked;
  }

  function normalizeProgressObj(raw) {
    const solved = Array.isArray(raw.solvedSpreads)
      ? raw.solvedSpreads.filter((id) => SOLVABLE_IDS.has(id))
      : DEFAULT_SOLVED_SPREADS.slice();
    const solvedCodes = Array.isArray(raw.solvedCodes)
      ? raw.solvedCodes.filter((c) => ALL_VALID_CODES.has(String(c)))
      : DEFAULT_SOLVED_CODES.slice();
    const minFromSolved = computeMinUnlockedFromSolved(solved);
    const rawUnlocked = Number(raw.unlockedPage);
    const unlockedPage = Number.isFinite(rawUnlocked)
      ? Math.max(minFromSolved, Math.min(16, rawUnlocked))
      : Math.max(minFromSolved, DEFAULT_CAMPAIGN_UNLOCKED_PAGE);
    return { solvedSpreads: solved, solvedCodes, unlockedPage };
  }

  function getPuzzleBookProgress() {
    const sheet = getCampaignSheetRef();

    if (sheet && sheet.puzzleBook && typeof sheet.puzzleBook === 'object') {
      return normalizeProgressObj(sheet.puzzleBook);
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return normalizeProgressObj(parsed);
        }
      }
    } catch (e) {}

    return {
      solvedSpreads: DEFAULT_SOLVED_SPREADS.slice(),
      solvedCodes: DEFAULT_SOLVED_CODES.slice(),
      unlockedPage: DEFAULT_CAMPAIGN_UNLOCKED_PAGE
    };
  }

  function persistPuzzleBookProgress(nextProgress) {
    const cleanSolved = Array.from(new Set((nextProgress.solvedSpreads || []).filter((id) => SOLVABLE_IDS.has(id))));
    const cleanCodes = Array.from(new Set((nextProgress.solvedCodes || []).filter((c) => ALL_VALID_CODES.has(String(c)))));
    const minFromSolved = computeMinUnlockedFromSolved(cleanSolved);
    const unlockedPage = Math.max(minFromSolved, Math.min(16, Number(nextProgress.unlockedPage) || minFromSolved));
    const payload = { solvedSpreads: cleanSolved, solvedCodes: cleanCodes, unlockedPage };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}

    const sheet = getCampaignSheetRef();
    if (sheet) {
      sheet.puzzleBook = payload;
    }
    if (typeof state !== 'undefined' && state) {
      state.dirtyCampaign = true;
      if (state.savedCampaignSnapshot && sheet) {
        state.savedCampaignSnapshot.campaignSheet = sheet;
      }
    }
    if (typeof saveUiState === 'function') {
      try { saveUiState(); } catch (e) {}
    }
    return payload;
  }

  function getCampaignUnlockedPage() {
    return getPuzzleBookProgress().unlockedPage;
  }

  function getSolvedSpreadSet() {
    return new Set(getPuzzleBookProgress().solvedSpreads);
  }

  function unlockScenariosForEntries(entries) {
    const unlockedNow = [];
    if (!window.BooksEngine || typeof window.BooksEngine.unlockScenarioInCampaign !== 'function') {
      return unlockedNow;
    }
    const seenSc = new Set();
    (entries || []).forEach((entry) => {
      (entry.unlocksScenarios || []).forEach((scNum) => {
        if (seenSc.has(scNum)) return;
        seenSc.add(scNum);
        const info = typeof window.BooksEngine.getScenarioStatusInfo === 'function'
          ? window.BooksEngine.getScenarioStatusInfo(scNum)
          : null;
        if (!info || info.isLocked) {
          const ok = window.BooksEngine.unlockScenarioInCampaign(
            scNum,
            `Puzzle Book ${entry.label} (Section ${entry.section})`
          );
          if (ok) unlockedNow.push(scNum);
        }
      });
    });
    return unlockedNow;
  }

  function applySolveScenarioUnlocks(spread) {
    return unlockScenariosForEntries(Array.isArray(spread.solveSections) ? spread.solveSections : []);
  }

  function toggleSpreadSolved(spreadId) {
    const spread = SPREADS.find((s) => s.id === spreadId);
    if (!spread || !spread.solvable) return null;

    const current = getPuzzleBookProgress();
    const solvedSet = new Set(current.solvedSpreads);
    const codeSet = new Set(current.solvedCodes);
    let nowSolved = false;
    let nextUnlocked = current.unlockedPage;
    let newlyUnlockedScenarios = [];

    if (solvedSet.has(spreadId)) {
      solvedSet.delete(spreadId);
      (spread.solveSections || []).forEach((e) => codeSet.delete(e.code));
      nowSolved = false;
      nextUnlocked = computeMinUnlockedFromSolved(Array.from(solvedSet));
    } else {
      solvedSet.add(spreadId);
      (spread.solveSections || []).forEach((e) => codeSet.add(e.code));
      nowSolved = true;
      nextUnlocked = Math.max(current.unlockedPage, spread.nextUnlockPage);
      newlyUnlockedScenarios = applySolveScenarioUnlocks(spread);
    }

    const saved = persistPuzzleBookProgress({
      solvedSpreads: Array.from(solvedSet),
      solvedCodes: Array.from(codeSet),
      unlockedPage: nextUnlocked
    });
    const primarySection = Array.isArray(spread.solveSections) && spread.solveSections.length > 0
      ? spread.solveSections[0].section
      : null;
    return { spread, nowSolved, saved, newlyUnlockedScenarios, primarySection };
  }

  function unlockSpreadForPlayers(spreadId) {
    const spread = SPREADS.find((s) => s.id === spreadId);
    if (!spread) return null;
    const current = getPuzzleBookProgress();
    const nextUnlocked = Math.max(current.unlockedPage, spread.minUnlockPage);
    const saved = persistPuzzleBookProgress({
      solvedSpreads: current.solvedSpreads,
      solvedCodes: current.solvedCodes,
      unlockedPage: nextUnlocked
    });
    return { spread, saved };
  }

  function verifySolutionCodeForCurrentSpread(rawInput) {
    const spread = SPREADS[pbState.spreadIndex];
    const cleaned = String(rawInput || '').trim();
    if (!/^\d{3}$/.test(cleaned)) {
      return {
        ok: false,
        title: 'Invalid Solution Code',
        message: 'Enter a 3-digit numeric code (XYZ) from the puzzle spread to check your solution.'
      };
    }

    if (!spread || !spread.solvable) {
      return {
        ok: false,
        title: 'No Puzzle on This Spread',
        message: `Turn to an active puzzle spread (such as Pages 2–3 or Pages 4–5) before entering a 3-digit solution code.`
      };
    }

    const entries = Array.isArray(spread.solveSections) ? spread.solveSections : [];
    const matched = entries.find((e) => e.code === cleaned);
    if (!matched) {
      return {
        ok: false,
        title: 'Incorrect Solution Code',
        message: `Code "${cleaned}" is not a valid solution for ${spread.label}. Double-check your clues and try again.`
      };
    }

    // Valid solution code for this spread!
    const current = getPuzzleBookProgress();
    const solvedSet = new Set(current.solvedSpreads);
    const codeSet = new Set(current.solvedCodes);
    codeSet.add(matched.code);

    // Mark spread solved if single-code spread or if all primary codes for this spread are now solved
    const requiredEntries = spread.id === 'p14-15'
      ? entries.filter((e) => e.code === '872')
      : entries;
    const allSpreadCodesSolved = requiredEntries.every((e) => codeSet.has(e.code));
    let nextUnlocked = current.unlockedPage;
    if (allSpreadCodesSolved || spread.id === 'p10-11' && matched.code === '971') {
      solvedSet.add(spread.id);
      nextUnlocked = Math.max(current.unlockedPage, spread.nextUnlockPage);
    }

    const newlyUnlockedScenarios = unlockScenariosForEntries([matched]);
    const saved = persistPuzzleBookProgress({
      solvedSpreads: Array.from(solvedSet),
      solvedCodes: Array.from(codeSet),
      unlockedPage: nextUnlocked
    });

    const unlockParts = [`Section § ${matched.section} is now unlocked in the Section Book.`];
    if (newlyUnlockedScenarios.length > 0) {
      unlockParts.push(`Campaign Scenario ${newlyUnlockedScenarios.join(', ')} has been unlocked.`);
    }
    if (saved.unlockedPage > current.unlockedPage) {
      unlockParts.push(`Puzzle Book unlocked through ${formatUnlockedSummary(saved.unlockedPage)}.`);
    }

    return {
      ok: true,
      title: `Correct Solution — ${spread.label}`,
      message: unlockParts.join(' '),
      sectionCode: matched.section,
      entryLabel: matched.label,
      unlockedScenarios: newlyUnlockedScenarios
    };
  }

  function formatUnlockedSummary(unlockedPage) {
    if (unlockedPage >= 16) return 'All Spreads + Back Cover';
    if (unlockedPage <= 1) return 'Cover Only';
    return `Pages ${Math.max(2, unlockedPage - 1)}–${unlockedPage}`;
  }

  function isSpreadUnlocked(spread, isGm) {
    const maxPage = getCampaignUnlockedPage();
    if (spread.minUnlockPage <= maxPage) return true;
    return Boolean(isGm && pbState.gmShowLocked);
  }

  function getActiveSpreadIndex() {
    const progress = getPuzzleBookProgress();
    const solvedSet = new Set(progress.solvedSpreads);
    for (let i = 0; i < SPREADS.length; i++) {
      const sp = SPREADS[i];
      if (sp.solvable && sp.minUnlockPage <= progress.unlockedPage && !solvedSet.has(sp.id)) {
        return i;
      }
    }
    let best = 0;
    SPREADS.forEach((sp, idx) => {
      if (sp.minUnlockPage <= progress.unlockedPage) best = idx;
    });
    return best;
  }

  function ensureInitialSpread() {
    if (pbState.spreadIndex === null || pbState.spreadIndex < 0 || pbState.spreadIndex >= SPREADS.length) {
      pbState.spreadIndex = getActiveSpreadIndex();
    }
  }

  function renderCodeModal(isGm) {
    if (!isGm || !pbState.codeModal) return '';
    const m = pbState.codeModal;
    const borderCls = m.ok ? 'border-emerald-500/55' : 'border-rose-500/55';
    const titleCls = m.ok ? 'text-emerald-300' : 'text-rose-300';
    const iconChar = m.ok ? '✓' : '✕';
    const iconBg = m.ok
      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'
      : 'bg-rose-950/80 text-rose-300 border-rose-500/50';

    const actionButtons = m.ok && m.sectionCode
      ? `<button type="button" id="pb-modal-open-section" data-pb-action="modal-open-section" data-section-code="${esc(m.sectionCode)}" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-semibold transition-colors">Open Section § ${esc(m.sectionCode)} →</button>
         <button type="button" data-pb-action="close-code-modal" class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/45 text-xs font-medium text-stone-200 transition-colors">Stay on Puzzle Book</button>`
      : `<button type="button" id="pb-modal-try-again" data-pb-action="close-code-modal" class="px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold transition-colors">Try Again</button>`;

    return `
      <div id="pb-code-modal" class="pb-modal-backdrop" role="dialog" aria-modal="true" aria-label="${esc(m.title)}" data-pb-action="close-code-modal-backdrop">
        <div class="pb-modal-card border ${borderCls} space-y-3">
          <div class="flex items-start gap-3">
            <div class="w-8 h-8 rounded-full border ${iconBg} flex items-center justify-center text-sm font-bold shrink-0">${iconChar}</div>
            <div class="space-y-1">
              <h4 class="gh-display text-base sm:text-lg ${titleCls} tracking-wide">${esc(m.title)}</h4>
              <p class="text-xs sm:text-sm text-stone-300 leading-relaxed">${esc(m.message)}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-[#341a20]">
            ${actionButtons}
          </div>
        </div>
      </div>
    `;
  }

  function renderLightbox(isGm) {
    if (pbState.zoomedSpreadIndex === null) return '';
    const spread = SPREADS[pbState.zoomedSpreadIndex];
    if (!spread || !isSpreadUnlocked(spread, isGm)) return '';

    const pagesHtml = spread.single
      ? `<div class="pb-lightbox-single">
           <img src="${esc(resolveAssetSrc(spread.pages[0].src))}" alt="Puzzle Book ${esc(spread.pages[0].label)}" class="pb-lightbox-img" />
         </div>`
      : `<div class="pb-lightbox-spread">
           <div class="pb-page pb-page-left">
             <img src="${esc(resolveAssetSrc(spread.pages[0].src))}" alt="Puzzle Book ${esc(spread.pages[0].label)}" class="pb-lightbox-img" />
           </div>
           <div class="pb-page pb-page-right">
             <img src="${esc(resolveAssetSrc(spread.pages[1].src))}" alt="Puzzle Book ${esc(spread.pages[1].label)}" class="pb-lightbox-img" />
           </div>
         </div>`;

    return `
      <div id="pb-lightbox" class="pb-lightbox" role="dialog" aria-modal="true" aria-label="Zoomed Puzzle Book ${esc(spread.label)}">
        <div class="pb-lightbox-bar">
          <div class="text-xs sm:text-sm font-semibold text-amber-200">Puzzle Book · ${esc(spread.label)}</div>
          <button type="button" data-pb-action="close-zoom" class="px-3 py-1.5 rounded-lg border border-amber-500/50 bg-[#211216] hover:bg-amber-600/20 text-xs font-semibold text-amber-200">Close Zoom (Esc)</button>
        </div>
        <div class="pb-lightbox-stage" data-pb-action="close-zoom-backdrop">
          ${pagesHtml}
        </div>
      </div>
    `;
  }

  window.renderPuzzleBookSubTab = function renderPuzzleBookSubTab(isGm) {
    ensureInitialSpread();
    const progress = getPuzzleBookProgress();
    const unlockedPage = progress.unlockedPage;
    const solvedSet = new Set(progress.solvedSpreads);
    const solvedCodeSet = new Set(progress.solvedCodes);
    const totalSolvable = SOLVABLE_IDS.size;
    const solvedCount = solvedSet.size;

    const spread = SPREADS[pbState.spreadIndex];
    const canView = isSpreadUnlocked(spread, isGm);
    const isCampaignUnlocked = spread.minUnlockPage <= unlockedPage;
    const isCurrentSolved = spread.solvable && solvedSet.has(spread.id);
    const solveSections = Array.isArray(spread.solveSections) ? spread.solveSections : [];

    const prevDisabled = pbState.spreadIndex <= 0;
    const nextDisabled = pbState.spreadIndex >= SPREADS.length - 1;

    let statusBadgeHtml = '';
    if (isCurrentSolved) {
      statusBadgeHtml = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-950/80 text-emerald-300 border border-emerald-500/45">✓ Solved · ${esc(spread.label)}</span>`;
    } else if (isCampaignUnlocked) {
      statusBadgeHtml = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-amber-950/75 text-amber-200 border border-amber-500/40">${spread.solvable ? 'Active Puzzle' : 'Unlocked'} · ${esc(spread.label)}</span>`;
    } else {
      statusBadgeHtml = `<span class="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-stone-900/90 text-amber-300 border border-amber-500/40">GM Spoiler Preview · ${esc(spread.label)}</span>`;
    }

    // Strictly spoiler-free buttons: NEVER show solution codes or target section numbers before solved.
    let gmSpreadActionHtml = '';
    if (isGm) {
      if (spread.solvable && isCampaignUnlocked) {
        if (isCurrentSolved) {
          gmSpreadActionHtml = `<button type="button" id="pb-gm-toggle-solved" data-pb-action="toggle-solved" data-spread-id="${esc(spread.id)}" class="px-3 py-1.5 rounded-lg border border-emerald-500/45 bg-emerald-950/50 hover:bg-emerald-950/80 text-xs font-semibold text-emerald-200 transition-colors">✓ ${esc(spread.label)} Solved · Undo</button>`;
        } else {
          gmSpreadActionHtml = `<button type="button" id="pb-gm-toggle-solved" data-pb-action="toggle-solved" data-spread-id="${esc(spread.id)}" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-stone-950 text-xs font-semibold transition-colors">✓ Mark ${esc(spread.label)} Solved</button>`;
        }
      } else if (!isCampaignUnlocked) {
        gmSpreadActionHtml = `<button type="button" id="pb-gm-unlock-spread" data-pb-action="unlock-spread" data-spread-id="${esc(spread.id)}" class="px-3 py-1.5 rounded-lg border border-amber-500/50 bg-amber-950/50 hover:bg-amber-900/60 text-xs font-semibold text-amber-200 transition-colors">Unlock ${esc(spread.label)} for Players</button>`;
      }
    }

    // ONLY show Section Book links for entries that have actually been solved (either whole spread or verified code).
    const unlockedSolvedEntries = isCurrentSolved
      ? solveSections
      : solveSections.filter((e) => solvedCodeSet.has(e.code));

    let gmSolvedLinksHtml = '';
    if (isGm && unlockedSolvedEntries.length > 0) {
      const linkButtons = unlockedSolvedEntries.map((entry) => {
        return `<button type="button" data-pb-action="open-section" data-section-code="${esc(entry.section)}" class="px-2.5 py-1 rounded-lg border border-amber-500/40 bg-[#211216] hover:border-amber-400/75 text-xs text-amber-200 transition-colors">
          <span class="font-semibold">Open § ${esc(entry.section)}</span> <span class="text-stone-400">· ${esc(entry.label)}</span>
        </button>`;
      }).join('');
      gmSolvedLinksHtml = `
        <div id="pb-gm-section-links" class="pt-2.5 mt-2.5 border-t border-[#341a20] flex flex-wrap items-center gap-2">
          <span class="text-[11px] font-semibold uppercase tracking-wide text-emerald-300/90">Unlocked Section Book Entry:</span>
          ${linkButtons}
        </div>
      `;
    }

    const gmControlsHtml = isGm ? `
      <div class="p-3 rounded-xl border border-amber-500/35 bg-[#1b0e12]">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap items-center gap-2.5 text-xs">
            ${gmSpreadActionHtml}
            <span class="text-stone-300">
              Progress: <span class="text-emerald-300 font-semibold">${solvedCount}/${totalSolvable}</span> spreads solved · Players unlocked through <span class="text-amber-300 font-semibold">${esc(formatUnlockedSummary(unlockedPage))}</span>
            </span>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <form id="pb-gm-code-form" class="inline-flex items-center gap-1.5">
              <label for="pb-gm-code-input" class="text-[11px] text-stone-400">Solution Code:</label>
              <input id="pb-gm-code-input" type="text" inputmode="numeric" maxlength="3" placeholder="XYZ" autocomplete="off" class="pb-code-input" />
              <button type="submit" class="px-2.5 py-1 rounded-lg border border-amber-500/40 bg-[#211216] hover:border-amber-400/75 text-xs font-medium text-amber-200 transition-colors">Check Code</button>
            </form>
            <label class="inline-flex items-center gap-1.5 text-xs text-stone-300 cursor-pointer select-none">
              <input id="pb-gm-show-locked" type="checkbox" ${pbState.gmShowLocked ? 'checked' : ''} class="accent-amber-500" />
              <span>Show Locked Spreads (GM Spoilers)</span>
            </label>
          </div>
        </div>
        ${gmSolvedLinksHtml}
      </div>

      <div id="pb-gm-hint-callout" class="p-3.5 rounded-xl border border-sky-500/35 bg-sky-950/25 flex flex-wrap items-center justify-between gap-3">
        <div class="space-y-0.5 text-xs">
          <div class="font-semibold text-sky-200">GM Hint Resource — Cephalofair Games Official Puzzle Book Hint Guide</div>
          <p class="text-stone-300">Cephalofair Games (the creator of Gloomhaven) maintains an official spoiler-shielded, step-by-step Puzzle Book Hint Guide on their website if the party gets stuck during City Phase.</p>
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          <a href="${CEPHALOFAIR_HINT_URL}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-lg bg-sky-600/25 hover:bg-sky-600/35 border border-sky-400/50 text-xs font-semibold text-sky-100 transition-colors">Official Hint Guide ↗</a>
          <a href="${CEPHALOFAIR_HUB_URL}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg bg-[#1a0d10] hover:border-sky-400/50 border border-[#3f2027] text-xs font-medium text-stone-200 transition-colors">Cephalofair.com ↗</a>
        </div>
      </div>
    ` : '';

    const pillsHtml = SPREADS.map((sp, idx) => {
      const active = idx === pbState.spreadIndex;
      const unlocked = sp.minUnlockPage <= unlockedPage;
      const solved = sp.solvable && solvedSet.has(sp.id);
      const suffix = solved ? ' ✓' : (unlocked ? '' : ' 🔒');
      let pillClasses = 'bg-[#160b0e] text-stone-500 border-[#2d171c] hover:text-stone-300';
      if (active) {
        pillClasses = solved
          ? 'bg-emerald-600 text-stone-950 border-emerald-500 font-semibold'
          : 'bg-amber-600 text-stone-950 border-amber-500 font-semibold';
      } else if (solved) {
        pillClasses = 'bg-emerald-950/50 text-emerald-200 border-emerald-500/40 hover:border-emerald-400/70';
      } else if (unlocked) {
        pillClasses = 'bg-[#211216] text-stone-200 border-[#3f2027] hover:border-amber-500/45';
      }
      return `<button type="button" data-pb-action="jump-spread" data-spread-idx="${idx}" class="px-2.5 py-1 rounded-lg text-xs font-medium border transition-colors ${pillClasses}">${esc(sp.shortLabel)}${suffix}</button>`;
    }).join('');

    let bookBodyHtml = '';
    if (!canView) {
      bookBodyHtml = `
        <div class="pb-sealed-card">
          <div class="text-2xl mb-2" aria-hidden="true">🔒</div>
          <div class="gh-display text-lg sm:text-xl text-amber-200 tracking-wide">Sealed Spread — ${esc(spread.label)}</div>
          <p class="text-xs sm:text-sm text-stone-400 max-w-md mx-auto mt-1.5">
            This spread is spoiler-gated based on your current campaign progress (currently unlocked through <span class="text-amber-300 font-semibold">${esc(formatUnlockedSummary(unlockedPage))}</span>). Return here during City Phase once the party solves the current puzzle.
          </p>
          <button type="button" data-pb-action="jump-current" class="mt-4 px-3.5 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold transition-colors">
            Jump to Active Spread
          </button>
        </div>
      `;
    } else if (spread.single) {
      const pg = spread.pages[0];
      bookBodyHtml = `
        <div class="pb-book-shell pb-book-single">
          <button type="button" data-pb-action="open-zoom" class="pb-page pb-page-single group" title="Click to zoom ${esc(pg.label)}">
            <img src="${esc(resolveAssetSrc(pg.src))}" alt="Gloomhaven 2e Puzzle Book — ${esc(pg.label)}" class="pb-page-img" />
            <span class="pb-zoom-hint">Click to Zoom</span>
          </button>
        </div>
      `;
    } else {
      const left = spread.pages[0];
      const right = spread.pages[1];
      bookBodyHtml = `
        <div class="pb-book-shell pb-book-open" data-pb-spread="${esc(spread.id)}">
          <button type="button" data-pb-action="open-zoom" class="pb-page pb-page-left group" title="Click to zoom open spread (${esc(spread.label)})">
            <img src="${esc(resolveAssetSrc(left.src))}" alt="Gloomhaven 2e Puzzle Book — ${esc(left.label)}" class="pb-page-img" />
            <span class="pb-page-tag pb-page-tag-left">${esc(left.label)}</span>
          </button>
          <button type="button" data-pb-action="open-zoom" class="pb-page pb-page-right group" title="Click to zoom open spread (${esc(spread.label)})">
            <img src="${esc(resolveAssetSrc(right.src))}" alt="Gloomhaven 2e Puzzle Book — ${esc(right.label)}" class="pb-page-img" />
            <span class="pb-page-tag pb-page-tag-right">${esc(right.label)}</span>
            <span class="pb-zoom-hint">Click to Zoom Spread</span>
          </button>
        </div>
      `;
    }

    return `
      <div id="puzzle-book-view" class="book-folio card-surface border rounded-2xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="gh-display text-xl sm:text-2xl text-amber-100 tracking-wide">Puzzle Book</h3>
              ${statusBadgeHtml}
            </div>
            <p class="text-xs text-stone-400 mt-0.5">
              Open-book two-page spread reader for City Phase puzzle solving · <span class="text-emerald-300 font-medium">${solvedCount}/${totalSolvable} solved</span> · Unlocked through <span class="text-amber-300 font-medium">${esc(formatUnlockedSummary(unlockedPage))}</span>.
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-pb-action="prev-spread" ${prevDisabled ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/45 text-xs font-medium text-stone-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">← Prev Spread</button>
            <button type="button" data-pb-action="next-spread" ${nextDisabled ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/45 text-xs font-medium text-stone-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors">Next Spread →</button>
            ${canView ? `<button type="button" data-pb-action="open-zoom" class="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 text-xs font-semibold transition-colors">Zoom Spread</button>` : ''}
          </div>
        </div>

        ${gmControlsHtml}

        <div class="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Puzzle Book Spreads">
          ${pillsHtml}
        </div>

        ${bookBodyHtml}

        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-400 pt-1">
          <span>Tip: Use <kbd class="px-1.5 py-0.5 rounded bg-[#211216] border border-[#3f2027] text-stone-300">←</kbd> / <kbd class="px-1.5 py-0.5 rounded bg-[#211216] border border-[#3f2027] text-stone-300">→</kbd> keys to turn spreads or click any open page to zoom in on runes.</span>
          <span>${spread.single ? esc(spread.label) : `Facing Spread: ${esc(spread.pages[0].label)} & ${esc(spread.pages[1].label)}`}</span>
        </div>
      </div>
      ${renderCodeModal(isGm)}
      ${renderLightbox(isGm)}
    `;
  };

  window.bindPuzzleBookEvents = function bindPuzzleBookEvents(container, isGm) {
    const root = container.querySelector('#puzzle-book-view');
    if (root) {
      root.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-pb-action]');
        if (!btn) return;
        const action = btn.dataset.pbAction;
        if (action === 'prev-spread' && pbState.spreadIndex > 0) {
          pbState.spreadIndex -= 1;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        } else if (action === 'next-spread' && pbState.spreadIndex < SPREADS.length - 1) {
          pbState.spreadIndex += 1;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        } else if (action === 'jump-spread') {
          const idx = Number(btn.dataset.spreadIdx);
          if (Number.isFinite(idx) && idx >= 0 && idx < SPREADS.length) {
            pbState.spreadIndex = idx;
            if (typeof window.renderBooksView === 'function') window.renderBooksView();
          }
        } else if (action === 'jump-current') {
          pbState.spreadIndex = getActiveSpreadIndex();
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        } else if (action === 'open-zoom') {
          const sp = SPREADS[pbState.spreadIndex];
          if (sp && isSpreadUnlocked(sp, isGm)) {
            pbState.zoomedSpreadIndex = pbState.spreadIndex;
            if (typeof window.renderBooksView === 'function') window.renderBooksView();
          }
        } else if (action === 'open-section' && isGm) {
          const secCode = btn.dataset.sectionCode;
          if (secCode && typeof window.openSectionInBooks === 'function') {
            window.openSectionInBooks(secCode);
          }
        } else if (action === 'toggle-solved' && isGm) {
          const res = toggleSpreadSolved(btn.dataset.spreadId);
          if (res) {
            if (res.nowSolved) {
              const scNote = res.newlyUnlockedScenarios.length > 0
                ? ` Campaign Scenario ${res.newlyUnlockedScenarios.join(', ')} has been unlocked.`
                : '';
              pbState.codeModal = {
                ok: true,
                title: `${res.spread.label} Marked Solved`,
                message: res.primarySection
                  ? `Section § ${res.primarySection} is now unlocked in the Section Book.${scNote}`
                  : `${res.spread.label} marked solved.${scNote}`,
                sectionCode: res.primarySection || null
              };
            } else if (typeof window.showToast === 'function') {
              window.showToast(`Marked ${res.spread.label} unsolved`);
            }
          }
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        } else if (action === 'unlock-spread' && isGm) {
          const res = unlockSpreadForPlayers(btn.dataset.spreadId);
          if (res && typeof window.showToast === 'function') {
            window.showToast(`Unlocked ${res.spread.label} for players`);
          }
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        }
      });

      const codeForm = root.querySelector('#pb-gm-code-form');
      if (codeForm && isGm) {
        codeForm.addEventListener('submit', (e) => {
          e.preventDefault();
          const input = root.querySelector('#pb-gm-code-input');
          const result = verifySolutionCodeForCurrentSpread(input ? input.value : '');
          pbState.codeModal = result;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        });
      }

      const showLockedCb = root.querySelector('#pb-gm-show-locked');
      if (showLockedCb && isGm) {
        showLockedCb.addEventListener('change', () => {
          pbState.gmShowLocked = Boolean(showLockedCb.checked);
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        });
      }
    }

    const modal = container.querySelector('#pb-code-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        const openBtn = e.target.closest('[data-pb-action="modal-open-section"]');
        if (openBtn && isGm) {
          const secCode = openBtn.dataset.sectionCode;
          pbState.codeModal = null;
          if (secCode && typeof window.openSectionInBooks === 'function') {
            window.openSectionInBooks(secCode);
          } else if (typeof window.renderBooksView === 'function') {
            window.renderBooksView();
          }
          return;
        }
        if (e.target.closest('[data-pb-action="close-code-modal"]') || e.target.dataset.pbAction === 'close-code-modal-backdrop') {
          pbState.codeModal = null;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        }
      });
    }

    const lb = container.querySelector('#pb-lightbox');
    if (lb) {
      lb.addEventListener('click', (e) => {
        if (e.target.closest('[data-pb-action="close-zoom"]') || e.target.dataset.pbAction === 'close-zoom-backdrop') {
          pbState.zoomedSpreadIndex = null;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        }
      });
    }

    if (!keyListenerBound) {
      keyListenerBound = true;
      document.addEventListener('keydown', (e) => {
        if (typeof state === 'undefined' || state.activeTab !== 'books') return;
        const view = document.getElementById('puzzle-book-view');
        if (!view) return;
        if (e.key === 'Escape') {
          if (pbState.codeModal) {
            pbState.codeModal = null;
            if (typeof window.renderBooksView === 'function') window.renderBooksView();
            return;
          }
          if (pbState.zoomedSpreadIndex !== null) {
            pbState.zoomedSpreadIndex = null;
            if (typeof window.renderBooksView === 'function') window.renderBooksView();
            return;
          }
        }
        if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
        if (e.key === 'ArrowLeft' && pbState.spreadIndex > 0) {
          pbState.spreadIndex -= 1;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        } else if (e.key === 'ArrowRight' && pbState.spreadIndex < SPREADS.length - 1) {
          pbState.spreadIndex += 1;
          if (typeof window.renderBooksView === 'function') window.renderBooksView();
        }
      });
    }
  };

  window.ExPuzzleBook = {
    SPREADS,
    getPuzzleBookProgress,
    getCampaignUnlockedPage,
    getSolvedSpreadSet,
    toggleSpreadSolved,
    unlockSpreadForPlayers,
    verifySolutionCodeForCurrentSpread
  };
})();
