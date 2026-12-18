#!/usr/bin/env node
/**
 * Ex Cineribus — Lightweight Zero-Dependency Static & Asset Verifier
 * Supports modular GitHub Pages architecture (index.html, player.html, styles.css, js/*.js)
 * Usage: node tests/verify-assets.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

let failures = 0;
function ok(msg) { console.log(`  [PASS] ${msg}`); }
function fail(msg) { console.error(`  [FAIL] ${msg}`); failures++; }

function assertFileExists(relPath, label) {
  const clean = String(relPath).replace(/^\.\//, '').replace(/^\/+/, '');
  const full = path.join(ROOT, clean);
  if (!fs.existsSync(full) || fs.statSync(full).size === 0) {
    fail(`${label}: missing or empty -> ${clean}`);
    return false;
  }
  return true;
}

console.log('1. Checking JSON manifests & campaign.json...');
for (const jf of ['campaign.json', 'manifest.webmanifest', 'player-manifest.webmanifest']) {
  const full = path.join(ROOT, jf);
  try {
    JSON.parse(fs.readFileSync(full, 'utf8'));
    ok(`Valid JSON: ${jf}`);
  } catch (err) {
    fail(`Invalid JSON in ${jf}: ${err.message}`);
  }
}

console.log('2. Checking party portraits & bios in campaign.json...');
const campaign = JSON.parse(fs.readFileSync(path.join(ROOT, 'campaign.json'), 'utf8'));
const currentParty = campaign?.partyMembers?.current || [];
const previousParty = campaign?.partyMembers?.previous || [];
if (currentParty.length === 0) fail('No current party members found in campaign.json');
if (previousParty.length === 0) fail('No previous party members found in campaign.json');
for (const member of currentParty) {
  if (!member.profileImage) {
    fail(`Missing profileImage for active party member: ${member.name}`);
  } else if (assertFileExists(member.profileImage, `Portrait (${member.name})`)) {
    ok(`Active portrait exists for ${member.name}: ${member.profileImage}`);
  }
  if (!member.bio || !String(member.bio).trim()) {
    fail(`Missing bio for active party member: ${member.name}`);
  }
}
for (const member of previousParty) {
  if (!member.profileImage) {
    fail(`Missing profileImage for previous party member: ${member.name}`);
  } else if (assertFileExists(member.profileImage, `Previous Portrait (${member.name})`)) {
    ok(`Previous portrait exists for ${member.name}: ${member.profileImage}`);
  }
  if (!member.bio || !String(member.bio).trim()) {
    fail(`Missing bio for previous party member: ${member.name}`);
  }
}

console.log('3. Checking Service Worker shell assets...');
const swSrc = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const shellMatch = swSrc.match(/const\s+SHELL_ASSETS\s*=\s*\[([\s\S]*?)\];/);
if (!shellMatch) {
  fail('Could not find SHELL_ASSETS in sw.js');
} else {
  const entries = [...shellMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]);
  let swOk = 0;
  for (const e of entries) {
    if (e === './' || e === '/') continue;
    if (assertFileExists(e, 'sw.js SHELL_ASSETS')) swOk++;
  }
  ok(`All ${swOk} sw.js SHELL_ASSETS exist on disk`);
}

console.log('4. Checking modular HTML shells, CSS links, external JS modules, and inline scripts...');
const checkedScripts = new Set();
for (const htmlFile of ['index.html', 'player.html']) {
  const html = fs.readFileSync(path.join(ROOT, htmlFile), 'utf8');

  // Verify local stylesheet links
  const cssLinks = [...html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["'](\.\/[^"']+)["']/gi)].map(m => m[1]);
  if (cssLinks.length === 0) {
    fail(`${htmlFile}: expected local stylesheet link (e.g. ./styles.css)`);
  } else {
    for (const href of cssLinks) {
      assertFileExists(href, `${htmlFile} stylesheet`);
    }
    ok(`${htmlFile}: ${cssLinks.length} local stylesheet(s) verified (${cssLinks.join(', ')})`);
  }

  // Verify local external <script src="./js/...">
  const extScripts = [...html.matchAll(/<script[^>]+src=["'](\.\/[^"']+)["'][^>]*><\/script>/gi)].map(m => m[1]);
  if (extScripts.length === 0) {
    fail(`${htmlFile}: expected modular local <script src="./js/..."> tags`);
  } else {
    let extOk = 0;
    for (const src of extScripts) {
      if (assertFileExists(src, `${htmlFile} script`)) {
        const clean = src.replace(/^\.\//, '');
        if (!checkedScripts.has(clean)) {
          checkedScripts.add(clean);
          const jsCode = fs.readFileSync(path.join(ROOT, clean), 'utf8');
          try {
            new vm.Script(jsCode, { filename: clean });
          } catch (err) {
            fail(`JS syntax error in ${clean}: ${err.message}`);
          }
        }
        extOk++;
      }
    }
    ok(`${htmlFile}: ${extOk} external JS module(s) verified & parsed cleanly`);
    try {
      const combined = extScripts
        .map(src => fs.readFileSync(path.join(ROOT, src.replace(/^\.\//, '')), 'utf8'))
        .join('\n;\n');
      new vm.Script(combined, { filename: `${htmlFile}:combined-scope` });
      ok(`${htmlFile}: combined global scope across ${extOk} module(s) parsed cleanly`);
    } catch (err) {
      fail(`Cross-module scope/syntax error in ${htmlFile}: ${err.message}`);
    }
  }

  // HARD RULE: Modular-first architecture — massive HTML shells or inline style/script blocks are a critical failure
  const lineCount = html.split(/\r?\n/).length;
  if (lineCount > 2500) {
    fail(`${htmlFile}: CRITICAL MODULAR-FIRST FAILURE — ${lineCount} lines (limit 2500). Split logic/data into ./js/*.js and ./styles.css`);
  } else {
    ok(`${htmlFile}: thin modular shell (${lineCount} lines)`);
  }
  if (/<style\b/i.test(html)) {
    fail(`${htmlFile}: CRITICAL MODULAR-FIRST FAILURE — inline <style> block found; move CSS to ./styles.css`);
  }

  // Verify any remaining inline scripts (e.g. splash failsafe)
  const scriptRe = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi;
  let idx = 0;
  let m;
  while ((m = scriptRe.exec(html)) !== null) {
    try {
      if (m[1].length > 3000) {
        fail(`${htmlFile}: CRITICAL MODULAR-FIRST FAILURE — inline script #${idx} is ${m[1].length} bytes (limit 3000); extract to ./js/`);
      }
      new vm.Script(m[1], { filename: `${htmlFile}#inline${idx}` });
    } catch (err) {
      fail(`JS syntax error in ${htmlFile} inline script #${idx}: ${err.message}`);
    }
    idx++;
  }
  ok(`${htmlFile}: ${idx} inline script(s) parsed cleanly`);
}

console.log('5. Checking AMD cards, monster portraits, PSD textures, and Combat background...');
const xhavenPath = path.join(ROOT, 'js', 'xhaven-data.js');
const xhavenSrc = fs.existsSync(xhavenPath)
  ? fs.readFileSync(xhavenPath, 'utf8')
  : fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

const amdMatch = xhavenSrc.match(/const\s+ATTACK_CARD_FILE_MAP\s*=\s*\{([\s\S]*?)\};/);
if (!amdMatch) {
  fail('Missing ATTACK_CARD_FILE_MAP in js/xhaven-data.js');
} else {
  const files = new Set([...amdMatch[1].matchAll(/:\s*['"]([^'"]+\.png)['"]/g)].map(x => x[1]));
  files.add('back.png');
  files.add('imbue.png');
  files.add('advancedImbue.png');
  let count = 0;
  for (const fn of files) {
    if (assertFileExists(`assets/attack/${fn}`, 'AMD card')) count++;
  }
  ok(`All ${count} Attack Modifier card PNGs exist in assets/attack/`);
}

const monMatch = xhavenSrc.match(/const\s+MONSTER_FILE_MAP\s*=\s*(\{[\s\S]*?\});/);
if (!monMatch) {
  fail('Missing MONSTER_FILE_MAP in js/xhaven-data.js');
} else {
  const mapObj = JSON.parse(monMatch[1]);
  const uniq = new Set(Object.values(mapObj));
  let count = 0;
  for (const fn of uniq) {
    if (assertFileExists(`assets/monsters/${fn}`, 'Monster portrait')) count++;
  }
  ok(`All ${count} unique monster/boss portrait PNGs exist in assets/monsters/`);
}

const gh2AchievementBanners = [
  'G2AT', 'G2ATD', 'G2AUP', 'G2CRD', 'G2CRME', 'G2CRMI', 'G2EM', 'G2EOC', 'G2EOG', 'G2HW',
  'G2ITD', 'G2PTB', 'G2TCE', 'G2TCK', 'G2TDA', 'G2TDR', 'G2TDS', 'G2TPE', 'G2TVF', 'G2TVS'
];
let achBannerCount = 0;
for (const code of gh2AchievementBanners) {
  if (assertFileExists(`assets/achievements/${code}.webp`, 'GH2e Global Achievement banner')) achBannerCount++;
}
ok(`All ${achBannerCount} GH2e Global Achievement banner WebPs exist in assets/achievements/`);

const requiredPsd = [
  'monsterStats-normal.png', 'monsterStats-boss.png',
  'monsterAbility-front.png', 'MonsterAbility-back.png',
  'character-bar.png', 'gloomhaven-bar.png', 'monster-box.png',
  'class-token-bg.png', 'flying-stat.png', 'skull.png', 'add.png',
  'element-fire.png', 'element-ice.png', 'element-air.png',
  'element-earth.png', 'element-light.png', 'element-dark.png'
];
let psdOk = 0;
for (const fn of requiredPsd) {
  if (assertFileExists(`assets/psd/${fn}`, 'PSD texture')) psdOk++;
}
assertFileExists('assets/bg/dark_bg.png', 'Combat dark_bg');
assertFileExists('assets/phoenix_emblem.png', 'Homepage Phoenix emblem');
assertFileExists('assets/world_map.webp', 'GH2e High-Res World Map WebP');
assertFileExists('assets/city_map.webp', 'JotL Gloomhaven City Map WebP');
assertFileExists('js/world-map.js', 'Dual-Map & Touch Controller');
ok(`All ${psdOk} core PSD card/UI textures and dark_bg.png exist`);

console.log('6. Checking Story So Far chapter artwork...');
const storyPath = path.join(ROOT, 'js', 'story.js');
if (!fs.existsSync(storyPath)) {
  fail('Missing js/story.js');
} else {
  const storySrc = fs.readFileSync(storyPath, 'utf8');
  assertFileExists('assets/story/cover.jpg', 'Story hero cover artwork');
  const storyImgs = [...storySrc.matchAll(/image:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  if (storyImgs.length < 9) {
    fail(`Expected at least 9 chapter artwork entries in js/story.js, found ${storyImgs.length}`);
  } else {
    let storyOk = 0;
    for (const imgRel of storyImgs) {
      if (assertFileExists(imgRel, 'Story chapter artwork')) storyOk++;
    }
    ok(`All ${storyOk} Story So Far chapter artwork images exist`);
  }
  const storyAudios = [...storySrc.matchAll(/audio:\s*['"]([^'"]+)['"]/g)].map(m => m[1]);
  if (storyAudios.length < 9) {
    fail(`Expected at least 9 chapter narration audio entries in js/story.js, found ${storyAudios.length}`);
  } else {
    let audioOk = 0;
    for (const audRel of storyAudios) {
      if (assertFileExists(audRel, 'Story chapter narration audio')) audioOk++;
    }
    ok(`All ${audioOk} Story So Far narration MP3 tracks exist`);
  }
}


console.log('7. Checking campaign.json schema, offline PWA zero-CDN rule, and sw.js precache completeness...');
const validStatuses = new Set(['complete', 'unlocked', 'blocked', 'database']);
const scList = Array.isArray(campaign?.scenarios) ? campaign.scenarios : [];
if (scList.length === 0) fail('campaign.json: scenarios array is empty');
let scChecked = 0;
for (const row of scList) {
  if (!row.id || !row.title) fail(`campaign.json: entry missing id or title -> ${JSON.stringify(row).slice(0, 80)}`);
  if (row.entryType === 'character') continue;
  scChecked++;
  if (!validStatuses.has(row.status)) {
    fail(`campaign.json: scenario ${row.number || row.id} has invalid/missing status (${row.status})`);
  }
  if (row.status === 'unlocked' && row.conclusion && row.conclusion.pending !== true) {
    fail(`campaign.json: unlocked scenario ${row.number || row.id} leaks conclusion text`);
  }
}
ok(`campaign.json schema valid (${scChecked} scenario entries + ${scList.length - scChecked} character milestones)`);

if (fs.existsSync(path.join(ROOT, 'assets-bundle.js'))) {
  fail('Dead 5.4MB assets-bundle.js still present in repository root');
} else {
  ok('Dead assets-bundle.js removed');
}

const swEntries = new Set(shellMatch ? [...shellMatch[1].matchAll(/['"]([^'"]+)['"]/g)].map(m => m[1]) : []);
for (const htmlFile of ['index.html', 'player.html']) {
  const html = fs.readFileSync(path.join(ROOT, htmlFile), 'utf8');
  if (/cdn\.tailwindcss\.com/i.test(html)) fail(`${htmlFile}: still references external cdn.tailwindcss.com (breaks offline PWA)`);
  if (/fonts\.googleapis\.com/i.test(html)) fail(`${htmlFile}: still references external fonts.googleapis.com (breaks offline PWA)`);
  for (const href of [...html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]+href=["'](\.\/[^"']+)["']/gi)].map(m => m[1])) {
    if (!swEntries.has(href)) fail(`sw.js drift: ${href} loaded by ${htmlFile} is missing from SHELL_ASSETS`);
  }
  for (const src of [...html.matchAll(/<script[^>]+src=["'](\.\/[^"']+)["'][^>]*><\/script>/gi)].map(m => m[1])) {
    if (!swEntries.has(src)) fail(`sw.js drift: ${src} loaded by ${htmlFile} is missing from SHELL_ASSETS`);
  }
}
const stylesSrc = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
for (const fontUrl of [...stylesSrc.matchAll(/url\(['"](\.\/assets\/fonts\/[^'"]+)['"]\)/g)].map(m => m[1])) {
  assertFileExists(fontUrl, 'Self-hosted font');
  if (!swEntries.has(fontUrl)) fail(`sw.js drift: self-hosted font ${fontUrl} is missing from SHELL_ASSETS`);
}
ok('Offline PWA zero-CDN check & sw.js precache completeness passed');

console.log('8. Checking Scenario Book, Section Book, Event Decks & X-Haven Combat alignment...');
{
  const booksCtx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'xhaven-data.js'), 'utf8') + ';window.XHAVEN_GH2=XHAVEN_GH2;', booksCtx);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'js', 'scenario-db.js'), 'utf8'), booksCtx);
  const dataDir = path.join(ROOT, 'data');
  const scenarioBatchFiles = fs.readdirSync(dataDir).filter((f) => /^scenarios-book-.*\.js$/.test(f)).sort();
  for (const bf of scenarioBatchFiles) {
    vm.runInNewContext(fs.readFileSync(path.join(dataDir, bf), 'utf8'), booksCtx);
  }
  vm.runInNewContext(fs.readFileSync(path.join(dataDir, 'sections-db.js'), 'utf8'), booksCtx);
  for (const sf of fs.readdirSync(dataDir).filter((f) => /^sections-book-.*\.js$/.test(f)).sort()) {
    vm.runInNewContext(fs.readFileSync(path.join(dataDir, sf), 'utf8'), booksCtx);
  }
  vm.runInNewContext(fs.readFileSync(path.join(dataDir, 'events-road.js'), 'utf8'), booksCtx);
  for (const rf of fs.readdirSync(dataDir).filter((f) => /^events-road-.*\.js$/.test(f)).sort()) {
    vm.runInNewContext(fs.readFileSync(path.join(dataDir, rf), 'utf8'), booksCtx);
  }
  vm.runInNewContext(fs.readFileSync(path.join(dataDir, 'events-city.js'), 'utf8'), booksCtx);
  for (const cf of fs.readdirSync(dataDir).filter((f) => /^events-city-.*\.js$/.test(f)).sort()) {
    vm.runInNewContext(fs.readFileSync(path.join(dataDir, cf), 'utf8'), booksCtx);
  }

  const gh = booksCtx.window.XHAVEN_GH2 || {};
  const scDb = booksCtx.window.EX_CINERIBUS_SCENARIO_DB || {};
  const allSecs = booksCtx.window.ExCineribusBooks.getAllSectionsMap();
  const roadDb = booksCtx.window.EX_CINERIBUS_ROAD_EVENTS_DB || {};
  const cityDb = booksCtx.window.EX_CINERIBUS_CITY_EVENTS_DB || {};

  let scVerified = 0;
  let pendingSectionLinks = 0;
  for (const scKey of Object.keys(scDb)) {
    const sc = scDb[scKey];
    const hasDirect = Boolean(gh.scenarioNames && gh.scenarioNames[scKey]);
    const hasVariants = Array.isArray(sc.xhavenVariantKeys) && sc.xhavenVariantKeys.length > 0
      && sc.xhavenVariantKeys.every((vk) => Boolean(gh.scenarioNames && gh.scenarioNames[vk]));
    if (scKey === '0' || hasDirect || hasVariants) {
      scVerified++;
    } else {
      fail(`Scenario Book alignment: Scenario ${scKey} not found in XHAVEN_GH2.scenarioNames`);
    }
    for (const lnk of (sc.initialLinks || [])) {
      const clean = booksCtx.window.ExCineribusBooks.normalizeSectionCode(lnk.section);
      if (!allSecs[clean]) {
        pendingSectionLinks++;
      }
    }
  }
  let checkedChoiceLinks = 0;
  for (const secKey of Object.keys(allSecs)) {
    const sec = allSecs[secKey];
    for (const ch of (sec.choices || [])) {
      if (!ch || !ch.targetSection) continue;
      checkedChoiceLinks++;
      const target = booksCtx.window.ExCineribusBooks.normalizeSectionCode(ch.targetSection);
      if (!allSecs[target]) {
        fail(`Section Book link: § ${secKey} choice "${ch.label || ''}" points to missing section "${target}"`);
      }
    }
  }
  for (const [deckLabel, dbObj] of [['Road', roadDb], ['City', cityDb]]) {
    for (const k of Object.keys(dbObj)) {
      const card = dbObj[k];
      const hasOptions = (Array.isArray(card.options) && card.options.length >= 1) || (card.optionA && card.optionB);
      if (!Array.isArray(card.front) || card.front.length === 0 || !hasOptions) {
        fail(`${deckLabel} Event ${k}: missing required front or options/optionA+optionB schema fields`);
      }
    }
  }
  ok(`Books & Combat alignment verified (${scVerified} full scenarios across ${scenarioBatchFiles.length} batch file(s), ${Object.keys(allSecs).length} verified sections, ${pendingSectionLinks} pending section links, ${checkedChoiceLinks} cross-section choice links verified, ${Object.keys(roadDb).length} road + ${Object.keys(cityDb).length} city cards)`);
}

console.log('9. Checking v84 Lazy Pack integrity, thin HTML shells, and SW cache sync...');
{
  const lazyPath = path.join(ROOT, 'js', 'lazy-loader.js');
  if (!fs.existsSync(lazyPath)) {
    fail('Missing js/lazy-loader.js');
  } else {
    const lazyCode = fs.readFileSync(lazyPath, 'utf8');
    const lazyCtx = vm.createContext({
      window: { EX_CINERIBUS_ROLE: 'gm' },
      document: { scripts: [], getElementById: () => null },
      console
    });
    vm.runInContext(lazyCode, lazyCtx, { filename: 'js/lazy-loader.js' });
    const loader = lazyCtx.window.ExLazyLoader;
    if (!loader || !loader.PACKS) {
      fail('js/lazy-loader.js did not export window.ExLazyLoader.PACKS');
    } else {
      const swText = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
      const idxHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
      const plHtml = fs.readFileSync(path.join(ROOT, 'player.html'), 'utf8');
      const allDeferred = new Set([
        ...loader.PACKS.scenarios,
        ...loader.PACKS.sections,
        ...loader.PACKS.events,
        ...loader.PACKS.rulebookGm,
        ...loader.PACKS.combat,
        ...(loader.PACKS.builderGuides || [])
      ]);
      let deferredOk = 0;
      for (const rel of allDeferred) {
        if (!assertFileExists(rel, 'Deferred lazy pack file')) continue;
        const clean = rel.replace(/^\.\//, '');
        try {
          new vm.Script(fs.readFileSync(path.join(ROOT, clean), 'utf8'), { filename: clean });
        } catch (err) {
          fail(`Deferred script syntax error in ${clean}: ${err.message}`);
          continue;
        }
        if (!swText.includes(`'${rel}'`) && !swText.includes(`"${rel}"`)) {
          fail(`sw.js SHELL_ASSETS missing deferred lazy pack script: ${rel}`);
        }
        if (idxHtml.includes(`src="${rel}"`) || plHtml.includes(`src="${rel}"`)) {
          fail(`Deferred script ${rel} is still eagerly loaded in HTML shell`);
        }
        deferredOk++;
      }
      // Verify Player role never resolves GM-only packs
      const plCtx = vm.createContext({
        window: { EX_CINERIBUS_ROLE: 'player' },
        document: { scripts: [], getElementById: () => null },
        console
      });
      vm.runInContext(lazyCode, plCtx, { filename: 'js/lazy-loader.js:player' });
      const plLoader = plCtx.window.ExLazyLoader;
      if (plLoader.getPackFiles('combat').length !== 0 || plLoader.getPackFiles('sections').length !== 0) {
        fail('ExLazyLoader leaked GM-only packs in Player role');
      }
      if (plLoader.getPackFiles('rulebook').some((f) => f.includes('gm-spoilers'))) {
        fail('ExLazyLoader leaked rulebook-gm-spoilers.js in Player role');
      }
      ok(`Lazy pack integrity verified (${deferredOk} deferred scripts parsed, precached in sw.js, and excluded from eager HTML boot)`);
    }
  }

  // Verify sw.js CACHE_NAME matches js/app-settings.js OFFLINE_CACHE_NAME
  const swTxt = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
  const appSetTxt = fs.readFileSync(path.join(ROOT, 'js', 'app-settings.js'), 'utf8');
  const mSw = swTxt.match(/CACHE_NAME\s*=\s*['"]([^'"]+)['"]/);
  const mApp = appSetTxt.match(/OFFLINE_CACHE_NAME\s*=\s*['"]([^'"]+)['"]/);
  if (!mSw || !mApp || mSw[1] !== mApp[1]) {
    fail(`Cache version mismatch: sw.js=${mSw ? mSw[1] : 'missing'} vs js/app-settings.js=${mApp ? mApp[1] : 'missing'}`);
  } else {
    ok(`SW CACHE_NAME synced with js/app-settings.js (${mSw[1]})`);
  }
}

if (failures > 0) {
  console.error(`\nAsset verification FAILED with ${failures} error(s).`);
  process.exit(1);
}
console.log('\nAll static & asset checks PASSED.');
