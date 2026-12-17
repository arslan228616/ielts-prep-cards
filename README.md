# IELTS Prep Cards (Offline-First PWA)

A lightweight, offline-first Progressive Web App built for self-directed **IELTS Academic** preparation without paid subscriptions (Russian UI, English practice content).

## Features

- **235 structured study cards** (211 core cards + 24 extended cards across 6 IELTS Academic topics).
- **Offline-ready PWA** with Service Worker (`dist/sw.js`) and web app manifest.
- **Zero-dependency local launch** via Python's built-in HTTP server (`./start-local.sh` / `start-local.command`).
- **Automated validation & unit tests** (`tests/core.test.cjs`, `tests/app.test.cjs`, `scripts/validate-build.cjs`).

## Quick Start

```bash
./start-local.sh
```

Or run the static server directly:

```bash
python3 -m http.server 4173 --bind 127.0.0.1 --directory dist
```

Then open `http://127.0.0.1:4173/`.

## Running Tests & Build Checks

```bash
npm test
npm run build
```

Original Russian documentation is available in `README_RU.md`.
