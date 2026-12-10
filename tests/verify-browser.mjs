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

async function runTests() {
  const { server, baseUrl } = await startServer();
  const browser = await chromium.launch({ headless: true });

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
      page.on('pageerror', (err) => pageErrors.push(err.message));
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

      // 1. World Map Tab: verify map image loads
      await page.locator('button[data-tab="map"]').click();
      await page.waitForTimeout(300);
      await assertAllVisibleImagesLoaded(page, `${entry.file} World Map Tab`);
      console.log('  [PASS] World Map image loaded');

      // 2. Party Tab: verify all active & previous party portraits and bios load
      await page.locator('button[data-tab="party"]').click();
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

      // 3. Combat Tab (Master dashboard, or Player if enabled)
      const combatTab = page.locator('button[data-tab="combat"]');
      const hasCombat = (await combatTab.count()) > 0;
      if (entry.isMaster && !hasCombat) {
        throw new Error('Master index.html is missing the Combat tab');
      }
      if (hasCombat) {
        await combatTab.click();
        await page.waitForTimeout(300);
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
        await page.locator('#combat-amd-bar [data-combat-action="amd-draw"]').first().click();
        await page.waitForTimeout(150);
        await page.locator('#combat-amd-bar [data-combat-action="amd-adv"]').first().click();
        await page.waitForTimeout(200);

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
      }

      // 4. Milestone 3: Guided Complete Scenario Workflow & Rules Engine (Master only)
      if (entry.isMaster) {
        const beforeCompleteCount = Number(await page.locator('#stat-scenarios').textContent());
        await page.locator('button[data-tab="locations"]').click();
        await page.waitForTimeout(250);
        const firstCompleteBtn = page.locator('#unlocks-container button[data-action="toggle-complete"]').first();
        if ((await firstCompleteBtn.count()) === 0) {
          throw new Error('Master Scenario Guide missing Complete button on unlocked scenario');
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
        await page.locator('button[data-tab="story"]').click();
        await page.waitForTimeout(250);
        const dynChapterCount = await page.locator('#story-chapters-container article[id^="dyn-"]').count();
        if (dynChapterCount !== 0) {
          throw new Error(`Expected Story So Far to remain strictly curated (0 dynamic chapters), found ${dynChapterCount}`);
        }
        console.log('  [PASS] Milestone 3 Guided Complete Scenario modal & rules engine verified (Story So Far left curated)');

        // 5. Tightened Add Entry modal (Character / Table Event + Unlock Scenario)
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
      }

      if (pageErrors.length > 0) {
        throw new Error(`${entry.file} runtime pageerror(s): ${pageErrors.join(' | ')}`);
      }
      if (failedLocalReqs.length > 0) {
        throw new Error(`${entry.file} failed local HTTP requests: ${failedLocalReqs.join(' | ')}`);
      }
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
