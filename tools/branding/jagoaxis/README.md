# JAGOAxis by JAGO Labs: brand files

| File | Content |
|---|---|
| `brand-board.png` | Approved Human Flow board, unchanged |
| `BRAND_SPEC.md` | Approved brand specification, unchanged |
| `dashboard-reference.png` | Approved dashboard composition, unchanged. Reference only: its figures do not reconcile |
| `tokens/` | Scoped CSS and JSON tokens from the kit |
| `logos/`, `icons/` | SVG files vectorised from the board, for dark and light backgrounds. Letters are outlines, no font needed |
| `dashboard.mjs` | Draws the public dashboard in English, Portuguese and Spanish with fictional figures that add up |

`tools/` is not deployed. The site uses the copies in `assets/jagoaxis*`.

To redraw the dashboard, run `node tools/branding/jagoaxis/dashboard.mjs <folder>` from the repository root (needs Playwright). It writes one PNG
per language; convert them to `assets/jagoaxis-dashboard-{en,pt,es}.webp` (1672 px) and `-900.webp` (900 px).
