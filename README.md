# Personal Portfolio Site

Built with [Astro](https://astro.build/). Content lives in markdown; structure lives in `.astro` components.

## Run locally

```bash
npm install
npm run dev
```

Opens at `http://localhost:4321`.

## Project structure

```
src/
├── content/
│   ├── config.ts                  # Schema for project frontmatter
│   └── projects/                  # One markdown file per project
│       │  -- Chip Design --
│       ├── ethernet-tx.md
│       ├── risc-v-cpu.md
│       ├── display-driver.md
│       ├── bjt-op-amp.md
│       │  -- System Level Design --
│       ├── ultrasound-imaging.md
│       ├── scintillation-detector.md
│       ├── embedded-systems.md
│       ├── maze-puzzle.md
│       └── othello.md
├── layouts/
│   ├── BaseLayout.astro           # HTML shell
│   └── ProjectLayout.astro        # Wraps each project detail page
├── components/
│   ├── Hero.astro
│   ├── ProjectTile.astro          # Tile shown on homepage
│   ├── About.astro
│   ├── Hobbies.astro
│   └── Footer.astro
├── pages/
│   ├── index.astro                # Homepage
│   └── projects/[slug].astro      # Auto-generates a page per project
└── styles/
    └── global.css                 # Minimal placeholder — replace later

public/
├── reports/                       # Project report PDFs go here
└── resume.pdf                     # Drop your resume here
```

## Adding or editing a project

Edit the corresponding markdown file under `src/content/projects/`. The frontmatter controls:

- `title`, `summary`, `order` (tile sort order within a category)
- `tile_tags`, `category`, `subcategory`, `status`, `stack`
- `report_pdf`, `github_url`, `other_links` (auto-render in the layout)
- `draft: true` to hide a project without deleting the file

`category` is one of two top-level buckets — `"Chip Design"` or `"System Level Design"` — used to group projects into sections on the homepage. `subcategory` is the specific discipline shown on the tile and detail page (e.g. `"Digital ASIC"`, `"Embedded Systems"`, `"Software"`).

The markdown body uses the structure: Overview → What I did → Results → Approach → Figures → Links (auto-rendered).

## Content sources

All nine project pages are populated. Figures live under `public/figures/<slug>/`:

- ethernet-tx, display-driver, ultrasound-imaging — figures rendered from their report PDFs (in `public/reports/`).
- risc-v-cpu — written from its GitHub repo; uses a hand-built SVG pipeline diagram (no report was committed).
- scintillation-detector, bjt-op-amp, embedded-systems, maze-puzzle, othello — text and images imported from the earlier PowerPoint portfolio (state diagrams converted from WMF to PNG).

The Hero and About components also have TODO markers for the tagline and personal summary.

## Styling

`src/styles/global.css` is intentionally bare — just enough to make the structure readable. The aesthetic (palette, typography, spacing) is left open for a later pass.

## Deploy

When ready: push to GitHub, connect the repo to Cloudflare Pages, Netlify, or Vercel. Build command `npm run build`, output directory `dist/`.
