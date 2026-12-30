/**
 * Safwan Apps Hub — Client Controller
 * Live URL: https://sayedmdsafwan.github.io/
 *
 * Responsibilities:
 * 1. Maintain the canonical catalog (`APPS`) of all Safwan Apps utilities.
 * 2. Detect the visitor's platform (Android / iOS / Desktop) with manual override tabs:
 *    - Hides Android APK download buttons on iOS/iPadOS and shows the 2-step Safari PWA banner.
 * 3. Persist light/dark theme preference (`localStorage: safwan_apps_theme`) with system fallback.
 * 4. Dynamically fetch latest GitHub Release tags and signed `.apk` download URLs
 *    (cached 30 min in `sessionStorage`) while falling back seamlessly to static metadata.
 *
 * Maintenance invariant:
 * Whenever any app publishes a new release or a new project is added, update `APPS`
 * (`fallbackVersion`, `fallbackApkUrl`, metadata, and `./icons/<id>.png`) AND `README.md`.
 * See `AGENTS.md` for the complete onboarding & verification checklist.
 */
(function () {
  "use strict";

  const OWNER = "sayedmdsafwan";

  /**
   * Canonical app registry rendered into `#appsGrid`.
   * Keep `fallbackVersion` and `fallbackApkUrl` synced with each repo's latest GitHub Release
   * so the page stays accurate even if the unauthenticated GitHub API rate limit is hit.
   */
  const APPS = [
    {
      id: "hifzquran",
      name: "Hafezi Quran",
      repo: "HifzQuran",
      category: "Quran · Reader",
      icon: "./icons/hifzquran.png",
      pwaUrl: "https://sayedmdsafwan.github.io/HifzQuran/",
      repoUrl: "https://github.com/sayedmdsafwan/HifzQuran",
      fallbackVersion: "v2.0.8",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/HifzQuran/releases/latest/download/HifzQuran-v2.0.8.apk",
      desc: "Minimalist 15-line South Asian Hafezi Mushaf with instant Surah, Para & page lookup and automatic reading bookmark.",
      tags: ["15-line Mushaf", "RTL Swipe", "Last-Read Memory"],
      androidPerk: "APK bundles all 610 Quran pages 100% offline",
      iosNote: "Pages cache automatically as you read for offline access."
    },
    {
      id: "salattime",
      name: "Salat Time",
      repo: "SalatTime",
      category: "Prayer Times · Qibla",
      icon: "./icons/salattime.png",
      pwaUrl: "https://sayedmdsafwan.github.io/SalatTime/",
      repoUrl: "https://github.com/sayedmdsafwan/SalatTime",
      fallbackVersion: "v1.3.1",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/SalatTime/releases/latest/download/SalatTime-release.apk",
      desc: "Offline astronomical prayer times, live countdowns, prohibited times, and Qibla compass for 1,800+ cities in English & বাংলা.",
      tags: ["1,800+ Cities", "EN / বাংলা", "Live Countdown"],
      androidPerk: "APK adds 5-row Home Widget & native sensor compass",
      iosNote: "Works offline on iPhone with live Safari compass support."
    },
    {
      id: "qurankpi",
      name: "Quran KPI",
      repo: "QuranKPI",
      category: "Reading Tracker · Payroll",
      icon: "./icons/qurankpi.png",
      pwaUrl: "https://sayedmdsafwan.github.io/QuranKPI/",
      repoUrl: "https://github.com/sayedmdsafwan/QuranKPI",
      fallbackVersion: "v1.0.3",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/QuranKPI/releases/latest/download/QuranKPI-release.apk",
      desc: "Track daily Quran reading, pro-rated weekly KPI targets, and monthly incentives with 2× shareable statement images.",
      tags: ["Weekly KPI Math", "2× Statement Image", "0 Permissions"],
      androidPerk: "APK saves backups & shares statements with 0 permissions",
      iosNote: "Share statements and save JSON backups via iOS Share Sheet."
    },
    {
      id: "safwanexp",
      name: "Safwan Exp",
      repo: "SafwanExp",
      category: "Expense Ledger · Budget",
      icon: "./icons/safwanexp.png",
      pwaUrl: "https://sayedmdsafwan.github.io/SafwanExp/",
      repoUrl: "https://github.com/sayedmdsafwan/SafwanExp",
      fallbackVersion: "v1.5.3",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/SafwanExp/releases/latest/download/SafwanExp-release.apk",
      desc: "Calm, private expense ledger, weekly pocket money tracker, and monthly budget planner with multi-tab accounts and local JSON backup.",
      tags: ["Pocket Money", "Multi-Tab Ledgers", "0 Permissions"],
      androidPerk: "Zero-permission offline APK with native SAF backup",
      iosNote: "Full offline ledger with iOS Files / iCloud JSON backup."
    },
    {
      id: "fuelmetrics",
      name: "Fuel Metrics",
      repo: "Fuel-Metrics",
      category: "Vehicle Mileage · Fuel",
      icon: "./icons/fuelmetrics.png",
      pwaUrl: "https://sayedmdsafwan.github.io/Fuel-Metrics/",
      repoUrl: "https://github.com/sayedmdsafwan/Fuel-Metrics",
      fallbackVersion: "v1.3.2",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/Fuel-Metrics/releases/latest/download/FuelMetrics-release.apk",
      desc: "Honest full-tank-to-full-tank fuel efficiency tracker with cost-per-km analytics, multi-vehicle logs, and Fuelio CSV sync.",
      tags: ["Full-Tank Math", "Fuelio CSV Sync", "0 Permissions"],
      androidPerk: "Zero-permission offline APK with native CSV export",
      iosNote: "Works offline with iPhone Share Sheet CSV export."
    },
    {
      id: "clearscan",
      name: "ClearScan",
      repo: "ClearScan",
      category: "Document Scanner · PDF & OCR",
      icon: "./icons/clearscan.png",
      pwaUrl: "https://sayedmdsafwan.github.io/ClearScan/",
      repoUrl: "https://github.com/sayedmdsafwan/ClearScan",
      fallbackVersion: "v1.2",
      fallbackApkUrl: "https://github.com/sayedmdsafwan/ClearScan/releases/latest/download/ClearScan-release.apk",
      desc: "CamScanner-class offline document scanner with live auto-capture, flat-field Magic Color, ID Card A4 mode, signatures, and offline English + বাংলা OCR.",
      tags: ["Live Auto-Crop", "Zero Watermark", "Offline EN+বাংলা OCR"],
      androidPerk: "Offline Android 17 APK with bundled EN+বাংলা OCR & MediaStore saves",
      iosNote: "Use directly in Safari or Add to Home Screen with iOS Share Sheet PDF export."
    }
  ];

  // ---------------------------------------------------------------------------
  // Theme Management (Light / Dark with OS preference fallback)
  // ---------------------------------------------------------------------------
  const themeMeta = document.getElementById("themeColorMeta");
  const themeToggle = document.getElementById("themeToggle");
  const systemDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");

  /** Returns explicit user override ("light" | "dark") or null if following OS theme. */
  function getSavedTheme() {
    try { return localStorage.getItem("safwan_apps_theme"); } catch (e) { return null; }
  }

  /** Applies resolved theme to `<html data-theme>` and updates browser chrome `<meta name="theme-color">`. */
  function applyTheme(theme) {
    const resolved = theme || (systemDark && systemDark.matches ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", resolved);
    if (themeMeta) themeMeta.setAttribute("content", resolved === "dark" ? "#0B0D0F" : "#F6F7F5");
  }

  applyTheme(getSavedTheme());

  // React to live OS dark-mode switches only when the user has not set a manual override.
  if (systemDark) {
    const onSysChange = () => { if (!getSavedTheme()) applyTheme(null); };
    if (systemDark.addEventListener) systemDark.addEventListener("change", onSysChange);
    else if (systemDark.addListener) systemDark.addListener(onSysChange);
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      try { localStorage.setItem("safwan_apps_theme", next); } catch (e) {}
      applyTheme(next);
    });
  }

  // ---------------------------------------------------------------------------
  // Platform Detection & Device-Aware Rendering
  // ---------------------------------------------------------------------------

  /**
   * Detects visitor OS for tailored install guidance.
   * Note: Modern iPadOS reports `navigator.platform === "MacIntel"` with `maxTouchPoints > 1`.
   */
  function detectPlatform() {
    const ua = navigator.userAgent || "";
    const isIOS = (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) && !window.MSStream;
    if (isIOS) return "ios";
    if (/Android/i.test(ua)) return "android";
    return "desktop";
  }

  const detected = detectPlatform();
  let viewMode = "auto";
  const liveReleases = {};

  const grid = document.getElementById("appsGrid");
  const statusEl = document.getElementById("platformStatus");
  const iosBanner = document.getElementById("iosBanner");
  const segButtons = Array.from(document.querySelectorAll(".seg-btn"));

  function activePlatform() {
    return viewMode === "auto" ? detected : viewMode;
  }

  /** HTML-escapes dynamic strings (release tags, URLs, descriptions) before template interpolation. */
  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const ICONS = {
    web: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    apk: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    gh: '<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.12 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>'
  };

  /**
   * Re-renders platform status copy, iOS Safari install banner, active view tab, and app cards.
   * Deliberately hides the APK download action on iOS so iPhone/iPad visitors only see valid options.
   */
  function render() {
    const plat = activePlatform();

    if (statusEl) {
      if (plat === "android") {
        statusEl.innerHTML = 'Showing options for <strong>Android</strong> &mdash; 1-tap Web App (no warning) or full APK';
      } else if (plat === "ios") {
        statusEl.innerHTML = 'Showing options for <strong>iPhone &amp; iPad</strong> &mdash; install free from Safari';
      } else {
        statusEl.innerHTML = 'Showing options for <strong>Desktop</strong> &mdash; run in browser or download Android APK';
      }
    }

    if (iosBanner) {
      iosBanner.hidden = plat !== "ios";
    }

    segButtons.forEach((b) => {
      b.setAttribute("aria-selected", b.dataset.view === viewMode ? "true" : "false");
    });

    if (!grid) return;

    grid.innerHTML = APPS.map((app) => {
      const rel = liveReleases[app.repo];
      const version = (rel && rel.version) || app.fallbackVersion;
      const apkUrl = (rel && rel.apkUrl) || app.fallbackApkUrl;
      const showApk = plat !== "ios";
      const primaryLabel = plat === "ios" ? "Open on iPhone" : "Open Web App";
      const noteText = plat === "ios" ? app.iosNote : app.androidPerk;

      return `
        <article class="app-card" data-app="${esc(app.id)}">
          <div class="card-head">
            <img class="app-icon" src="${esc(app.icon)}" alt="${esc(app.name)} icon" width="60" height="60" loading="lazy">
            <div class="card-title-wrap">
              <div class="card-title-row">
                <h2 class="card-title">${esc(app.name)}</h2>
                <span class="ver-badge">${esc(version)}</span>
              </div>
              <p class="card-cat">${esc(app.category)}</p>
            </div>
          </div>

          <p class="card-desc">${esc(app.desc)}</p>

          <div class="card-tags">
            ${app.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}
          </div>

          <div class="card-actions">
            <a class="btn btn-primary" href="${esc(app.pwaUrl)}">
              ${ICONS.web}
              <span>${primaryLabel}</span>
            </a>
            ${showApk ? `
              <a class="btn btn-secondary" href="${esc(apkUrl)}">
                ${ICONS.apk}
                <span>Download APK</span>
              </a>
            ` : ""}
            <a class="btn btn-ghost" href="${esc(app.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="${esc(app.name)} on GitHub" title="View source on GitHub">
              ${ICONS.gh}
            </a>
          </div>

          <p class="apk-note">${esc(noteText)}</p>
        </article>
      `;
    }).join("");
  }

  segButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      viewMode = btn.dataset.view || "auto";
      render();
    });
  });

  // ---------------------------------------------------------------------------
  // Live GitHub Releases Sync (30-min sessionStorage cache + static fallback)
  // ---------------------------------------------------------------------------
  const CACHE_KEY = "safwan_apps_releases_v1";
  const CACHE_TTL = 30 * 60 * 1000;

  /** Hydrates `liveReleases` from `sessionStorage` if a fresh (<30 min) snapshot exists. */
  function loadCachedReleases() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || Date.now() - parsed.ts > CACHE_TTL) return false;
      Object.assign(liveReleases, parsed.data || {});
      return true;
    } catch (e) {
      return false;
    }
  }

  /**
   * Fetches `/releases/latest` for every registered repo in parallel and updates
   * version badges + direct `.apk` asset links. Failures silently keep static fallbacks.
   */
  function syncReleases() {
    if (loadCachedReleases()) {
      render();
      return;
    }
    const jobs = APPS.map((app) =>
      fetch(`https://api.github.com/repos/${OWNER}/${app.repo}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" }
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((data) => {
          if (!data || !data.tag_name) return;
          const apk = Array.isArray(data.assets)
            ? data.assets.find((a) => a && typeof a.name === "string" && a.name.toLowerCase().endsWith(".apk"))
            : null;
          liveReleases[app.repo] = {
            version: data.tag_name,
            apkUrl: (apk && apk.browser_download_url) || app.fallbackApkUrl
          };
        })
        .catch(() => {})
    );

    Promise.all(jobs).then(() => {
      if (Object.keys(liveReleases).length > 0) {
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: liveReleases }));
        } catch (e) {}
        render();
      }
    });
  }

  render();
  syncReleases();
})();
