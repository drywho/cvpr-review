# Top AI & Computer Vision Conference Breakthroughs Review

A lightweight, static review site summarizing major AI and Computer Vision conferences—highlighting each year's main subject, noticeable field breakthroughs contrasted directly against previous paradigms, original paper figures, interactive concept schematics, original paper links, and a full-screen conference review & highlights popover.

Live site: [cvconference.dryhoo.com](https://cvconference.dryhoo.com)

## Included Conferences

- **CVPR 2026** (`public/data/cvpr2026.js`) — 21 breakthroughs across all 7 CV fields
- **ECCV 2026** (`public/data/eccv2026.js`) — 14 breakthroughs across all 7 CV fields
- **ICCV 2025** (`public/data/iccv2025.js`) — 14 breakthroughs across all 7 CV fields
- **AAAI 2026** (`public/data/aaai2026.js`) — 14 CV & multimodal breakthroughs across all 7 CV fields
- **NeurIPS 2026** (`public/data/neurips2026.js`) — 14 CV & multimodal breakthroughs across all 7 CV fields
- **ICLR 2026** (`public/data/iclr2026.js`) — 13 CV & multimodal breakthroughs across all 7 CV fields

## Structure

- `public/index.html` — Single-page multi-conference viewer (Light/Dark theme, field filters, search, full-screen review popover, figure zoom lightbox, and resilient original-figure + schematic viewer).
- `public/data/*.js` — Modular per-conference datasets loaded via `<script>` tags (zero build step, works locally via `file://` or HTTP).
- `public/_headers` — Privacy & security HTTP headers for Cloudflare Workers Static Assets.
- `wrangler.jsonc` — Cloudflare Workers Static Assets configuration targeting `cvconference.dryhoo.com`.

## Development & Deployment

```bash
npm install
npm run dev
npm run deploy
```
