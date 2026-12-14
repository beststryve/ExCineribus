/* Ex Cineribus — Milestone 6: Book-Cover Homepage & Collapsible Hamburger Navigation */
(function () {
  const TAB_META = [
    { id: 'timeline', label: 'Timeline', icon: 'history', group: 'chronicle', desc: 'Reverse-chronological campaign log & rewards' },
    { id: 'story', label: 'Story So Far', icon: 'book-open', group: 'chronicle', desc: 'Curated narrative chronicle & audiobook narration' },
    { id: 'map', label: 'World Map', icon: 'map', group: 'chronicle', desc: 'Interactive Gloomhaven map & Journey route' },
    { id: 'flowchart', label: 'Flowchart', icon: 'git-branch', group: 'chronicle', desc: 'Spoiler-free branching progression graph' },
    { id: 'party', label: 'Party', icon: 'users', group: 'world', desc: 'Active mercenaries & retired legends' },
    { id: 'figures', label: 'People', icon: 'user', group: 'world', desc: 'Appendix H bios for met characters' },
    { id: 'recorded-locations', label: 'Locations', icon: 'map-pin', group: 'world', desc: 'Visited landmarks & Gloomhaven districts' },
    { id: 'campaign-sheet', label: 'Campaign Sheet', icon: 'scroll-text', group: 'world', desc: 'Prosperity, Sanctuary, Imbuement & Reputation' },
    { id: 'achievements', label: 'Achievements & Events', icon: 'award', group: 'world', desc: 'Party/Global achievements & key events' },
    { id: 'factions', label: 'Guilds and Factions', icon: 'shield', group: 'world', desc: 'Reputation standing across the city' },
    { id: 'books', label: 'Reference', icon: 'book-open', group: 'tools', desc: 'Scenario Book, Section Book & Road/City Event decks', playerDesc: 'Scenario Book & Road/City Event log' },
    { id: 'builder', label: 'Character Builder', icon: 'layers', group: 'tools', desc: 'Class ability decks, mats & build presets' },
    { id: 'combat', label: 'Combat', icon: 'swords', group: 'tools', desc: 'Integrated GH2e X-Haven combat tracker', masterOnly: true }
  ];

  const GROUP_LABELS = {
    chronicle: 'Campaign Chronicle',
    world: 'World & Party',
    tools: 'Tabletop Tools'
  };

  let drawerOpen = false;

  function isMasterView() {
    if (window.EX_CINERIBUS_ROLE === 'player') return false;
    return window.EX_CINERIBUS_ROLE === 'gm' || !!document.getElementById('gm-tools-btn');
  }

  function getAvailableTabs() {
    const master = isMasterView();
    return TAB_META.filter((t) => !t.masterOnly || master);
  }

  function getTabLabel(tabId) {
    if (tabId === 'home') return 'Cover';
    const found = TAB_META.find((t) => t.id === tabId);
    return found ? found.label : tabId;
  }

  function setDrawerOpen(nextOpen) {
    drawerOpen = !!nextOpen;
    const drawer = document.getElementById('nav-drawer');
    const backdrop = document.getElementById('nav-drawer-backdrop');
    const toggleBtn = document.getElementById('nav-menu-toggle');
    if (drawer) {
      drawer.classList.toggle('hidden', !drawerOpen);
      drawer.classList.toggle('is-open', drawerOpen);
    }
    if (backdrop) {
      backdrop.classList.toggle('hidden', !drawerOpen);
    }
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', drawerOpen ? 'true' : 'false');
      toggleBtn.classList.toggle('is-open', drawerOpen);
    }
  }

  function navigateToTab(tabId) {
    if (typeof state === 'undefined') return;
    state.activeTab = tabId;
    setDrawerOpen(false);
    if (typeof render === 'function') render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function safeEscape(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(str);
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getSpiralRingsHtml() {
    let html = '';
    for (let i = 0; i < 36; i++) {
      html += '<span class="gh-book-spiral-ring"></span>';
    }
    return html;
  }

  function buildCoverSvgOverlay() {
    return `
      <svg class="gh-book-chevron-svg" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ghGoldBand" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a87c2d" />
            <stop offset="30%" stop-color="#f0d285" />
            <stop offset="52%" stop-color="#c99a3e" />
            <stop offset="76%" stop-color="#f4da92" />
            <stop offset="100%" stop-color="#8b6220" />
          </linearGradient>
          <linearGradient id="ghGoldInner" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#2b2013" />
            <stop offset="50%" stop-color="#45331a" />
            <stop offset="100%" stop-color="#20180e" />
          </linearGradient>
          <linearGradient id="ghRightFlap" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="rgba(18, 17, 21, 0.24)" />
            <stop offset="100%" stop-color="rgba(8, 8, 10, 0.50)" />
          </linearGradient>
          <filter id="ghChevronShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="-4" dy="2" stdDeviation="6" flood-color="#000000" flood-opacity="0.65" />
          </filter>
        </defs>
        <!-- Subtle shaded right flap behind chevron -->
        <polygon points="755,0 1000,0 1000,1000 775,1000 630,480" fill="url(#ghRightFlap)" />
        <!-- Outer ornate brass chevron band -->
        <polyline points="755,-10 630,480 775,1010" fill="none" stroke="url(#ghGoldBand)" stroke-width="24" stroke-linejoin="miter" filter="url(#ghChevronShadow)" />
        <!-- Dark recessed channel inside band -->
        <polyline points="755,-10 630,480 775,1010" fill="none" stroke="url(#ghGoldInner)" stroke-width="13" stroke-linejoin="miter" />
        <!-- Filigree gold dashes down the center of the channel -->
        <polyline points="755,-10 630,480 775,1010" fill="none" stroke="url(#ghGoldBand)" stroke-width="4.5" stroke-dasharray="14 11 3 11" stroke-linejoin="miter" />
        <!-- Crisp inner hairline trim -->
        <polyline points="755,-10 630,480 775,1010" fill="none" stroke="rgba(255, 236, 179, 0.52)" stroke-width="1.2" stroke-linejoin="miter" />
      </svg>
    `;
  }

  function buildPhoenixEmblemHtml() {
    return `<img src="./assets/phoenix_emblem.png" alt="Ex Cineribus Phoenix Emblem" class="gh-book-phoenix-img" />`;
  }

  function getActivePartyMembers() {
    if (typeof PARTY_MEMBERS === 'undefined' || !PARTY_MEMBERS || !Array.isArray(PARTY_MEMBERS.current)) {
      return [];
    }
    return PARTY_MEMBERS.current;
  }

  function resolveMemberPortrait(member) {
    const raw = member && member.profileImage ? member.profileImage : '';
    if (typeof resolvePortraitUrl === 'function') return resolvePortraitUrl(raw);
    return raw;
  }

  function readStatText(id) {
    const el = document.getElementById(id);
    return el ? el.textContent.trim() : '0';
  }

  function renderHomeView() {
    const container = document.getElementById('view-home');
    if (!container) return;

    const master = isMasterView();
    const tabs = getAvailableTabs();
    const activeParty = getActivePartyMembers();

    const completeCount = readStatText('stat-scenarios');
    const unlockedCount = readStatText('stat-unlocked');
    const peopleCount = readStatText('stat-figures');
    const locationsCount = readStatText('stat-locations');

    const partyHtml = activeParty.length > 0
      ? `
        <div class="mt-5">
          <div class="text-[11px] uppercase tracking-[0.18em] text-stone-400/90 font-semibold mb-2">Active Party</div>
          <div class="flex flex-wrap items-center gap-2.5">
            ${activeParty.map((m) => {
              const portrait = resolveMemberPortrait(m);
              const clsName = String(m.className || '').replace(/^Lv\s*\d+\s*•\s*/i, '');
              return `
                <button type="button" data-home-nav="party" class="gh-home-party-chip group flex items-center gap-2 pr-3 pl-1.5 py-1 rounded-full border border-[#52473f]/80 bg-[#141317]/80 hover:border-amber-500/60 transition-colors text-left">
                  ${portrait
                    ? `<img src="${safeEscape(portrait)}" alt="${safeEscape(m.name)}" class="w-8 h-8 rounded-full object-cover border border-amber-500/40 shrink-0" />`
                    : `<span class="w-8 h-8 rounded-full bg-[#241f22] border border-amber-500/40 flex items-center justify-center text-xs font-bold text-amber-200">${safeEscape((m.name || '?').charAt(0))}</span>`
                  }
                  <div class="leading-tight">
                    <div class="text-xs font-semibold text-stone-100 group-hover:text-amber-200 transition-colors">${safeEscape(m.name)}</div>
                    <div class="text-[10px] text-stone-400">${safeEscape(clsName)}</div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `
      : '';

    const groupedHtml = ['chronicle', 'world', 'tools'].map((groupKey) => {
      const groupTabs = tabs.filter((t) => t.group === groupKey);
      if (groupTabs.length === 0) return '';
      return `
        <div class="space-y-2.5">
          <div class="flex items-center gap-2">
            <span class="h-px flex-1 bg-gradient-to-r from-amber-500/40 to-transparent"></span>
            <h2 class="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-300/90">${GROUP_LABELS[groupKey]}</h2>
            <span class="h-px flex-1 bg-gradient-to-l from-amber-500/40 to-transparent"></span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${groupTabs.map((t) => `
              <button
                type="button"
                data-home-nav="${t.id}"
                class="gh-home-chapter-card group text-left p-3.5 rounded-xl border border-[#4a413b]/85 bg-[#151419]/85 hover:bg-[#1c1a21]/95 hover:border-amber-500/60 backdrop-blur-[2px] transition-all flex items-start gap-3"
              >
                <div class="w-9 h-9 rounded-lg bg-[#222026]/95 border border-[#4a413b] group-hover:border-amber-500/50 text-amber-300 flex items-center justify-center shrink-0 transition-colors">
                  <i data-lucide="${t.icon}" class="w-4 h-4"></i>
                </div>
                <div class="min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-sm font-semibold text-stone-100 group-hover:text-amber-200 transition-colors truncate">${safeEscape(t.label)}</span>
                    <i data-lucide="chevron-right" class="w-3.5 h-3.5 text-stone-500 group-hover:text-amber-300 shrink-0 transition-transform group-hover:translate-x-0.5"></i>
                  </div>
                  <p class="text-xs text-stone-400 mt-0.5 line-clamp-2">${safeEscape(!isMasterView() && t.playerDesc ? t.playerDesc : t.desc)}</p>
                </div>
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }).join('');

    container.innerHTML = `
      <!-- Full-Page Gloomhaven 2e Campaign Book Cover -->
      <div class="gh-book-cover relative rounded-2xl overflow-hidden border border-[#5a4b38]/60 shadow-2xl">
        <!-- Continuous full-height spiral binding edge -->
        <div class="gh-book-spiral" aria-hidden="true">
          ${getSpiralRingsHtml()}
        </div>

        <!-- Ornate gold diagonal chevron vector overlay spanning the full cover -->
        ${buildCoverSvgOverlay()}

        <!-- Unified Cover Interior (Hero + Chapter Index inside the book cover) -->
        <div class="relative z-10 pl-9 sm:pl-12 pr-5 sm:pr-8 py-7 sm:py-10 space-y-8">
          <!-- Hero Row -->
          <div class="grid grid-cols-1 md:grid-cols-12 items-center gap-6">
            <!-- Left Cover Face -->
            <div class="md:col-span-8 lg:col-span-8 max-w-xl">
              <div class="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300/90 mb-2">
                <i data-lucide="compass" class="w-3.5 h-3.5"></i>
                <span>${master ? 'Campaign Reference · GM Tome' : 'Campaign Reference · Player Tome'}</span>
              </div>

              <h1 class="gh-display gh-book-title text-4xl sm:text-5xl lg:text-6xl font-normal tracking-wide text-amber-50 leading-none">
                Ex Cineribus
              </h1>

              <p class="text-sm sm:text-base text-stone-300/90 mt-2.5">
                ${master ? 'Welcome to the GM dashboard' : 'Welcome to the Player Dashboard'}
              </p>

              <!-- Live Engraved Campaign Stats -->
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-6 max-w-lg">
                <div class="gh-book-stat px-3 py-2 rounded-xl">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400">Complete</div>
                  <div id="home-stat-scenarios" class="gh-num text-xl font-bold text-stone-100">${safeEscape(completeCount)}</div>
                </div>
                <div class="gh-book-stat px-3 py-2 rounded-xl">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400">Unlocked</div>
                  <div id="home-stat-unlocked" class="gh-num text-xl font-bold text-amber-300">${safeEscape(unlockedCount)}</div>
                </div>
                <div class="gh-book-stat px-3 py-2 rounded-xl">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400">People</div>
                  <div id="home-stat-figures" class="gh-num text-xl font-bold text-stone-100">${safeEscape(peopleCount)}</div>
                </div>
                <div class="gh-book-stat px-3 py-2 rounded-xl">
                  <div class="text-[10px] uppercase tracking-wider text-stone-400">Locations</div>
                  <div id="home-stat-locations" class="gh-num text-xl font-bold text-stone-100">${safeEscape(locationsCount)}</div>
                </div>
              </div>

              <!-- Active Party Strip -->
              ${partyHtml}
            </div>

            <!-- Right Angled Flap with Silver Engraved Phoenix Emblem (non-interactive) -->
            <div class="md:col-span-4 lg:col-span-4 flex flex-col items-center justify-center py-2 md:py-0">
              <div class="gh-book-phoenix-wrap flex items-center justify-center" aria-hidden="true">
                ${buildPhoenixEmblemHtml()}
              </div>
              <span class="mt-2.5 text-[10px] uppercase tracking-[0.22em] text-stone-400/80 hidden md:inline-block">
                Gloomhaven · 2nd Edition
              </span>
            </div>
          </div>

          <!-- Book Chapter Index inside the full-page cover -->
          <div class="space-y-5 pt-2">
            ${groupedHtml}
          </div>
        </div>
      </div>
    `;

    // Wire homepage navigation buttons
    container.querySelectorAll('[data-home-nav]').forEach((btn) => {
      btn.addEventListener('click', () => {
        navigateToTab(btn.getAttribute('data-home-nav'));
      });
    });

    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  function updateHomeNavUI() {
    if (typeof state === 'undefined') return;
    const isHome = state.activeTab === 'home';

    const homeView = document.getElementById('view-home');
    if (homeView) {
      homeView.classList.toggle('hidden', !isHome);
    }

    // Update active-tab pill in compact top bar
    const pill = document.getElementById('active-tab-pill');
    if (pill) {
      pill.textContent = getTabLabel(state.activeTab);
      pill.classList.toggle('hidden', isHome);
    }

    // Highlight Home button in drawer if present
    const homeNavBtn = document.getElementById('tab-home');
    if (homeNavBtn) {
      homeNavBtn.className = isHome
        ? 'tab-btn whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors bg-red-900/45 text-amber-200 border border-amber-500/50 inline-flex items-center gap-1.5'
        : 'tab-btn whitespace-nowrap px-2.5 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-colors text-stone-400 hover:text-stone-200 border border-transparent inline-flex items-center gap-1.5';
    }

    // Show active filter indicator dot on compact topbar search button
    const filterDot = document.getElementById('topbar-filter-dot');
    if (filterDot) {
      const hasFilter = Boolean((state.search && state.search.trim()) || state.pinnedOnly);
      filterDot.classList.toggle('hidden', !hasFilter);
    }

    // Sync homepage stat counters if already rendered
    const statPairs = [
      ['stat-scenarios', 'home-stat-scenarios'],
      ['stat-unlocked', 'home-stat-unlocked'],
      ['stat-figures', 'home-stat-figures'],
      ['stat-locations', 'home-stat-locations']
    ];
    statPairs.forEach(([srcId, destId]) => {
      const src = document.getElementById(srcId);
      const dest = document.getElementById(destId);
      if (src && dest) dest.textContent = src.textContent;
    });
  }

  function initHomeNavListeners() {
    const toggleBtn = document.getElementById('nav-menu-toggle');
    if (toggleBtn && !toggleBtn.dataset.bound) {
      toggleBtn.dataset.bound = '1';
      toggleBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setDrawerOpen(!drawerOpen);
      });
    }

    const closeBtn = document.getElementById('nav-drawer-close');
    if (closeBtn && !closeBtn.dataset.bound) {
      closeBtn.dataset.bound = '1';
      closeBtn.addEventListener('click', () => setDrawerOpen(false));
    }

    const backdrop = document.getElementById('nav-drawer-backdrop');
    if (backdrop && !backdrop.dataset.bound) {
      backdrop.dataset.bound = '1';
      backdrop.addEventListener('click', () => setDrawerOpen(false));
    }

    const homeBtn = document.getElementById('nav-home-btn');
    if (homeBtn && !homeBtn.dataset.bound) {
      homeBtn.dataset.bound = '1';
      homeBtn.addEventListener('click', () => navigateToTab('home'));
    }

    const searchToggle = document.getElementById('topbar-search-toggle');
    if (searchToggle && !searchToggle.dataset.bound) {
      searchToggle.dataset.bound = '1';
      searchToggle.addEventListener('click', () => {
        setDrawerOpen(true);
        setTimeout(() => {
          const input = document.getElementById('search-input');
          if (input) input.focus();
        }, 60);
      });
    }

    // Auto-close drawer when clicking any navigation tab button or GM modal trigger
    document.querySelectorAll('#nav-drawer .tab-btn').forEach((btn) => {
      if (btn.dataset.drawerCloseBound) return;
      btn.dataset.drawerCloseBound = '1';
      btn.addEventListener('click', () => {
        setDrawerOpen(false);
      });
    });

    ['complete-scenario-open-btn', 'add-entry-btn'].forEach((id) => {
      const el = document.getElementById(id);
      if (el && !el.dataset.drawerCloseBound) {
        el.dataset.drawerCloseBound = '1';
        el.addEventListener('click', () => setDrawerOpen(false));
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawerOpen) {
        setDrawerOpen(false);
      }
    });
  }

  window.renderHomeView = renderHomeView;
  window.updateHomeNavUI = updateHomeNavUI;
  window.setNavDrawerOpen = setDrawerOpen;
  window.navigateToTab = navigateToTab;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHomeNavListeners);
  } else {
    initHomeNavListeners();
  }
})();
