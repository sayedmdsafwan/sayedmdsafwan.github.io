# AGENTS.md — Safwan Apps Hub (`sayedmdsafwan.github.io`)

> **Repository:** `https://github.com/sayedmdsafwan/sayedmdsafwan.github.io`  
> **Live Site:** `https://sayedmdsafwan.github.io/` (GitHub Pages from `main` branch `/`)  
> **Owner:** Md. Safwan (`@sayedmdsafwan`)

---

## 1. Purpose & Architecture

This repository is the unified **Safwan Apps** landing hub for all of Md. Safwan's privacy-first, 100% offline Android & iOS Web Apps (PWAs) and signed native Android APKs.

- **Zero build step / zero dependencies:** Pure HTML5, CSS3, and Vanilla JS.
- **Device-aware UX:** Automatically detects `Android`, `iOS/iPadOS`, or `Desktop` (with manual `Auto · Android · iPhone · Desktop` switcher). On iOS, hides Android `.apk` download buttons and surfaces the 2-step Safari *Share → Add to Home Screen* banner.
- **Theme system:** Respects `prefers-color-scheme` by default and persists manual toggles in `localStorage` (`safwan_apps_theme`), keeping `<meta name="theme-color">` in sync.
- **Live release sync:** Queries `https://api.github.com/repos/sayedmdsafwan/<repo>/releases/latest` in parallel, caches for 30 minutes in `sessionStorage` (`safwan_apps_releases_v1`), and falls back to static `fallbackVersion` / `fallbackApkUrl` entries in `app.js`.

---

## 2. File Map

| File | Role |
| :--- | :--- |
| `index.html` | Semantic markup, OpenGraph metadata, platform switcher, iOS banner, and install guide |
| `styles.css` | Light/dark CSS custom properties, responsive card grid, and mobile polish |
| `app.js` | Canonical `APPS` catalog, theme controller, OS detection, card renderer, and GitHub Releases sync |
| `icons/*.png` | 192×192 / 512×512 PNG app icons (`hifzquran.png`, `salattime.png`, `qurankpi.png`, `safwanexp.png`, `fuelmetrics.png`) |
| `README.md` | Public overview & quick-launch matrix |

---

## 3. Mandatory Sync & Onboarding Workflow

Whenever **any** Safwan App is updated, released, or newly created:

### A. Updating an Existing App
1. Update `fallbackVersion`, `fallbackApkUrl`, `desc`, `tags`, `androidPerk`, or `iosNote` in `app.js`.
2. Update `README.md` if the app description, URL, or name changed.
3. Run syntax validation: `node --check app.js`.
4. Commit & push to `main`.

### B. Onboarding a New App
1. Copy the app's PNG icon into `icons/<id>.png`.
2. Add a new entry to `APPS` in `app.js` (with `pwaUrl`, `repoUrl`, `fallbackVersion`, `fallbackApkUrl`, `desc`, `tags`, `androidPerk`, `iosNote`).
3. Add a matching row to the **Featured Apps** table in `README.md`.
4. Update the OpenGraph description in `index.html` if the app count/list is mentioned.
5. Verify `node --check app.js`, commit, and push to `main`.

### C. Post-Push Live Verification (Mandatory)
1. Confirm GitHub Pages built cleanly:
   ```powershell
   gh api repos/sayedmdsafwan/sayedmdsafwan.github.io/pages --jq "{status, html_url}"
   ```
   Expected: `status: "built"`.
2. Visually inspect `https://sayedmdsafwan.github.io/` in a real browser (Desktop + Mobile/iPhone view) to verify cards, icons, version badges, and zero broken links or console errors.

---

## 4. Coding & Safety Standards

- **Zero tracking / zero external CDNs / zero analytics.**
- **Escape all interpolated strings** via `esc()` in `app.js`.
- **UTF-8 safe edits only** (Bengali strings like `বাংলা` appear in app descriptions — never pipe files through PowerShell `Set-Content`).
- **No secrets** in this repository.
