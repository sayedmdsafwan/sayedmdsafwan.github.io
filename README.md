<div align="center">

# Safwan Apps

**Privacy-first, 100% offline utilities for Android & iPhone.**

<a href="https://sayedmdsafwan.github.io/">
  <img alt="Open Safwan Apps Hub" src="https://img.shields.io/badge/%F0%9F%8F%A0%20Visit%20Safwan%20Apps-126B52?style=for-the-badge" height="42">
</a>

</div>

---

This repository hosts the unified **Safwan Apps** homepage at **[https://sayedmdsafwan.github.io](https://sayedmdsafwan.github.io)**.

It automatically detects your device (Android, iPhone/iPad, or Desktop) so anyone can open a zero-warning installable Web App (PWA), download the latest signed Android APK, or jump straight to each app's GitHub repository.

## Featured Apps

| App | Description | Direct Web App (iPhone & Android) | GitHub Repo |
| :--- | :--- | :--- | :--- |
| **Hafezi Quran** | 15-line offline South Asian Hafezi Mushaf reader | [Open App](https://sayedmdsafwan.github.io/HifzQuran/) | [HifzQuran](https://github.com/sayedmdsafwan/HifzQuran) |
| **Salat Time** | Offline prayer times, live countdowns & Qibla compass | [Open App](https://sayedmdsafwan.github.io/SalatTime/) | [SalatTime](https://github.com/sayedmdsafwan/SalatTime) |
| **Quran KPI** | Daily Quran reading KPI tracker & incentive calculator | [Open App](https://sayedmdsafwan.github.io/QuranKPI/) | [QuranKPI](https://github.com/sayedmdsafwan/QuranKPI) |
| **Safwan Exp** | Calm offline expense ledger & monthly budget planner | [Open App](https://sayedmdsafwan.github.io/SafwanExp/) | [SafwanExp](https://github.com/sayedmdsafwan/SafwanExp) |
| **Fuel Metrics** | Full-tank-to-full-tank mileage & fuel cost tracker | [Open App](https://sayedmdsafwan.github.io/Fuel-Metrics/) | [Fuel-Metrics](https://github.com/sayedmdsafwan/Fuel-Metrics) |
| **ClearScan** | Offline watermark-free document scanner, live auto-crop, ID Card & EN+বাংলা OCR | [Open App](https://sayedmdsafwan.github.io/ClearScan/) | [ClearScan](https://github.com/sayedmdsafwan/ClearScan) |

## Architecture & Development

- **Zero Build Step:** Pure HTML5 (`index.html`), CSS3 (`styles.css`), and Vanilla JS (`app.js`) served directly from GitHub Pages (`main` branch `/`).
- **Live Release Sync:** Automatically fetches the latest GitHub Release tag and signed `.apk` asset for each app (30-minute `sessionStorage` cache) with static fallbacks in `app.js`.
- **Platform-Aware UI:** Detects Android, iOS/iPadOS, and Desktop automatically, hiding Android APK downloads on iPhone/iPad and surfacing Safari's *Add to Home Screen* guide.
- **Contributor & AI Agent Guide:** See [`AGENTS.md`](./AGENTS.md) for the app onboarding checklist, release sync protocol, and post-push live verification steps.
