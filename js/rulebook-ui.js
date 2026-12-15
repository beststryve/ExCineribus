/**
 * Ex Cineribus — Official GH2e Rulebook Reader & Combat Quick-Rules Modal
 *
 * Powers:
 *  1. The "Rulebook" sub-tab inside Reference (#view-books) for both GM and Player views:
 *     - Full-text search across all 74 pages (using extracted text as search index only)
 *     - Verified structured quick-reference tables (Scenario Level, Conditions, Prosperity, Enhancements)
 *     - Intact Official Rulebook Page Viewer (./assets/rulebook/p01.webp–p74.webp) with
 *       cover-to-cover page navigation, section page pills, zoom lightbox, and strict
 *       GM-only spoiler gating on pages 66–67 (Appendix E Treasure Index & Appendix F Imbuement).
 *  2. The Combat Quick-Rules overlay modal (window.openCombatRulesModal) triggered from
 *     the Combat tab header without leaving active combat or losing turn state.
 */
(function () {
  const TOTAL_RULEBOOK_PAGES = 74;
  const GM_ONLY_PAGES = new Set([66, 67]);

  const rbState = {
    category: 'all',
    query: '',
    selectedId: 'conditions-heal-damage',
    activePage: 26,
    zoomPage: null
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

  function renderPageViewerHtml(pageNum, sectionPages, matchedPages, isGm) {
    const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(pageNum) || 1));
    const isLocked = !isGm && GM_ONLY_PAGES.has(p);
    const hasPrev = p > 1;
    const hasNext = p < TOTAL_RULEBOOK_PAGES;

    const sectionPills = sectionPages.length > 1
      ? `<div class="flex flex-wrap items-center gap-1">
          ${sectionPages.map((sp) => {
            const lockedPill = !isGm && GM_ONLY_PAGES.has(sp);
            if (lockedPill) return '';
            const active = sp === p;
            const isHit = matchedPages && matchedPages.includes(sp);
            return `
              <button type="button" data-rb-action="goto-page" data-page="${sp}" class="text-[11px] px-2 py-0.5 rounded border transition-colors cursor-pointer ${active ? 'bg-amber-950/75 border-amber-400/70 text-amber-200 font-bold' : isHit ? 'bg-emerald-950/45 border-emerald-500/50 text-emerald-200 font-semibold' : 'bg-[#160b0e] border-[#3f2027] text-stone-400 hover:text-stone-200 hover:border-amber-500/40'}">
                p. ${sp}${isHit ? ' •' : ''}
              </button>`;
          }).join('')}
        </div>`
      : '';

    return `
      <div class="rounded-xl border border-[#3f2027] bg-[#160b0e]/90 overflow-hidden space-y-0" data-rulebook-viewer="1">
        <div class="px-3.5 py-2.5 bg-[#211216] border-b border-[#3f2027] flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <i data-lucide="book-open" class="w-4 h-4 text-amber-300"></i>
            <span class="text-xs font-bold text-amber-200">Official Rulebook Page ${p} / ${TOTAL_RULEBOOK_PAGES}</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-rb-action="prev-page" ${hasPrev ? '' : 'disabled'} class="text-xs px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-200 hover:border-amber-500/50 disabled:opacity-40 cursor-pointer">◀ Prev</button>
            <div class="inline-flex items-center gap-1 text-xs text-stone-400">
              <span>Go to</span>
              <input id="rulebook-page-jump" type="number" min="1" max="${TOTAL_RULEBOOK_PAGES}" value="${p}" class="w-14 text-center text-xs px-1.5 py-1 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 focus:outline-none focus:border-amber-500/50" aria-label="Jump to rulebook page" />
            </div>
            <button type="button" data-rb-action="next-page" ${hasNext ? '' : 'disabled'} class="text-xs px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-stone-200 hover:border-amber-500/50 disabled:opacity-40 cursor-pointer">Next ▶</button>
            ${!isLocked ? `<button type="button" data-rb-action="zoom-page" data-page="${p}" class="text-xs px-2.5 py-1 rounded-lg border border-amber-500/40 bg-amber-950/35 text-amber-200 hover:border-amber-400 cursor-pointer inline-flex items-center gap-1" title="Open full-size zoom"><i data-lucide="maximize-2" class="w-3.5 h-3.5"></i><span>Zoom</span></button>` : ''}
          </div>
        </div>

        ${sectionPills ? `<div class="px-3.5 py-2 bg-[#1a0d11] border-b border-[#3f2027]/70 flex flex-wrap items-center gap-2"><span class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold">Section Pages:</span>${sectionPills}</div>` : ''}

        <div class="p-3 sm:p-4 flex justify-center bg-[#0f080a]">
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
              class="w-full max-w-[760px] rounded-lg border border-[#3f2027] shadow-2xl cursor-pointer bg-[#160b0e]"
            />
          `}
        </div>
      </div>
    `;
  }

  function renderSectionDetail(sec, query, matchedPages, isGm, options) {
    const opts = options || {};
    if (!sec) {
      return `
        <div class="card-surface border border-[#3f2027] rounded-xl p-8 text-center text-sm text-stone-400">
          Select a rulebook section on the left to read its rules and official pages.
        </div>`;
    }

    const secPages = getSectionPages(sec);
    const activePage = opts.pageOverride || (secPages.includes(rbState.activePage) ? rbState.activePage : (matchedPages && matchedPages.length ? matchedPages[0] : (secPages[0] || 1)));

    return `
      <div class="card-surface border border-[#3f2027] rounded-xl p-4 sm:p-5 space-y-4" data-rulebook-detail="${esc(sec.id)}">
        <div class="flex flex-wrap items-start justify-between gap-2 pb-3 border-b border-[#3f2027]/80">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${sec.gmOnly ? 'border-red-500/45 bg-red-950/50 text-red-200' : 'border-amber-500/40 bg-amber-950/35 text-amber-200'}">${sec.gmOnly ? 'GM Spoiler' : esc(sec.quickTag || sec.category)}</span>
              <span class="text-xs font-semibold text-stone-400">${esc(sec.pages)}</span>
              ${matchedPages && matchedPages.length ? `<span class="text-[11px] px-2 py-0.5 rounded border border-emerald-500/40 bg-emerald-950/35 text-emerald-200 font-medium">Search hit: ${matchedPages.slice(0, 5).map((p) => `p. ${p}`).join(', ')}</span>` : ''}
            </div>
            <h3 class="text-lg font-bold text-stone-100 leading-snug">${esc(sec.title)}</h3>
          </div>
        </div>

        <p class="text-sm text-stone-300 leading-relaxed">${esc(sec.summary)}</p>

        ${renderTablesHtml(sec.tables)}

        ${opts.compactModal ? `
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
        ` : renderPageViewerHtml(activePage, secPages, matchedPages, isGm)}
      </div>
    `;
  }

  function renderRulebookSubTab(isGm) {
    const allSections = getSections(isGm);
    const CATEGORIES = [
      { id: 'all', label: 'All' },
      { id: 'setup', label: 'Setup & Flow' },
      { id: 'combat', label: 'Combat & Conditions' },
      { id: 'monsters', label: 'Monsters & AI' },
      { id: 'campaign', label: 'Campaign & City' },
      { id: 'appendices', label: 'Appendices' }
    ];
    if (isGm) {
      CATEGORIES.push({ id: 'spoilers', label: 'GM Spoilers' });
    } else if (rbState.category === 'spoilers') {
      rbState.category = 'all';
    }

    const QUICK_JUMPS = [
      { id: 'scenario-level-battle-goals', label: 'Scenario Level (p. 15)', page: 15 },
      { id: 'conditions-heal-damage', label: 'Conditions (pp. 26–27)', page: 26 },
      { id: 'monster-turns-focus-ai', label: 'Monster Focus (p. 39)', page: 39 },
      { id: 'character-turns-resting', label: 'Resting & Exhaustion (p. 36)', page: 36 },
      { id: 'campaign-overview-prosperity', label: 'Prosperity Items (p. 52)', page: 52 },
      { id: 'appendix-d-enhancements', label: 'Enhancement Costs (p. 65)', page: 65 }
    ];
    if (isGm) {
      QUICK_JUMPS.push({ id: 'appendix-e-treasure-index', label: 'Treasures 01–79 (GM)', page: 66 });
      QUICK_JUMPS.push({ id: 'appendix-f-monster-imbuement', label: 'Imbuement (GM)', page: 67 });
    }

    const filteredEntries = allSections
      .filter((sec) => rbState.category === 'all' || sec.category === rbState.category)
      .map((sec) => ({ sec, ...sectionMatchesQuery(sec, rbState.query) }))
      .filter((entry) => entry.matched);

    let selectedEntry = filteredEntries.find((e) => e.sec.id === rbState.selectedId) || filteredEntries[0] || null;
    if (selectedEntry) {
      rbState.selectedId = selectedEntry.sec.id;
      const secPages = getSectionPages(selectedEntry.sec);
      if (secPages.length && !secPages.includes(rbState.activePage) && !(rbState.activePage >= 1 && rbState.activePage <= TOTAL_RULEBOOK_PAGES && rbState._manualPage)) {
        rbState.activePage = (selectedEntry.matchedPages && selectedEntry.matchedPages.length)
          ? selectedEntry.matchedPages[0]
          : secPages[0];
      }
      rbState._manualPage = false;
    }

    return `
      <div class="space-y-4" data-rulebook-root="1">
        <!-- Search, Quick Jumps & Category Filter Card -->
        <div class="card-surface border border-[#3f2027] rounded-xl p-4 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="relative flex-1 min-w-[220px]">
              <input
                id="rulebook-search-input"
                type="search"
                value="${esc(rbState.query)}"
                placeholder="Search all 74 pages (e.g. Ward, Focus, Short Rest, Pierce, Prosperity)..."
                class="w-full text-xs sm:text-sm px-3 py-2 rounded-lg bg-[#160b0e] border border-[#3f2027] text-stone-100 placeholder-stone-500 focus:outline-none focus:border-amber-500/50"
              />
            </div>
            ${rbState.query ? `<button type="button" data-rb-action="clear-search" class="text-xs px-2.5 py-2 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-amber-200 cursor-pointer">Clear</button>` : ''}
            <span class="text-xs text-stone-400 shrink-0">${filteredEntries.length} / ${allSections.length} sections · 74 intact pages</span>
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            ${CATEGORIES.map((cat) => {
              const active = rbState.category === cat.id;
              return `
                <button type="button" data-rb-action="category" data-category="${esc(cat.id)}" class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer ${active ? 'bg-red-900/45 text-amber-200 border-amber-500/50 font-semibold' : 'bg-[#160b0e] text-stone-300 border-[#3f2027] hover:border-amber-500/40'}">
                  ${esc(cat.label)}
                </button>`;
            }).join('')}
          </div>

          <div class="flex flex-wrap items-center gap-1.5 pt-1 border-t border-[#3f2027]/70">
            <span class="text-[10px] uppercase tracking-wider text-stone-400 font-semibold mr-1">Quick Reference:</span>
            ${QUICK_JUMPS.map((q) => `
              <button type="button" data-rb-action="quick-jump" data-id="${esc(q.id)}" data-page="${q.page}" class="text-[11px] px-2 py-0.5 rounded border border-[#3f2027] bg-[#211216] text-amber-200/90 hover:border-amber-500/50 transition-colors cursor-pointer">
                ${esc(q.label)}
              </button>
            `).join('')}
          </div>
        </div>

        <!-- Two-Pane Rulebook Reader -->
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <div class="lg:col-span-4 space-y-1.5 max-h-[720px] overflow-y-auto pr-1" data-rulebook-list="1">
            ${filteredEntries.length ? filteredEntries.map(({ sec, matchedPages }) => {
              const active = selectedEntry && selectedEntry.sec.id === sec.id;
              return `
                <button type="button" data-rb-action="select" data-id="${esc(sec.id)}" class="w-full text-left rounded-xl border p-3 transition-colors cursor-pointer ${active ? 'bg-red-900/35 border-amber-500/55 text-amber-100' : 'card-surface border-[#3f2027] hover:border-amber-500/40 text-stone-300'}">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[10px] font-bold uppercase tracking-wider ${sec.gmOnly ? 'text-red-300' : 'text-amber-400/85'}">${sec.gmOnly ? 'GM Spoiler' : esc(sec.quickTag || sec.category)}</span>
                    <span class="text-[11px] text-stone-400 shrink-0">${esc(sec.pages)}</span>
                  </div>
                  <div class="text-xs sm:text-sm font-semibold mt-1 leading-snug ${active ? 'text-stone-100' : 'text-stone-200'}">${esc(sec.title)}</div>
                  ${matchedPages && matchedPages.length ? `<div class="text-[10px] text-emerald-300 mt-1">Matches: ${matchedPages.slice(0, 4).map((p) => `p. ${p}`).join(', ')}</div>` : ''}
                </button>`;
            }).join('') : `
              <div class="rounded-xl border border-dashed border-[#3f2027] p-6 text-center text-xs text-stone-400">
                No rulebook sections match "${esc(rbState.query)}".
              </div>`}
          </div>

          <div class="lg:col-span-8">
            ${renderSectionDetail(selectedEntry ? selectedEntry.sec : null, rbState.query, selectedEntry ? selectedEntry.matchedPages : [], isGm, { pageOverride: rbState.activePage })}
          </div>
        </div>
      </div>
    `;
  }

  function openZoomLightbox(pageNum, isGm) {
    const p = Math.max(1, Math.min(TOTAL_RULEBOOK_PAGES, Number(pageNum) || 1));
    if (!isGm && GM_ONLY_PAGES.has(p)) return;
    let lb = document.getElementById('rulebook-zoom-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'rulebook-zoom-lightbox';
      lb.className = 'fixed inset-0 z-50 hidden items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-sm';
      lb.innerHTML = `
        <div class="relative max-w-5xl w-full max-h-[94vh] flex flex-col items-center gap-2">
          <div class="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-[#211216] border border-[#3f2027]">
            <span id="rulebook-zoom-title" class="text-xs sm:text-sm font-bold text-amber-200"></span>
            <button type="button" id="rulebook-zoom-close" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs text-stone-200 hover:text-amber-200 cursor-pointer">Close ✕</button>
          </div>
          <div class="overflow-y-auto max-h-[84vh] w-full flex justify-center">
            <img id="rulebook-zoom-img" src="" alt="" class="w-full max-w-[960px] rounded-xl border border-[#3f2027] shadow-2xl" />
          </div>
        </div>
      `;
      document.body.appendChild(lb);
      lb.addEventListener('click', (e) => {
        if (e.target === lb || e.target.closest('#rulebook-zoom-close')) {
          lb.classList.add('hidden');
          lb.classList.remove('flex');
        }
      });
    }
    const titleEl = lb.querySelector('#rulebook-zoom-title');
    const imgEl = lb.querySelector('#rulebook-zoom-img');
    if (titleEl) titleEl.textContent = `Official GH2e Rulebook — Page ${p} of ${TOTAL_RULEBOOK_PAGES}`;
    if (imgEl) {
      imgEl.src = getPageImageSrc(p);
      imgEl.alt = `Official GH2e Rulebook — Page ${p}`;
    }
    lb.classList.remove('hidden');
    lb.classList.add('flex');
  }

  function findSectionForPage(pageNum, isGm) {
    const sections = getSections(isGm);
    return sections.find((sec) => getSectionPages(sec).includes(pageNum)) || null;
  }

  function bindRulebookEvents(container, isGm) {
    if (!container) return;
    const root = container.querySelector('[data-rulebook-root="1"]');
    if (!root) return;

    root.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-rb-action]');
      if (!btn) return;
      const action = btn.dataset.rbAction;
      if (action === 'category') {
        rbState.category = btn.dataset.category || 'all';
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'select') {
        rbState.selectedId = btn.dataset.id;
        const sec = getSections(isGm).find((s) => s.id === rbState.selectedId);
        const pages = getSectionPages(sec);
        const matchInfo = sectionMatchesQuery(sec, rbState.query);
        rbState.activePage = (matchInfo.matchedPages && matchInfo.matchedPages.length) ? matchInfo.matchedPages[0] : (pages[0] || rbState.activePage);
        rbState._manualPage = true;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'quick-jump') {
        rbState.category = 'all';
        rbState.query = '';
        rbState.selectedId = btn.dataset.id;
        rbState.activePage = Number(btn.dataset.page) || 1;
        rbState._manualPage = true;
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'clear-search') {
        rbState.query = '';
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
        if (sec) {
          rbState.category = 'all';
          rbState.selectedId = sec.id;
        }
        if (typeof window.renderBooksView === 'function') window.renderBooksView();
      } else if (action === 'zoom-page') {
        openZoomLightbox(Number(btn.dataset.page) || rbState.activePage, isGm);
      }
    });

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
        if (sec) {
          rbState.category = 'all';
          rbState.selectedId = sec.id;
        }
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
          ${renderSectionDetail(active ? active.sec : null, modalState.query, active ? active.matchedPages : [], isGm, { compactModal: true })}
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

  // Wire Combat header Quick Rules button cleanly via document delegation
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#combat-quick-rules-btn');
    if (!btn) return;
    openCombatRulesModal();
  });

  window.renderRulebookSubTab = renderRulebookSubTab;
  window.bindRulebookEvents = bindRulebookEvents;
  window.openCombatRulesModal = openCombatRulesModal;
})();
