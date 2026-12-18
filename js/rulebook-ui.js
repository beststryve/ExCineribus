/**
 * Ex Cineribus — Official GH2e Rulebook Reader & Combat Quick-Rules Modal (v73 Clean Book-First Pass)
 *
 * Powers:
 *  1. The "Rulebook" sub-tab inside Reference (#view-books) for both GM and Player views:
 *     - Ultra-clean, book-first layout: compact Chapter dropdown + instant 74-page full-text search
 *       + single-line Page Navigation bar right above the hero intact official Rulebook page.
 *     - Optional on-demand Quick Tables panel (Scenario Level, Conditions, Prosperity, Enhancements)
 *       and collapsible Table of Contents so nothing clutters the reading surface.
 *     - Strict GM-only spoiler gating on pages 66–67 (Appendix E Treasure Index & Appendix F Imbuement).
 *  2. The Combat Quick-Rules overlay modal (window.openCombatRulesModal) triggered from
 *     the Combat tab header without leaving active combat or losing turn state.
 */
(function () {
  const TOTAL_RULEBOOK_PAGES = 74;
  const GM_ONLY_PAGES = new Set([66, 67]);

  const rbState = {
    query: '',
    selectedId: 'conditions-heal-damage',
    activePage: 26,
    showTables: false,
    _manualPage: false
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

  function getSections(isGm) {
    const all = Array.isArray(window.GH2E_RULEBOOK_SECTIONS) ? window.GH2E_RULEBOOK_SECTIONS : [];
    return all.filter((sec) => !sec.gmOnly || isGm);
  }

  function padPage(p) {
    return String(p).padStart(2, '0');
  }

  function getPageImageSrc(pageNum) {
    const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(pageNum) || 1));
    if (typeof window !== 'undefined' && window.__EX_PREVIEW_RULEBOOK_PAGES__ && window.__EX_PREVIEW_RULEBOOK_PAGES__[p]) {
      return window.__EX_PREVIEW_RULEBOOK_PAGES__[p];
    }
    return `./assets/rulebook/p${padPage(p)}.webp`;
  }

  function getSectionPages(sec) {
    if (!sec) return [];
    if (Array.isArray(sec.pagesText) && sec.pagesText.length) {
      return sec.pagesText.map((pt) => Number(pt.page)).filter((n) => Number.isFinite(n));
    }
    return [];
  }

  function findSectionForPage(pageNum, isGm) {
    const sections = getSections(isGm);
    return sections.find((sec) => getSectionPages(sec).includes(pageNum)) || null;
  }

  function sectionMatchesQuery(sec, query) {
    const q = String(query || '').trim().toLowerCase();
    if (!q) return { matched: true, matchedPages: [] };
    const tokens = q.split(/\s+/).filter(Boolean);
    const metaBlob = [
      sec.title || '',
      sec.pages || '',
      sec.quickTag || '',
      sec.summary || '',
      ...(Array.isArray(sec.tables)
        ? sec.tables.flatMap((t) => [t.caption || '', ...(t.headers || []), ...(t.rows || []).flat()])
        : [])
    ].join(' ').toLowerCase();

    const metaHit = tokens.every((tok) => metaBlob.includes(tok));
    const matchedPages = [];
    (sec.pagesText || []).forEach((pt) => {
      const pLower = String(pt.text || '').toLowerCase();
      if (tokens.every((tok) => pLower.includes(tok))) {
        matchedPages.push(Number(pt.page));
      }
    });

    if (metaHit || matchedPages.length > 0) {
      return { matched: true, matchedPages };
    }
    const fullBlob = metaBlob + ' ' + (sec.pagesText || []).map((p) => p.text || '').join(' ').toLowerCase();
    return { matched: tokens.every((tok) => fullBlob.includes(tok)), matchedPages };
  }

  function renderTablesHtml(tables) {
    if (!Array.isArray(tables) || !tables.length) return '';
    return tables.map((tbl) => `
      <div class="rounded-xl border border-[#3f2027] bg-[#160b0e]/90 overflow-hidden">
        ${tbl.caption ? `<div class="px-3.5 py-2 bg-[#211216] border-b border-[#3f2027] text-xs font-bold text-amber-200">${esc(tbl.caption)}</div>` : ''}
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs border-collapse">
            <thead>
              <tr class="border-b border-[#3f2027] bg-[#1a0d11] text-amber-300/90">
                ${(tbl.headers || []).map((h) => `<th class="px-3 py-2 font-semibold whitespace-nowrap">${esc(h)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${(tbl.rows || []).map((row, idx) => `
                <tr class="${idx % 2 === 0 ? 'bg-[#160b0e]/60' : 'bg-[#211216]/35'} border-b border-[#3f2027]/50 last:border-b-0">
                  ${row.map((cell, ci) => `<td class="px-3 py-2 align-top ${ci === 0 ? 'font-semibold text-stone-100 whitespace-nowrap' : 'text-stone-300'}">${esc(cell)}</td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `).join('');
  }

  function renderRulebookSubTab(isGm) {
    const allSections = getSections(isGm);
    const q = String(rbState.query || '').trim();

    // Ensure active section & page stay valid for current role
    let currentSec = allSections.find((s) => s.id === rbState.selectedId) || findSectionForPage(rbState.activePage, isGm) || allSections[0] || null;
    if (currentSec) {
      rbState.selectedId = currentSec.id;
      const secPages = getSectionPages(currentSec);
      if (!rbState._manualPage && secPages.length && !secPages.includes(rbState.activePage)) {
        rbState.activePage = secPages[0];
      }
    }
    if (!isGm && GM_ONLY_PAGES.has(rbState.activePage)) {
      rbState.activePage = 26;
      const fallback = findSectionForPage(26, isGm);
      if (fallback) {
        currentSec = fallback;
        rbState.selectedId = fallback.id;
      }
    }
    rbState._manualPage = false;

    const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(rbState.activePage) || 1));
    const isLocked = !isGm && GM_ONLY_PAGES.has(p);
    const hasPrev = p > 1;
    const hasNext = p < TOTAL_RULEBOOK_PAGES;
    const secPages = getSectionPages(currentSec);
    const hasTables = Boolean(currentSec && Array.isArray(currentSec.tables) && currentSec.tables.length);

    // Search results only appear when a search query is active
    const searchMatches = q
      ? allSections.map((sec) => ({ sec, ...sectionMatchesQuery(sec, q) })).filter((e) => e.matched)
      : [];

    // Group sections cleanly for the compact Chapter <select>
    const GROUP_ORDER = [
      { key: 'setup', label: 'Setup & Scenario Flow' },
      { key: 'combat', label: 'Combat, Abilities & Conditions' },
      { key: 'monsters', label: 'Monsters & AI' },
      { key: 'campaign', label: 'Campaign & City Phase' },
      { key: 'appendices', label: 'Appendices' }
    ];
    if (isGm) GROUP_ORDER.push({ key: 'spoilers', label: 'GM Spoilers (Appendices E & F)' });

    const selectOptionsHtml = GROUP_ORDER.map((grp) => {
      const items = allSections.filter((s) => s.category === grp.key);
      if (!items.length) return '';
      return `
        <optgroup label="${esc(grp.label)}">
          ${items.map((s) => `<option value="${esc(s.id)}" ${currentSec && currentSec.id === s.id ? 'selected' : ''}>${esc(s.title)} (${esc(s.pages)})</option>`).join('')}
        </optgroup>`;
    }).join('');

    const sectionPillsHtml = secPages.length > 1
      ? `<div class="flex flex-wrap items-center gap-1">
          ${secPages.map((sp) => {
            if (!isGm && GM_ONLY_PAGES.has(sp)) return '';
            const active = sp === p;
            return `<button type="button" data-rb-action="goto-page" data-page="${sp}" class="text-[11px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${active ? 'bg-amber-950/75 border-amber-400/70 text-amber-200 font-bold' : 'bg-[#160b0e] border-[#3f2027] text-stone-400 hover:text-stone-200 hover:border-amber-500/40'}">p. ${sp}</button>`;
          }).join('')}
        </div>`
      : '';

    return `
      <div class="space-y-3" data-rulebook-root="1">
        <!-- Sleek 2-Row Reader Toolbar -->
        <div class="card-surface border border-[#3f2027] rounded-xl p-3 space-y-2.5">
          <!-- Row 1: Chapter Jump + Search -->
          <div class="flex flex-wrap items-center gap-2">
            <select
              id="rulebook-section-select"
              aria-label="Select rulebook chapter"
              class="flex-1 min-w-[210px] text-xs sm:text-sm px-2.5 py-1.5 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 focus:outline-none focus:border-amber-500/50"
            >
              ${selectOptionsHtml}
            </select>

            <div class="flex items-center gap-1.5 flex-1 min-w-[200px]">
              <input
                id="rulebook-search-input"
                type="search"
                value="${esc(rbState.query)}"
                placeholder="Search 74 pages (Ward, Focus, Rest)..."
                class="w-full text-xs sm:text-sm px-2.5 py-1.5 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
              />
              ${q ? `<button type="button" data-rb-action="clear-search" class="text-xs px-2 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-amber-200 cursor-pointer shrink-0">Clear</button>` : ''}
            </div>
          </div>

          <!-- Row 2: Page Flip + Page Jump + Zoom + Optional Quick Table Toggle -->
          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#3f2027]/70">
            <div class="flex items-center gap-1.5">
              <button type="button" data-rb-action="prev-page" ${hasPrev ? '' : 'disabled'} class="text-xs px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-200 hover:border-amber-500/50 disabled:opacity-40 cursor-pointer">◀ Prev</button>
              <div class="inline-flex items-center gap-1 text-xs text-stone-400">
                <span>Page</span>
                <input id="rulebook-page-jump" type="number" min="1" max="${TOTAL_RULEBOOK_PAGES}" value="${p}" class="w-14 text-center text-xs px-1.5 py-1 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 focus:outline-none focus:border-amber-500/50" aria-label="Jump to rulebook page" />
                <span>/ ${TOTAL_RULEBOOK_PAGES}</span>
              </div>
              <button type="button" data-rb-action="next-page" ${hasNext ? '' : 'disabled'} class="text-xs px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-200 hover:border-amber-500/50 disabled:opacity-40 cursor-pointer">Next ▶</button>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" data-rb-action="goto-page" data-page="2" class="text-xs px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-300 hover:text-amber-200 hover:border-amber-500/40 cursor-pointer">ToC (p. 2)</button>
              ${hasTables ? `
                <button type="button" data-rb-action="toggle-tables" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${rbState.showTables ? 'bg-red-900/45 border-amber-500/50 text-amber-200 font-semibold' : 'bg-[#160b0e] border-[#3f2027] text-stone-300 hover:text-amber-200 hover:border-amber-500/40'}">
                  ${rbState.showTables ? 'Hide Quick Table' : 'Quick Table'}
                </button>` : ''}
              ${!isLocked ? `
                <button type="button" data-rb-action="zoom-page" data-page="${p}" class="text-xs px-2.5 py-1 rounded-lg border border-amber-500/40 bg-amber-950/35 text-amber-200 hover:border-amber-400 cursor-pointer inline-flex items-center gap-1" title="Full-screen zoom">
                  <i data-lucide="maximize-2" class="w-3.5 h-3.5"></i>
                  <span>Zoom</span>
                </button>` : ''}
            </div>
          </div>

          <!-- Dynamic Search Matches Strip (Only visible while searching) -->
          ${q ? `
            <div class="pt-2 border-t border-[#3f2027]/70 space-y-1.5">
              <div class="text-[11px] text-stone-400">${searchMatches.length} matching ${searchMatches.length === 1 ? 'section' : 'sections'} for <span class="text-amber-200 font-semibold">"${esc(q)}"</span>:</div>
              ${searchMatches.length ? `
                <div class="flex flex-wrap items-center gap-1.5">
                  ${searchMatches.map(({ sec, matchedPages }) => {
                    const hitPage = (matchedPages && matchedPages.length) ? matchedPages[0] : (getSectionPages(sec)[0] || 1);
                    const active = currentSec && currentSec.id === sec.id;
                    return `
                      <button type="button" data-rb-action="search-jump" data-id="${esc(sec.id)}" data-page="${hitPage}" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${active ? 'bg-amber-950/60 border-amber-400/70 text-amber-200 font-semibold' : 'bg-[#160b0e] border-[#3f2027] text-stone-300 hover:border-amber-500/45'}">
                        ${esc(sec.quickTag || sec.title)} <span class="text-[10px] text-emerald-300 ml-1">${matchedPages && matchedPages.length ? matchedPages.slice(0, 3).map((mp) => `p.${mp}`).join(', ') : esc(sec.pages)}</span>
                      </button>`;
                  }).join('')}
                </div>
              ` : `<div class="text-xs text-stone-500">No matches found. Try another keyword.</div>`}
            </div>
          ` : ''}
        </div>

        <!-- Optional Quick Table Drawer (only shown when toggled) -->
        ${hasTables && rbState.showTables ? `
          <div class="space-y-3" data-rulebook-tables="1">
            ${renderTablesHtml(currentSec.tables)}
          </div>
        ` : ''}

        <!-- Hero Intact Official Rulebook Page -->
        <div class="rounded-xl border border-[#3f2027] bg-[#0f080a] overflow-hidden" data-rulebook-viewer="1">
          ${sectionPillsHtml ? `
            <div class="px-3.5 py-2 bg-[#1a0d11] border-b border-[#3f2027]/70 flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-semibold text-stone-200 truncate">${esc(currentSec ? currentSec.title : `Page ${p}`)}</span>
              ${sectionPillsHtml}
            </div>
          ` : ''}

          <div class="p-2 sm:p-4 flex justify-center">
            ${isLocked ? `
              <div class="py-12 px-6 text-center space-y-2 max-w-md">
                <div class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-red-950/60 border border-red-500/45 text-red-300">
                  <i data-lucide="lock" class="w-5 h-5"></i>
                </div>
                <div class="text-sm font-bold text-stone-100">GM-Only Spoiler Page (p. ${p})</div>
                <p class="text-xs text-stone-400">Appendix E (Treasure Index) and Appendix F (Monster Imbuement) are spoiler-protected in Player View.</p>
              </div>
            ` : `
              <img
                src="${esc(getPageImageSrc(p))}"
                alt="Official Gloomhaven Second Edition Rulebook — Page ${p}"
                data-rb-action="zoom-page"
                data-page="${p}"
                loading="lazy"
                class="w-full max-w-[820px] rounded-lg border border-[#3f2027] shadow-2xl cursor-pointer bg-[#160b0e]"
              />
            `}
          </div>
        </div>
      </div>
    `;
  }

  function openZoomLightbox(pageNum, isGm) {
    let curPage = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(pageNum) || 1));
    if (!isGm && GM_ONLY_PAGES.has(curPage)) return;
    let lb = document.getElementById('rulebook-zoom-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'rulebook-zoom-lightbox';
      lb.className = 'fixed inset-0 z-50 hidden items-center justify-center p-2 sm:p-5 bg-black/92 backdrop-blur-sm';
      lb.style.paddingTop = 'max(0.5rem, env(safe-area-inset-top, 0px))';
      lb.style.paddingBottom = 'max(0.5rem, env(safe-area-inset-bottom, 0px))';
      lb.innerHTML = `
        <div class="relative max-w-5xl w-full flex flex-col items-center gap-2" style="height: 92dvh; max-height: 92vh;">
          <div class="w-full flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#211216] border border-[#3f2027]">
            <span id="rulebook-zoom-title" class="text-xs sm:text-sm font-bold text-amber-200 truncate"></span>
            <div class="flex items-center gap-1.5 flex-wrap">
              <button type="button" id="rulebook-zoom-prev" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs text-stone-200 hover:text-amber-200" aria-label="Previous page">◀</button>
              <button type="button" id="rulebook-zoom-next" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs text-stone-200 hover:text-amber-200" aria-label="Next page">▶</button>
              <span class="w-px h-4 bg-[#3f2027] mx-0.5" aria-hidden="true"></span>
              <button type="button" id="rulebook-zoom-out" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs font-bold text-stone-200 hover:text-amber-200" aria-label="Zoom out">−</button>
              <button type="button" id="rulebook-zoom-reset" class="px-2 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-[11px] font-semibold text-amber-200 hover:bg-[#2a151b]" title="Reset zoom">100%</button>
              <button type="button" id="rulebook-zoom-in" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs font-bold text-stone-200 hover:text-amber-200" aria-label="Zoom in">+</button>
              <button type="button" id="rulebook-zoom-close" class="px-2.5 py-1 rounded-lg border border-amber-500/45 bg-[#160b0e] text-xs font-semibold text-stone-100 hover:text-amber-200 cursor-pointer">Close ✕</button>
            </div>
          </div>
          <div id="rulebook-zoom-stage" class="flex-1 w-full rounded-xl border border-[#3f2027] bg-[#0e0709] flex items-center justify-center overflow-hidden">
            <img id="rulebook-zoom-img" src="" alt="" draggable="false" class="max-w-full max-h-full object-contain rounded-lg shadow-2xl" />
          </div>
          <div class="text-[11px] text-stone-400 text-center">Pinch or scroll to zoom · Drag to pan · Double-tap to toggle zoom</div>
        </div>
      `;
      document.body.appendChild(lb);

      const stage = lb.querySelector('#rulebook-zoom-stage');
      const imgEl = lb.querySelector('#rulebook-zoom-img');
      const resetBtn = lb.querySelector('#rulebook-zoom-reset');
      const zState = { scale: 1, tx: 0, ty: 0, page: 1, isGm: false };
      lb._zState = zState;

      function clampPan() {
        const sr = stage.getBoundingClientRect();
        const maxX = Math.max(0, (sr.width * (zState.scale - 1)) / 2 + 60);
        const maxY = Math.max(0, (sr.height * (zState.scale - 1)) / 2 + 60);
        if (zState.scale <= 1.01) {
          zState.tx = 0;
          zState.ty = 0;
        } else {
          zState.tx = Math.max(-maxX, Math.min(maxX, zState.tx));
          zState.ty = Math.max(-maxY, Math.min(maxY, zState.ty));
        }
      }

      function applyZoom() {
        clampPan();
        if (imgEl) {
          imgEl.style.transformOrigin = 'center center';
          imgEl.style.transform = `translate3d(${zState.tx}px, ${zState.ty}px, 0) scale(${zState.scale})`;
        }
        if (resetBtn) resetBtn.textContent = `${Math.round(zState.scale * 100)}%`;
      }

      function setScale(nextScale, anchorClientX, anchorClientY) {
        const prev = zState.scale;
        const clamped = Math.max(1, Math.min(3.5, nextScale));
        if (anchorClientX !== undefined && anchorClientY !== undefined && stage) {
          const sr = stage.getBoundingClientRect();
          const cx = anchorClientX - (sr.left + sr.width / 2);
          const cy = anchorClientY - (sr.top + sr.height / 2);
          const ratio = clamped / prev;
          zState.tx = cx - (cx - zState.tx) * ratio;
          zState.ty = cy - (cy - zState.ty) * ratio;
        }
        zState.scale = clamped;
        applyZoom();
      }

      function loadLightboxPage(p) {
        zState.page = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, p));
        zState.scale = 1;
        zState.tx = 0;
        zState.ty = 0;
        const titleEl = lb.querySelector('#rulebook-zoom-title');
        if (titleEl) titleEl.textContent = `Official GH2e Rulebook — Page ${zState.page} of ${TOTAL_RULEBOOK_PAGES}`;
        if (imgEl) {
          imgEl.src = getPageImageSrc(zState.page);
          imgEl.alt = `Official GH2e Rulebook — Page ${zState.page}`;
        }
        applyZoom();
      }
      lb._loadLightboxPage = loadLightboxPage;

      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.closest('#rulebook-zoom-close')) {
          lb.classList.add('hidden');
          lb.classList.remove('flex');
          return;
        }
        if (e.target.closest('#rulebook-zoom-in')) { setScale(zState.scale * 1.35); return; }
        if (e.target.closest('#rulebook-zoom-out')) { setScale(zState.scale / 1.35); return; }
        if (e.target.closest('#rulebook-zoom-reset')) { zState.scale = 1; zState.tx = 0; zState.ty = 0; applyZoom(); return; }
        if (e.target.closest('#rulebook-zoom-prev') || e.target.closest('#rulebook-zoom-next')) {
          const dir = e.target.closest('#rulebook-zoom-next') ? 1 : -1;
          let np = zState.page + dir;
          while (!zState.isGm && GM_ONLY_PAGES.has(np) && np > 1 && np < TOTAL_RULEBOOK_PAGES) np += dir;
          loadLightboxPage(np);
        }
      });

      // Touch + mouse pan, 2-finger pinch-to-zoom, double-tap zoom, and wheel zoom
      const ptrs = new Map();
      let dragging = false, startX = 0, startY = 0, origTx = 0, origTy = 0, moved = false;
      let pinchDist = 0, pinchScale = 1, pinchMidX = 0, pinchMidY = 0, pinchTx = 0, pinchTy = 0;
      let lastTapAt = 0, lastTapX = 0, lastTapY = 0;

      stage.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'mouse' && e.button !== 0) return;
        ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (ptrs.size === 1) {
          dragging = true;
          moved = false;
          startX = e.clientX;
          startY = e.clientY;
          origTx = zState.tx;
          origTy = zState.ty;
        } else if (ptrs.size === 2) {
          dragging = false;
          moved = true;
          const pts = Array.from(ptrs.values());
          pinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          pinchScale = zState.scale;
          pinchMidX = (pts[0].x + pts[1].x) / 2;
          pinchMidY = (pts[0].y + pts[1].y) / 2;
          pinchTx = zState.tx;
          pinchTy = zState.ty;
        }
      });

      stage.addEventListener('pointermove', (e) => {
        if (!ptrs.has(e.pointerId)) return;
        ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (ptrs.size === 2) {
          const pts = Array.from(ptrs.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          const sr = stage.getBoundingClientRect();
          const cx = pinchMidX - (sr.left + sr.width / 2);
          const cy = pinchMidY - (sr.top + sr.height / 2);
          const nextS = Math.max(1, Math.min(3.5, pinchScale * (dist / pinchDist)));
          const ratio = nextS / pinchScale;
          zState.scale = nextS;
          zState.tx = cx - (cx - pinchTx) * ratio;
          zState.ty = cy - (cy - pinchTy) * ratio;
          applyZoom();
          return;
        }
        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 6) moved = true;
        if (moved && zState.scale > 1.01) {
          zState.tx = origTx + dx;
          zState.ty = origTy + dy;
          applyZoom();
        }
      });

      const endPtr = (e, cancelled) => {
        ptrs.delete(e.pointerId);
        if (!cancelled && dragging && !moved) {
          const now = Date.now();
          if (now - lastTapAt > 40 && now - lastTapAt < 320 && Math.hypot(e.clientX - lastTapX, e.clientY - lastTapY) < 32) {
            lastTapAt = 0;
            if (zState.scale > 1.25) {
              zState.scale = 1; zState.tx = 0; zState.ty = 0; applyZoom();
            } else {
              setScale(2.2, e.clientX, e.clientY);
            }
          } else {
            lastTapAt = now; lastTapX = e.clientX; lastTapY = e.clientY;
          }
        }
        if (ptrs.size === 1) {
          const rem = Array.from(ptrs.values())[0];
          dragging = true; moved = true; startX = rem.x; startY = rem.y; origTx = zState.tx; origTy = zState.ty;
        } else if (ptrs.size === 0) {
          dragging = false;
        }
      };
      stage.addEventListener('pointerup', (e) => endPtr(e, false));
      stage.addEventListener('pointercancel', (e) => endPtr(e, true));

      stage.addEventListener('wheel', (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
        setScale(zState.scale * factor, e.clientX, e.clientY);
      }, { passive: false });
    }

    lb._zState.isGm = !!isGm;
    lb._loadLightboxPage(curPage);
    lb.classList.remove('hidden');
    lb.classList.add('flex');
  }

  function bindRulebookEvents(container, isGm) {
    if (!container) return;
    const root = container.querySelector('[data-rulebook-root="1"]');
    if (!root) return;

    root.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rb-action]');
      if (!btn) return;
      const action = btn.dataset.rbAction;
      if (action === 'clear-search') {
        rbState.query = '';
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'toggle-tables') {
        rbState.showTables = !rbState.showTables;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'search-jump') {
        rbState.selectedId = btn.dataset.id;
        rbState.activePage = Number(btn.dataset.page) || 1;
        rbState._manualPage = true;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'goto-page') {
        const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(btn.dataset.page) || 1));
        rbState.activePage = p;
        rbState._manualPage = true;
        const sec = findSectionForPage(p, isGm);
        if (sec) rbState.selectedId = sec.id;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'prev-page' || action === 'next-page') {
        let nextP = rbState.activePage + (action === 'next-page' ? 1 : -1);
        while (!isGm && GM_ONLY_PAGES.has(nextP) && nextP > 1 && nextP < TOTAL_RULEBOOK_PAGES) {
          nextP += (action === 'next-page' ? 1 : -1);
        }
        nextP = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, nextP));
        rbState.activePage = nextP;
        rbState._manualPage = true;
        const sec = findSectionForPage(nextP, isGm);
        if (sec) rbState.selectedId = sec.id;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'zoom-page') {
        openZoomLightbox(Number(btn.dataset.page) || rbState.activePage, isGm);
      }
    });

    const sel = root.querySelector('#rulebook-section-select');
    if (sel) {
      sel.addEventListener('change', (e) => {
        rbState.selectedId = e.target.value;
        const sec = getSections(isGm).find((s) => s.id === rbState.selectedId);
        const pages = getSectionPages(sec);
        if (pages.length) rbState.activePage = pages[0];
        rbState._manualPage = true;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      });
    }

    const inp = root.querySelector('#rulebook-search-input');
    if (inp) {
      inp.addEventListener('input', (e) => {
        rbState.query = e.target.value;
        const pos = inp.selectionStart;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
        const nextInp = document.getElementById('rulebook-search-input');
        if (nextInp) {
          nextInp.focus();
          if (pos !== null) nextInp.setSelectionRange(pos, pos);
        }
      });
    }

    const pageJump = root.querySelector('#rulebook-page-jump');
    if (pageJump) {
      pageJump.addEventListener('change', (e) => {
        const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(e.target.value) || 1));
        rbState.activePage = p;
        rbState._manualPage = true;
        const sec = findSectionForPage(p, isGm);
        if (sec) rbState.selectedId = sec.id;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      });
    }
  }

  // ===========================================================================
  // Combat Quick-Rules Overlay Modal (stays inside Combat tab, zero state loss)
  // ===========================================================================
  const modalState = {
    query: '',
    selectedId: 'conditions-heal-damage'
  };

  function isGmMode() {
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'player') return false;
    if (typeof window !== 'undefined' && window.EX_CINERIBUS_ROLE === 'gm') return true;
    return typeof IS_GM !== 'undefined' ? Boolean(IS_GM) : Boolean(document.getElementById('gm-tools-btn'));
  }

  function renderModalDetail(sec, matchedPages, isGm) {
    if (!sec) {
      return `<div class="card-surface border border-[#3f2027] rounded-xl p-6 text-center text-sm text-stone-400">No matching rulebook section found.</div>`;
    }
    const secPages = getSectionPages(sec);
    return `
      <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-start justify-between gap-2 pb-2.5 border-b border-[#3f2027]/80">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${sec.gmOnly ? 'border-red-500/45 bg-red-950/50 text-red-200' : 'border-amber-500/40 bg-amber-950/35 text-amber-200'}">${sec.gmOnly ? 'GM Spoiler' : esc(sec.quickTag || sec.category)}</span>
              <span class="text-xs font-semibold text-stone-400">${esc(sec.pages)}</span>
              ${matchedPages && matchedPages.length ? `<span class="text-[11px] px-2 py-0.5 rounded border border-emerald-500/40 bg-emerald-950/35 text-emerald-200 font-medium">Matches: ${matchedPages.slice(0, 5).map((p) => `p. ${p}`).join(', ')}</span>` : ''}
            </div>
            <h3 class="text-base sm:text-lg font-bold text-stone-100 leading-snug">${esc(sec.title)}</h3>
          </div>
        </div>

        <p class="text-sm text-stone-300 leading-relaxed">${esc(sec.summary)}</p>

        ${renderTablesHtml(sec.tables)}

        ${secPages.length ? `
          <details class="rounded-xl border border-[#3f2027] bg-[#160b0e]/75 p-3">
            <summary class="text-xs font-semibold text-amber-200/90 hover:text-amber-200 cursor-pointer select-none flex items-center justify-between gap-2 list-none">
              <span>View Intact Official Rulebook Page (${esc(sec.pages)})</span>
              <span class="text-[11px] text-stone-400">Toggle Image</span>
            </summary>
            <div class="mt-3 flex flex-col items-center gap-3">
              ${secPages.slice(0, 2).map((p) => (!isGm && GM_ONLY_PAGES.has(p)) ? '' : `
                <div class="w-full space-y-1">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Page ${p}</div>
                  <img src="${esc(getPageImageSrc(p))}" alt="GH2e Rulebook Page ${p}" loading="lazy" class="w-full rounded-lg border border-[#3f2027]" />
                </div>
              `).join('')}
            </div>
          </details>
        ` : ''}
      </div>
    `;
  }

  function renderCombatRulesModalContent(modal) {
    const isGm = isGmMode();
    const sections = getSections(isGm);
    const COMBAT_CHIPS = [
      { id: 'conditions-heal-damage', label: 'Conditions' },
      { id: 'active-bonuses-shield-summons', label: 'Shield & Ward' },
      { id: 'monster-turns-focus-ai', label: 'Monster Focus' },
      { id: 'abilities-move-attack', label: 'Advantage & Pierce' },
      { id: 'playing-scenario-concepts', label: 'Elements & Range' },
      { id: 'character-turns-resting', label: 'Resting & Exhaustion' },
      { id: 'scenario-level-battle-goals', label: 'Scenario Level' }
    ];
    if (isGm) {
      COMBAT_CHIPS.push({ id: 'appendix-f-monster-imbuement', label: 'Imbuement (GM)' });
    }

    const filtered = sections
      .map((sec) => ({ sec, ...sectionMatchesQuery(sec, modalState.query) }))
      .filter((e) => e.matched);

    const active = filtered.find((e) => e.sec.id === modalState.selectedId) || filtered[0] || null;
    if (active) modalState.selectedId = active.sec.id;

    const body = modal.querySelector('#combat-rules-modal-body');
    if (!body) return;

    body.innerHTML = `
      <div class="space-y-3">
        <div class="flex flex-wrap items-center gap-2">
          <input
            id="combat-rules-modal-search"
            type="search"
            value="${esc(modalState.query)}"
            placeholder="Quick search GH2e rules (e.g. Ward, Poison, Focus, Disadvantage, Retaliate)..."
            class="flex-1 min-w-[200px] text-xs sm:text-sm px-3 py-2 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
          />
          ${modalState.query ? `<button type="button" data-cm-action="clear" class="text-xs px-2.5 py-2 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-amber-200 cursor-pointer">Clear</button>` : ''}
        </div>

        <div class="flex flex-wrap items-center gap-1.5">
          ${COMBAT_CHIPS.map((c) => `
            <button type="button" data-cm-action="chip" data-id="${esc(c.id)}" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${active && active.sec.id === c.id ? 'bg-red-900/45 text-amber-200 border-amber-500/50 font-semibold' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:border-amber-500/40'}">
              ${esc(c.label)}
            </button>
          `).join('')}
        </div>

        ${modalState.query && filtered.length > 1 ? `
          <div class="flex flex-wrap items-center gap-1.5 text-[11px] text-stone-400">
            <span>Matching sections:</span>
            ${filtered.slice(0, 6).map((e) => `
              <button type="button" data-cm-action="select" data-id="${esc(e.sec.id)}" class="px-2 py-0.5 rounded border cursor-pointer ${active && active.sec.id === e.sec.id ? 'border-amber-500/50 bg-amber-950/35 text-amber-200 font-semibold' : 'border-[#3f2027] bg-[#160b0e] text-stone-300 hover:border-amber-500/40'}">${esc(e.sec.quickTag || e.sec.title)} (${esc(e.sec.pages)})</button>
            `).join('')}
          </div>
        ` : ''}

        <div class="max-h-[60vh] overflow-y-auto pr-1">
          ${renderModalDetail(active ? active.sec : null, active ? active.matchedPages : [], isGm)}
        </div>
      </div>
    `;
  }

  function ensureCombatRulesModal() {
    let modal = document.getElementById('combat-rules-modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'combat-rules-modal';
    modal.className = 'fixed inset-0 z-50 hidden items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-sm';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-label', 'GH2e Quick Rules Lookup');
    modal.innerHTML = `
      <div class="w-full max-w-4xl rounded-2xl border border-amber-500/40 bg-[#190d10] shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="px-4 py-3 bg-[#211216] border-b border-[#3f2027] flex items-center justify-between gap-3">
          <div class="flex items-center gap-2">
            <i data-lucide="book-open" class="w-4 h-4 text-amber-300"></i>
            <h2 class="text-sm sm:text-base font-bold text-amber-200">GH2e Quick Rules Lookup</h2>
            <span class="text-[11px] text-stone-400 hidden sm:inline">Official 2025 Rulebook · Combat stays active behind this panel</span>
          </div>
          <button type="button" id="combat-rules-modal-close" class="p-1.5 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-300 hover:text-amber-200 hover:border-amber-500/40 cursor-pointer" aria-label="Close Quick Rules">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <div id="combat-rules-modal-body" class="p-4 overflow-y-auto"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const closeModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('#combat-rules-modal-close')) {
        closeModal();
        return;
      }
      const btn = e.target.closest('[data-cm-action]');
      if (!btn) return;
      const action = btn.dataset.cmAction;
      if (action === 'chip') {
        modalState.query = '';
        modalState.selectedId = btn.dataset.id;
        renderCombatRulesModalContent(modal);
      } else if (action === 'select') {
        modalState.selectedId = btn.dataset.id;
        renderCombatRulesModalContent(modal);
      } else if (action === 'clear') {
        modalState.query = '';
        renderCombatRulesModalContent(modal);
      }
    });

    modal.addEventListener('input', (e) => {
      const inp = e.target.closest('#combat-rules-modal-search');
      if (!inp) return;
      modalState.query = inp.value;
      const pos = inp.selectionStart;
      renderCombatRulesModalContent(modal);
      const nextInp = modal.querySelector('#combat-rules-modal-search');
      if (nextInp) {
        nextInp.focus();
        if (pos !== null) nextInp.setSelectionRange(pos, pos);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });

    return modal;
  }

  function openCombatRulesModal(initialQuery) {
    if (window.ExLazyLoader && !window.ExLazyLoader.isPackLoaded('rulebook')) {
      window.ExLazyLoader.loadPack('rulebook').then(() => openCombatRulesModal(initialQuery));
      return;
    }
    const modal = ensureCombatRulesModal();
    if (typeof initialQuery === 'string') modalState.query = initialQuery;
    renderCombatRulesModalContent(modal);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
    const inp = modal.querySelector('#combat-rules-modal-search');
    if (inp) inp.focus();
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#combat-quick-rules-btn');
    if (!btn) return;
    openCombatRulesModal();
  });

  window.renderRulebookSubTab = renderRulebookSubTab;
  window.bindRulebookEvents = bindRulebookEvents;
  window.openCombatRulesModal = openCombatRulesModal;
})();
