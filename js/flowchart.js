function isScenarioBlocked(sc) {
      if (!sc || sc.entryType === 'character') return false;
      if (isScenarioComplete(sc)) return false;
      if (sc.status === 'blocked' || sc.blocked === true || (Array.isArray(sc.blockedBy) && sc.blockedBy.length > 0)) return true;
      const reqs = Array.isArray(sc.requirements) ? sc.requirements : (Array.isArray(sc.prerequisites) ? sc.prerequisites : []);
      if (reqs.length > 0) {
        const completedNums = new Set(getCompletedScenarios().filter(x => x.entryType !== 'character').map(x => Number(x.number)));
        const hasUnmetNum = reqs.some(r => {
          if (typeof r === 'number') return !completedNums.has(r);
          if (r && typeof r === 'object' && r.scenarioNumber !== undefined) return !completedNums.has(Number(r.scenarioNumber));
          return false;
        });
        if (hasUnmetNum) return true;
      }
      return false;
    }

    function buildFlowchartGraph() {
      const scenarioByNum = new Map();
      const nodes = new Map();
      const edges = [];
      const edgeKeys = new Set();

      const addEdge = (fromId, toId, kind, label = '') => {
        const key = `${fromId}->${toId}`;
        if (edgeKeys.has(key) || fromId === toId) return;
        edgeKeys.add(key);
        edges.push({ from: fromId, to: toId, kind, label });
      };

      // Collect all known scenarios (Completed, Unlocked, or Blocked — never hidden future scenarios!)
      CAMPAIGN_SCENARIOS.forEach(sc => {
        if (sc.entryType === 'character' || sc.number === undefined || sc.number === null) return;
        scenarioByNum.set(Number(sc.number), sc);
      });

      // Detect Force Linked targets from COMPLETED scenarios only (strictly spoiler-free)
      const forceLinkedTargets = new Set();
      getCompletedScenarios().forEach(sc => {
        (sc.rewards || []).forEach(r => {
          if (r.type === 'New Scenario' && r.forceLinked && r.scenarioNumber !== undefined) {
            forceLinkedTargets.add(Number(r.scenarioNumber));
          }
        });
      });

      // Create scenario nodes
      scenarioByNum.forEach((sc, num) => {
        const complete = isScenarioComplete(sc);
        const blocked = !complete && isScenarioBlocked(sc);
        const forceLinked = !complete && !blocked && forceLinkedTargets.has(num);
        const status = complete ? 'complete' : (blocked ? 'blocked' : (forceLinked ? 'force' : 'unlocked'));
        nodes.set(`sc-${num}`, {
          id: `sc-${num}`,
          type: 'scenario',
          number: num,
          title: sc.title || `Scenario ${num}`,
          mapCoord: sc.mapCoord || '',
          status,
          forceLinked,
          blocked,
          sc
        });
      });

      // Add edges ONLY from COMPLETED scenarios (spoiler-free: uncompleted scenarios never leak their outgoing rewards!)
      getCompletedScenarios().forEach(sc => {
        if (sc.entryType === 'character') {
          const unlocks = (sc.rewards || []).filter(r => r.type === 'New Scenario' && r.scenarioNumber !== undefined);
          if (unlocks.length > 0) {
            const originId = `orig-char-${sc.id || sc.title}`;
            const shortTitle = String(sc.title || 'Personal Quest')
              .replace(/\s*Completes Personal Quest/i, ' PQ')
              .replace(/\s*The\s+[A-Za-z]+:/i, ':')
              .slice(0, 26);
            if (!nodes.has(originId)) {
              nodes.set(originId, {
                id: originId,
                type: 'origin',
                title: shortTitle,
                fullTitle: sc.title || 'Personal Quest',
                status: 'origin'
              });
            }
            unlocks.forEach(r => {
              const tNum = Number(r.scenarioNumber);
              if (nodes.has(`sc-${tNum}`)) {
                const tNode = nodes.get(`sc-${tNum}`);
                addEdge(originId, `sc-${tNum}`, tNode.blocked ? 'blocked' : 'origin', 'PQ');
              }
            });
          }
          return;
        }

        const fromNum = Number(sc.number);
        const fromId = `sc-${fromNum}`;
        if (!nodes.has(fromId)) return;
        (sc.rewards || []).forEach(r => {
          if (r.type !== 'New Scenario' || r.scenarioNumber === undefined) return;
          const toNum = Number(r.scenarioNumber);
          const toId = `sc-${toNum}`;
          if (!nodes.has(toId)) return;
          const targetNode = nodes.get(toId);
          let kind = 'unlocked';
          if (targetNode.status === 'complete') kind = 'complete';
          else if (targetNode.blocked) kind = 'blocked';
          else if (r.forceLinked) kind = 'force';
          addEdge(fromId, toId, kind, r.forceLinked ? 'Force Linked' : '');
        });
      });

      // Add explicit prerequisite / blockedBy edges if present in campaign.json
      scenarioByNum.forEach((sc, num) => {
        const toId = `sc-${num}`;
        const reqs = Array.isArray(sc.requirements) ? sc.requirements : (Array.isArray(sc.prerequisites) ? sc.prerequisites : []);
        reqs.forEach(r => {
          const reqNum = typeof r === 'number' ? r : (r && r.scenarioNumber !== undefined ? Number(r.scenarioNumber) : null);
          if (reqNum !== null && nodes.has(`sc-${reqNum}`)) {
            const reqComplete = nodes.get(`sc-${reqNum}`).status === 'complete';
            addEdge(`sc-${reqNum}`, toId, reqComplete ? 'unlocked' : 'blocked', reqComplete ? '' : 'Requires');
          }
        });
      });

      // For side/event scenarios with no incoming edges (excluding #0), create a rooted Origin pill from unlockedBy
      const incomingCount = new Map();
      edges.forEach(e => incomingCount.set(e.to, (incomingCount.get(e.to) || 0) + 1));
      nodes.forEach(node => {
        if (node.type !== 'scenario' || node.number === 0) return;
        if ((incomingCount.get(node.id) || 0) === 0 && node.sc && node.sc.unlockedBy) {
          const raw = String(node.sc.unlockedBy).trim();
          let label = raw;
          const evMatch = raw.match(/(City Event|Road Event)\s*\(([^)]+)\)/i);
          const pzMatch = raw.match(/Puzzle Book\s*Page\s*\d+/i);
          if (evMatch) label = `${evMatch[1]} (${evMatch[2]})`;
          else if (pzMatch) label = pzMatch[0];
          else if (label.length > 26) label = label.slice(0, 24) + '…';
          const originId = `orig-src-${node.number}`;
          nodes.set(originId, {
            id: originId,
            type: 'origin',
            title: label,
            fullTitle: raw,
            status: 'origin'
          });
          addEdge(originId, node.id, node.blocked ? 'blocked' : 'origin', '');
        }
      });

      return { nodes, edges };
    }

    function layoutFlowchartGraph(graph) {
      const { nodes, edges } = graph;
      const inEdges = new Map();
      const outEdges = new Map();
      nodes.forEach((_, id) => { inEdges.set(id, []); outEdges.set(id, []); });
      edges.forEach(e => {
        if (outEdges.has(e.from)) outEdges.get(e.from).push(e);
        if (inEdges.has(e.to)) inEdges.get(e.to).push(e);
      });

      // Compute connected components so Main Quest (#0 tree) sits cleanly on top and Side/Event branches sit below
      const visited = new Set();
      const mainSet = new Set();
      const dfs = (id, bucket) => {
        if (visited.has(id)) return;
        visited.add(id);
        bucket.add(id);
        (outEdges.get(id) || []).forEach(e => dfs(e.to, bucket));
        (inEdges.get(id) || []).forEach(e => dfs(e.from, bucket));
      };
      if (nodes.has('sc-0')) dfs('sc-0', mainSet);

      const sideComponents = [];
      nodes.forEach((_, id) => {
        if (!visited.has(id)) {
          const comp = new Set();
          dfs(id, comp);
          sideComponents.push(comp);
        }
      });

      // Topological depth (longest path from roots) inside a component
      const assignColumns = (compIds) => {
        const depth = new Map();
        const ids = Array.from(compIds);
        ids.forEach(id => depth.set(id, 0));
        for (let iter = 0; iter < ids.length; iter++) {
          let changed = false;
          edges.forEach(e => {
            if (!compIds.has(e.from) || !compIds.has(e.to)) return;
            const d = (depth.get(e.from) || 0) + 1;
            if (d > (depth.get(e.to) || 0)) {
              depth.set(e.to, d);
              changed = true;
            }
          });
          if (!changed) break;
        }
        return depth;
      };

      const NODE_W = 196;
      const NODE_H = 66;
      const ORIGIN_W = 164;
      const ORIGIN_H = 42;
      const COL_GAP = 66;
      const ROW_GAP = 26;
      const PAD_X = 44;
      const PAD_Y = 44;

      const positions = new Map();
      let maxX = 400;
      let curTopY = PAD_Y;

      const placeComponent = (compSet) => {
        if (!compSet || compSet.size === 0) return;
        const depthMap = assignColumns(compSet);
        const byCol = new Map();
        compSet.forEach(id => {
          const c = depthMap.get(id) || 0;
          if (!byCol.has(c)) byCol.set(c, []);
          byCol.get(c).push(id);
        });
        const cols = Array.from(byCol.keys()).sort((a, b) => a - b);
        let maxColH = 0;
        cols.forEach(c => {
          const arr = byCol.get(c);
          arr.sort((a, b) => {
            const na = nodes.get(a), nb = nodes.get(b);
            if (na.type !== nb.type) return na.type === 'scenario' ? -1 : 1;
            return (na.number ?? 999) - (nb.number ?? 999);
          });
          const colH = arr.reduce((sum, id, idx) => sum + (nodes.get(id).type === 'origin' ? ORIGIN_H : NODE_H) + (idx ? ROW_GAP : 0), 0);
          if (colH > maxColH) maxColH = colH;
        });

        cols.forEach(c => {
          const arr = byCol.get(c);
          const colH = arr.reduce((sum, id, idx) => sum + (nodes.get(id).type === 'origin' ? ORIGIN_H : NODE_H) + (idx ? ROW_GAP : 0), 0);
          let y = curTopY + Math.max(0, (maxColH - colH) / 2);
          const x = PAD_X + c * (NODE_W + COL_GAP);
          arr.forEach(id => {
            const n = nodes.get(id);
            const w = n.type === 'origin' ? ORIGIN_W : NODE_W;
            const h = n.type === 'origin' ? ORIGIN_H : NODE_H;
            const xAdj = n.type === 'origin' ? x + (NODE_W - ORIGIN_W) : x;
            positions.set(id, { x: xAdj, y, w, h });
            if (xAdj + w + PAD_X > maxX) maxX = xAdj + w + PAD_X;
            y += h + ROW_GAP;
          });
        });

        curTopY += maxColH + 56;
      };

      placeComponent(mainSet);
      // Sort side components by lowest scenario number inside each
      sideComponents.sort((a, b) => {
        const minNum = (s) => Math.min(...Array.from(s).map(id => nodes.get(id).number ?? 999));
        return minNum(a) - minNum(b);
      });
      // Place side components cleanly below Main Quest (2 rows or stacked by component)
      sideComponents.forEach(comp => placeComponent(comp));

      return { positions, width: maxX, height: Math.max(360, curTopY + 12) };
    }

    function applyFlowchartTransform() {
      const g = document.getElementById('flowchart-panzoom-group');
      const lbl = document.getElementById('fc-zoom-label');
      if (g) {
        g.setAttribute('transform', `translate(${state.fcPanX.toFixed(1)}, ${state.fcPanY.toFixed(1)}) scale(${state.fcZoom.toFixed(3)})`);
      }
      if (lbl) lbl.textContent = `${Math.round(state.fcZoom * 100)}%`;
    }

    function fitFlowchartToViewport() {
      const vp = document.getElementById('flowchart-viewport');
      if (!vp || !window.__fcLayoutBounds) return;
      const rect = vp.getBoundingClientRect();
      if (rect.width < 50 || rect.height < 50) return;
      const bw = window.__fcLayoutBounds.width;
      const bh = window.__fcLayoutBounds.height;
      const scale = Math.max(0.35, Math.min(1.15, Math.min((rect.width - 24) / bw, (rect.height - 24) / bh)));
      state.fcZoom = scale;
      state.fcPanX = Math.max(12, (rect.width - bw * scale) / 2);
      state.fcPanY = Math.max(12, (rect.height - bh * scale) / 2);
      applyFlowchartTransform();
    }

    function focusFlowchartNode(nodeId) {
      const vp = document.getElementById('flowchart-viewport');
      const pos = window.__fcPositions && window.__fcPositions.get(nodeId);
      if (!vp || !pos) return;
      const rect = vp.getBoundingClientRect();
      if (rect.width < 50 || rect.height < 50) return;
      const targetZoom = Math.max(state.fcZoom || 0.85, 0.85);
      state.fcZoom = Math.min(1.35, targetZoom);
      state.fcPanX = rect.width / 2 - (pos.x + pos.w / 2) * state.fcZoom;
      state.fcPanY = rect.height / 2 - (pos.y + pos.h / 2) * state.fcZoom;
      applyFlowchartTransform();
    }

    function renderFlowchart() {
      const g = document.getElementById('flowchart-panzoom-group');
      const detailEl = document.getElementById('flowchart-detail');
      const countsEl = document.getElementById('fc-summary-counts');
      if (!g || !detailEl) return;

      document.querySelectorAll('.fc-filter-btn').forEach(btn => {
        const active = btn.dataset.fcFilter === state.fcFilter;
        btn.className = active
          ? 'fc-filter-btn px-2.5 py-1 rounded text-xs font-medium bg-red-900/45 text-amber-200 border border-amber-500/50'
          : 'fc-filter-btn px-2.5 py-1 rounded text-xs font-medium text-stone-400 hover:text-stone-200 border border-transparent';
      });

      const graph = buildFlowchartGraph();
      const layout = layoutFlowchartGraph(graph);
      window.__fcLayoutBounds = { width: layout.width, height: layout.height };
      window.__fcPositions = layout.positions;

      let cComp = 0, cUnl = 0, cBlk = 0, cFrc = 0;
      graph.nodes.forEach(n => {
        if (n.type !== 'scenario') return;
        if (n.status === 'complete') cComp++;
        else if (n.status === 'blocked') cBlk++;
        else if (n.status === 'force') { cFrc++; cUnl++; }
        else cUnl++;
      });
      if (countsEl) {
        countsEl.textContent = `${cComp} Complete · ${cUnl} Unlocked${cFrc ? ` (${cFrc} Force Linked)` : ''}${cBlk ? ` · ${cBlk} Blocked` : ''}`;
      }

      const matchesFilter = (n) => {
        if (n.type === 'origin') return state.fcFilter === 'all';
        if (state.fcFilter === 'complete') return n.status === 'complete';
        if (state.fcFilter === 'unlocked') return n.status === 'unlocked' || n.status === 'force';
        if (state.fcFilter === 'blocked') return n.status === 'blocked';
        if (state.fcFilter === 'force') return n.status === 'force';
        return true;
      };

      const searchMatch = (n) => {
        if (!state.search) return true;
        if (n.type === 'origin') return matchesSearch(n.fullTitle || n.title, state.search);
        return scenarioMatches(n.sc, state.search, state.pinnedOnly);
      };

      const selectedId = state.selectedFlowchartNode && graph.nodes.has(state.selectedFlowchartNode)
        ? state.selectedFlowchartNode
        : (graph.nodes.has('sc-43') ? 'sc-43' : (graph.nodes.has('sc-0') ? 'sc-0' : Array.from(graph.nodes.keys())[0]));
      state.selectedFlowchartNode = selectedId;

      // Render SVG Edges
      const edgesSvg = graph.edges.map(e => {
        const p1 = layout.positions.get(e.from);
        const p2 = layout.positions.get(e.to);
        if (!p1 || !p2) return '';
        const n1 = graph.nodes.get(e.from);
        const n2 = graph.nodes.get(e.to);
        const dimmed = (!matchesFilter(n1) && !matchesFilter(n2)) || (!searchMatch(n1) && !searchMatch(n2));
        const isAdj = e.from === selectedId || e.to === selectedId;

        const x1 = p1.x + p1.w;
        const y1 = p1.y + p1.h / 2;
        const x2 = p2.x;
        const y2 = p2.y + p2.h / 2;
        const dx = Math.max(38, Math.abs(x2 - x1) * 0.48);
        const d = `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;

        const strokeMap = {
          complete: '#34d399',
          unlocked: '#fbbf24',
          force: '#f87171',
          blocked: '#78716c',
          origin: '#b48a94'
        };
        const stroke = strokeMap[e.kind] || '#a8a29e';
        const marker = `url(#fc-arrow-${e.kind || 'unlocked'})`;
        const extraCls = e.kind === 'force' ? 'fc-edge-force' : '';
        const dash = e.kind === 'blocked' ? 'stroke-dasharray="5 4"' : (e.kind === 'origin' ? 'stroke-dasharray="3 3"' : '');
        const strokeW = isAdj ? 3.2 : (e.kind === 'force' ? 2.6 : 1.9);
        const opacity = dimmed ? 0.14 : (isAdj ? 1 : 0.72);

        let badgeSvg = '';
        if (e.kind === 'force') {
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - 11;
          badgeSvg = `
            <g transform="translate(${mx}, ${my})" style="pointer-events:none;">
              <rect x="-44" y="-9.5" width="88" height="18" rx="9" fill="#2a0c10" stroke="#f87171" stroke-width="1.2" />
              <text x="0" y="3" text-anchor="middle" fill="#fecaca" font-size="8.5" font-weight="700" letter-spacing="0.5">FORCE LINKED</text>
            </g>
          `;
        }
        return `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${strokeW}" ${dash} class="${extraCls}" opacity="${opacity}" marker-end="${marker}" />${badgeSvg}`;
      }).join('');

      // Render SVG Nodes (Crimson & Parchment Gold Card Surfaces)
      const nodesSvg = Array.from(graph.nodes.values()).map(n => {
        const pos = layout.positions.get(n.id);
        if (!pos) return '';
        const dimmed = !matchesFilter(n) || !searchMatch(n);
        const isSel = n.id === selectedId;
        const opacity = dimmed ? 0.2 : 1;

        if (n.type === 'origin') {
          return `
            <g class="fc-node" data-fc-node="${escapeHtml(n.id)}" transform="translate(${pos.x}, ${pos.y})" opacity="${opacity}" filter="${isSel ? 'url(#fc-selected-glow)' : 'url(#fc-node-shadow)'}">
              <rect width="${pos.w}" height="${pos.h}" rx="21" fill="#1f1115" stroke="${isSel ? '#fcd34d' : '#7c4a55'}" stroke-width="${isSel ? 2.2 : 1.3}" />
              <text x="${pos.w / 2}" y="${pos.h / 2 + 4}" text-anchor="middle" fill="${isSel ? '#fef3c7' : '#e7d5d9'}" font-size="10.5" font-weight="600">${escapeHtml(n.title)}</text>
            </g>
          `;
        }

        const palette = {
          complete: {
            fill: '#13201a',
            accent: '#10b981',
            stroke: '#10b981',
            badgeFill: '#064e3b',
            badgeStroke: '#34d399',
            badgeText: '#a7f3d0',
            titleFill: '#f5f5f4',
            subFill: '#6ee7b7',
            statusLbl: 'COMPLETE ✓'
          },
          unlocked: {
            fill: '#211216',
            accent: '#f59e0b',
            stroke: '#b45309',
            badgeFill: '#451a03',
            badgeStroke: '#fbbf24',
            badgeText: '#fef3c7',
            titleFill: '#fde68a',
            subFill: '#fcd34d',
            statusLbl: 'UNLOCKED'
          },
          force: {
            fill: '#2a0c10',
            accent: '#ef4444',
            stroke: '#ef4444',
            badgeFill: '#7f1d1d',
            badgeStroke: '#fca5a5',
            badgeText: '#fee2e2',
            titleFill: '#fef2f2',
            subFill: '#fca5a5',
            statusLbl: 'FORCE LINKED'
          },
          blocked: {
            fill: '#181314',
            accent: '#57534e',
            stroke: '#57534e',
            badgeFill: '#292524',
            badgeStroke: '#78716c',
            badgeText: '#d6d3d1',
            titleFill: '#d6d3d1',
            subFill: '#a8a29e',
            statusLbl: 'BLOCKED'
          }
        }[n.status] || {
          fill: '#1c1013', accent: '#78716c', stroke: '#3f2027',
          badgeFill: '#292524', badgeStroke: '#78716c', badgeText: '#fff',
          titleFill: '#fff', subFill: '#d6d3d1', statusLbl: ''
        };

        const dashAttr = n.status === 'blocked' ? 'stroke-dasharray="5 3"' : '';
        const titleShort = n.title.length > 19 ? n.title.slice(0, 18) + '…' : n.title;
        return `
          <g class="fc-node" data-fc-node="${escapeHtml(n.id)}" transform="translate(${pos.x}, ${pos.y})" opacity="${opacity}" filter="${isSel ? 'url(#fc-selected-glow)' : 'url(#fc-node-shadow)'}">
            ${isSel ? `<rect x="-3.5" y="-3.5" width="${pos.w + 7}" height="${pos.h + 7}" rx="13" fill="none" stroke="#fcd34d" stroke-width="2.2" />` : ''}
            <rect width="${pos.w}" height="${pos.h}" rx="10" fill="${palette.fill}" stroke="${isSel ? '#fcd34d' : palette.stroke}" stroke-width="${n.status === 'force' ? 2.2 : 1.5}" ${dashAttr} />
            <rect x="0" y="0" width="5" height="${pos.h}" rx="2.5" fill="${palette.accent}" />
            <line x1="10" y1="1" x2="${pos.w - 10}" y2="1" stroke="rgba(252,211,77,0.18)" stroke-width="1" />
            <rect x="12" y="9" width="32" height="23" rx="6" fill="${palette.badgeFill}" stroke="${palette.badgeStroke}" stroke-width="1" />
            <text x="28" y="25" text-anchor="middle" fill="${palette.badgeText}" font-family="'Pirata One', Georgia, serif" font-size="14" letter-spacing="0.4">${escapeHtml(n.number)}</text>
            <text x="51" y="24" fill="${palette.titleFill}" font-family="'Pirata One', Georgia, serif" font-size="14.5" letter-spacing="0.3">${escapeHtml(titleShort)}</text>
            <text x="12" y="53" fill="${palette.subFill}" font-size="9.2" font-weight="700" letter-spacing="0.6">${palette.statusLbl}</text>
            ${n.mapCoord ? `<text x="${pos.w - 10}" y="53" text-anchor="end" fill="#a8a29e" font-size="9.5" font-weight="600">${escapeHtml(n.mapCoord)}</text>` : ''}
          </g>
        `;
      }).join('');

      g.innerHTML = edgesSvg + nodesSvg;

      if (!state.fcInitialized) {
        state.fcInitialized = true;
        requestAnimationFrame(fitFlowchartToViewport);
      } else {
        applyFlowchartTransform();
      }

      // Render Selected Node Detail Panel
      const selNode = graph.nodes.get(selectedId);
      if (!selNode) {
        detailEl.innerHTML = '<p class="text-sm text-stone-400">No scenarios available for the flowchart.</p>';
        return;
      }

      if (selNode.type === 'origin') {
        const children = graph.edges.filter(e => e.from === selNode.id).map(e => graph.nodes.get(e.to)).filter(Boolean);
        detailEl.innerHTML = `
          <div class="space-y-3">
            <span class="badge-slate text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Campaign Origin</span>
            <h3 class="gh-display text-xl text-amber-100 tracking-wide">${escapeHtml(selNode.fullTitle || selNode.title)}</h3>
            ${children.length ? `
              <div>
                <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-1.5">Unlocks</div>
                <div class="flex flex-wrap gap-1.5">
                  ${children.map(ch => `<button type="button" data-fc-select="${escapeHtml(ch.id)}" class="px-2.5 py-1 rounded-lg bg-[#211216] border border-amber-500/40 text-xs text-amber-200 hover:bg-amber-950/50">#${escapeHtml(ch.number)} ${escapeHtml(ch.title)}</button>`).join('')}
                </div>
              </div>
            ` : ''}
          </div>
        `;
        return;
      }

      const sc = selNode.sc;
      const comp = selNode.status === 'complete';
      const parents = graph.edges.filter(e => e.to === selNode.id).map(e => graph.nodes.get(e.from)).filter(Boolean);
      const children = comp ? graph.edges.filter(e => e.from === selNode.id).map(e => ({ node: graph.nodes.get(e.to), edge: e })).filter(x => x.node) : [];
      const statusBadgeMap = {
        complete: 'badge-emerald',
        unlocked: 'badge-amber',
        force: 'badge-crimson',
        blocked: 'badge-slate'
      };
      const statusLabelMap = {
        complete: 'Complete',
        unlocked: 'Unlocked',
        force: 'Force Linked',
        blocked: 'Blocked Prerequisite'
      };
      const questBadge = sc.number >= 0 && sc.number <= 52
        ? '<span class="badge-amber text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Main Quest</span>'
        : '<span class="bg-sky-950/50 text-sky-300 border-sky-700/50 text-[11px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded border">Side Quest</span>';

      detailEl.innerHTML = `
        <div class="space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5">
              ${questBadge}
              ${sc.mapCoord ? `<span class="badge-slate text-[11px] font-medium px-2 py-0.5 rounded border">Grid ${escapeHtml(sc.mapCoord)}</span>` : ''}
            </div>
            <span class="${statusBadgeMap[selNode.status]} text-[11px] font-semibold px-2 py-0.5 rounded border">${statusLabelMap[selNode.status]}</span>
          </div>

          <div>
            <h3 class="gh-display text-xl text-amber-100 tracking-wide">Scenario ${escapeHtml(sc.number)}: ${escapeHtml(sc.title)}</h3>
            ${sc.unlockedBy ? `<p class="text-xs text-stone-400 mt-0.5">Unlocked by: ${escapeHtml(sc.unlockedBy)}</p>` : ''}
            ${selNode.status === 'force' ? '<p class="text-xs font-semibold text-red-300 mt-1">Force Linked — must be the next scenario challenged.</p>' : ''}
          </div>

          <div class="flex flex-wrap items-center gap-1.5">
            ${sc.mapCoord ? `<button type="button" data-fc-jump-map="${escapeHtml(sc.number)}" class="px-2.5 py-1 rounded-lg bg-[#211216] border border-[#4a262f] hover:border-amber-500/60 text-xs font-medium text-amber-200 inline-flex items-center gap-1 transition-colors"><i data-lucide="map-pin" class="w-3.5 h-3.5"></i>World Map</button>` : ''}
            ${(selNode.status !== 'complete' && Boolean(document.getElementById('tab-combat') && document.getElementById('view-combat'))) ? `<button type="button" data-fc-jump-combat="${escapeHtml(sc.number)}" class="px-2.5 py-1 rounded-lg bg-red-950/55 border border-red-700/55 hover:bg-red-900/55 text-xs font-medium text-red-200 inline-flex items-center gap-1 transition-colors"><i data-lucide="swords" class="w-3.5 h-3.5"></i>Open in Combat</button>` : ''}
          </div>

          ${parents.length ? `
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-1">Unlocked From</div>
              <div class="flex flex-wrap gap-1.5">
                ${parents.map(p => `<button type="button" data-fc-select="${escapeHtml(p.id)}" class="px-2 py-1 rounded-md bg-[#211216] border border-[#3f2027] hover:border-amber-400/50 text-[11px] text-stone-200 transition-colors">${p.type === 'scenario' ? `#${escapeHtml(p.number)} ` : ''}${escapeHtml(p.title)}</button>`).join('')}
              </div>
            </div>
          ` : ''}

          ${comp && children.length ? `
            <div>
              <div class="text-[11px] font-semibold uppercase tracking-wider text-stone-400 mb-1">Unlocks</div>
              <div class="flex flex-wrap gap-1.5">
                ${children.map(({ node: ch, edge }) => `<button type="button" data-fc-select="${escapeHtml(ch.id)}" class="px-2 py-1 rounded-md border text-[11px] font-medium ${edge.kind === 'force' ? 'bg-red-950/50 border-red-500/60 text-red-200' : 'bg-[#211216] border-amber-500/40 text-amber-200'} hover:brightness-110 transition-all">#${escapeHtml(ch.number)} ${escapeHtml(ch.title)}${edge.kind === 'force' ? ' (Force)' : ''}</button>`).join('')}
              </div>
            </div>
          ` : (!comp ? `<div class="p-2.5 rounded-lg bg-[#211216]/80 border border-[#3f2027] text-[11px] text-stone-400">Outgoing unlock paths remain hidden until Scenario ${escapeHtml(sc.number)} is completed.</div>` : '')}

          ${sc.goals ? `
            <div class="p-2.5 rounded-lg bg-amber-950/20 border border-amber-800/40">
              <div class="text-[11px] font-semibold uppercase tracking-wider text-amber-300 mb-0.5">Scenario Goals</div>
              <p class="text-xs text-stone-300 leading-relaxed">${escapeHtml(sc.goals)}</p>
            </div>
          ` : ''}

          ${Array.isArray(sc.summary) && sc.summary.length ? `
            <div>
              <div class="text-xs font-semibold uppercase tracking-wider text-stone-400 mb-1">Introduction</div>
              <ul class="space-y-1 text-xs text-stone-300 leading-relaxed list-disc list-inside">
                ${sc.summary.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${comp && sc.conclusion && Array.isArray(sc.conclusion.events) && sc.conclusion.events.length ? `
            <div class="p-3 rounded-lg bg-[#211216]/85 border border-[#3f2027]">
              <div class="text-xs font-semibold uppercase tracking-wider text-amber-300/90 mb-1">Conclusion${sc.conclusion.section ? ` (Section ${escapeHtml(sc.conclusion.section)})` : ''}</div>
              <ul class="space-y-1 text-xs text-stone-300 leading-relaxed list-disc list-inside">
                ${sc.conclusion.events.map(line => `<li>${escapeHtml(line)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}
        </div>
      `;
    }