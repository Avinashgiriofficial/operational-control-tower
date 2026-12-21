# Operational Control Tower — Anonymized Bottleneck & Solution Atlas

A precision dark-mode, interactive 3D command center that unifies **41 real operational bottlenecks** from this workspace into one anonymized presentation — **zero company names, zero fake URLs, and zero invented KPIs**.

## Structure
- `index.html` — Main entry point (loads directly via browser or HTTP server)
- `styles.css` — Full Obsidian glassmorphism design system (`#07090F`, `#0E131F`, `#131A2B`, Cyan `#38BDF8`, Emerald `#34D399`, Amber `#FBBF24`, Coral `#FB7185`)
- `topology3d.js` — Hero 3D WebGL cluster topology scene (curved splines, telemetry light pulses, mouse parallax, click-to-filter, IntersectionObserver + tab-visibility pause, and interactive 2D SVG fallback)
- `isometric3d.js` — Interactive 4-layer 3D isometric architecture stack (drag-to-rotate, explode/collapse, hover/click inspection)
- `app.js` — Data-driven UI engine (fuzzy search, cluster & runtime filters, 3D tilt spotlight cards, matrix table view, animated slide-over inspector drawer, scroll-linked methodology timeline)
- `src/data/prototypes.json` — Single-source-of-truth anonymized JSON dataset
- `src/data/prototypes.js` — Browser global mirror for zero-setup `file://` loading
- `src/data/prototypes.ts` — Strictly typed TypeScript `SystemRecord` schema and data export for future React/Vite migration

## Running Locally
Open `index.html` directly in your browser, or serve with Python:
```bash
python -m http.server 8080
```
Then visit `http://localhost:8080`.
