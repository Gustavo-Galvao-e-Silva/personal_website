# The Troop: Guga's field journal

Personal site, built from the design doc *Personal Site Design Doc: The Troop*.
A naturalist's field journal from the cerrado: every project is a primate.

```sh
npm install
npm run dev       # http://localhost:4321 (draft notes visible)
npm run build     # static site + Pagefind search index in dist/
npm run preview   # serve dist/ (Cmd/Ctrl+K search works here)
```

## Adding things

| What | Where |
| --- | --- |
| A project (a new animal) | Copy `src/content/projects/_template.md` into `en/` and `pt/` with the same file name. |
| A field note | Copy `src/content/notes/_template.md` into `en/` (or `pt/`). `draft: true` = dev only. Footnotes become sidenotes. |
| UI text, EN and PT | `src/i18n.ts` |
| About page profile and photo | `src/views/AboutView.astro`, `src/assets/guga.jpg` |
| Name, email, socials | `src/consts.ts` |
| Palette (Seca / Chuva) and type | tokens at the top of `src/styles/global.css` |

Only fill `range` on a project with a real number. No placeholder metrics.

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
In the repo settings, set **Pages → Source** to **GitHub Actions**. Site URL and base path come from the Pages configuration automatically.
