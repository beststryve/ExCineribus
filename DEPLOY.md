# Ex Cineribus — Hosting & App Install Guide

## Files Included
- `index.html` — Master tracker (with Complete/Undo, Party editing, Export/Import JSON)
- `player.html` — Player View (read-only campaign state, interactive tabs, map, pins, details)
- `campaign.json` — Shared campaign data file (checked automatically on launch)
- `manifest.webmanifest` & `player-manifest.webmanifest` — PWA install manifests
- `sw.js` — Offline cache + network-first `campaign.json` sync + app update prompt
- `icons/` — App icons (`192x192`, `512x512`, `180x180` Apple Touch Icon)
- `assets/` — Portraits and World Map image assets

## 1. Host for Free on GitHub Pages
1. Create a GitHub repository (e.g. `ex-cineribus`) and upload all files/folders from this package.
2. Open **Settings -> Pages**, choose **Deploy from a branch** (`main`, `/ (root)`), and save.
3. Share the Player link (`https://<username>.github.io/ex-cineribus/player.html`) with your players, and keep the Master link (`https://<username>.github.io/ex-cineribus/`) for yourself.

## 2. Install on Mobile & Desktop
- **iOS (Safari):** Open the URL -> tap **Share** -> **Add to Home Screen**.
- **Android (Chrome):** Open the URL -> tap **Install App** (or menu -> **Add to Home screen**).
- **Windows / macOS (Chrome or Edge):** Open the URL -> click the **Install** icon in the address bar.

## 3. Publishing Updates from Master to Players
1. In your Master app, make your campaign updates and click **Export JSON** to download `campaign.json`.
2. Replace `campaign.json` in your GitHub repository and commit.
3. When players open their installed app, it fetches `campaign.json`, detects the higher `version`, and updates automatically with a toast notification.


## Automated Verification & GitHub Action
- **Fast static & asset check (no install needed):** `node tests/verify-assets.mjs`
- **Headless browser test (Playwright):**
  ```bash
  npm install --no-save playwright && npx playwright install chromium
  node tests/verify-browser.mjs
  ```
- **GitHub Actions:** `.github/workflows/verify-app.yml` automatically runs both checks on every push or PR to `main` (and can be triggered manually from the **Actions** tab) to catch broken portraits, AMD cards, ability icons, or script errors before deployment.
