/* Ex Cineribus — Milestone 5: Track A Combat UX Polish (Shared Master + Player Module)
 * Features:
 *  1. Swipe / Drag HP Adjustments on party bars, summons, and monster/boss standees
 *  2. 3D Card Flip Animations for Monster Ability Cards & Attack Modifier Deck draws
 *  3. Boss Special Rules Polish (inline Special 1/2 expansion, immunity icons, quick-peek modal, HP formula badge)
 *  4. Table-Speed Ergonomics (end-of-round ability deck auto-reshuffle, keyboard shortcuts, undo badge, active-turn scroll)
 */
(function () {
  'use strict';

  const FLIP_TTL_MS = 850;
  const FLASH_TTL_MS = 650;
  const SWIPE_DEADZONE_PX = 8;
  const SWIPE_STEP_PX = 18;

  const KNOWN_IMMUNITY_ICONS = new Set([
    'muddle', 'poison', 'disarm', 'stun', 'immobilize', 'curse', 'wound',
    'bane', 'brittle', 'push', 'pull', 'pierce', 'impair', 'infect', 'plague'
  ]);

  const flippedActors = new Map();
  const flippedAmd = new Map();
  const hpFlashMap = new Map();
  const lockoutMap = new Map();
  const ELEMENT_HOTKEYS = ['fire', 'ice', 'air', 'earth', 'light', 'dark'];
  let initialized = false;
  let uxHooks = null;

  function now() {
    return Date.now();
  }

  function markActorFlipped(actorId) {
    if (!actorId) return;
    flippedActors.set(String(actorId), now() + FLIP_TTL_MS);
  }

  function markActorsFlipped(actorIds) {
    if (!Array.isArray(actorIds)) return;
    const exp = now() + FLIP_TTL_MS;
    actorIds.forEach((id) => {
      if (id) flippedActors.set(String(id), exp);
    });
  }

  function consumeActorFlipped(actorId) {
    if (!actorId) return false;
    const key = String(actorId);
    const exp = flippedActors.get(key);
    if (!exp) return false;
    flippedActors.delete(key);
    return exp >= now();
  }

  function markAmdFlipped(deckKey) {
    if (!deckKey) return;
    flippedAmd.set(String(deckKey), now() + FLIP_TTL_MS);
  }

  function consumeAmdFlipped(deckKey) {
    if (!deckKey) return false;
    const key = String(deckKey);
    const exp = flippedAmd.get(key);
    if (!exp) return false;
    flippedAmd.delete(key);
    return exp >= now();
  }

  function markHpFlash(flashKey, delta) {
    if (!flashKey || !delta) return;
    hpFlashMap.set(String(flashKey), {
      cls: delta > 0 ? 'combat-hp-flash-heal' : 'combat-hp-flash-dmg',
      exp: now() + FLASH_TTL_MS
    });
  }

  function consumeHpFlashClass(flashKey) {
    if (!flashKey) return '';
    const key = String(flashKey);
    const rec = hpFlashMap.get(key);
    if (!rec) return '';
    hpFlashMap.delete(key);
    return rec.exp >= now() ? rec.cls : '';
  }

  function getBossLevelEntry(actor, level) {
    if (!actor || !actor.monsterKey || typeof XHAVEN_GH2 === 'undefined') return null;
    const mDef = XHAVEN_GH2.monsters && XHAVEN_GH2.monsters[actor.monsterKey];
    if (!mDef || !Array.isArray(mDef.levels)) return null;
    const lvl = Math.max(0, Number(level ?? 2));
    return mDef.levels[lvl] || mDef.levels[0] || null;
  }

  function getBossSpecialData(actor, level) {
    const entry = getBossLevelEntry(actor, level);
    const nSt = actor && actor.normalStats ? actor.normalStats : null;
    const special1 = Array.isArray(entry && entry.special1)
      ? entry.special1.slice()
      : (Array.isArray(nSt && nSt.special1) ? nSt.special1.slice() : []);
    const special2 = Array.isArray(entry && entry.special2)
      ? entry.special2.slice()
      : (Array.isArray(nSt && nSt.special2) ? nSt.special2.slice() : []);
    const healthFormula = (entry && typeof entry.health === 'string')
      ? entry.health
      : (nSt && nSt.healthFormula ? String(nSt.healthFormula) : '');
    const immunities = Array.isArray(nSt && nSt.immunities)
      ? nSt.immunities.slice()
      : (Array.isArray(entry && entry.immunities) ? entry.immunities.map((x) => String(x).replace(/%/g, '')) : []);
    return { special1, special2, healthFormula, immunities };
  }

  function resolveBossCardLines(actor, lines, level) {
    if (!actor || !actor.isBoss || !Array.isArray(lines)) return lines || [];
    const data = getBossSpecialData(actor, level);
    const out = [];
    lines.forEach((rawLine) => {
      const m = String(rawLine || '').trim().match(/^Special\s*([12])$/i);
      if (!m) {
        out.push(rawLine);
        return;
      }
      const num = m[1];
      const spLines = num === '1' ? data.special1 : data.special2;
      out.push(`__BOSS_SPECIAL_HDR__:Special ${num}`);
      if (spLines.length) {
        spLines.forEach((sl) => out.push(sl));
      } else {
        out.push(`^See Scenario Book (Special ${num})`);
      }
    });
    return out;
  }

  function renderBossImmunitiesHtml(immunities, getAbilityIconUrl, escapeHtml) {
    if (!Array.isArray(immunities) || !immunities.length) return '';
    const chips = immunities.map((raw) => {
      const clean = String(raw || '').replace(/%/g, '').trim();
      const key = clean.toLowerCase();
      if (KNOWN_IMMUNITY_ICONS.has(key) && typeof getAbilityIconUrl === 'function') {
        return `<span class="inline-flex items-center gap-0.5 px-1 py-0.5 rounded bg-black/75 border border-amber-400/55" title="Immune to ${escapeHtml(clean)}"><img src="${getAbilityIconUrl(key + '.png')}" alt="${escapeHtml(clean)}" class="w-4 h-4 object-contain contrast-125" /></span>`;
      }
      return `<span class="px-1.5 py-0.5 rounded bg-black/75 border border-amber-400/55 text-[10px] font-semibold text-amber-200">${escapeHtml(clean)}</span>`;
    }).join('');
    return `<div class="flex flex-wrap items-center gap-1 pt-0.5" data-boss-immunities="1"><span class="text-[10px] font-bold uppercase tracking-wide text-amber-200 drop-shadow-[0_1px_2px_rgba(0,0,0,0.95)]">Immune:</span>${chips}</div>`;
  }

  function openBossSpecialsModal(actor, level, playerCount, renderAbilityCardContent, escapeHtml, getAbilityIconUrl) {
    const zModal = document.getElementById('combat-zoom-modal');
    const zTitle = document.getElementById('combat-zoom-title');
    const zBody = document.getElementById('combat-zoom-body');
    if (!actor || !zModal || !zBody) return;

    const data = getBossSpecialData(actor, level);
    const baseStats = actor.normalStats || { move: 2, attack: 2 };
    const C = Number(playerCount || 4);
    const formulaBadge = data.healthFormula
      ? `<span class="px-2 py-0.5 rounded bg-red-950/75 border border-red-400/55 text-xs font-semibold text-red-200">${C}P Scaling: ${escapeHtml(data.healthFormula)} = ${baseStats.health || '?'} HP</span>`
      : '';
    const immHtml = data.immunities.length
      ? renderBossImmunitiesHtml(data.immunities, getAbilityIconUrl, escapeHtml)
      : '<span class="text-xs text-stone-400">No condition immunities</span>';

    const renderBlock = (label, spLines) => {
      if (!spLines.length) {
        return `
          <div class="rounded-xl border border-[#3f2027] bg-black/55 p-3">
            <div class="text-xs font-bold uppercase tracking-wider text-amber-300 mb-1.5">${label}</div>
            <div class="text-xs text-stone-300">Refer to the Scenario Book for ${label} rules.</div>
          </div>
        `;
      }
      const rendered = typeof renderAbilityCardContent === 'function'
        ? renderAbilityCardContent(spLines, baseStats)
        : { bodyHtml: spLines.map((l) => `<div>${escapeHtml(l)}</div>`).join('') };
      return `
        <div class="rounded-xl border border-amber-500/45 bg-[#1b0e12]/95 p-3.5 space-y-2">
          <div class="flex items-center justify-between">
            <span class="px-2 py-0.5 rounded-full bg-red-900/75 border border-amber-400/60 text-[11px] font-bold uppercase tracking-wider text-amber-200">${label}</span>
          </div>
          <div class="flex flex-col items-center justify-center gap-1 text-center py-1">${rendered.bodyHtml}</div>
        </div>
      `;
    };

    if (zTitle) zTitle.textContent = `${actor.name} — Boss Specials & Rules (Lv ${level})`;
    zBody.innerHTML = `
      <div class="w-full max-w-md space-y-3 text-left" data-boss-specials-sheet="1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          ${formulaBadge}
          ${immHtml}
        </div>
        ${renderBlock('Special 1', data.special1)}
        ${renderBlock('Special 2', data.special2)}
      </div>
    `;
    zModal.classList.remove('hidden');
  }

  function reshuffleMarkedMonsterDecks(actors, shuffleFn) {
    if (!Array.isArray(actors) || typeof shuffleFn !== 'function') return [];
    const reshuffledNames = [];
    actors.forEach((a) => {
      if (a && a.kind === 'monster' && a.needsAbilityShuffle) {
        const combined = (a.abilityDeck || []).concat(a.abilityDiscard || []);
        if (combined.length) {
          a.abilityDeck = shuffleFn(combined);
          a.abilityDiscard = [];
        }
        a.needsAbilityShuffle = false;
        reshuffledNames.push(a.name || a.monsterKey || 'Monster');
      }
    });
    return reshuffledNames;
  }

  function isLockedOut(key, durationMs = 320) {
    const t = now();
    const until = lockoutMap.get(String(key)) || 0;
    if (t < until) return true;
    lockoutMap.set(String(key), t + durationMs);
    return false;
  }

  function getTimerNotesForRound(scenarioNumber, round, isStartOfRound, playerCount, resolveNoteFn) {
    if (typeof XHAVEN_GH2 === 'undefined' || !XHAVEN_GH2.scenarioMeta) return [];
    const meta = XHAVEN_GH2.scenarioMeta[String(scenarioNumber)];
    if (!meta || !Array.isArray(meta.special)) return [];
    const notes = [];
    meta.special.forEach((rule) => {
      if (!rule || rule.type !== 'Timer') return;
      if (Boolean(rule.startOfRound) !== Boolean(isStartOfRound)) return;
      const rounds = Array.isArray(rule.list) ? rule.list.map(Number) : [];
      if (rounds.includes(Number(round)) || rounds.includes(-1)) {
        const raw = rule.note || rule.name || '';
        if (raw) {
          notes.push(typeof resolveNoteFn === 'function' ? resolveNoteFn(raw, playerCount) : raw);
        }
      }
    });
    return notes;
  }

  function syncUndoBadge(undoLen, redoLen) {
    const btn = document.getElementById('combat-undo-btn');
    if (btn) {
      const count = Math.max(0, Number(undoLen || 0));
      btn.textContent = count > 0 ? `↶ Undo (${count})` : '↶ Undo';
      btn.title = count > 0 ? `Undo last combat action (${count} saved) — Hotkey: Z / Ctrl+Z` : 'Nothing to undo';
    }
    const rBtn = document.getElementById('combat-redo-btn');
    if (rBtn) {
      const rCount = Math.max(0, Number(redoLen || 0));
      rBtn.textContent = rCount > 0 ? `↷ Redo (${rCount})` : '↷ Redo';
      rBtn.disabled = rCount === 0;
      rBtn.classList.toggle('opacity-45', rCount === 0);
      rBtn.title = rCount > 0 ? `Redo (${rCount} available) — Hotkey: Ctrl+Y` : 'Nothing to redo';
    }
  }

  function scrollToActiveActor() {
    const listEl = document.getElementById('combat-actors-list');
    if (!listEl) return;
    const activeEl = listEl.querySelector('.ring-teal-300\\/90, .border-teal-400\\/80');
    if (activeEl && typeof activeEl.scrollIntoView === 'function') {
      try {
        activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } catch (_) {}
    }
  }

  function toggleShortcutsPopover() {
    let pop = document.getElementById('combat-ux-help-pop');
    if (pop) {
      pop.remove();
      return;
    }
    const anchor = document.getElementById('combat-xhaven-topbar-strip') || document.getElementById('view-combat');
    if (!anchor) return;
    pop = document.createElement('div');
    pop.id = 'combat-ux-help-pop';
    pop.className = 'mt-2 rounded-xl border border-amber-500/50 bg-[#1a0d11]/95 px-3 py-2.5 text-xs text-stone-200 shadow-xl flex flex-wrap items-center justify-between gap-3';
    pop.innerHTML = `
      <div class="flex flex-wrap items-center gap-x-4 gap-y-1.5">
        <span class="font-bold text-amber-300">Combat Ergonomics:</span>
        <span><strong class="text-white">Swipe / Drag HP</strong> left/right</span>
        <span><kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">D</kbd> Draw</span>
        <span><kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">Tab</kbd> / <kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">N</kbd> Next Turn (<kbd class="px-1 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">Shift+Tab</kbd> Prev)</span>
        <span><kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">R</kbd> Next Round</span>
        <span><kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">1–6</kbd> Elements (<kbd class="px-1 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">Shift</kbd> Waning)</span>
        <span><kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">Z</kbd> / <kbd class="px-1.5 py-0.5 rounded bg-black/70 border border-stone-600 text-amber-200 font-mono text-[10px]">Ctrl+Y</kbd> Undo/Redo</span>
      </div>
      <button type="button" id="combat-ux-help-close" class="px-2 py-0.5 rounded border border-[#3f2027] bg-black/50 text-stone-300 hover:text-white text-[11px]">Close</button>
    `;
    anchor.insertAdjacentElement('afterend', pop);
    const closeBtn = pop.querySelector('#combat-ux-help-close');
    if (closeBtn) closeBtn.addEventListener('click', () => pop.remove());
  }

  function setupSwipeHp() {
    const listEl = document.getElementById('combat-actors-list');
    if (!listEl || listEl.dataset.hpSwipeBound) return;
    listEl.dataset.hpSwipeBound = '1';

    let drag = null;

    function cleanupDrag() {
      if (!drag) return;
      if (drag.badgeEl && drag.badgeEl.parentNode) drag.badgeEl.remove();
      if (drag.pillEl) drag.pillEl.classList.remove('combat-hp-swiping');
      if (drag.dragRow) drag.dragRow.setAttribute('draggable', 'true');
      drag = null;
    }

    listEl.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0) return;
      if (e.target.closest('button[data-combat-action]')) return;
      const pill = e.target.closest('[data-hp-swipe]');
      if (!pill) return;

      const startHp = Number(pill.dataset.hpCurrent ?? 0);
      const maxHp = Math.max(1, Number(pill.dataset.hpMax ?? 1));
      const dragRow = pill.closest('[draggable="true"]');
      if (dragRow) dragRow.setAttribute('draggable', 'false');

      drag = {
        pointerId: e.pointerId,
        pillEl: pill,
        dragRow,
        numEl: pill.querySelector('.combat-hp-num'),
        barEl: pill.querySelector('.combat-hp-bar'),
        type: pill.dataset.hpSwipe,
        actorId: pill.dataset.actor,
        idx: Number(pill.dataset.idx ?? pill.dataset.sidx ?? 0),
        startX: e.clientX,
        startY: e.clientY,
        startHp,
        maxHp,
        delta: 0,
        active: false,
        badgeEl: null
      };
    });

    window.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;

      if (!drag.active) {
        if (Math.abs(dx) < SWIPE_DEADZONE_PX && Math.abs(dy) < SWIPE_DEADZONE_PX) return;
        if (Math.abs(dy) > Math.abs(dx) * 1.2) {
          cleanupDrag();
          return;
        }
        drag.active = true;
        drag.pillEl.classList.add('combat-hp-swiping');
        try { drag.pillEl.setPointerCapture(e.pointerId); } catch (_) {}
        const rect = drag.pillEl.getBoundingClientRect();
        const badge = document.createElement('div');
        badge.className = 'combat-hp-swipe-badge';
        badge.textContent = '0';
        badge.style.left = `${Math.round(rect.left + rect.width / 2)}px`;
        badge.style.top = `${Math.max(8, Math.round(rect.top - 30))}px`;
        document.body.appendChild(badge);
        drag.badgeEl = badge;
      }

      e.preventDefault();
      const rawDelta = Math.round(dx / SWIPE_STEP_PX);
      const nextHp = Math.max(0, Math.min(drag.maxHp, drag.startHp + rawDelta));
      const clampedDelta = nextHp - drag.startHp;
      drag.delta = clampedDelta;

      if (drag.numEl) drag.numEl.textContent = String(nextHp);
      if (drag.barEl) drag.barEl.style.width = `${Math.max(0, Math.min(100, Math.round((nextHp / drag.maxHp) * 100)))}%`;
      if (drag.badgeEl) {
        drag.badgeEl.textContent = clampedDelta > 0 ? `+${clampedDelta}` : String(clampedDelta);
        drag.badgeEl.dataset.dir = clampedDelta > 0 ? 'heal' : (clampedDelta < 0 ? 'dmg' : 'zero');
      }
    }, { passive: false });

    function finishDrag(e) {
      if (!drag || e.pointerId !== drag.pointerId) return;
      const committed = drag.active && drag.delta !== 0;
      const payload = committed ? {
        type: drag.type,
        actorId: drag.actorId,
        idx: drag.idx,
        delta: drag.delta
      } : null;
      cleanupDrag();
      if (payload && uxHooks && typeof uxHooks.applyHpDelta === 'function') {
        uxHooks.applyHpDelta(payload);
      }
    }

    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', (e) => {
      if (!drag || e.pointerId !== drag.pointerId) return;
      if (drag.numEl) drag.numEl.textContent = String(drag.startHp);
      if (drag.barEl) drag.barEl.style.width = `${Math.max(0, Math.min(100, Math.round((drag.startHp / drag.maxHp) * 100)))}%`;
      cleanupDrag();
    });
  }

  function setupKeyboardShortcuts() {
    if (document.body.dataset.combatKeysBound) return;
    document.body.dataset.combatKeysBound = '1';

    document.addEventListener('keydown', (e) => {
      const combatView = document.getElementById('view-combat');
      if (!combatView || combatView.classList.contains('hidden')) return;

      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;

      // Ignore if any modal is visible
      const openModal = document.querySelector('[id$="-modal"]:not(.hidden), #gm-pin-gate:not(.hidden)');
      if (openModal) return;

      const key = String(e.key || '');
      const lower = key.toLowerCase();

      if ((e.ctrlKey || e.metaKey) && lower === 'z' && !e.shiftKey) {
        const undoBtn = document.getElementById('combat-undo-btn');
        if (undoBtn) { e.preventDefault(); undoBtn.click(); }
        return;
      }
      if ((e.ctrlKey || e.metaKey) && (lower === 'y' || (lower === 'z' && e.shiftKey))) {
        const redoBtn = document.getElementById('combat-redo-btn');
        if (redoBtn && !redoBtn.disabled) { e.preventDefault(); redoBtn.click(); }
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      // 1-6: Toggle Elements Strong/Inert; Shift+1-6: Waning
      if (/^Digit[1-6]$/.test(e.code || '') || /^[1-6]$/.test(key)) {
        const digit = /^Digit([1-6])$/.test(e.code || '') ? Number(e.code.slice(5)) : Number(key);
        const elemId = ELEMENT_HOTKEYS[digit - 1];
        if (elemId && uxHooks && typeof uxHooks.setElementHotkey === 'function') {
          e.preventDefault();
          uxHooks.setElementHotkey(elemId, Boolean(e.shiftKey));
          return;
        }
      }

      if (key === 'Tab') {
        e.preventDefault();
        if (e.shiftKey && uxHooks && typeof uxHooks.prevTurn === 'function') {
          uxHooks.prevTurn();
        } else {
          const nextBtn = document.getElementById('combat-next-turn-btn');
          if (nextBtn) nextBtn.click();
        }
      } else if (lower === 'd') {
        const drawBtn = document.getElementById('combat-draw-btn');
        if (drawBtn) { e.preventDefault(); drawBtn.click(); }
      } else if (lower === 'n' || key === ' ') {
        const nextBtn = document.getElementById('combat-next-turn-btn');
        if (nextBtn) { e.preventDefault(); nextBtn.click(); }
      } else if (lower === 'r') {
        const roundBtn = document.getElementById('combat-next-round-btn');
        if (roundBtn) { e.preventDefault(); roundBtn.click(); }
      } else if (lower === 'z') {
        const undoBtn = document.getElementById('combat-undo-btn');
        if (undoBtn) { e.preventDefault(); undoBtn.click(); }
      } else if (key === '?') {
        e.preventDefault();
        toggleShortcutsPopover();
      }
    });
  }

  function init(hooks) {
    uxHooks = hooks || uxHooks;
    setupSwipeHp();
    setupKeyboardShortcuts();
    initialized = true;
  }

  window.CombatUX = {
    init,
    isInitialized: () => initialized,
    markActorFlipped,
    markActorsFlipped,
    consumeActorFlipped,
    markAmdFlipped,
    consumeAmdFlipped,
    markHpFlash,
    consumeHpFlashClass,
    getBossSpecialData,
    resolveBossCardLines,
    renderBossImmunitiesHtml,
    openBossSpecialsModal,
    reshuffleMarkedMonsterDecks,
    isLockedOut,
    getTimerNotesForRound,
    syncUndoBadge,
    scrollToActiveActor,
    toggleShortcutsPopover
  };
})();
