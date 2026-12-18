/* Ex Cineribus — Campaign Flowchart Pan/Zoom & Node Selection Controller (extracted in v81) */
function initFlowchartEvents() {
    // Campaign Flowchart pan/zoom & reliable click/tap interaction listeners
    (() => {
      const vp = document.getElementById('flowchart-viewport');
      const g = document.getElementById('flowchart-panzoom-group');
      const detailEl = document.getElementById('flowchart-detail');
      if (!vp || !g) return;

      const selectFlowchartNode = (nodeId, shouldFocus = false) => {
        if (!nodeId) return;
        state.selectedFlowchartNode = nodeId;
        renderFlowchart();
        if (shouldFocus) focusFlowchartNode(nodeId);
        if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
        // On stacked mobile/tablet layouts, smoothly bring the detail card into view if it's below the fold
        if (detailEl && window.innerWidth < 1024) {
          const r = detailEl.getBoundingClientRect();
          if (r.top > window.innerHeight - 80 || r.top < 0) {
            detailEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      };

      document.querySelectorAll('.fc-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          state.fcFilter = btn.dataset.fcFilter;
          renderFlowchart();
          if (window.lucide && typeof window.lucide.createIcons === 'function') window.lucide.createIcons();
        });
      });

      document.querySelectorAll('[data-fc-zoom]').forEach(btn => {
        btn.addEventListener('click', () => {
          const act = btn.dataset.fcZoom;
          if (act === 'in') {
            state.fcZoom = Math.min(2.2, state.fcZoom * 1.2);
            applyFlowchartTransform();
          } else if (act === 'out') {
            state.fcZoom = Math.max(0.3, state.fcZoom / 1.2);
            applyFlowchartTransform();
          } else {
            fitFlowchartToViewport();
          }
        });
      });

      const activePointers = new Map();
      let dragging = false;
      let moved = false;
      let capturedId = null;
      let downNodeId = null;
      let lastTapHandledAt = 0;
      let lastBgTapAt = 0, lastBgTapX = 0, lastBgTapY = 0;
      let startX = 0, startY = 0, origPanX = 0, origPanY = 0;
      let pinchStartDist = 0, pinchStartZoom = 1, pinchMidX = 0, pinchMidY = 0, pinchOrigPanX = 0, pinchOrigPanY = 0;

      const getNodeIdFromTarget = (target) => {
        if (!target || typeof target.closest !== 'function') return null;
        const el = target.closest('[data-fc-node]');
        return el ? el.getAttribute('data-fc-node') : null;
      };

      vp.addEventListener('pointerdown', (e) => {
        if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 1) {
          dragging = true;
          moved = false;
          capturedId = null;
          downNodeId = getNodeIdFromTarget(e.target);
          startX = e.clientX;
          startY = e.clientY;
          origPanX = state.fcPanX;
          origPanY = state.fcPanY;
        } else if (activePointers.size === 2) {
          // Switch cleanly to 2-finger pinch zoom
          dragging = false;
          moved = true;
          downNodeId = null;
          const pts = Array.from(activePointers.values());
          const rect = vp.getBoundingClientRect();
          pinchStartDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          pinchStartZoom = state.fcZoom;
          pinchMidX = (pts[0].x + pts[1].x) / 2 - rect.left;
          pinchMidY = (pts[0].y + pts[1].y) / 2 - rect.top;
          pinchOrigPanX = state.fcPanX;
          pinchOrigPanY = state.fcPanY;
        }
      });

      vp.addEventListener('pointermove', (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

        if (activePointers.size === 2) {
          const pts = Array.from(activePointers.values());
          const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) || 1;
          const nextZ = Math.max(0.3, Math.min(2.2, pinchStartZoom * (dist / pinchStartDist)));
          state.fcPanX = pinchMidX - (pinchMidX - pinchOrigPanX) * (nextZ / pinchStartZoom);
          state.fcPanY = pinchMidY - (pinchMidY - pinchOrigPanY) * (nextZ / pinchStartZoom);
          state.fcZoom = nextZ;
          applyFlowchartTransform();
          return;
        }

        if (!dragging) return;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        if (!moved && Math.hypot(dx, dy) > 8) {
          moved = true;
          // Only capture pointer AFTER drag threshold is exceeded so clicks/taps keep original SVG target
          if (vp.setPointerCapture) {
            try { vp.setPointerCapture(e.pointerId); capturedId = e.pointerId; } catch (_) {}
          }
        }
        if (moved) {
          state.fcPanX = origPanX + dx;
          state.fcPanY = origPanY + dy;
          applyFlowchartTransform();
        }
      });

      const endPointer = (e, isCancel) => {
        activePointers.delete(e.pointerId);
        if (capturedId === e.pointerId && vp.hasPointerCapture && vp.hasPointerCapture(e.pointerId)) {
          try { vp.releasePointerCapture(e.pointerId); } catch (_) {}
          capturedId = null;
        }
        if (dragging && !isCancel && !moved) {
          const tappedId = downNodeId || getNodeIdFromTarget(e.target);
          if (tappedId) {
            lastTapHandledAt = Date.now();
            selectFlowchartNode(tappedId, false);
          } else {
            // Double-tap empty canvas toggles 1.65x zoom <-> Fit
            const now = Date.now();
            const dt = now - lastBgTapAt;
            const dist = Math.hypot(e.clientX - lastBgTapX, e.clientY - lastBgTapY);
            if (dt > 40 && dt < 320 && dist < 32) {
              lastBgTapAt = 0;
              if (state.fcZoom > 1.25) {
                fitFlowchartToViewport();
              } else {
                const rect = vp.getBoundingClientRect();
                const mx = e.clientX - rect.left;
                const my = e.clientY - rect.top;
                const prevZ = state.fcZoom || 1;
                const nextZ = Math.min(2.2, Math.max(1.65, prevZ * 1.6));
                state.fcPanX = mx - (mx - state.fcPanX) * (nextZ / prevZ);
                state.fcPanY = my - (my - state.fcPanY) * (nextZ / prevZ);
                state.fcZoom = nextZ;
                applyFlowchartTransform();
              }
            } else {
              lastBgTapAt = now;
              lastBgTapX = e.clientX;
              lastBgTapY = e.clientY;
            }
          }
        }
        if (activePointers.size === 1) {
          // Seamless handoff from 2-finger pinch back to 1-finger pan without jumping
          const rem = Array.from(activePointers.values())[0];
          dragging = true;
          moved = true;
          startX = rem.x;
          startY = rem.y;
          origPanX = state.fcPanX;
          origPanY = state.fcPanY;
        } else if (activePointers.size === 0) {
          dragging = false;
          downNodeId = null;
        }
      };

      vp.addEventListener('pointerup', (e) => endPointer(e, false));
      vp.addEventListener('pointercancel', (e) => endPointer(e, true));

      vp.addEventListener('wheel', (e) => {
        e.preventDefault();
        const rect = vp.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        const prevZ = state.fcZoom;
        const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
        const nextZ = Math.max(0.3, Math.min(2.2, prevZ * factor));
        state.fcPanX = mx - (mx - state.fcPanX) * (nextZ / prevZ);
        state.fcPanY = my - (my - state.fcPanY) * (nextZ / prevZ);
        state.fcZoom = nextZ;
        applyFlowchartTransform();
      }, { passive: false });

      // Fallback click listener (for keyboard or synthetic clicks without double-firing after pointerup)
      vp.addEventListener('click', (e) => {
        if (moved || (Date.now() - lastTapHandledAt < 350)) return;
        const nodeId = getNodeIdFromTarget(e.target);
        if (nodeId) selectFlowchartNode(nodeId, false);
      });

      if (detailEl) {
        detailEl.addEventListener('click', (e) => {
          const selBtn = e.target.closest('[data-fc-select]');
          if (selBtn) {
            selectFlowchartNode(selBtn.dataset.fcSelect, true);
            return;
          }
          const mapBtn = e.target.closest('[data-fc-jump-map]');
          if (mapBtn) {
            const num = Number(mapBtn.dataset.fcJumpMap);
            state.selectedMapScenario = num;
            state.mapFilter = 'all';
            state.activeTab = 'map';
            render();
            if (typeof focusMapOnScenario === 'function') focusMapOnScenario(num);
            return;
          }
          const combatBtn = e.target.closest('[data-fc-jump-combat]');
          if (combatBtn) {
            const num = Number(combatBtn.dataset.fcJumpCombat);
            const launchCombat = () => {
              if (typeof combatState !== 'undefined') {
                combatState.scenarioNumber = num;
                if (typeof saveCombatState === 'function') saveCombatState();
              }
              state.activeTab = 'combat';
              render();
              if (typeof renderCombat === 'function') renderCombat();
            };
            if (typeof renderCombat === 'function') {
              launchCombat();
            } else if (window.ExLazyLoader && typeof window.ExLazyLoader.ensureCombatReady === 'function') {
              state.activeTab = 'combat';
              render();
              window.ExLazyLoader.ensureCombatReady().then((ok) => {
                if (ok) launchCombat();
              });
            }
          }
        });
      }
    })();
}
