/* Ex Cineribus — Class Deck Guides UI & Full-Deck Engine (v85)
 * Renders the dedicated 2-column "Class Deck Guides" sub-tab inside #view-builder.
 * - Left Column: Dynamically computed Recommended Full Deck at the active Builder Level (N / Hand Limit),
 *   with one-click "Load Lv X Deck into Hand" and "Highlight in Cards" actions, plus Cut at Lv 1 & Perks.
 * - Right Column: Compact 1-row-per-level Lv 2 -> Lv 9 Level-Up Path table (Level | Pick | Drop | Why)
 *   highlighting progression up to the active Builder Level, plus verified community links.
 * - Honest Fallback: Classes without a verified full Lv 1-9 written guide display their verified
 *   community snapshot overview + direct r/Gloomhaven GH2e Wiki & guide links — never a fabricated deck.
 * - Strictly spoiler-safe: operates only on `activeCls` already authorized by getBuilderClassesList().
 */
(function () {
  function getAppState() {
    if (typeof state !== 'undefined' && state) return state;
    return (typeof window !== "undefined" && window.state) || null;
  }

  function normCardKey(name) {
    return String(name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  function escHtml(s) {
    if (typeof window.escapeHtml === 'function') return window.escapeHtml(s);
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getClassEntry(clsName) {
    const map = window.GH2E_CLASS_DECK_GUIDES || {};
    return map[clsName] || null;
  }

  function getActiveGuide(clsEntry) {
    if (!clsEntry || !Array.isArray(clsEntry.guides) || !clsEntry.guides.length) return null;
    const desiredId = getAppState() && getAppState().builderActiveGuideId;
    if (desiredId) {
      const found = clsEntry.guides.find(g => g.id === desiredId);
      if (found) return found;
    }
    return clsEntry.guides[0];
  }

  const CARD_CATALOG_ALIASES = {
    letfly: 'legfly'
  };

  function resolveCardInLookup(byKey, name) {
    const k = normCardKey(name);
    return byKey.get(k) || (CARD_CATALOG_ALIASES[k] ? byKey.get(CARD_CATALOG_ALIASES[k]) : null);
  }

  function buildCardLookup(resolvedCards) {
    const byKey = new Map();
    for (const c of (resolvedCards || [])) {
      byKey.set(normCardKey(c.name), c);
    }
    return byKey;
  }

  /**
   * Computes the exact recommended full deck at `level` (1..9) from a verified full-deck guide.
   * Returns { cards: [{ name, pickedAt, isNewAtCurrent }], level, handSize } or null.
   */
  window.computeBuilderGuideDeck = function computeBuilderGuideDeck(guide, level) {
    if (!guide || !guide.hasFullDeck || !Array.isArray(guide.startingHand)) return null;
    const targetLv = Math.max(1, Math.min(9, Number(level) || 1));
    // Track ordered list of { name, pickedAt }
    let hand = guide.startingHand.map(name => ({ name, pickedAt: 1 }));
    for (const step of (guide.levelUps || [])) {
      if (step.level > targetLv) break;
      const dropKey = normCardKey(step.drop);
      const idx = hand.findIndex(item => normCardKey(item.name) === dropKey);
      if (idx !== -1) hand.splice(idx, 1);
      hand.push({ name: step.pick, pickedAt: step.level });
    }
    return {
      level: targetLv,
      handSize: guide.startingHand.length,
      cards: hand.map(item => ({
        name: item.name,
        pickedAt: item.pickedAt,
        isNewAtCurrent: targetLv > 1 && item.pickedAt === targetLv
      }))
    };
  };

  /**
   * Returns a Set of verified card `.file` names to highlight in #builder-cards-grid
   * when the user toggles "Highlight in Cards".
   */
  window.getBuilderGuideHighlightedCardSet = function getBuilderGuideHighlightedCardSet(activeCls, resolvedCards) {
    const out = new Set();
    if (!getAppState() || !getAppState().builderHighlightGuide) return out;
    if (!activeCls) return out;
    const clsEntry = getClassEntry(activeCls.name);
    const guide = getActiveGuide(clsEntry);
    if (!guide || !guide.hasFullDeck) return out;

    const computed = window.computeBuilderGuideDeck(guide, getAppState().builderLevel || 1);
    if (!computed) return out;
    const byKey = buildCardLookup(resolvedCards);
    for (const item of computed.cards) {
      const match = resolveCardInLookup(byKey, item.name);
      if (match && match.file) out.add(match.file);
    }
    return out;
  };

  /**
   * One-click loads the computed Lv X recommended deck into `state.builderSelected`
   * and switches to the Ability Cards sub-tab.
   */
  window.loadBuilderGuideDeckIntoHand = function loadBuilderGuideDeckIntoHand(activeCls, resolvedCards) {
    if (!activeCls || !getAppState()) return 0;
    const clsEntry = getClassEntry(activeCls.name);
    const guide = getActiveGuide(clsEntry);
    if (!guide || !guide.hasFullDeck) return 0;

    const computed = window.computeBuilderGuideDeck(guide, getAppState().builderLevel || 1);
    if (!computed) return 0;
    const byKey = buildCardLookup(resolvedCards);
    if (!byKey.size) {
      if (typeof window.showToast === 'function') {
        window.showToast('Ability card catalog is still loading — try again in a moment.', true);
      }
      return 0;
    }
    const nextSelected = [];
    const seen = new Set();
    for (const item of computed.cards) {
      const match = resolveCardInLookup(byKey, item.name);
      if (match && match.file && !seen.has(match.file)) {
        seen.add(match.file);
        nextSelected.push(match.file);
      }
    }
    getAppState().builderSelectedCards = nextSelected;
    getAppState().builderHandLimit = clsEntry.handSize || activeCls.hand || nextSelected.length;
    getAppState().builderSubTab = 'cards';
    if (typeof window.renderBuilder === 'function') window.renderBuilder();
    if (typeof window.showToast === 'function') {
      window.showToast(`Loaded Lv ${computed.level} ${activeCls.name} deck (${nextSelected.length} cards) into hand`);
    }
    return nextSelected.length;
  };

  /**
   * Renders the Class Deck Guides sub-tab content inside #builder-guides-panel.
   */
  window.renderBuilderGuides = function renderBuilderGuides(activeCls, resolvedCards) {
    const panel = document.getElementById('builder-guides-panel');
    if (!panel) return;

    const isGuidesTab = getAppState() && getAppState().builderSubTab === 'guides';
    if (!isGuidesTab || !activeCls) {
      panel.classList.add('hidden');
      return;
    }

    const clsEntry = getClassEntry(activeCls.name);
    if (!clsEntry) {
      panel.classList.remove('hidden');
      panel.innerHTML = `<div class="text-xs text-stone-400">No community guide metadata indexed for ${escHtml(activeCls.name)}.</div>`;
      return;
    }

    const guide = getActiveGuide(clsEntry);
    const currentLv = Math.max(1, Math.min(9, Number(getAppState() && getAppState().builderLevel) || 1));
    const handLimit = clsEntry.handSize || activeCls.hand || 10;
    const byKey = buildCardLookup(resolvedCards);
    const selectedSet = new Set((getAppState() && getAppState().builderSelectedCards) || []);
    const isHighlighting = Boolean(getAppState() && getAppState().builderHighlightGuide);

    // Build selector pills (when > 1 guide exists)
    const guidePillsHtml = (clsEntry.guides && clsEntry.guides.length > 1)
      ? `<div class="flex flex-wrap items-center gap-1.5 pt-1">
          ${clsEntry.guides.map(g => {
            const active = guide && g.id === guide.id;
            return `<button type="button" data-action="builder-select-guide" data-guide-id="${escHtml(g.id)}" class="px-2.5 py-1 text-xs rounded-lg border transition-colors ${active ? 'bg-amber-600 text-stone-950 border-amber-500 font-semibold' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:border-amber-500/40'}">${escHtml(g.title)}</button>`;
          }).join('')}
        </div>`
      : '';

    // Verified community resource links bar
    const linksHtml = (clsEntry.resources || []).map(r => `
      <a href="${escHtml(r.url)}" target="_blank" rel="noopener noreferrer"
         class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/50 text-[11px] text-amber-200 transition-colors">
        <span>${escHtml(r.label)}</span>
        <span class="text-stone-500">(${escHtml(r.author)})</span>
        <span class="text-amber-400/80">↗</span>
      </a>
    `).join('');

    // Header row
    const headerHtml = `
      <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-[#3f2027]/80">
        <div class="space-y-1">
          <div class="flex flex-wrap items-center gap-2">
            <h3 class="text-sm sm:text-base font-bold text-stone-100">${escHtml(activeCls.name)} — ${escHtml(guide ? guide.title : 'Community Resources')}</h3>
            ${guide && guide.hasFullDeck
              ? '<span class="dg-badge-verified">Verified Full Lv 1–9 Deck</span>'
              : '<span class="dg-badge-snapshot">Snapshot &amp; Wiki Overview</span>'}
          </div>
          ${guide ? `<p class="text-xs text-stone-400">By <span class="text-stone-200 font-medium">${escHtml(guide.author)}</span> · Hand Size <span class="text-amber-300 font-semibold">${handLimit}</span> · Viewing for <span class="text-amber-300 font-semibold">Level ${currentLv}</span></p>` : ''}
          ${guidePillsHtml}
        </div>
        <div class="flex flex-wrap items-center gap-1.5">
          ${clsEntry.wikiUrl ? `<a href="${escHtml(clsEntry.wikiUrl)}" target="_blank" rel="noopener noreferrer" class="px-2.5 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/50 text-xs font-medium text-amber-200 transition-colors">r/Gloomhaven Wiki ↗</a>` : ''}
        </div>
      </div>
    `;

    // FULL DECK 2-COLUMN LAYOUT
    if (guide && guide.hasFullDeck) {
      const computed = window.computeBuilderGuideDeck(guide, currentLv);
      // Sort deck nicely: Lv 2+ picks (highest first or ascending) + Lv 1/X staples
      const deckItems = (computed ? computed.cards : []).map(item => {
        const cardMeta = resolveCardInLookup(byKey, item.name);
        const officialLv = cardMeta ? String(cardMeta.level) : (item.pickedAt > 1 ? String(item.pickedAt) : '1');
        const inHand = Boolean(cardMeta && selectedSet.has(cardMeta.file));
        return {
          name: item.name,
          officialLv,
          pickedAt: item.pickedAt,
          isNewAtCurrent: item.isNewAtCurrent,
          inHand
        };
      });

      // Sort: Level 2+ ascending, then Level 1, then Level X
      const lvRank = lv => lv === '1' ? 1 : (lv === 'X' ? 1.5 : Number(lv) || 1);
      deckItems.sort((a, b) => lvRank(a.officialLv) - lvRank(b.officialLv) || a.name.localeCompare(b.name));

      const inHandCount = deckItems.filter(d => d.inHand).length;

      const deckRowsHtml = deckItems.map(item => {
        const lvPillCls = item.isNewAtCurrent
          ? 'dg-lv-pill is-new'
          : (item.officialLv === '1' || item.officialLv === 'X' ? 'dg-lv-pill' : 'dg-lv-pill is-up');
        return `
          <div class="dg-card-row ${item.isNewAtCurrent ? 'is-new' : ''}">
            <div class="flex items-center gap-2 min-w-0">
              <span class="${lvPillCls}">${item.officialLv === 'X' ? 'Lv X' : 'Lv ' + escHtml(item.officialLv)}</span>
              <span class="text-xs font-medium ${item.isNewAtCurrent ? 'text-amber-200' : 'text-stone-100'} truncate">${escHtml(item.name)}</span>
              ${item.isNewAtCurrent ? '<span class="text-[10px] font-semibold text-amber-400 shrink-0">NEW</span>' : ''}
            </div>
            ${item.inHand
              ? '<span class="text-[10px] font-semibold text-emerald-400 shrink-0">In Hand ✓</span>'
              : '<span class="text-[10px] text-stone-500 shrink-0">—</span>'}
          </div>
        `;
      }).join('');

      const cutHtml = (guide.cutAtLv1 && guide.cutAtLv1.length)
        ? `<div class="pt-2 border-t border-[#3f2027]/70 text-[11px] text-stone-400">
            <span class="font-semibold text-stone-300">Cut at Lv 1 (Sideboard):</span> ${guide.cutAtLv1.map(escHtml).join(', ')}
          </div>`
        : '';

      const levelRowsHtml = (guide.levelUps || []).map(step => {
        const reached = step.level <= currentLv;
        const isCurrent = step.level === currentLv;
        const rowCls = isCurrent ? 'is-current' : (reached ? 'is-reached' : 'is-future');
        const pillCls = isCurrent ? 'dg-lv-pill is-new' : (reached ? 'dg-lv-pill is-up' : 'dg-lv-pill');
        return `
          <tr class="${rowCls}">
            <td class="whitespace-nowrap">
              <span class="${pillCls}">Lv ${step.level}</span>
            </td>
            <td>
              <div class="text-xs font-semibold ${isCurrent ? 'text-amber-200' : 'text-stone-100'}">${escHtml(step.pick)}</div>
              ${step.alt ? `<div class="text-[10px] text-stone-400">Alt: ${escHtml(step.alt)}</div>` : ''}
            </td>
            <td>
              <span class="dg-drop-text">− ${escHtml(step.drop)}</span>
            </td>
            <td class="text-[11px] text-stone-300 leading-relaxed">${escHtml(step.note)}</td>
          </tr>
        `;
      }).join('');

      panel.classList.remove('hidden');
      panel.innerHTML = `
        ${headerHtml}
        <p class="text-xs text-stone-300 leading-relaxed">${escHtml(guide.summary)}</p>

        <div class="dg-grid">
          <!-- LEFT COLUMN: Recommended Full Deck at Level X -->
          <div class="dg-panel dg-deck-panel space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold uppercase tracking-wider text-amber-300">Recommended Deck · Lv ${currentLv}</div>
                <div class="text-[11px] text-stone-400">${deckItems.length} / ${handLimit} cards · ${inHandCount} currently in your hand</div>
              </div>
              <div class="flex flex-wrap items-center gap-1.5">
                <button type="button" data-action="builder-load-guide-deck" class="px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-amber-600 hover:bg-amber-500 text-stone-950 shadow transition-colors">
                  Load Lv ${currentLv} Deck
                </button>
                <button type="button" data-action="builder-toggle-guide-highlight" class="px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${isHighlighting ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/60 font-semibold' : 'bg-[#211216] text-stone-300 border-[#3f2027] hover:border-emerald-500/40'}">
                  ${isHighlighting ? 'Highlighted ✓' : 'Highlight in Cards'}
                </button>
              </div>
            </div>

            <div class="space-y-1.5">${deckRowsHtml}</div>
            ${cutHtml}

            ${guide.perksNote ? `
              <div class="pt-2 border-t border-[#3f2027]/70 space-y-1">
                <div class="text-[10px] font-bold uppercase tracking-wider text-amber-300/90">Perk Priority</div>
                <p class="text-[11px] text-stone-300 leading-relaxed">${escHtml(guide.perksNote)}</p>
              </div>
            ` : ''}
          </div>

          <!-- RIGHT COLUMN: Compact Lv 2 -> Lv 9 Level-Up Path -->
          <div class="dg-panel overflow-hidden">
            <div class="px-3.5 py-2.5 border-b border-[#3f2027] flex flex-wrap items-center justify-between gap-2">
              <div class="text-xs font-bold uppercase tracking-wider text-amber-300">Level-Up Path (Lv 2 → Lv 9)</div>
              <div class="text-[11px] text-stone-400">Change Level dropdown above to preview any level</div>
            </div>
            <div class="dg-table-wrap">
              <table class="dg-table">
                <thead>
                  <tr>
                    <th>Lv</th>
                    <th>Pick</th>
                    <th>Drop</th>
                    <th>Why</th>
                  </tr>
                </thead>
                <tbody>${levelRowsHtml}</tbody>
              </table>
            </div>
          </div>
        </div>

        <div class="pt-2 border-t border-[#3f2027]/70 flex flex-wrap items-center gap-2">
          <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-400 mr-1">Verified Sources:</span>
          ${linksHtml}
        </div>
      `;
      return;
    }

    // HONEST FALLBACK LAYOUT (No full Lv 1-9 written guide indexed yet)
    const overviewCardsHtml = (clsEntry.guides || []).map(g => `
      <div class="rounded-xl border border-[#3f2027] bg-[#160b0e] p-3.5 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-amber-200">${escHtml(g.title)}</div>
          <span class="text-[11px] text-stone-400">${escHtml(g.author)}</span>
        </div>
        <p class="text-xs text-stone-300 leading-relaxed">${escHtml(g.summary)}</p>
        ${g.playstyleNote ? `<p class="text-[11px] text-stone-400 leading-relaxed"><span class="font-semibold text-stone-300">Notes:</span> ${escHtml(g.playstyleNote)}</p>` : ''}
      </div>
    `).join('');

    panel.classList.remove('hidden');
    panel.innerHTML = `
      ${headerHtml}
      <div class="dg-notice">
        No full Lv 1–9 written deck guide is indexed yet for <span class="font-semibold">${escHtml(activeCls.name)}</span>. Ex Cineribus only shows verified community decks and never fabricates card lists — use the official community snapshots and r/Gloomhaven GH2e Wiki links below.
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${overviewCardsHtml}
      </div>
      <div class="pt-2 border-t border-[#3f2027]/70 flex flex-wrap items-center gap-2">
        <span class="text-[10px] font-semibold uppercase tracking-wider text-stone-400 mr-1">Verified Community Links:</span>
        ${linksHtml}
      </div>
    `;
  };
})();
