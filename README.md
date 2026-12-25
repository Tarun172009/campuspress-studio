# CampusPress Studio

Turn one campus update into three brand-checked social posts (LinkedIn, Instagram, and WhatsApp) for **Stride School of Business**.

## Files

- `index.html` — Layout, inline styles, and SVG assets
- `app.mjs` — Interactive studio UI, tabs, modals, draft editing, clipboard copy, and `localStorage` persistence
- `compose.mjs` — School name normalization, hype/tone cleanup, channel-specific post generation, posting-time suggestions, and brand checklist logic

## Running locally

Because `index.html` loads ES modules (`app.mjs` and `compose.mjs`), serve the directory over HTTP rather than opening the file directly:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Notes

- Static client-side app — drafts stay in browser `localStorage` and nothing is posted automatically.
- Source mirrored from `https://campuspress-studio.ayushstudy153.chatgpt.site/` (Cloudflare's injected challenge-platform snippet removed from `index.html`).
