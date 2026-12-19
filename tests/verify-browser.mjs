#!/usr/bin/env node
/**
 * Ex Cineribus — Lightweight Headless Browser End-to-End Test (Playwright)
 * Verifies Party portraits, World Map, Combat tab (Master), AMD cards, Ability card icons, HP display, and Turn flow.
 *
 * Usage:
 *   npm install --no-save playwright && npx playwright install chromium
 *   node tests/verify-browser.mjs
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ttf': 'font/ttf',
  '.woff2': 'font/woff2'
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const rel = reqPath === '/' ? 'index.html' : reqPath.replace(/^\/+/, '');
      const full = path.resolve(ROOT, rel);
      if (!full.startsWith(ROOT) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }
      const ext = path.extname(full).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(full).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${port}` });
    });
  });
}

async function assertAllVisibleImagesLoaded(page, contextLabel) {
  const broken = await page.evaluate(() => {
    const imgs = Array.from(document.querySelectorAll('img')).filter((img) => {
      const style = window.getComputedStyle(img);
      return style.display !== 'none' && style.visibility !== 'hidden' && img.offsetParent !== null;
    });
    return imgs
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => ({ alt: img.alt, src: img.getAttribute('src') }));
  });
  if (broken.length > 0) {
    throw new Error(`${contextLabel}: ${broken.length} broken image(s): ${JSON.stringify(broken)}`);
  }
}


async function openTab(page, tabName) {
  const drawer = page.locator('#nav-drawer');
  if (!(await drawer.isVisible())) {
    await page.locator('#nav-menu-toggle').click();
    await page.waitForTimeout(180);
  }
  await page.locator(`#nav-drawer button[data-tab="${tabName}"]`).click();
  await page.waitForTimeout(250);
}

async function runTests() {
  const { server, baseUrl } = await startServer();
  const browser = await chromium.launch({ headless: true, ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH } : {}) });

  try {
    for (const entry of [
      { file: 'player.html', isMaster: false },
      { file: 'index.html', isMaster: true }
    ]) {
      console.log(`\n=== Testing ${entry.file} ===`);
      const context = await browser.newContext({ viewport: { width: 1366, height: 900 } });
      const page = await context.newPage();

      const pageErrors = [];
      const failedLocalReqs = [];
      const forbiddenCdnReqs = [];
      page.on('pageerror', (err) => pageErrors.push(err.message));
      page.on('request', (req) => {
        const u = req.url();
        if (/cdn\.tailwindcss\.com|fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(u)) forbiddenCdnReqs.push(u);
      });
      page.on('response', (res) => {
        if (res.url().startsWith(baseUrl) && res.status() >= 400) {
          failedLocalReqs.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(`${baseUrl}/${entry.file}`, { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1000);

      // Unlock GM PIN gate on Master view
      if (entry.isMaster) {
        const pinGateVisible = await page.locator('#gm-pin-gate').isVisible();
        if (pinGateVisible) {
          for (const d of ['2', '9', '1', '5']) {
            await page.locator(`#gm-pin-gate [data-pin-key="${d}"]`).click();
          }
          await page.waitForTimeout(300);
          if (await page.locator('#gm-pin-gate').isVisible()) {
            throw new Error('GM PIN gate did not unlock with PIN 2915');
          }
          console.log('  [PASS] GM PIN gate unlocked cleanly');
        }
      }

      // 0. Milestone 6: Book-Cover Homepage & Collapsible Hamburger Navigation
      if (!(await page.locator('#view-home').isVisible())) {
        throw new Error(`${entry.file}: expected #view-home to be visible on initial load`);
      }
      const coverVis = await page.locator('#view-home .gh-book-cover').isVisible();
      const chevronCount = await page.locator('#view-home .gh-book-chevron-svg').count();
      const phoenixCount = await page.locator('#view-home .gh-book-phoenix-img').count();
      if (!coverVis || chevronCount < 1 || phoenixCount < 1) {
        throw new Error(`${entry.file}: Book-Cover Homepage elements missing (cover=${coverVis}, chevron=${chevronCount}, phoenix=${phoenixCount})`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} Homepage Active Party`);

      const topbarHeight = await page.locator('#compact-topbar').evaluate((el) => el.getBoundingClientRect().height);
      if (topbarHeight > 85) {
        throw new Error(`${entry.file}: compact topbar too tall (${Math.round(topbarHeight)}px > 85px)`);
      }
      if (await page.locator('#nav-drawer').isVisible()) {
        throw new Error(`${entry.file}: hamburger drawer should start collapsed`);
      }

      // Open hamburger menu, navigate to Timeline, confirm auto-close & breadcrumb
      await page.locator('#nav-menu-toggle').click();
      await page.waitForTimeout(200);
      if (!(await page.locator('#nav-drawer').isVisible())) {
        throw new Error(`${entry.file}: hamburger drawer did not open`);
      }
      await page.locator('#nav-drawer button[data-tab="timeline"]').click();
      await page.waitForTimeout(250);
      if (await page.locator('#nav-drawer').isVisible()) {
        throw new Error(`${entry.file}: hamburger drawer did not auto-close after tab click`);
      }
      if (!(await page.locator('#view-timeline').isVisible())) {
        throw new Error(`${entry.file}: #view-timeline did not open from hamburger menu`);
      }
      const pillText = (await page.locator('#active-tab-pill').textContent() || '').trim();
      if (pillText !== 'Timeline') {
        throw new Error(`${entry.file}: expected active tab pill "Timeline", got "${pillText}"`);
      }
      // Return to Home via brand button
      await page.locator('#nav-home-btn').click();
      await page.waitForTimeout(200);
      if (!(await page.locator('#view-home').isVisible())) {
        throw new Error(`${entry.file}: #nav-home-btn did not return to Homepage`);
      }
      console.log(`  [PASS] Milestone 6 Homepage cover, compact topbar (${Math.round(topbarHeight)}px), & hamburger menu verified`);

      // 1. World Map Tab: verify map image loads
      await openTab(page, 'map');
      await page.waitForTimeout(300);
      await assertAllVisibleImagesLoaded(page, `${entry.file} World Map Tab`);
      console.log('  [PASS] World Map image loaded');

      // 2. Party Tab: verify all active & previous party portraits and bios load
      await openTab(page, 'party');
      await page.waitForTimeout(300);
      const toggleBtns = page.locator('#party-current-container button[data-action="toggle-party"]');
      const partyCount = await toggleBtns.count();
      for (let i = 0; i < partyCount; i++) {
        await toggleBtns.nth(i).click();
      }
      const prevToggleBtns = page.locator('#party-previous-container button[data-action="toggle-party"]');
      const prevCount = await prevToggleBtns.count();
      if (prevCount < 5) {
        throw new Error(`${entry.file}: expected at least 5 previous party members, found ${prevCount}`);
      }
      for (let i = 0; i < prevCount; i++) {
        await prevToggleBtns.nth(i).click();
      }
      await page.waitForTimeout(300);
      const prevImgs = await page.locator('#party-previous-container img').count();
      if (prevImgs < prevCount) {
        throw new Error(`${entry.file}: expected portrait <img> for all ${prevCount} previous members, found ${prevImgs}`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} Party Tab`);
      console.log(`  [PASS] Party tab portraits & bios loaded (${partyCount} active + ${prevCount} previous members, 0 broken images)`);

      // 2b. Full-App Tab Sweep: Flowchart, People, Locations, Achievements, Factions, Story So Far, Character Builder
      await openTab(page, 'flowchart');
      const fcSvgNodes = await page.locator('#view-flowchart svg g.fc-node').count();
      const fcHeaders = await page.locator('#view-flowchart svg g.fc-section-header').count();
      const fcCodexFrame = await page.locator('#view-flowchart .fc-codex-frame').isVisible();
      const fcCodexDetail = await page.locator('#flowchart-detail.fc-codex-detail').isVisible();
      if (fcSvgNodes < 5 || fcHeaders < 1 || !fcCodexFrame || !fcCodexDetail) {
        throw new Error(`${entry.file}: Milestone 13 Illuminated Codex Flowchart check failed (nodes=${fcSvgNodes}, headers=${fcHeaders}, frame=${fcCodexFrame}, detail=${fcCodexDetail})`);
      }
      await openTab(page, 'lore');
      const guildCards = await page.locator('[data-lore-guild]').count();
      if (guildCards < 3) {
        throw new Error(`${entry.file}: Lore > Guilds & Factions expected >= 3 cards, found ${guildCards}`);
      }
      const loreGuildsText = await page.locator('#lore-content').innerText();
      if (/\bReputation\b/i.test(loreGuildsText)) {
        throw new Error(`${entry.file}: Lore > Guilds & Factions must not display Reputation tracking`);
      }
      await page.locator('[data-lore-action="subtab"][data-subtab="people"]').click();
      await page.waitForTimeout(120);
      const figCards = await page.locator('[data-lore-person]').count();
      if (figCards < 5) {
        throw new Error(`${entry.file}: Lore > People of Interest rendered too few cards (${figCards})`);
      }
      await page.locator('[data-lore-action="subtab"][data-subtab="locations"]').click();
      await page.waitForTimeout(120);
      const locCards = await page.locator('[data-lore-location]').count();
      if (locCards < 5) {
        throw new Error(`${entry.file}: Lore > Locations rendered too few cards (${locCards})`);
      }
      await openTab(page, 'map');
      if (!(await page.locator('#view-map').isVisible())) {
        throw new Error(`${entry.file}: World Map tab not visible`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} World Map WebP`);
      const worldPins = await page.locator('#world-map-pins button[data-action="select-map-pin"]').count();
      if (worldPins < 10) {
        throw new Error(`${entry.file}: World Map rendered too few pins (${worldPins})`);
      }
      await page.locator('.map-mode-btn[data-map-mode="city"]').click();
      await page.waitForTimeout(200);
      await assertAllVisibleImagesLoaded(page, `${entry.file} Gloomhaven City Map WebP`);
      const cityPins = await page.locator('#world-map-pins button[data-action="select-city-pin"]').count();
      const cityLabels = await page.locator('#world-map-labels .city-district-label').count();
      if (cityPins < 10 || cityLabels < 15) {
        throw new Error(`${entry.file}: Gloomhaven City Map check failed (pins=${cityPins}, labels=${cityLabels})`);
      }
      await page.locator('.map-mode-btn[data-map-mode="world"]').click();
      await page.waitForTimeout(150);
      await openTab(page, 'achievements');
      if (!(await page.locator('#view-achievements').isVisible())) {
        throw new Error(`${entry.file}: Achievements tab not visible`);
      }
      const achTabLabel = (await page.locator('#tab-achievements').innerText()).trim();
      if (achTabLabel !== 'Achievements') {
        throw new Error(`${entry.file}: Expected #tab-achievements label 'Achievements', got '${achTabLabel}'`);
      }
      const achGlobalCards = await page.locator('#other-unlocks-container [data-achievement-cat="global"] .card-surface').count();
      const achClassCards = await page.locator('#other-unlocks-container [data-achievement-cat="class"] .card-surface').count();
      const achCharCards = await page.locator('#other-unlocks-container [data-achievement-cat="character"] .card-surface').count();
      const achDupEvents = await page.locator('#other-unlocks-container [data-achievement-cat="city"], #other-unlocks-container [data-achievement-cat="road"]').count();
      const achBodyText = await page.locator('#other-unlocks-container').innerText();
      const achBannerImgs = await page.locator('#other-unlocks-container [data-achievement-cat="global"] img[data-achievement-banner]').count();
      if (achGlobalCards < 1 || achBannerImgs < achGlobalCards || achClassCards < 1 || achCharCards < 5 || achDupEvents > 0 || /Add event [CR]-\d+/i.test(achBodyText)) {
        throw new Error(`${entry.file}: Achievements narrow-scope check failed (global=${achGlobalCards}, banners=${achBannerImgs}, class=${achClassCards}, char=${achCharCards}, dupEvents=${achDupEvents})`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} Achievements Global Banners`);
      await openTab(page, 'story');
      await page.waitForTimeout(300);
      await assertAllVisibleImagesLoaded(page, `${entry.file} Story So Far Tab`);
      await openTab(page, 'builder');
      if (!(await page.locator('#view-builder').isVisible())) {
        throw new Error(`${entry.file}: Character Builder tab not visible`);
      }
      const guidesSubtabBtn = page.locator('#builder-subtab-guides');
      if (!(await guidesSubtabBtn.isVisible()) || !/Class Deck Guides/i.test(await guidesSubtabBtn.innerText())) {
        throw new Error(`${entry.file}: Class Deck Guides sub-tab button missing or hidden`);
      }
      await guidesSubtabBtn.click();
      await page.waitForFunction(
        () => typeof window.renderBuilderGuides === 'function' && Boolean(window.GH2E_CLASS_DECK_GUIDES),
        null,
        { timeout: 10000 }
      );
      await page.waitForSelector('#builder-guides-panel:not(.hidden)', { timeout: 5000 });
      await page.waitForTimeout(120);
      const guidesPanelText = await page.locator('#builder-guides-panel').innerText();
      if (!/r\/Gloomhaven Wiki/i.test(guidesPanelText) || !/Recommended Deck/i.test(guidesPanelText) || !/Level-Up Path/i.test(guidesPanelText)) {
        throw new Error(`${entry.file}: Class Deck Guides panel did not render expected 2-column full-deck content`);
      }
      await page.locator('#builder-subtab-cards').click();
      await page.waitForTimeout(80);
      if (entry.file === 'player.html') {
        const classBtnText = await page.locator('#builder-class-list').innerText();
        if (classBtnText.includes('Sunkeeper') || classBtnText.includes('Bladeswarm') || classBtnText.includes('Elementalist')) {
          throw new Error('player.html leaked locked classes in Character Builder');
        }
      }
      await page.evaluate(() => { state.activeTab = 'campaign-sheet'; render(); });
      await page.waitForTimeout(180);
      const sheetText = await page.locator('#campaign-sheet-container').innerText();
      const notesVal = entry.file === 'index.html'
        ? await page.locator('#csheet-notes-input').inputValue()
        : sheetText;
      const classIconCount = await page.locator('#campaign-sheet-container img[data-csheet-class-icon="1"]').count();
      if (!sheetText.includes('Prosperity') || !sheetText.includes('Lv 9') || !sheetText.includes('Inspiration') || !sheetText.includes('C-57') || !/\d+\s+Donations/i.test(sheetText) || classIconCount !== 12 || sheetText.includes('Sunkeeper') || sheetText.includes('Bladeswarm')) {
        throw new Error(`Campaign Sheet tab failed 2025 PDF / spoiler-free symbol check (classIcons=${classIconCount})`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} Campaign Sheet Class Symbols`);
      if (entry.file === 'index.html') {
        // Dynamically read current Military rep & Great Oak donations so CI never breaks as campaign progresses
        const milBeforeRaw = (await page.locator('[data-csheet-rep-val="The Military"]').innerText()).trim();
        const milBefore = parseInt(milBeforeRaw, 10);
        const oakMatch = sheetText.match(/(\d+)\s+Donations/i);
        const oakBefore = oakMatch ? parseInt(oakMatch[1], 10) : 0;
        const milDelta = milBefore >= 10 ? -1 : 1;
        const milExpected = milBefore + milDelta;
        const milExpectedStr = milExpected > 0 ? `+${milExpected}` : `${milExpected}`;
        const oakExpected = oakBefore + 1;

        await page.locator(`[data-csheet-action="rep-step"][data-faction="The Military"][data-delta="${milDelta}"]`).click();
        await page.waitForTimeout(100);
        const milAfterText = (await page.locator('[data-csheet-rep-val="The Military"]').innerText()).trim();
        if (milAfterText !== milExpectedStr) {
          throw new Error(`GM Military ${milDelta > 0 ? '+1' : '-1'} stepper did not update Campaign Sheet (expected ${milExpectedStr}, got ${milAfterText})`);
        }
        await page.locator('[data-csheet-action="oak-step"][data-delta="1"]').click();
        await page.waitForTimeout(100);
        const sheetAfterOak = await page.locator('#campaign-sheet-container').innerText();
        if (!sheetAfterOak.includes(`${oakExpected} (`) && !sheetAfterOak.includes(`${oakExpected} Donations`)) {
          throw new Error(`GM Great Oak +1 stepper did not update Campaign Sheet (expected ${oakExpected})`);
        }
        // Revert back to original values cleanly
        await page.locator(`[data-csheet-action="rep-step"][data-faction="The Military"][data-delta="${-milDelta}"]`).click();
        await page.locator('[data-csheet-action="oak-step"][data-delta="-1"]').click();
        await page.waitForTimeout(100);
      }
      
      // 2b. Books & Events Tab (Scenario Book, Section Book [GM-only], Road/City Events, Alignment Audit [GM-only])
      await page.evaluate(() => { state.activeTab = 'books'; render(); });
      await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('scenarios'), { timeout: 10000 });
      await page.waitForTimeout(180);
      if (!(await page.locator('#view-books').isVisible())) {
        throw new Error(`${entry.file}: Books & Events tab not visible`);
      }
      if (entry.isMaster) {
        const booksText = await page.locator('#books-container').innerText();
        if (!booksText.includes('Scenario Book') || !booksText.includes('Scenario 43') || !booksText.includes('Chasing Secrets')) {
          throw new Error(`${entry.file}: Books & Events Scenario Book failed to render Scenario 43`);
        }
        // Jump to Section Book and verify § 80.3 renders without leaking adjacent sections
        await page.locator('[data-books-subtab="sections"]').click();
        await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('sections'), { timeout: 10000 });
        await page.waitForTimeout(120);
        const secText = await page.locator('#books-container').innerText();
        if (!secText.includes('80.3') || !secText.includes('The Candle Kept')) {
          throw new Error(`${entry.file}: Section Book failed to render § 80.3`);
        }
      } else {
        // Player view: Scenario Book index shows only Unlocked and Complete (no Active or Locked)
        const activeFilterCount = await page.locator('[data-book-sc-filter="active"]').count();
        const lockedFilterCount = await page.locator('[data-book-sc-filter="locked"]').count();
        const unlockedFilterCount = await page.locator('[data-book-sc-filter="unlocked"]').count();
        const completeFilterCount = await page.locator('[data-book-sc-filter="complete"]').count();
        if (activeFilterCount !== 0 || lockedFilterCount !== 0 || unlockedFilterCount !== 1 || completeFilterCount !== 1) {
          throw new Error(`Player player.html Scenario Book filter mismatch (active=${activeFilterCount}, locked=${lockedFilterCount}, unlocked=${unlockedFilterCount}, complete=${completeFilterCount})`);
        }
        // Player view: Section Book sub-tab and scenario section-jump links strictly hidden
        const secSubtabCount = await page.locator('[data-books-subtab="sections"]').count();
        if (secSubtabCount !== 0) {
          throw new Error('Player player.html leaked GM-only Section Book sub-tab');
        }
        await page.locator('[data-book-sc-filter="complete"]').click();
        await page.waitForTimeout(120);
        await page.locator('[data-book-select-scenario="43"]').click();
        await page.waitForTimeout(120);
        const booksText = await page.locator('#books-container').innerText();
        if (!booksText.includes('Scenario Book') || !booksText.includes('Scenario 43') || !booksText.includes('Chasing Secrets')) {
          throw new Error(`${entry.file}: Player Scenario Book failed to render Scenario 43 under Complete filter`);
        }
        const playerSecLinksCount = await page.locator('#books-container [data-book-jump-section]').count();
        if (playerSecLinksCount !== 0) {
          throw new Error(`Player player.html leaked ${playerSecLinksCount} section jump link(s) in Scenario Book`);
        }
        const playerVerifiedTagCount = await page.locator('#books-container .book-verified-tag').count();
        if (playerVerifiedTagCount !== 0) {
          throw new Error(`Player player.html leaked ${playerVerifiedTagCount} Book verified tag(s) in Scenario Book index`);
        }
        if (booksText.includes('Scenario Key') || booksText.includes('Special Rules') || booksText.includes('Complexity / Tiles')) {
          throw new Error('Player player.html leaked GM setup details (Scenario Key / Special Rules / Complexity) in Scenario Book');
        }
        const unlockedPillText = await page.locator('[data-book-sc-filter="unlocked"]').innerText();
        const completePillText = await page.locator('[data-book-sc-filter="complete"]').innerText();
        if (!/Unlocked \(\d+\)/.test(unlockedPillText) || !/Complete \(\d+\)/.test(completePillText)) {
          throw new Error(`Player Scenario Book pills missing progress counts: "${unlockedPillText}" / "${completePillText}"`);
        }
        const playerHasSectionsDb = await page.evaluate(() => typeof window.EX_CINERIBUS_SECTIONS_DB !== 'undefined');
        if (playerHasSectionsDb) {
          throw new Error('Player player.html should not load Section Book data (sections-db.js)');
        }
        const playerShowLockedCount = await page.locator('#builder-show-locked').count();
        if (playerShowLockedCount !== 0) {
          throw new Error('Player player.html leaked Show Locked Spoilers checkbox in Character Builder');
        }
        const playerCsheetEditCount = await page.locator('#campaign-sheet-container [data-csheet-action]').count();
        if (playerCsheetEditCount !== 0) {
          throw new Error(`Player player.html leaked ${playerCsheetEditCount} Campaign Sheet edit control(s)`);
        }
      }
      // Switch to Road & City Events sub-tab
      await page.locator('[data-books-subtab="events"]').click();
      await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('events'), { timeout: 10000 });
      await page.waitForTimeout(120);
      // Switch to Puzzle Book sub-tab (open-book 2-page spread + campaign spoiler gating + GM Cephalofair hint guide)
      await page.locator('[data-books-subtab="puzzlebook"]').click();
      await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('puzzlebook'), { timeout: 10000 });
      await page.waitForTimeout(140);
      const pbSpreadImgs = await page.locator('#puzzle-book-view [data-pb-spread="p4-5"] img').count();
      if (pbSpreadImgs !== 2) {
        throw new Error(`${entry.file}: Puzzle Book did not open to 2-page spread Pages 4-5 (found ${pbSpreadImgs} imgs)`);
      }
      await assertAllVisibleImagesLoaded(page, `${entry.file} Puzzle Book Pages 4-5 Spread`);
      if (entry.isMaster) {
        const gmHintText = await page.locator('#pb-gm-hint-callout').innerText();
        if (!gmHintText.includes('Cephalofair Games')) {
          throw new Error('index.html missing GM Cephalofair Games Puzzle Book Hint Guide callout');
        }
      } else {
        if ((await page.locator('#pb-gm-hint-callout').count()) !== 0) {
          throw new Error('player.html leaked GM-only Cephalofair Hint Guide callout');
        }
        // Verify locked spread (Pages 6-7, idx 3) is sealed with 0 images on Player view
        await page.locator('#puzzle-book-view button[data-pb-action="jump-spread"][data-spread-idx="3"]').click();
        await page.waitForTimeout(100);
        if ((await page.locator('#puzzle-book-view .pb-sealed-card').count()) !== 1 || (await page.locator('#puzzle-book-view img').count()) !== 0) {
          throw new Error('player.html failed to spoiler-seal locked Puzzle Book spread Pages 6-7');
        }
      }
      await page.locator('[data-books-subtab="events"]').click();
      await page.waitForTimeout(100);
      const evText = await page.locator('#books-container').innerText();
      if (!evText.includes('Road Events') || !evText.includes('City Events')) {
        throw new Error(`${entry.file}: Road & City Events sub-tab failed to render`);
      }
      // Verify GM-only Alignment Audit is visible on Master and strictly hidden on Player
      const auditBtnCount = await page.locator('[data-books-subtab="audit"]').count();
      if (entry.isMaster && auditBtnCount !== 1) {
        throw new Error('Master index.html missing GM Alignment Audit sub-tab');
      }
      if (!entry.isMaster && auditBtnCount !== 0) {
        throw new Error('Player player.html leaked GM Alignment Audit sub-tab');
      }
      if (entry.isMaster) {
        await page.locator('[data-books-subtab="audit"]').click();
        await page.waitForFunction(() => !window.ExLazyLoader || (window.ExLazyLoader.isPackLoaded('scenarios') && window.ExLazyLoader.isPackLoaded('sections') && window.ExLazyLoader.isPackLoaded('combat')), { timeout: 10000 });
        await page.waitForTimeout(120);
        const auditText = await page.locator('#books-container').innerText();
        if (!auditText.includes('Alignment Audit') || !auditText.includes('Complete')) {
          throw new Error('GM Alignment Audit table did not render expected rows');
        }
      }
      // Rulebook sub-tab verification (v73 book-first UI + player spoiler-gating)
      await page.locator('[data-books-subtab="rulebook"]').click();
      await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('rulebook'), { timeout: 10000 });
      await page.waitForTimeout(150);
      const rbSelText = (await page.locator('#rulebook-section-select').textContent()) || '';
      if (!rbSelText.includes('Conditions') || !rbSelText.includes('Scenario Level')) {
        throw new Error(`${entry.file}: Reference > Rulebook chapter dropdown missing Conditions or Scenario Level`);
      }
      if (!(await page.locator('[data-rulebook-viewer="1"] img').isVisible())) {
        throw new Error(`${entry.file}: Reference > Rulebook intact page viewer image not visible`);
      }
      if (!entry.isMaster && (rbSelText.includes('Appendix E: Treasure Index') || rbSelText.includes('Appendix F: Monster Imbuement'))) {
        throw new Error('Player player.html leaked GM-only Rulebook spoiler appendices (E/F)');
      }
      if (entry.isMaster) {
        if (!rbSelText.includes('Appendix E: Treasure Index') || !rbSelText.includes('Appendix F: Monster Imbuement')) {
          throw new Error('Master index.html missing GM Spoiler appendices E/F in Rulebook dropdown');
        }
      }
      await page.locator('[data-rb-action="toggle-tables"]').click();
      await page.waitForTimeout(100);
      const rbTablesText = await page.locator('[data-rulebook-tables="1"]').innerText();
      if (!rbTablesText.includes('Safeguard') || !rbTablesText.includes('Ward')) {
        throw new Error(`${entry.file}: Reference > Rulebook Quick Table drawer missing Safeguard/Ward`);
      }
      console.log('  [PASS] Reference tab sweep passed (Scenario Book, Section Book, Road/City Events, Rulebook, Spoiler Gating)');

      console.log(`  [PASS] Full-app tab sweep passed (Flowchart ${fcSvgNodes} nodes, Lore: Guilds ${guildCards} / People ${figCards} / Locations ${locCards}, Achievements, Story artwork, Builder)`);

      // 3. Combat Tab (Master dashboard, or Player if enabled)
      const combatTab = page.locator('button[data-tab="combat"]');
      const hasCombat = (await combatTab.count()) > 0;
      if (entry.isMaster && !hasCombat) {
        throw new Error('Master index.html is missing the Combat tab');
      }
      if (hasCombat) {
        await openTab(page, 'combat');
        await page.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('combat'), { timeout: 10000 });
        await page.waitForTimeout(300);
        // Combat Quick-Rules overlay modal check
        const rulesBtn = page.locator('#combat-quick-rules-btn');
        if (await rulesBtn.count()) {
          await rulesBtn.click();
          await page.waitForTimeout(120);
          const modalText = await page.locator('#combat-rules-modal').innerText();
          if (!modalText.includes('GH2e Quick Rules Lookup') || !modalText.includes('Safeguard')) {
            throw new Error('Combat Quick-Rules modal did not render expected GH2e rules');
          }
          await page.locator('#combat-rules-modal-close').click();
          await page.waitForTimeout(80);
        }
        await page.selectOption('#combat-scenario-select', '43');
        await page.waitForTimeout(400);

        // Dismiss standee setup modal (auto-fill) and round init numpad/modal if open
        for (const closeSel of ['#combat-standee-autofill', '#combat-standee-close', '#combat-numpad-close', '#combat-round-init-skip', '#combat-round-init-close']) {
          const el = page.locator(closeSel);
          if ((await el.count()) && (await el.first().isVisible())) {
            await el.first().click();
            await page.waitForTimeout(250);
          }
        }

        // Draw Monster Ability Cards
        await page.locator('#combat-draw-btn').click();
        await page.waitForTimeout(300);

        // Draw Monster AMD (single + advantage x2)
        if ((await page.locator('#combat-bottom-bar #combat-elements-bar').count()) !== 1) {
          throw new Error(`${entry.file}: Expected #combat-elements-bar inside #combat-bottom-bar next to #combat-amd-bar`);
        }
        await page.locator('#combat-amd-bar [data-combat-action="amd-draw"]').first().click();
        await page.waitForTimeout(150);
        await page.locator('#combat-amd-bar [data-combat-action="amd-adv"]').first().click();
        await page.waitForTimeout(200);

        // v79: Monster Imbuement toggle (Tier 1: 22 cards, Tier 2 Advanced: 24 cards) & Undo
        const imbueCb = page.locator('#combat-imbue-checkbox');
        if ((await imbueCb.count()) === 1) {
          await imbueCb.check();
          await page.waitForTimeout(150);
          const advWrapVis = await page.locator('#combat-imbue-adv-wrap').isVisible();
          if (!advWrapVis) throw new Error(`${entry.file}: Advanced Imbuement checkbox did not appear when Imbued was checked`);
          await page.locator('#combat-imbue-adv-checkbox').check();
          await page.waitForTimeout(150);
          const amdTextAdv = (await page.locator('#combat-amd-bar').innerText()) || '';
          if (!amdTextAdv.includes('Adv. Imbued')) {
            throw new Error(`${entry.file}: Expected Adv. Imbued status pill in Monster AMD bar`);
          }
          await page.locator('#combat-imbue-adv-checkbox').uncheck();
          await imbueCb.uncheck();
          await page.waitForTimeout(150);
          console.log('  [PASS] v79 Monster Imbuement (Tier 1 & Tier 2 Advanced) checkbox & AMD deck toggles verified');
        }

        await assertAllVisibleImagesLoaded(page, `${entry.file} Combat Tab (Portraits, AMD, Ability Icons)`);
        console.log('  [PASS] Combat portraits, AMD cards, PSD frames & ability icons loaded');

        // Verify NO XP/Loot counters on party rows & current-only HP
        const xpLootCount = await page.locator('#combat-actors-list [data-combat-action="char-xp"], #combat-actors-list [data-combat-action="char-loot"]').count();
        if (xpLootCount > 0) {
          throw new Error(`${entry.file}: Found ${xpLootCount} unexpected XP/Loot buttons on party rows`);
        }
        const hpSlashCount = await page.evaluate(() => {
          const hpBtns = document.querySelectorAll('#combat-actors-list [data-combat-action="hp-delta"]');
          let slashes = 0;
          hpBtns.forEach((b) => {
            const box = b.parentElement;
            if (box && /\d+\s*\/\s*\d+/.test(box.textContent || '')) slashes++;
          });
          return slashes;
        });
        if (hpSlashCount > 0) {
          throw new Error(`${entry.file}: Found current/max slash in HP display`);
        }
        console.log('  [PASS] Current-only HP verified & party XP/Loot trackers absent');

        // Test HP delta, Shield delta, Next Turn, Next Round, Undo
        await page.locator('#combat-actors-list [data-combat-action="hp-delta"][data-delta="-1"]').first().click();
        await page.locator('#combat-actors-list [data-combat-action="shield-delta"][data-delta="1"]').first().click();
        await page.locator('#combat-next-turn-btn').click();
        await page.locator('#combat-next-round-btn').click();
        await page.locator('#combat-undo-btn').click();
        await page.waitForTimeout(200);
        console.log('  [PASS] Combat controls (HP, Shield, Next Turn, Next Round, Undo) succeeded');

        // Milestone 5: Verify Swipe/Drag HP adjustment + Undo count badge
        const firstHpPill = page.locator('#combat-actors-list [data-hp-swipe="standee"]').first();
        await firstHpPill.scrollIntoViewIfNeeded();
        await page.waitForTimeout(100);
        const hpBeforeSwipe = Number(await firstHpPill.locator('.combat-hp-num').textContent());
        const box = await firstHpPill.boundingBox();
        if (!box) throw new Error(`${entry.file}: Missing bounding box for [data-hp-swipe]`);
        const cx = box.x + box.width * 0.5;
        const cy = box.y + box.height * 0.5;
        await page.mouse.move(cx, cy);
        await page.mouse.down();
        await page.mouse.move(cx - 54, cy, { steps: 6 });
        await page.waitForTimeout(80);
        const swipeBadgeVisible = await page.locator('.combat-hp-swipe-badge').isVisible();
        if (!swipeBadgeVisible) throw new Error(`${entry.file}: Swipe HP delta badge did not appear during drag`);
        await page.mouse.up();
        await page.waitForTimeout(200);
        const hpAfterSwipe = Number(await page.locator('#combat-actors-list [data-hp-swipe="standee"]').first().locator('.combat-hp-num').textContent());
        if (hpAfterSwipe >= hpBeforeSwipe) {
          throw new Error(`${entry.file}: Swipe left did not reduce HP (before=${hpBeforeSwipe}, after=${hpAfterSwipe})`);
        }
        const undoLabel = (await page.locator('#combat-undo-btn').textContent()) || '';
        if (!/Undo\s*\(\d+\)/.test(undoLabel)) {
          throw new Error(`${entry.file}: Expected Undo badge count, got "${undoLabel}"`);
        }
        await page.locator('#combat-undo-btn').click();
        await page.waitForTimeout(150);
        const hpAfterUndo = Number(await page.locator('#combat-actors-list [data-hp-swipe="standee"]').first().locator('.combat-hp-num').textContent());
        if (hpAfterUndo !== hpBeforeSwipe) {
          throw new Error(`${entry.file}: Undo did not restore swiped HP (expected=${hpBeforeSwipe}, got=${hpAfterUndo})`);
        }
        console.log(`  [PASS] Milestone 5 Swipe/Drag HP (${hpBeforeSwipe} -> ${hpAfterSwipe} -> Undo ${hpAfterUndo}) & Undo badge verified`);

        // Milestone 5: Verify Shortcuts & Gestures popover (?)
        await page.locator('#combat-ux-help-btn').click();
        await page.waitForTimeout(150);
        if (!(await page.locator('#combat-ux-help-pop').isVisible())) {
          throw new Error(`${entry.file}: Combat ergonomics popover did not open`);
        }
        await page.locator('#combat-ux-help-close').click();
        await page.waitForTimeout(100);
        console.log('  [PASS] Milestone 5 Combat ergonomics & shortcuts popover verified');

        // Milestone 5: Boss Special Rules Polish (Scenario #8 Bandit Commander)
        await page.selectOption('#combat-scenario-select', '8');
        await page.waitForTimeout(350);
        for (const closeSel of ['#combat-standee-autofill', '#combat-standee-close', '#combat-numpad-close', '#combat-round-init-skip', '#combat-round-init-close']) {
          const el = page.locator(closeSel);
          if ((await el.count()) && (await el.first().isVisible())) {
            await el.first().click();
            await page.waitForTimeout(200);
          }
        }
        // Spawn Bandit Commander Boss from reserve bar
        const bossSpawnBtn = page.locator('#combat-actors-list button[data-combat-action="open-standee-grid"]:has-text("+ Boss")').first();
        if ((await bossSpawnBtn.count()) > 0) {
          await bossSpawnBtn.click();
          await page.waitForTimeout(200);
          const pickOne = page.locator('#combat-standee-grid button').first();
          if ((await pickOne.count()) > 0) {
            await pickOne.click();
            await page.waitForTimeout(250);
          }
          const closeGrid = page.locator('#combat-standee-close');
          if ((await closeGrid.count()) && (await closeGrid.isVisible())) {
            await closeGrid.click();
            await page.waitForTimeout(150);
          }
        }
        const bossImmImgs = await page.locator('#combat-actors-list [data-boss-immunities="1"] img').count();
        if (bossImmImgs < 1) {
          throw new Error(`${entry.file}: Expected Boss immunity icons on Bandit Commander stat card`);
        }
        // Open Boss Specials quick-peek modal
        await page.locator('#combat-actors-list button[data-combat-action="boss-specials"]').first().click();
        await page.waitForTimeout(200);
        const specialsText = (await page.locator('[data-boss-specials-sheet="1"]').textContent()) || '';
        if (!specialsText.includes('Special 1') || !specialsText.includes('Special 2')) {
          throw new Error(`${entry.file}: Boss Specials modal missing Special 1/2 content`);
        }
        await page.locator('#combat-zoom-close').click();
        await page.waitForTimeout(150);
        // Draw until Boss draws a Special 1 or Special 2 card (max 8 draws) and verify inline expansion + flip class
        let expandedBossSpecial = false;
        for (let attempt = 0; attempt < 8; attempt++) {
          await page.locator('#combat-draw-btn').click();
          await page.waitForTimeout(150);
          if ((await page.locator('#combat-actors-list .combat-boss-special-hdr').count()) > 0) {
            expandedBossSpecial = true;
            break;
          }
        }
        if (!expandedBossSpecial) {
          throw new Error(`${entry.file}: Boss Special 1/2 inline expansion header did not render after drawing Boss cards`);
        }
        await assertAllVisibleImagesLoaded(page, `${entry.file} Milestone 5 Boss Combat`);
        console.log(`  [PASS] Milestone 5 Boss Specials polish (${bossImmImgs} immunity icons, Specials sheet, inline Special 1/2 expansion) verified`);

        // Milestone 5 Tier 1+2: Difficulty + Solo, AMD Bless/Curse Badges + Inspector, Ability Deck Inspector, Redo & Action Log
        await page.locator('[data-difficulty-bar="1"] button[data-diff="1"]').click();
        await page.waitForTimeout(150);
        await page.locator('button[data-combat-action="toggle-solo"]').click();
        await page.waitForTimeout(150);
        // Add Bless & Curse to verify live AMD badges + open AMD Inspector
        await page.locator('#combat-amd-bar button[data-combat-action="amd-bless"]').first().click();
        await page.locator('#combat-amd-bar button[data-combat-action="amd-curse"]').first().click();
        await page.waitForTimeout(150);
        if ((await page.locator('[data-amd-bless-badge="monsterDeck"]').count()) === 0 || (await page.locator('[data-amd-curse-badge="monsterDeck"]').count()) === 0) {
          throw new Error(`${entry.file}: Missing live Bless/Curse badges on Monster AMD bar`);
        }
        await page.locator('#combat-amd-bar button[data-combat-action="inspect-amd"]').first().click();
        await page.waitForTimeout(150);
        await page.locator('[data-amd-inspector] button[data-insp-act="peek"][data-n="3"]').click();
        await page.waitForTimeout(150);
        await page.locator('#combat-zoom-close').click();
        await page.waitForTimeout(100);
        // Inspect Monster Ability Deck
        await page.locator('#combat-actors-list button[data-combat-action="inspect-ability-deck"]').first().click();
        await page.waitForTimeout(150);
        if (!(await page.locator('[data-ability-inspector]').isVisible())) {
          throw new Error(`${entry.file}: Monster Ability Deck Inspector did not open`);
        }
        await page.locator('#combat-zoom-close').click();
        await page.waitForTimeout(100);
        // Test Undo -> Redo -> Action Log modal
        await page.locator('#combat-undo-btn').click();
        await page.waitForTimeout(120);
        if (await page.locator('#combat-redo-btn').isDisabled()) {
          throw new Error(`${entry.file}: Redo button remained disabled after Undo`);
        }
        await page.locator('#combat-redo-btn').click();
        await page.waitForTimeout(120);
        await page.locator('#combat-log-btn').click();
        await page.waitForTimeout(150);
        if (!(await page.locator('[data-action-log-modal="1"]').isVisible())) {
          throw new Error(`${entry.file}: Combat Action Log modal did not open`);
        }
        await page.locator('#combat-zoom-close').click();
        await page.waitForTimeout(100);
        // Verify Scenario Sections render on Scenario #0 (Training Course)
        await page.selectOption('#combat-scenario-select', '0');
        await page.waitForTimeout(300);
        for (const closeSel of ['#combat-standee-autofill', '#combat-standee-close', '#combat-numpad-close', '#combat-round-init-skip', '#combat-round-init-close']) {
          const el = page.locator(closeSel);
          if ((await el.count()) && (await el.first().isVisible())) {
            await el.first().click();
            await page.waitForTimeout(150);
          }
        }
        if ((await page.locator('#combat-rooms-bar button[data-combat-action="open-section"]').count()) < 1) {
          throw new Error(`${entry.file}: Expected clickable Section buttons on Scenario #0`);
        }
        console.log('  [PASS] Milestone 5 Tier 1+2 (Difficulty/Solo, Sections, AMD/Ability Inspectors, Redo & Action Log) verified');
      }

      // 4. Milestone 3: Guided Complete Scenario Workflow & Rules Engine (Master only)
      if (entry.isMaster) {
        const beforeCompleteCount = Number(await page.locator('#stat-scenarios').textContent());
        await page.evaluate(() => { state.activeTab = 'books'; render(); });
        await page.waitForTimeout(250);
        await page.locator('[data-books-subtab="scenarios"]').click();
        await page.waitForTimeout(150);
        await page.locator('[data-book-sc-filter="unlocked"]').click();
        await page.waitForTimeout(150);
        const firstCompleteBtn = page.locator('#books-container button[data-book-complete-scenario]').first();
        if ((await firstCompleteBtn.count()) === 0) {
          throw new Error('Master Books tab missing Complete Scenario button on unlocked scenario');
        }
        await firstCompleteBtn.click();
        await page.waitForTimeout(250);
        if (!(await page.locator('#complete-scenario-modal').isVisible())) {
          throw new Error('Guided Complete Scenario modal did not open from Scenario Guide');
        }
        // Adjust reputation (+1 The Military)
        await page.locator('#complete-scenario-modal button[data-cs-action="rep-delta"][data-faction="The Military"][data-delta="1"]').click();
        // Add a follow-up scenario unlock
        await page.locator('#complete-scenario-modal button[data-cs-action="add-unlock"]').click();
        await page.locator('#complete-scenario-modal input[data-cs-unlock-idx][data-cs-field="scenarioNumber"]').last().fill('99');
        await page.locator('#complete-scenario-modal input[data-cs-unlock-idx][data-cs-field="title"]').last().fill('CI Test Follow-up');
        // Add an achievement
        await page.locator('#complete-scenario-modal button[data-cs-action="add-achievement"]').click();
        await page.locator('#complete-scenario-modal input[data-cs-ach-idx][data-cs-field="label"]').last().fill('CI Test Achievement');
        // Block one conflicting unlocked path if available
        const blockChips = page.locator('#complete-scenario-modal button[data-cs-action="toggle-block"]');
        if ((await blockChips.count()) > 0) {
          await blockChips.first().click();
        }
        // Submit completion
        await page.locator('#complete-scenario-modal button[data-cs-action="submit"]').click();
        await page.waitForTimeout(300);
        if ((await page.locator('#cs-story-prompt-text').count()) > 0) {
          throw new Error('Unexpected manual Story So Far prompt textarea still present');
        }
        await page.locator('#complete-scenario-modal button[data-cs-action="go-flowchart"]').click();
        await page.waitForTimeout(300);
        const afterCompleteCount = Number(await page.locator('#stat-scenarios').textContent());
        if (afterCompleteCount !== beforeCompleteCount + 1) {
          throw new Error(`Expected COMPLETE stat to increment from ${beforeCompleteCount} to ${beforeCompleteCount + 1}, got ${afterCompleteCount}`);
        }
        // Verify Story So Far remains strictly curated (no uncurated dynamic chapters injected)
        await openTab(page, 'story');
        await page.waitForTimeout(250);
        const dynChapterCount = await page.locator('#story-chapters-container article[id^="dyn-"]').count();
        if (dynChapterCount !== 0) {
          throw new Error(`Expected Story So Far to remain strictly curated (0 dynamic chapters), found ${dynChapterCount}`);
        }
        console.log('  [PASS] Milestone 3 Guided Complete Scenario modal & rules engine verified (Story So Far left curated)');

        // 5. Tightened Add Entry modal (Character / Table Event + Unlock Scenario)
        if (!(await page.locator('#nav-drawer').isVisible())) { await page.locator('#nav-menu-toggle').click(); await page.waitForTimeout(180); }
        await page.locator('#add-entry-btn').click();
        await page.waitForTimeout(200);
        if (!(await page.locator('#add-entry-modal').isVisible())) {
          throw new Error('Add Entry modal did not open');
        }
        // Verify redundant Complete/Conclusion/Rewards fields are gone
        if ((await page.locator('#add-sc-status, #add-sc-conclusion, #add-sc-rewards').count()) > 0) {
          throw new Error('Redundant scenario completion fields still present in Add Entry modal');
        }
        // Test Character / Table Event (default tab) with optional Unlocks Scenario #
        await page.locator('#add-ch-title').fill('CI Table Event Test');
        await page.locator('#add-ch-source').fill('City Event #99');
        await page.locator('#add-ch-unlocks-sc').fill('98');
        await page.locator('#add-ch-summary').fill('Logged via E2E test');
        await page.locator('#add-entry-save').click();
        await page.waitForTimeout(250);
        // Test Unlock Scenario tab with SCENARIO_DATABASE auto-fill (#12)
        if (!(await page.locator('#nav-drawer').isVisible())) { await page.locator('#nav-menu-toggle').click(); await page.waitForTimeout(180); }
        await page.locator('#add-entry-btn').click();
        await page.waitForTimeout(150);
        await page.locator('#add-type-scenario').click();
        await page.locator('#add-sc-number').fill('12');
        await page.waitForTimeout(150);
        const prefilledTitle = await page.locator('#add-sc-title').inputValue();
        if (!prefilledTitle || !prefilledTitle.toLowerCase().includes('inox')) {
          throw new Error(`Expected SCENARIO_DATABASE auto-fill for #12, got "${prefilledTitle}"`);
        }
        await page.locator('#add-entry-save').click();
        await page.waitForTimeout(250);
        console.log('  [PASS] Tightened Add Entry modal (Character/Table Event + Unlock Scenario DB auto-fill) verified');
        // 6. Milestone 7: Scenario 43 (Chasing Secrets) Branching Paths & Combat Section Flow
        await page.evaluate(() => {
          state.activeTab = 'combat';
          render();
        });
        await page.waitForTimeout(250);
        // Load Scenario 43 in Combat
        await page.locator('#combat-scenario-select').selectOption('43');
        await page.waitForTimeout(300);
        // Dismiss standee picker if open
        const skipPicker = page.locator('#combat-standee-modal button[id*="close"], #combat-standee-modal button[id*="cancel"], #combat-standee-modal button[id*="skip"], #combat-standee-modal button').first();
        if (await skipPicker.isVisible().catch(() => false)) {
          await skipPicker.click();
          await page.waitForTimeout(150);
        }
        // Verify Scenario Flow bar & Door 1 -> 86.2 trigger
        const flowBar = page.locator('#combat-scenario-flow');
        if (!(await flowBar.isVisible())) throw new Error('Scenario 43 flow bar did not render in Combat');
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="86.2"]').click();
        await page.waitForTimeout(250);
        if (await skipPicker.isVisible().catch(() => false)) {
          await skipPicker.click();
          await page.waitForTimeout(150);
        }
        // Verify Candlekeeper Trice's Scrolls deck (1-6) rendered with 2 flipped scrolls
        const scrollDeck = page.locator('[data-token-deck="trice-scrolls"]');
        if (!(await scrollDeck.isVisible())) throw new Error('Candlekeeper Trice Scrolls token deck did not render on § 86.2');
        // Advance to § 59.3 (Trice defeated -> stops scroll deck & offers Surrender vs Kill)
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="59.3"]').click();
        await page.waitForTimeout(200);
        if (await scrollDeck.isVisible().catch(() => false)) throw new Error('Trice Scrolls deck should hide after § 59.3 (Trice defeated)');
        // Test Branch B: Kill Trice -> § 77.1 (auto-spawns Bookshelf (a) Escort) -> § 132.4
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="77.1"]').click();
        await page.waitForTimeout(250);
        if (await skipPicker.isVisible().catch(() => false)) {
          await skipPicker.click();
          await page.waitForTimeout(150);
        }
        const bookshelfSpawned = await page.evaluate(() => (combatState.actors || []).some(a => a.kind === 'ally' && /Bookshelf/i.test(a.name)));
        if (!bookshelfSpawned) throw new Error('§ 77.1 did not auto-spawn Bookshelf (a) ally');
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="132.4"]').click();
        await page.waitForTimeout(200);
        const completeBtn132 = flowBar.locator('[data-combat-action="db-complete-branch"][data-section-code="132.4"]');
        if (!(await completeBtn132.isVisible())) throw new Error('§ 132.4 conclusion Complete button not visible');
        // Step back to § 59.3 and test Branch A: Accept Surrender -> § 41.2 -> § 80.3 & § 106.1
        await flowBar.locator('[data-combat-action="db-step-back"]').click();
        await page.waitForTimeout(120);
        await flowBar.locator('[data-combat-action="db-step-back"]').click();
        await page.waitForTimeout(120);
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="41.2"]').click();
        await page.waitForTimeout(150);
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="80.3"]').click();
        await page.waitForTimeout(150);
        await flowBar.locator('[data-combat-action="db-complete-branch"][data-section-code="80.3"]').click();
        await page.waitForTimeout(250);
        const csModal = page.locator('#complete-scenario-modal');
        if (!(await csModal.isVisible())) throw new Error('Complete Scenario modal did not open from § 80.3');
        const secInputVal = await page.locator('#cs-conc-section').inputValue();
        if (secInputVal !== '80.3') throw new Error(`Expected § 80.3 pre-filled in Complete Scenario modal, got "${secInputVal}"`);
        // Switch branch to § 106.1 inside modal and verify pre-fill
        await csModal.locator('[data-cs-action="select-branch"][data-branch-code="106.1"]').click();
        await page.waitForTimeout(150);
        if ((await page.locator('#cs-conc-section').inputValue()) !== '106.1') {
          throw new Error('Switching to § 106.1 branch in Complete Scenario modal failed');
        }
        await csModal.locator('[data-cs-action="close"]').first().click();
        await page.waitForTimeout(150);
        console.log('  [PASS] Milestone 7 Scenario 43 branching paths (86.2, 59.3, 41.2, 77.1, 80.3, 106.1, 132.4), Trice Scrolls, Bookshelf ally & Complete Scenario branches verified');

        // 6b. Scenario 69 (Corrupted Cove) Combat Section Flow (§ 76.2 round reset + § 36.2 conclusion)
        await page.locator('#combat-scenario-select').selectOption('69');
        await page.waitForTimeout(300);
        if (await skipPicker.isVisible().catch(() => false)) {
          await skipPicker.click();
          await page.waitForTimeout(150);
        }
        await page.evaluate(() => { combatState.round = 4; });
        if (!(await flowBar.isVisible())) throw new Error('Scenario 69 flow bar did not render in Combat');
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="76.2"]').click();
        await page.waitForTimeout(250);
        if (await skipPicker.isVisible().catch(() => false)) {
          await skipPicker.click();
          await page.waitForTimeout(150);
        }
        const roundAfter76 = await page.evaluate(() => combatState.round);
        if (roundAfter76 !== 1) throw new Error(`Expected § 76.2 to reset round tracker to 1, got ${roundAfter76}`);
        await flowBar.locator('[data-combat-action="db-open-section"][data-section-code="36.2"]').click();
        await page.waitForTimeout(200);
        const completeBtn36 = flowBar.locator('[data-combat-action="db-complete-branch"][data-section-code="36.2"]');
        if (!(await completeBtn36.isVisible())) throw new Error('§ 36.2 conclusion Complete button not visible for Scenario 69');
        console.log('  [PASS] Scenario 69 (Corrupted Cove) Combat Section Flow (§ 76.2 round reset + § 36.2 conclusion) verified');

        // 7. Milestone 8: Combat Tab Tablet Size Scale Slider (Party + Enemies, no difficulty change)
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.waitForTimeout(200);
        const levelBeforeScale = await page.locator('#combat-level-select').inputValue();
        const setScaleAndMeasure = async (pct) => {
          await page.locator('#combat-scale-slider').evaluate((el, val) => {
            el.value = String(val);
            el.dispatchEvent(new Event('input', { bubbles: true }));
            el.dispatchEvent(new Event('change', { bubbles: true }));
          }, pct);
          await page.waitForTimeout(180);
          return await page.evaluate(() => {
            const list = document.getElementById('combat-actors-list');
            const wrap = document.getElementById('combat-actors-scale-wrap');
            const partyRow = list.querySelector('[data-actor-kind="character"]');
            const partyPortrait = partyRow ? partyRow.querySelector('button[data-combat-action="toggle-done"]') : null;
            const monsterRow = list.querySelector('[data-actor-kind="monster"]');
            const monsterStat = monsterRow ? monsterRow.querySelector('[data-combat-action="zoom-stat"]') : null;
            const cs = window.getComputedStyle(list);
            return {
              zoom: list.style.zoom || '',
              transform: cs.transform,
              wrapH: wrap ? Math.round(wrap.getBoundingClientRect().height) : 0,
              listVisualH: Math.round(list.getBoundingClientRect().height),
              partyPortraitW: partyPortrait ? Number(partyPortrait.getBoundingClientRect().width.toFixed(2)) : 0,
              monsterStatW: monsterStat ? Number(monsterStat.getBoundingClientRect().width.toFixed(2)) : 0,
              levelVal: String(combatState.level)
            };
          });
        };
        const m100 = await setScaleAndMeasure(100);
        const m75 = await setScaleAndMeasure(75);
        const m135 = await setScaleAndMeasure(135);
        const mReset = await setScaleAndMeasure(100);
        if (m75.zoom !== '' || m135.zoom !== '') {
          throw new Error(`Milestone 8: expected CSS zoom to stay empty, got 75%="${m75.zoom}" 135%="${m135.zoom}"`);
        }
        if (!(m75.partyPortraitW > 0 && m75.partyPortraitW < m100.partyPortraitW * 0.82 && m135.partyPortraitW > m100.partyPortraitW * 1.25)) {
          throw new Error(`Milestone 8: party member portrait did not scale properly on tablet (75%=${m75.partyPortraitW}, 100%=${m100.partyPortraitW}, 135%=${m135.partyPortraitW})`);
        }
        if (!(m75.monsterStatW > 0 && m75.monsterStatW < m100.monsterStatW * 0.82 && m135.monsterStatW > m100.monsterStatW * 1.25)) {
          throw new Error(`Milestone 8: enemy stat card did not scale properly on tablet (75%=${m75.monsterStatW}, 100%=${m100.monsterStatW}, 135%=${m135.monsterStatW})`);
        }
        if (Math.abs(m135.wrapH - m135.listVisualH) > 6 || Math.abs(m75.wrapH - m75.listVisualH) > 6) {
          throw new Error(`Milestone 8: scale wrapper height mismatch (75%: wrap=${m75.wrapH} vs list=${m75.listVisualH}; 135%: wrap=${m135.wrapH} vs list=${m135.listVisualH})`);
        }
        if (m75.levelVal !== levelBeforeScale || m135.levelVal !== levelBeforeScale || mReset.levelVal !== levelBeforeScale) {
          throw new Error(`Milestone 8: scenario/difficulty level changed during UI scaling (before=${levelBeforeScale}, 75%=${m75.levelVal}, 135%=${m135.levelVal})`);
        }
        await page.setViewportSize({ width: 1366, height: 900 });
        console.log(`  [PASS] Milestone 8 Tablet Size Scale Slider verified (Party ${m75.partyPortraitW}px -> ${m100.partyPortraitW}px -> ${m135.partyPortraitW}px; Enemy ${m75.monsterStatW}px -> ${m100.monsterStatW}px -> ${m135.monsterStatW}px; level unchanged=${levelBeforeScale})`);
      }

      if (pageErrors.length > 0) {
        throw new Error(`${entry.file} runtime pageerror(s): ${pageErrors.join(' | ')}`);
      }
      if (failedLocalReqs.length > 0) {
        throw new Error(`${entry.file} failed local HTTP requests: ${failedLocalReqs.join(' | ')}`);
      }
      if (forbiddenCdnReqs.length > 0) {
        throw new Error(`${entry.file} made forbidden external CDN request(s): ${forbiddenCdnReqs.join(' | ')}`);
      }
      // v81 Commercial Polish: Modal ARIA, Escape-to-Close, Tabletop Utility Modal & Wake Lock
      await page.locator('#nav-menu-toggle').click();
      await page.waitForTimeout(150);
      const utilBtnText = ((await page.locator('#tabletop-utility-btn').textContent()) || '').trim();
      if (!utilBtnText.includes('App Settings')) {
        throw new Error(`${entry.file}: Expected #tabletop-utility-btn label "App Settings", got "${utilBtnText}"`);
      }
      await page.locator('#tabletop-utility-btn').click();
      await page.waitForTimeout(150);
      const hapticsRowVisible = await page.locator('#util-haptics-row').isVisible();
      if (entry.isMaster && !hapticsRowVisible) {
        throw new Error(`${entry.file}: Expected #util-haptics-row visible in GM App Settings`);
      }
      if (!entry.isMaster && hapticsRowVisible) {
        throw new Error(`${entry.file}: Expected #util-haptics-row hidden in Player App Settings (no Combat tab)`);
      }
      await page.waitForTimeout(180);
      const utilModalAttrs = await page.evaluate(() => {
        const m = document.getElementById('tabletop-utility-modal');
        return {
          visible: Boolean(m && !m.classList.contains('hidden')),
          role: m ? m.getAttribute('role') : null,
          ariaModal: m ? m.getAttribute('aria-modal') : null,
          hasOfflineBtn: Boolean(document.getElementById('offline-pack-btn')),
          hasExportBtn: Boolean(document.getElementById('local-backup-export-btn'))
        };
      });
      if (!utilModalAttrs.visible || utilModalAttrs.role !== 'dialog' || utilModalAttrs.ariaModal !== 'true' || !utilModalAttrs.hasOfflineBtn || !utilModalAttrs.hasExportBtn) {
        throw new Error(`${entry.file}: v81 Tabletop Utility modal check failed: ${JSON.stringify(utilModalAttrs)}`);
      }
      await page.keyboard.press('Escape');
      await page.waitForTimeout(150);
      if (await page.locator('#tabletop-utility-modal').isVisible()) {
        throw new Error(`${entry.file}: v81 Escape key did not close #tabletop-utility-modal`);
      }
      if (entry.isMaster) {
        await openTab(page, 'combat');
        await page.waitForTimeout(150);
        if (!(await page.locator('#combat-wakelock-btn').isVisible())) {
          throw new Error('Master index.html missing #combat-wakelock-btn in Combat top bar');
        }
      }
      console.log(`  [PASS] v81 Commercial Polish (ARIA dialogs, Escape-to-close, Offline Pack, Local Backup, Wake Lock) verified`);

      // Milestone 10 (v80): Mobile Viewport Pass (390x844 phone, touch enabled)
      const mobileCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
      const mPage = await mobileCtx.newPage();
      const mErrors = [];
      mPage.on('pageerror', (err) => mErrors.push(err.message));
      await mPage.goto(`${baseUrl}/${entry.file}`, { waitUntil: 'domcontentloaded' });
      await mPage.waitForTimeout(800);
      if (entry.isMaster) {
        const pinVis = await mPage.locator('#gm-pin-gate').isVisible();
        if (pinVis) {
          for (const d of ['2', '9', '1', '5']) {
            await mPage.locator(`#gm-pin-gate [data-pin-key="${d}"]`).click();
          }
          await mPage.waitForTimeout(250);
        }
      }
      const hasViewportCover = await mPage.evaluate(() => {
        const m = document.querySelector('meta[name="viewport"]');
        return Boolean(m && /viewport-fit=cover/i.test(m.getAttribute('content') || ''));
      });
      if (!hasViewportCover) {
        throw new Error(`${entry.file}: Missing viewport-fit=cover in meta viewport`);
      }
      const mobileTabs = entry.isMaster
        ? ['timeline', 'combat', 'flowchart', 'map', 'campaign-sheet', 'books', 'party', 'lore', 'achievements', 'story', 'builder']
        : ['timeline', 'flowchart', 'map', 'campaign-sheet', 'books', 'party', 'lore', 'achievements', 'story', 'builder'];
      for (const tabId of mobileTabs) {
        await openTab(mPage, tabId);
        await mPage.waitForTimeout(180);
        const overflow = await mPage.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        if (overflow > 2) {
          throw new Error(`${entry.file} mobile 390x844 horizontal overflow on tab "${tabId}": +${overflow}px`);
        }
        if (tabId === 'combat') {
          await mPage.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('combat'), { timeout: 10000 });
          await mPage.waitForTimeout(180);
          const barRect = await mPage.locator('#combat-bottom-bar').boundingBox();
          if (!barRect || barRect.width <= 0 || barRect.right > 394) {
            throw new Error(`${entry.file} mobile #combat-bottom-bar clipped or invisible: ${JSON.stringify(barRect)}`);
          }
          // v82: Verify collapsed phone Combat dock is compact (< 110px) and expands cleanly
          if (barRect.height > 110) {
            throw new Error(`${entry.file} mobile collapsed #combat-bottom-bar too tall (${Math.round(barRect.height)}px > 110px)`);
          }
          await mPage.locator('#combat-dock-toggle-btn').click();
          await mPage.waitForTimeout(150);
          const amdVis = await mPage.locator('#combat-amd-bar').isVisible();
          if (!amdVis) throw new Error(`${entry.file} mobile Combat dock did not expand #combat-amd-bar`);
          await mPage.locator('#combat-dock-toggle-btn').click();
          await mPage.waitForTimeout(120);
        }
        if (tabId === 'books') {
          await mPage.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('scenarios'), { timeout: 10000 });
          await mPage.waitForTimeout(150);
          const rbBtn = mPage.locator('[data-books-subtab="rulebook"]');
          if (await rbBtn.count()) {
            await rbBtn.first().click();
            await mPage.waitForFunction(() => !window.ExLazyLoader || window.ExLazyLoader.isPackLoaded('rulebook'), { timeout: 10000 });
            await mPage.waitForTimeout(180);
            const zoomImg = mPage.locator('[data-rb-action="zoom-page"]');
            if (await zoomImg.count()) {
              await zoomImg.first().click();
              await mPage.waitForTimeout(180);
              const hasZoomControls = (await mPage.locator('#rulebook-zoom-in').isVisible()) && (await mPage.locator('#rulebook-zoom-out').isVisible());
              if (!hasZoomControls) throw new Error(`${entry.file}: Mobile Rulebook lightbox zoom controls did not render`);
              await mPage.locator('#rulebook-zoom-close').click();
              await mPage.waitForTimeout(120);
            }
          }
        }
      }
      if (mErrors.length > 0) {
        throw new Error(`${entry.file} mobile 390x844 page errors: ${mErrors.join(' | ')}`);
      }
      console.log(`  [PASS] Milestone 10 Mobile Viewport 390x844 sweep passed (${mobileTabs.length} tabs, 0px overflow, lightbox touch controls verified)`);
      await mobileCtx.close();

      console.log(`  [PASS] Zero console/page errors & zero 404s on ${entry.file}`);

      await context.close();
    }
    console.log('\nAll browser end-to-end tests PASSED.');
  } finally {
    await browser.close();
    server.close();
  }
}

runTests().catch((err) => {
  console.error('\nBrowser test suite FAILED:', err);
  process.exit(1);
});
