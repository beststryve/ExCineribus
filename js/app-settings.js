/* Ex Cineribus — v81 Commercial Polish
 * Modular tabletop ergonomics, modal accessibility, offline game-room pack & local state backup.
 * Loaded on both index.html (GM) and player.html (Player), zero external CDNs.
 */
(function initCommercialPolish() {
  'use strict';

  const WAKELOCK_PREF_KEY = 'ex_cineribus_wakelock_pref';
  const HAPTICS_PREF_KEY = 'ex_cineribus_haptics_pref';
  const OFFLINE_CACHE_NAME = 'ex-cineribus-shell-v86';
  const GM_ONLY_RULEBOOK_PAGES = new Set([66, 67]);

  const isGmRole = () => (window.EX_CINERIBUS_ROLE === 'gm' || (typeof IS_GM !== 'undefined' && Boolean(IS_GM)));
  const toast = (msg) => {
    if (typeof showToast === 'function') showToast(msg);
  };

  // ===========================================================================
  // 1. Screen Wake Lock (keeps phones & tablets awake during tabletop rounds)
  // ===========================================================================
  let wakeLockSentinel = null;
  let wakeLockWanted = false;
  try {
    wakeLockWanted = localStorage.getItem(WAKELOCK_PREF_KEY) === '1';
  } catch (_) {}

  function updateWakeLockUI() {
    const btns = document.querySelectorAll('#combat-wakelock-btn, #util-wakelock-btn');
    const supported = Boolean(navigator.wakeLock && typeof navigator.wakeLock.request === 'function');
    const active = Boolean(wakeLockSentinel && !wakeLockSentinel.released) || wakeLockWanted;
    btns.forEach((btn) => {
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (btn.id === 'combat-wakelock-btn') {
        btn.className = active
          ? 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border border-amber-400/75 bg-amber-950/55 text-amber-200 transition-colors cursor-pointer'
          : 'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#3f2027] bg-[#211216] text-stone-300 hover:text-amber-200 hover:border-amber-500/45 transition-colors cursor-pointer';
        const lbl = btn.querySelector('[data-wl-label]');
        if (lbl) lbl.textContent = active ? 'Awake On' : 'Keep Awake';
      } else {
        btn.textContent = !supported ? 'Unsupported' : (active ? 'Enabled' : 'Disabled');
        btn.className = active
          ? 'px-3 py-1.5 rounded-lg border border-amber-400/70 bg-amber-950/55 text-amber-200 text-xs font-semibold cursor-pointer'
          : 'px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 text-xs font-semibold hover:border-amber-500/40 cursor-pointer';
      }
    });
  }

  async function acquireWakeLock(silent) {
    if (!navigator.wakeLock || typeof navigator.wakeLock.request !== 'function') {
      wakeLockWanted = false;
      try { localStorage.setItem(WAKELOCK_PREF_KEY, '0'); } catch (_) {}
      updateWakeLockUI();
      if (!silent) toast('Screen Wake Lock is not supported in this browser');
      return false;
    }
    try {
      wakeLockSentinel = await navigator.wakeLock.request('screen');
      wakeLockSentinel.addEventListener('release', () => {
        wakeLockSentinel = null;
        updateWakeLockUI();
      });
      wakeLockWanted = true;
      try { localStorage.setItem(WAKELOCK_PREF_KEY, '1'); } catch (_) {}
      updateWakeLockUI();
      if (!silent) toast('Screen Wake Lock enabled — display will stay awake');
      return true;
    } catch (_) {
      wakeLockWanted = false;
      try { localStorage.setItem(WAKELOCK_PREF_KEY, '0'); } catch (_) {}
      updateWakeLockUI();
      if (!silent) toast('Could not acquire Screen Wake Lock');
      return false;
    }
  }

  async function releaseWakeLock(silent) {
    wakeLockWanted = false;
    try { localStorage.setItem(WAKELOCK_PREF_KEY, '0'); } catch (_) {}
    if (wakeLockSentinel) {
      try { await wakeLockSentinel.release(); } catch (_) {}
      wakeLockSentinel = null;
    }
    updateWakeLockUI();
    if (!silent) toast('Screen Wake Lock disabled');
  }

  function toggleWakeLock() {
    if (wakeLockWanted || (wakeLockSentinel && !wakeLockSentinel.released)) {
      releaseWakeLock(false);
    } else {
      acquireWakeLock(false);
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && wakeLockWanted && !wakeLockSentinel) {
      acquireWakeLock(true);
    }
  });

  // ===========================================================================
  // 2. Optional Tabletop Haptic Feedback (GM Combat controls, Web Vibration API)
  // ===========================================================================
  let hapticsEnabled = true;
  try {
    const saved = localStorage.getItem(HAPTICS_PREF_KEY);
    if (saved === '0') hapticsEnabled = false;
    else if (saved === '1') hapticsEnabled = true;
  } catch (_) {}

  function isHapticsSupported() {
    return typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function';
  }

  function triggerHaptic(pattern) {
    if (!hapticsEnabled || !isGmRole()) return false;
    if (!isHapticsSupported()) return false;
    try {
      return Boolean(navigator.vibrate(pattern || 25));
    } catch (_) {
      return false;
    }
  }

  function updateHapticsUI() {
    const row = document.getElementById('util-haptics-row');
    const btn = document.getElementById('util-haptics-btn');
    const note = document.getElementById('util-haptics-note');
    const gm = isGmRole();
    if (row) row.classList.toggle('hidden', !gm);
    if (!btn) return;
    const supported = isHapticsSupported();
    const active = supported && hapticsEnabled;
    btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    btn.textContent = !supported ? 'Unsupported' : (active ? 'Enabled' : 'Disabled');
    btn.className = active
      ? 'px-3 py-1.5 rounded-lg border border-amber-400/70 bg-amber-950/55 text-amber-200 text-xs font-semibold cursor-pointer'
      : 'px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] text-stone-300 text-xs font-semibold hover:border-amber-500/40 cursor-pointer';
    if (note) {
      note.textContent = supported
        ? 'Tactile vibration on Combat HP, Shield, AMD, Imbuement & Turn buttons'
        : 'Not supported on this browser/device (works on Android Chrome/Firefox; iOS Safari blocks web vibration)';
    }
  }

  function toggleHaptics() {
    if (!isHapticsSupported()) {
      updateHapticsUI();
      toast('Haptic vibration is not supported on this browser/device (iOS Safari & desktop browsers block Web Vibration)');
      return;
    }
    hapticsEnabled = !hapticsEnabled;
    try { localStorage.setItem(HAPTICS_PREF_KEY, hapticsEnabled ? '1' : '0'); } catch (_) {}
    updateHapticsUI();
    if (hapticsEnabled) triggerHaptic(35);
    toast(hapticsEnabled ? 'Combat haptics enabled' : 'Combat haptics disabled');
  }

  // v82: Collapsible Phone Combat Dock toggle
  document.addEventListener('click', (e) => {
    const btn = e.target && typeof e.target.closest === 'function' ? e.target.closest('#combat-dock-toggle-btn') : null;
    if (!btn) return;
    const bar = document.getElementById('combat-bottom-bar');
    if (!bar) return;
    const isCollapsed = bar.getAttribute('data-mobile-collapsed') !== '0';
    const nextCollapsed = !isCollapsed;
    bar.setAttribute('data-mobile-collapsed', nextCollapsed ? '1' : '0');
    btn.setAttribute('aria-expanded', nextCollapsed ? 'false' : 'true');
    const lbl = btn.querySelector('[data-dock-label]');
    if (lbl) lbl.textContent = nextCollapsed ? 'AMD ▴' : 'Hide ▾';
    triggerHaptic(20);
  });

  // Bind tactile haptic feedback to GM Combat controls via event delegation
  document.addEventListener('click', (e) => {
    if (!hapticsEnabled || !isGmRole()) return;
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return;
    if (target.closest('#combat-next-round-btn')) {
      triggerHaptic([20, 30, 20]);
      return;
    }
    if (
      target.closest('[data-combat-action="hp-delta"]') ||
      target.closest('[data-combat-action="shield-delta"]') ||
      target.closest('[data-combat-action="amd-draw"]') ||
      target.closest('[data-combat-action="amd-adv"]') ||
      target.closest('[data-combat-action="amd-bless"]') ||
      target.closest('[data-combat-action="amd-curse"]') ||
      target.closest('[data-combat-action="amd-shuffle"]') ||
      target.closest('#combat-draw-btn') ||
      target.closest('#combat-next-turn-btn') ||
      target.closest('#combat-undo-btn') ||
      target.closest('#combat-redo-btn') ||
      target.closest('[data-numpad-digit]') ||
      target.closest('[data-rinit-digit]')
    ) {
      triggerHaptic(25);
    }
  }, { passive: true });

  document.addEventListener('change', (e) => {
    if (!hapticsEnabled || !isGmRole()) return;
    const t = e.target;
    if (t && (t.id === 'combat-imbue-checkbox' || t.id === 'combat-imbue-adv-checkbox')) {
      triggerHaptic(25);
    }
  }, { passive: true });

  // ===========================================================================
  // 3. Modal Accessibility (role="dialog", aria-modal="true", Escape-to-close)
  // ===========================================================================
  const MODAL_SELECTOR = '[id$="-modal"], #rulebook-zoom-lightbox, #combat-rules-modal, #complete-scenario-modal, #combat-zoom-modal, #tabletop-utility-modal';
  const lastTriggerMap = new WeakMap();

  function wireModalAria(el) {
    if (!el || el.nodeType !== 1) return;
    if (!el.getAttribute('role')) el.setAttribute('role', 'dialog');
    if (!el.getAttribute('aria-modal')) el.setAttribute('aria-modal', 'true');
    if (!el.getAttribute('aria-labelledby') && !el.getAttribute('aria-label')) {
      const heading = el.querySelector('h2, h3, [id$="-title"]');
      if (heading) {
        if (!heading.id && el.id) heading.id = `${el.id}-heading`;
        if (heading.id) el.setAttribute('aria-labelledby', heading.id);
      }
    }
  }

  function annotateModals(root) {
    const scope = root && root.querySelectorAll ? root : document;
    scope.querySelectorAll(MODAL_SELECTOR).forEach(wireModalAria);
  }

  function isElementVisible(el) {
    if (!el || el.classList.contains('hidden')) return false;
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  function closeModalElement(modal) {
    if (!modal) return false;
    // Prefer clicking the modal's own close button so internal cleanup runs cleanly
    const closeBtn = modal.querySelector(
      '[data-cs-action="close"], #rulebook-zoom-close, #combat-rules-modal-close, #combat-zoom-close, #tabletop-utility-close, [id$="-close"], [id$="-cancel"], button[aria-label="Close"]'
    );
    if (closeBtn && typeof closeBtn.click === 'function') {
      closeBtn.click();
    } else {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
    const prevFocus = lastTriggerMap.get(modal);
    if (prevFocus && typeof prevFocus.focus === 'function' && document.contains(prevFocus)) {
      setTimeout(() => { try { prevFocus.focus(); } catch (_) {} }, 30);
    }
    return true;
  }

  document.addEventListener('keydown', (e) => {
    const pinGate = document.getElementById('gm-pin-gate');
    if (pinGate && isElementVisible(pinGate)) return;

    const visibleModals = Array.from(document.querySelectorAll(MODAL_SELECTOR)).filter(isElementVisible);
    if (!visibleModals.length) return;
    const topModal = visibleModals[visibleModals.length - 1];

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModalElement(topModal);
      return;
    }

    if (e.key === 'Tab') {
      const focusables = Array.from(topModal.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter((el) => el.offsetParent !== null);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !topModal.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last || !topModal.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
        }
      }
    }
  });

  // Track focus trigger whenever a modal transitions from hidden -> visible
  const modalObserver = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === 'childList' && m.addedNodes.length) {
        m.addedNodes.forEach((n) => {
          if (n.nodeType === 1) {
            if (n.matches && n.matches(MODAL_SELECTOR)) {
              if (!n.getAttribute('role')) n.setAttribute('role', 'dialog');
              if (!n.getAttribute('aria-modal')) n.setAttribute('aria-modal', 'true');
            }
            annotateModals(n);
          }
        });
      } else if (m.type === 'attributes' && m.attributeName === 'class' && m.target && m.target.matches && m.target.matches(MODAL_SELECTOR)) {
        if (isElementVisible(m.target) && document.activeElement && !m.target.contains(document.activeElement)) {
          lastTriggerMap.set(m.target, document.activeElement);
        }
      }
    }
  });

  // ===========================================================================
  // 4. Tabletop & Offline Utility Modal (Offline Pack + Local State Backup)
  // ===========================================================================
  function collectOfflineAssetUrls() {
    const urls = new Set();
    const isGm = isGmRole();
    // 1. Official 74-Page GH2e Rulebook WebPs (respecting Player spoiler gate on pp. 66-67)
    for (let p = 1; p <= 74; p++) {
      if (!isGm && GM_ONLY_RULEBOOK_PAGES.has(p)) continue;
      urls.add(`./assets/rulebook/p${String(p).padStart(2, '0')}.webp`);
    }
    // 2. Monster portraits & Attack Modifier cards (if loaded)
    if (typeof MONSTER_FILE_MAP !== 'undefined' && MONSTER_FILE_MAP) {
      Object.values(MONSTER_FILE_MAP).forEach((fn) => {
        if (fn) urls.add(`./assets/monsters/${fn}`);
      });
    }
    if (typeof ATTACK_CARD_FILE_MAP !== 'undefined' && ATTACK_CARD_FILE_MAP) {
      Object.values(ATTACK_CARD_FILE_MAP).forEach((fn) => {
        if (fn) urls.add(`./assets/attack/${fn}`);
      });
      urls.add('./assets/attack/back.png');
      urls.add('./assets/attack/imbue.png');
      urls.add('./assets/attack/advancedImbue.png');
    }
    return Array.from(urls);
  }

  async function downloadOfflinePack() {
    const btn = document.getElementById('offline-pack-btn');
    const bar = document.getElementById('offline-pack-bar');
    const status = document.getElementById('offline-pack-status');
    if (!('caches' in window)) {
      if (status) status.textContent = 'Offline Cache Storage is unavailable in this browser context.';
      return;
    }
    const urls = collectOfflineAssetUrls();
    const total = urls.length;
    if (btn) btn.disabled = true;
    if (status) status.textContent = `Caching 0 / ${total} game-room assets...`;
    if (bar) bar.style.width = '2%';

    let done = 0;
    let failed = 0;
    try {
      const cache = await caches.open(OFFLINE_CACHE_NAME);
      const queue = urls.slice();
      const workers = Array.from({ length: 6 }, async () => {
        while (queue.length > 0) {
          const url = queue.shift();
          try {
            const existing = await cache.match(url);
            if (!existing) {
              const res = await fetch(url);
              if (res && res.ok) await cache.put(url, res.clone());
              else failed++;
            }
          } catch (_) {
            failed++;
          }
          done++;
          if (bar) bar.style.width = `${Math.round((done / total) * 100)}%`;
          if (status) status.textContent = `Cached ${done} / ${total} assets${failed ? ` (${failed} skipped)` : ''}...`;
        }
      });
      await Promise.all(workers);
      if (status) {
        status.textContent = failed === 0
          ? `Ready for offline play — all ${total} rulebook, monster & card assets cached.`
          : `Cached ${total - failed} / ${total} assets (${failed} unavailable in this environment).`;
      }
      toast('Offline game-room pack updated');
    } catch (err) {
      if (status) status.textContent = `Could not complete offline caching: ${err && err.message ? err.message : 'unknown error'}`;
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function exportLocalStateBackup() {
    const data = {};
    let count = 0;
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && k.startsWith('ex_cineribus_')) {
          data[k] = localStorage.getItem(k);
          count++;
        }
      }
    } catch (_) {}
    const payload = {
      schema: 'ex-cineribus-local-backup-v1',
      exportedAt: new Date().toISOString(),
      role: isGmRole() ? 'gm' : 'player',
      keyCount: count,
      storage: data
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `ex-cineribus-local-backup-${stamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    const status = document.getElementById('local-backup-status');
    if (status) status.textContent = `Exported ${count} local state key(s) to JSON backup.`;
    toast(`Local state backup exported (${count} keys)`);
  }

  function importLocalStateBackup(file) {
    if (!file) return;
    const status = document.getElementById('local-backup-status');
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        if (!parsed || parsed.schema !== 'ex-cineribus-local-backup-v1' || typeof parsed.storage !== 'object') {
          throw new Error('Invalid backup file format (expected ex-cineribus-local-backup-v1)');
        }
        let restored = 0;
        Object.entries(parsed.storage).forEach(([k, v]) => {
          if (k.startsWith('ex_cineribus_') && typeof v === 'string') {
            localStorage.setItem(k, v);
            restored++;
          }
        });
        if (status) status.textContent = `Restored ${restored} local key(s). Reloading view...`;
        toast(`Restored ${restored} local backup keys`);
        setTimeout(() => window.location.reload(), 650);
      } catch (err) {
        if (status) status.textContent = `Restore failed: ${err && err.message ? err.message : 'Invalid JSON'}`;
        toast('Backup restore failed — invalid file');
      }
    };
    reader.readAsText(file);
  }

  function ensureUtilityModal() {
    let modal = document.getElementById('tabletop-utility-modal');
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'tabletop-utility-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'tabletop-utility-title');
    modal.className = 'hidden fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4';
    modal.innerHTML = `
      <div class="w-full max-w-lg bg-[#160b0e] border border-[#3f2027] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div class="px-4 py-3 border-b border-[#3f2027] bg-[#211216]/85 flex items-center justify-between gap-2">
          <div>
            <h3 id="tabletop-utility-title" class="text-sm font-bold text-amber-200">App Settings</h3>
            <p class="text-[11px] text-stone-400">Display ergonomics, offline game-room cache &amp; local device backup</p>
          </div>
          <button type="button" id="tabletop-utility-close" aria-label="Close" class="px-2.5 py-1 rounded-lg border border-[#3f2027] bg-[#160b0e] text-xs text-stone-300 hover:text-amber-200 cursor-pointer">Close ✕</button>
        </div>
        <div class="p-4 overflow-y-auto space-y-4 text-xs">
          <!-- Session Ergonomics -->
          <div class="rounded-xl border border-[#3f2027] bg-[#1d0f13] p-3 space-y-2.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Tabletop Ergonomics</div>
            <div class="flex items-center justify-between gap-3">
              <div>
                <div class="font-semibold text-stone-100">Screen Wake Lock</div>
                <div id="util-wakelock-note" class="text-[11px] text-stone-400">Prevents phone/tablet screen sleep during combat rounds</div>
              </div>
              <button type="button" id="util-wakelock-btn">Disabled</button>
            </div>
            <div id="util-haptics-row" class="flex items-center justify-between gap-3 pt-2 border-t border-[#3f2027]/60">
              <div>
                <div class="font-semibold text-stone-100">Haptic Tap Feedback</div>
                <div id="util-haptics-note" class="text-[11px] text-stone-400">Tactile vibration on Combat HP, Shield, AMD, Imbuement &amp; Turn buttons</div>
              </div>
              <button type="button" id="util-haptics-btn">Enabled</button>
            </div>
          </div>

          <!-- Offline Game-Room Pack -->
          <div class="rounded-xl border border-[#3f2027] bg-[#1d0f13] p-3 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div>
                <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Offline Game-Room Pack</div>
                <p id="util-offline-note" class="text-[11px] text-stone-400 mt-0.5">Pre-cache all 74 Rulebook pages, monster portraits &amp; modifier cards for zero-signal rooms.</p>
              </div>
              <button type="button" id="offline-pack-btn" class="shrink-0 px-3 py-1.5 rounded-lg border border-emerald-500/55 bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-200 font-semibold cursor-pointer">Cache All</button>
            </div>
            <div class="w-full h-1.5 rounded-full bg-stone-900 overflow-hidden border border-[#3f2027]/70">
              <div id="offline-pack-bar" class="h-full bg-emerald-400 transition-all duration-150" style="width: 0%;"></div>
            </div>
            <div id="offline-pack-status" class="text-[11px] text-stone-400">Core app shell is already cached offline; tap Cache All for full media.</div>
          </div>

          <!-- Local State Backup & Restore -->
          <div class="rounded-xl border border-[#3f2027] bg-[#1d0f13] p-3 space-y-2.5">
            <div class="text-[11px] font-bold uppercase tracking-wider text-amber-300">Local Device Backup &amp; Restore</div>
            <p id="util-backup-note" class="text-[11px] text-stone-400">Save or restore local browser state (active Combat session, bookmarks &amp; preferences) without touching GitHub <code>campaign.json</code>.</p>
            <div class="flex flex-wrap items-center gap-2">
              <button type="button" id="local-backup-export-btn" class="px-3 py-1.5 rounded-lg border border-amber-500/50 bg-amber-950/40 hover:bg-amber-900/50 text-amber-200 font-semibold cursor-pointer">Export Local Backup</button>
              <button type="button" id="local-backup-import-btn" class="px-3 py-1.5 rounded-lg border border-[#3f2027] bg-[#211216] hover:border-amber-500/45 text-stone-200 font-semibold cursor-pointer">Restore Backup JSON</button>
              <input type="file" id="local-backup-file-input" accept="application/json,.json" class="hidden" />
            </div>
            <div id="local-backup-status" class="text-[11px] text-stone-400">Ready.</div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal || e.target.closest('#tabletop-utility-close')) {
        modal.classList.add('hidden');
        modal.classList.remove('flex');
      }
    });
    modal.querySelector('#util-wakelock-btn')?.addEventListener('click', toggleWakeLock);
    modal.querySelector('#util-haptics-btn')?.addEventListener('click', toggleHaptics);
    modal.querySelector('#offline-pack-btn')?.addEventListener('click', downloadOfflinePack);
    modal.querySelector('#local-backup-export-btn')?.addEventListener('click', exportLocalStateBackup);
    const fileInput = modal.querySelector('#local-backup-file-input');
    modal.querySelector('#local-backup-import-btn')?.addEventListener('click', () => fileInput && fileInput.click());
    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) importLocalStateBackup(f);
        e.target.value = '';
      });
    }
    return modal;
  }

  function syncModalRoleCopy() {
    const gm = isGmRole();
    const wlNote = document.getElementById('util-wakelock-note');
    const offNote = document.getElementById('util-offline-note');
    const bkpNote = document.getElementById('util-backup-note');
    if (wlNote) {
      wlNote.textContent = gm
        ? 'Prevents phone/tablet screen sleep during combat rounds'
        : 'Prevents phone/tablet screen sleep while reading or tracking at the table';
    }
    if (offNote) {
      offNote.textContent = gm
        ? 'Pre-cache all 74 Rulebook pages, monster portraits & modifier cards for zero-signal rooms.'
        : 'Pre-cache all 72 spoiler-free Rulebook pages for zero-signal rooms.';
    }
    if (bkpNote) {
      bkpNote.innerHTML = gm
        ? 'Save or restore local browser state (active Combat session, bookmarks &amp; preferences) without touching GitHub <code>campaign.json</code>.'
        : 'Save or restore local browser state (bookmarks &amp; app preferences) without touching GitHub <code>campaign.json</code>.';
    }
  }

  function openUtilityModal(triggerEl) {
    const modal = ensureUtilityModal();
    if (triggerEl) lastTriggerMap.set(modal, triggerEl);
    syncModalRoleCopy();
    updateWakeLockUI();
    updateHapticsUI();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  // ===========================================================================
  // 5. Boot & Wire Controls
  // ===========================================================================
  function bootCommercialPolish() {
    annotateModals(document);
    modalObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class']
    });

    const wlBtn = document.getElementById('combat-wakelock-btn');
    if (wlBtn) wlBtn.addEventListener('click', toggleWakeLock);

    const utilBtn = document.getElementById('tabletop-utility-btn');
    if (utilBtn) {
      utilBtn.addEventListener('click', () => {
        // Close nav drawer if open so modal sits cleanly above content
        const drawer = document.getElementById('nav-drawer');
        const toggle = document.getElementById('nav-menu-toggle');
        const backdrop = document.getElementById('nav-drawer-backdrop');
        if (drawer && !drawer.classList.contains('hidden')) {
          drawer.classList.add('hidden');
          if (backdrop) backdrop.classList.add('hidden');
          if (toggle) {
            toggle.setAttribute('aria-expanded', 'false');
            toggle.classList.remove('is-open');
          }
        }
        openUtilityModal(utilBtn);
      });
    }

    updateWakeLockUI();
    updateHapticsUI();
    if (wakeLockWanted) acquireWakeLock(true);
  }

  window.CommercialPolishApi = {
    openUtilityModal,
    toggleWakeLock,
    toggleHaptics,
    downloadOfflinePack,
    exportLocalStateBackup
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootCommercialPolish);
  } else {
    bootCommercialPolish();
  }
})();
