/* Ex Cineribus — Milestone 5 (Tier 1 + Tier 2): Deck Inspectors & Action Log / Redo
 * Shared modular companion to js/combat-ux.js for both index.html and player.html.
 * Features:
 *  - Monster / Ally AMD Inspector (Bless/Curse counts, discard pile, peek top N, send to bottom, return last draw, reshuffle)
 *  - Monster Ability Deck Inspector (remaining/discard counts, peek top N, send to bottom, draw specific card, reshuffle)
 *  - Action Log & Redo Stack (last 20 labeled actions with one-click rollback)
 */
(function () {
  'use strict';

  function getAmdCounts(deck) {
    const draw = (deck && Array.isArray(deck.draw)) ? deck.draw : [];
    const discard = (deck && Array.isArray(deck.discard)) ? deck.discard : [];
    let bless = 0;
    let curse = 0;
    draw.forEach((c) => {
      const s = String(c || '');
      if (s.includes('Bless')) bless++;
      else if (s.includes('Curse')) curse++;
    });
    return { remaining: draw.length, discardCount: discard.length, bless, curse };
  }

  function openAmdInspector(opts) {
    const { deckKey, label, combatState, pushUndo, saveState, render, shuffleArr, isOneShotAmdCard, getAttackCardUrl, escapeHtml, showToast } = opts;
    const zModal = document.getElementById('combat-zoom-modal');
    const zTitle = document.getElementById('combat-zoom-title');
    const zBody = document.getElementById('combat-zoom-body');
    if (!zModal || !zBody) return;

    let peekCount = 0;

    function renderModal() {
      const deck = combatState[deckKey];
      if (!deck) return;
      const counts = getAmdCounts(deck);
      const drawPile = deck.draw || [];
      const discardPile = deck.discard || [];
      const topCards = peekCount > 0 ? drawPile.slice(-peekCount).reverse() : [];

      if (zTitle) zTitle.textContent = `${label} Inspector (${counts.remaining} left)`;
      zBody.innerHTML = `
        <div class="w-full max-w-lg space-y-3 text-left" data-amd-inspector="${escapeHtml(deckKey)}">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#3f2027] bg-black/60 px-3 py-2 text-xs">
            <div class="flex flex-wrap items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-200 font-semibold">Draw: ${counts.remaining}</span>
              <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-300">Discard: ${counts.discardCount}</span>
              <span class="px-2 py-0.5 rounded bg-amber-950/70 border border-amber-500/50 text-amber-200 font-semibold">✦ Bless: ${counts.bless}</span>
              <span class="px-2 py-0.5 rounded bg-purple-950/70 border border-purple-500/50 text-purple-200 font-semibold">☠ Curse: ${counts.curse}</span>
            </div>
            <div class="flex items-center gap-1.5">
              ${(deck.lastDrawn && deck.lastDrawn.length) ? `<button type="button" data-insp-act="return-last" class="px-2 py-1 rounded border border-sky-500/50 bg-sky-950/60 hover:bg-sky-900 text-sky-200 text-[11px] font-semibold">↩ Return Last</button>` : ''}
              <button type="button" data-insp-act="shuffle" class="px-2 py-1 rounded border border-amber-500/55 bg-amber-950/60 hover:bg-amber-800 text-amber-100 text-[11px] font-semibold">↻ Shuffle</button>
            </div>
          </div>

          <div class="rounded-xl border border-[#3f2027] bg-[#1a0d11]/95 p-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Peek Top of Draw Pile</span>
              <div class="flex items-center gap-1">
                ${[1, 3, 5].map((n) => `<button type="button" data-insp-act="peek" data-n="${n}" class="px-2 py-0.5 rounded border text-[11px] font-semibold ${peekCount === n ? 'border-amber-400 bg-amber-500/25 text-amber-100' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">Top ${n}</button>`).join('')}
                ${peekCount > 0 ? `<button type="button" data-insp-act="peek" data-n="0" class="px-2 py-0.5 rounded border border-[#3f2027] bg-black/50 text-stone-400 hover:text-white text-[11px]">Hide</button>` : ''}
              </div>
            </div>
            ${topCards.length ? `
              <div class="space-y-1.5">
                ${topCards.map((c, idx) => `
                  <div class="flex items-center justify-between gap-2 rounded-lg border border-amber-500/35 bg-black/60 px-2.5 py-1.5">
                    <div class="flex items-center gap-2">
                      <span class="text-[11px] font-bold text-amber-300 w-5">#${idx + 1}</span>
                      <img src="${getAttackCardUrl(c)}" alt="${escapeHtml(c)}" class="h-9 w-auto rounded border border-amber-500/40 object-contain" />
                      <span class="text-xs font-semibold text-white">${escapeHtml(c)}</span>
                    </div>
                    <div class="flex items-center gap-1">
                      ${idx > 0 ? `<button type="button" data-insp-act="move-up" data-top-idx="${idx}" title="Move closer to top" class="px-1.5 py-0.5 rounded border border-stone-600 bg-stone-900 hover:bg-stone-800 text-stone-200 text-[11px]">↑</button>` : ''}
                      <button type="button" data-insp-act="to-bottom" data-top-idx="${idx}" class="px-2 py-0.5 rounded border border-red-500/50 bg-red-950/60 hover:bg-red-800 text-red-100 text-[10px] font-semibold">Bottom</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="text-[11px] text-stone-400">Tap Top 1, 3, or 5 to inspect upcoming modifier cards (e.g., for scouting abilities or items).</div>`}
          </div>

          <div class="rounded-xl border border-[#3f2027] bg-black/55 p-3 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-stone-300">Discard Pile (${discardPile.length})</div>
            ${discardPile.length ? `
              <div class="flex flex-wrap gap-1.5">
                ${discardPile.slice().reverse().map((c) => `<span class="px-2 py-0.5 rounded bg-stone-900/90 border border-[#3f2027] text-[11px] text-stone-200">${escapeHtml(c)}</span>`).join('')}
              </div>
            ` : `<div class="text-[11px] text-stone-500">No cards discarded yet.</div>`}
          </div>
        </div>
      `;

      zBody.querySelectorAll('[data-insp-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.inspAct;
          if (act === 'peek') {
            peekCount = Number(btn.dataset.n || 0);
            renderModal();
            return;
          }
          if (act === 'shuffle') {
            pushUndo(`Shuffle ${label}`);
            deck.draw = shuffleArr((deck.draw || []).concat((deck.discard || []).filter((c) => !isOneShotAmdCard(c))));
            deck.discard = [];
            deck.lastDrawn = [];
            deck.needsShuffle = false;
            peekCount = 0;
            saveState(); render(); renderModal();
            showToast(`${label} reshuffled`);
            return;
          }
          if (act === 'return-last') {
            if (!deck.lastDrawn || !deck.lastDrawn.length) return;
            pushUndo(`Return last ${label} card`);
            const returned = deck.lastDrawn.pop();
            if (!isOneShotAmdCard(returned) && deck.discard && deck.discard.length) {
              const dIdx = deck.discard.lastIndexOf(returned);
              if (dIdx >= 0) deck.discard.splice(dIdx, 1);
            }
            deck.draw.push(returned);
            saveState(); render(); renderModal();
            showToast(`Returned ${returned} to top of ${label}`);
            return;
          }
          if (act === 'to-bottom') {
            const topIdx = Number(btn.dataset.topIdx);
            const arrIdx = deck.draw.length - 1 - topIdx;
            if (arrIdx < 0 || arrIdx >= deck.draw.length) return;
            pushUndo(`Send ${label} card to bottom`);
            const [card] = deck.draw.splice(arrIdx, 1);
            deck.draw.unshift(card);
            saveState(); render(); renderModal();
            showToast(`Sent ${card} to bottom of ${label}`);
            return;
          }
          if (act === 'move-up') {
            const topIdx = Number(btn.dataset.topIdx);
            const arrIdx = deck.draw.length - 1 - topIdx;
            const higherIdx = arrIdx + 1;
            if (arrIdx < 0 || higherIdx >= deck.draw.length) return;
            pushUndo(`Reorder ${label} top cards`);
            const tmp = deck.draw[arrIdx];
            deck.draw[arrIdx] = deck.draw[higherIdx];
            deck.draw[higherIdx] = tmp;
            saveState(); render(); renderModal();
          }
        });
      });
    }

    renderModal();
    zModal.classList.remove('hidden');
  }

  function openAbilityDeckInspector(opts) {
    const { actor, pushUndo, saveState, render, shuffleArr, escapeHtml, showToast } = opts;
    const zModal = document.getElementById('combat-zoom-modal');
    const zTitle = document.getElementById('combat-zoom-title');
    const zBody = document.getElementById('combat-zoom-body');
    if (!actor || !zModal || !zBody) return;

    let peekCount = 0;

    function renderModal() {
      const drawPile = Array.isArray(actor.abilityDeck) ? actor.abilityDeck : [];
      const discardPile = Array.isArray(actor.abilityDiscard) ? actor.abilityDiscard : [];
      const topCards = peekCount > 0 ? drawPile.slice(-peekCount).reverse() : [];

      if (zTitle) zTitle.textContent = `${actor.name} — Ability Deck (${drawPile.length} left)`;
      zBody.innerHTML = `
        <div class="w-full max-w-lg space-y-3 text-left" data-ability-inspector="${escapeHtml(actor.id)}">
          <div class="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#3f2027] bg-black/60 px-3 py-2 text-xs">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-200 font-semibold">Draw: ${drawPile.length}</span>
              <span class="px-2 py-0.5 rounded bg-stone-900 border border-stone-700 text-stone-300">Discard: ${discardPile.length}</span>
              ${actor.needsAbilityShuffle ? `<span class="px-2 py-0.5 rounded bg-amber-950/70 border border-amber-500/50 text-amber-200 text-[11px] font-semibold">Shuffle Pending</span>` : ''}
            </div>
            <button type="button" data-ab-act="shuffle" class="px-2.5 py-1 rounded border border-amber-500/55 bg-amber-950/60 hover:bg-amber-800 text-amber-100 text-[11px] font-semibold">↻ Shuffle Deck</button>
          </div>

          <div class="rounded-xl border border-[#3f2027] bg-[#1a0d11]/95 p-3 space-y-2">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-amber-300">Peek Upcoming Ability Cards</span>
              <div class="flex items-center gap-1">
                ${[1, 3].map((n) => `<button type="button" data-ab-act="peek" data-n="${n}" class="px-2 py-0.5 rounded border text-[11px] font-semibold ${peekCount === n ? 'border-amber-400 bg-amber-500/25 text-amber-100' : 'border-[#3f2027] bg-black/50 text-stone-300 hover:text-white'}">Top ${n}</button>`).join('')}
                ${peekCount > 0 ? `<button type="button" data-ab-act="peek" data-n="0" class="px-2 py-0.5 rounded border border-[#3f2027] bg-black/50 text-stone-400 hover:text-white text-[11px]">Hide</button>` : ''}
              </div>
            </div>
            ${topCards.length ? `
              <div class="space-y-1.5">
                ${topCards.map((c, idx) => `
                  <div class="flex items-center justify-between gap-2 rounded-lg border border-amber-500/35 bg-black/60 px-2.5 py-1.5 text-xs">
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="font-bold text-amber-300 shrink-0">#${idx + 1}</span>
                      <span class="px-1.5 py-0.5 rounded bg-stone-900 border border-stone-700 font-bold text-amber-200 shrink-0">${String(c[3] || 50).padStart(2, '0')}</span>
                      <span class="font-semibold text-white truncate">${escapeHtml(c[0] || 'Card')}</span>
                      ${c[2] ? `<span class="text-[10px] text-amber-300 shrink-0" title="Shuffle card">↻</span>` : ''}
                    </div>
                    <div class="flex items-center gap-1 shrink-0">
                      <button type="button" data-ab-act="draw-this" data-top-idx="${idx}" class="px-2 py-0.5 rounded border border-emerald-500/55 bg-emerald-950/60 hover:bg-emerald-800 text-emerald-100 text-[10px] font-semibold">Draw</button>
                      <button type="button" data-ab-act="to-bottom" data-top-idx="${idx}" class="px-2 py-0.5 rounded border border-red-500/50 bg-red-950/60 hover:bg-red-800 text-red-100 text-[10px] font-semibold">Bottom</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : `<div class="text-[11px] text-stone-400">Tap Top 1 or Top 3 to peek at upcoming monster ability cards.</div>`}
          </div>

          <div class="rounded-xl border border-[#3f2027] bg-black/55 p-3 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-stone-300">Discarded (${discardPile.length})</div>
            ${discardPile.length ? `
              <div class="flex flex-wrap gap-1.5">
                ${discardPile.slice().reverse().map((c) => `<span class="px-2 py-0.5 rounded bg-stone-900/90 border border-[#3f2027] text-[11px] text-stone-200">${String(c[3] || 50).padStart(2, '0')} · ${escapeHtml(c[0] || '')}${c[2] ? ' ↻' : ''}</span>`).join('')}
              </div>
            ` : `<div class="text-[11px] text-stone-500">No ability cards discarded yet.</div>`}
          </div>
        </div>
      `;

      zBody.querySelectorAll('[data-ab-act]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.abAct;
          if (act === 'peek') {
            peekCount = Number(btn.dataset.n || 0);
            renderModal();
            return;
          }
          if (act === 'shuffle') {
            pushUndo(`Shuffle ${actor.name} deck`);
            const combined = (actor.abilityDeck || []).concat(actor.abilityDiscard || []);
            actor.abilityDeck = shuffleArr(combined);
            actor.abilityDiscard = [];
            actor.needsAbilityShuffle = false;
            peekCount = 0;
            saveState(); render(); renderModal();
            showToast(`${actor.name} ability deck reshuffled`);
            return;
          }
          if (act === 'to-bottom') {
            const topIdx = Number(btn.dataset.topIdx);
            const arrIdx = actor.abilityDeck.length - 1 - topIdx;
            if (arrIdx < 0 || arrIdx >= actor.abilityDeck.length) return;
            pushUndo(`Send ${actor.name} card to bottom`);
            const [card] = actor.abilityDeck.splice(arrIdx, 1);
            actor.abilityDeck.unshift(card);
            saveState(); render(); renderModal();
            showToast(`Sent ${card[0]} to bottom of ${actor.name} deck`);
            return;
          }
          if (act === 'draw-this') {
            const topIdx = Number(btn.dataset.topIdx);
            const arrIdx = actor.abilityDeck.length - 1 - topIdx;
            if (arrIdx < 0 || arrIdx >= actor.abilityDeck.length) return;
            pushUndo(`Draw ${actor.name}: ${actor.abilityDeck[arrIdx][0]}`);
            const [card] = actor.abilityDeck.splice(arrIdx, 1);
            actor.abilityDiscard = actor.abilityDiscard || [];
            actor.abilityDiscard.push(card);
            const title = card[0] || '';
            const shuffleFlag = Boolean(card[2]);
            const init = Number(card[3] || 50);
            actor.initiative = init;
            actor.drawnCardData = { nr: card[1] || '', title, shuffle: shuffleFlag, init, lines: card.slice(4), baseStats: actor.normalStats || { move: 2, attack: 2 } };
            actor.drawnCard = `${init} · ${title}`;
            if (shuffleFlag) actor.needsAbilityShuffle = true;
            if (window.CombatUX) window.CombatUX.markActorFlipped(actor.id);
            saveState(); render();
            zModal.classList.add('hidden');
            showToast(`Drew ${title} (${init}) for ${actor.name}`);
          }
        });
      });
    }

    renderModal();
    zModal.classList.remove('hidden');
  }

  function openActionLogModal(opts) {
    const { undoStack, redoStack, onRollback, onRedo, escapeHtml } = opts;
    const zModal = document.getElementById('combat-zoom-modal');
    const zTitle = document.getElementById('combat-zoom-title');
    const zBody = document.getElementById('combat-zoom-body');
    if (!zModal || !zBody) return;

    const entries = (undoStack || []).map((item, idx) => {
      if (typeof item === 'string') return { idx, label: `Combat state #${idx + 1}`, time: '' };
      const t = item.ts ? new Date(item.ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '';
      return { idx, label: item.label || `Combat action #${idx + 1}`, time: t };
    }).reverse().slice(0, 20);

    if (zTitle) zTitle.textContent = `Combat Action Log (${undoStack.length} undo · ${(redoStack || []).length} redo)`;
    zBody.innerHTML = `
      <div class="w-full max-w-md space-y-2.5 text-left" data-action-log-modal="1">
        <div class="flex items-center justify-between gap-2 text-xs text-stone-300">
          <span>Newest actions first. Tap <strong>Rollback</strong> to revert to before any step.</span>
          ${(redoStack && redoStack.length) ? `<button type="button" data-log-redo="1" class="px-2.5 py-1 rounded border border-emerald-500/55 bg-emerald-950/60 hover:bg-emerald-800 text-emerald-100 text-[11px] font-semibold shrink-0">↷ Redo (${redoStack.length})</button>` : ''}
        </div>
        ${entries.length ? `
          <div class="space-y-1.5 max-h-[55vh] overflow-y-auto pr-1">
            ${entries.map((e, revIdx) => {
              const stepsBack = revIdx + 1;
              return `
                <div class="flex items-center justify-between gap-2 rounded-lg border border-[#3f2027] bg-black/60 px-2.5 py-1.5 text-xs">
                  <div class="min-w-0">
                    <div class="font-semibold text-stone-100 truncate">${escapeHtml(e.label)}</div>
                    ${e.time ? `<div class="text-[10px] text-stone-400">${escapeHtml(e.time)}</div>` : ''}
                  </div>
                  <button type="button" data-log-rollback="${stepsBack}" class="px-2 py-1 rounded border border-amber-500/50 bg-amber-950/50 hover:bg-amber-800 text-amber-100 text-[11px] font-semibold shrink-0">Rollback (${stepsBack})</button>
                </div>
              `;
            }).join('')}
          </div>
        ` : `<div class="rounded-lg border border-dashed border-[#3f2027] bg-black/40 p-4 text-center text-xs text-stone-400">No combat actions recorded yet.</div>`}
      </div>
    `;

    const redoBtn = zBody.querySelector('[data-log-redo]');
    if (redoBtn && typeof onRedo === 'function') {
      redoBtn.addEventListener('click', () => {
        onRedo();
        zModal.classList.add('hidden');
      });
    }
    zBody.querySelectorAll('[data-log-rollback]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const steps = Number(btn.dataset.logRollback || 1);
        if (typeof onRollback === 'function') onRollback(steps);
        zModal.classList.add('hidden');
      });
    });

    zModal.classList.remove('hidden');
  }

  window.CombatDecksLog = {
    getAmdCounts,
    openAmdInspector,
    openAbilityDeckInspector,
    openActionLogModal
  };
})();
