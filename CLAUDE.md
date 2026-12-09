# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

The `redesign` branch is a new personal website for Dingshan Deng (Frank Drake Fellow at the SETI Institute), built with [Astro](https://astro.build) (v7). It is a dark, Apple-inspired site that leads with **research**, followed by **software** and **photography**. `structure/structure.md` is the owner's spec for the site layout and content; check it before restructuring. The `main` branch still holds the Jekyll academic site that is live at https://dingshandeng.github.io.

## Local Development

Requires Node.js (`brew install node`).

```bash
npm install          # first time
npm run dev          # dev server at http://localhost:4321 (Astro v7 runs it in the background)
npx astro dev stop   # stop the background dev server
npm run build        # production build into dist/
npm run preview      # serve dist/ locally
```

`.github/workflows/pages.yml` builds with `withastro/action` and deploys to GitHub Pages **only on pushes to `main`**, so work on this branch never changes the live site. Merging into `main` replaces the Jekyll site.

## Site Architecture

- `src/pages/index.astro` — home page, in this order: About → Research → Software (projects, then the coding-skills block) → Photography → Contact.
- `src/pages/research.astro` — full research stories. Its stories come in two parts (`.part` headers). Part one, "Weighing the birthplaces of planets", has three numbered stories: 01 Measuring disk masses (`#missing-mass`: the missing mass problem, DiskMINT, the RU Lup and IM Lup cases, the ~100× stat), 02 From single disks to whole populations (`#age-pro`: AGE-PRO, DMOST, and DiskMINT-GARDEN, ending on the conclusion "Many disks could build a solar system" with the 53% stat), and 03 Beyond bulk disk mass (`#disk-structure`: radial-profile fitting and surface density, with the IM Lup structured-model figure). Part two, "What's next, at the SETI Institute", holds the unnumbered Frank Drake Fellowship story (`#gas-to-ice`). The home page's `ResearchSection` has a short version of each, with the same structure, linking to these anchors. It also holds publications (linked to SciX, formerly NASA ADS; there is no publications page), talks with video cards, Origins Seminars, and awards.
- `src/pages/photography.astro` — full photo gallery
- `src/layouts/Base.astro` — HTML shell, meta tags, nav/footer, and the scroll-reveal script
- `src/components/` — `AboutSection` (bio + portrait), `ResearchSection` (short versions of the three research stories, for the home page), `ExpectObserve` (artist's impression vs. ALMA image pair), `DrakeSketch` (Drake Fellowship project figure), `ImLupScale` (IM Lup dust image with the giant planets' orbits and the Kuiper Belt edge, 50 au, drawn to scale, used beside story 03 on both pages; the scale assumes the ±1.2" dust crop from `render_obs.py`, 158.9 pc, inclination 47.5° and PA 144.5°, so update the ellipse if the crop changes), `ProjectShowcase` (one software project), `CodingSkills` (skills grid and collaboration call, rendered inside `#software`), `PhotoGallery` (grid + lightbox), `Nav`, `Footer`
- `src/styles/global.css` — design tokens (colors, type, spacing) and shared utilities, including the `.chapter*` research-story styles used by both pages; other component styles live in each `.astro` file's `<style>` block
- `src/data/research.ts` — research links, publication/citation counts, the Drake project title, awards, talks, and recorded videos (shared by the home page and `/research/`); `src/data/social.ts` — email and external links; `src/data/photos.ts` — loads the gallery
- `src/assets/research/` — `eso1436f-disk.jpg` (ESO/L. Calçada, CC BY 4.0; keep the credit), `v1094sco-alma.png` (the V1094 Sco = "Lupus 10" continuum panel cropped from the Lupus gallery figure of Deng et al. 2025, AGE-PRO III, with every overlay (label, scale bar, peak-flux value, beam) painted out; the site calls it V1094 Sco), `age-pro-iii.jpg` (that full figure); data figures on `/research/`: `rulup-mgas.png` (Fig. 6 of Deng et al. 2023, RU Lup), `imlup-mgas-literature.png` (IM Lup gas mass vs. literature, Deng et al. 2025), `imlup-model-b.png` (the "Structured Model" fit of IM Lup, Deng et al. 2025: SED, continuum and C18O radial profiles, C18O spectrum; rendered at 300 dpi from `paper_figures/Fig_IMLup_Model_B.pdf` in `/Users/dingshandeng/project/0-Project_Disk_Models/Disk_Model_RnD/9-Paper_materials/9-1-IMLup_PaperFigs/`, and shown at most 620 px wide via `.figure-tall`), `agepro3-mgas-compare.png` (Fig. 14 of AGE-PRO III: Lupus gas masses vs. Trapman et al. 2025 and Miotello et al. 2017). The page uses `*-dark.png` copies of these figures (and of `age-pro-iii`), recoloured for the black page: neutral colours inverted (white background → black, black text and axes → white), data colours kept, shaded bands lifted to visible dark tints; coloured marks are brightened (lightness at least ~0.6), and coloured text keeps solid letters (no white counters). In the image gallery the ALMA panels themselves are left untouched and the white separators between panels are painted black. Each of the RU Lup and IM Lup cases has a three-panel row of ALMA images (`<disk>-alma.png` dust, `<disk>-13co.png`, `<disk>-c18o.png`), rendered without axes or labels on black (inferno for dust, black-to-viridis for gas, asinh stretch). The dust panel is zoomed in relative to the two gas panels (3.5× for RU Lup, 3× for IM Lup, stated in the captions). Sources: dust from the public DSHARP release (Andrews et al. 2018, https://almascience.eso.org/almadata/lp/DSHARP/); IM Lup gas from the MAPS 0.2" moment-0 maps (Öberg et al. 2021, https://alma-maps.info/data.html); RU Lup gas from moment-0 maps we made from the ALMA pipeline cubes of project 2018.1.01201.S (Huang et al. 2020; spw33 = 13CO 2–1, spw31 = C18O 2–1, channels within ±3 km/s of 4.5 km/s, with a smoothed 4σ mask). Keep those credits in the captions. Every panel is centred on the disk: dust on its peak, each gas map on its own bright core, which removes the small proper-motion and astrometric offsets between epochs. The dashed white boxes are CSS overlays (`box` in the panel lists in `research.astro`, as a fraction of the panel): on the gas panels each box is the dust field (dust half-width ÷ gas half-width), and the dust panel gets a matching outline. If a crop changes, update `box`. The source data and the script that renders these panels (`scripts/render_obs.py`) are outside the repo, in `/Users/dingshandeng/data/projects/ALMA_images/` (see its README.md); re-run the script there and copy the PNGs into `src/assets/research/`. The originals stay alongside as the source; a new figure needs a dark copy made the same way rather than a white panel.
- `src/assets/science/` — `disk-model-sketch.png` is the original Drake project sketch (white background, with "Theme 1/2" labels). The site uses `disk-model-sketch-dark.png`, a copy with the theme labels and the "not to scale" note removed and its lightness inverted for the dark page. The pale blues (disk fill, CO layers, ice-surface ring) are lifted to a mid-blue so the disk stands out from the black page, and the atoms in the Chemistry inset keep their original colours. If the sketch changes, make a new dark version rather than putting the white one back on a panel.
- `src/assets/software/` — project images. `garden-masses.png` and `ysoisochrone-hrd.png` are the white-background originals; `-dark.png` copies are made the same way as the research figures (the transparent ysoisochrone PNG is put on white first), and the project pages use `-raised.png` copies: the dark copy with the Software section's background colour (`--bg-raised`, #0d0d0f) baked in, i.e. `max(pixel, #0d0d0f)` per channel. Don't replace this with `mix-blend-mode`: the scroll-zoom and reveal animations isolate the image, so the blend does nothing and the black background shows as a darker box. If `--bg-raised` changes, remake the `-raised.png` files. A new project figure needs the same treatment. The DiskMINT-GARDEN project now shows `garden-masses-only-raised.png` (GARDEN masses only, with the minimum-mass-solar-nebula line), drawn directly on #0d0d0f by `../scripts/garden_masses_only.py` (in the `personal_webpage` folder, outside this repo) from the paper table `diskmint_garden_grid_fitting_summary.csv`; re-run it and copy the PNGs from `scripts/output/` if the masses change.
- `public/` — files served as-is (`cv.pdf`, `favicon.svg`)

## Adding Content

**Software project** — add `src/content/software/<slug>.md` (current order: DiskMINT, DiskMINT-GARDEN, DiskMINT-Nursery, ysoisochrone, DiskMELTS). Front matter is validated by `src/content.config.ts` (`title`, `eyebrow`, `tagline`, `order`, optional `image` path relative to the `.md` file, `imageStyle: figure | logo`, optional `prompts` for a terminal panel, `stats`, `links`). The Markdown body is the description.

**Photos** — drop images into `src/assets/photography/gallery/`. They are sorted by filename and the filename becomes the alt text (`03-vermilion-flycatcher.jpg` → "Vermilion flycatcher"). Astro generates optimized thumbnails and a large WebP for the lightbox. Keep originals ≤ ~2500 px on the long edge to keep the repo small.

**CV** — replace `public/cv.pdf`; also update the numbers, awards, and talks in `src/data/research.ts` and the skills in `src/components/CodingSkills.astro`.

**Voice** — the research stories (home `ResearchSection`, `/research/`, figure captions) say "we", because the work is collaborative. Use "I" only for personal roles: co-I and data delegee, leading the Lupus analysis, the Frank Drake Fellowship, organizing the Origins Seminars. The About section stays in first person.

**Wording** — the position is the **Frank Drake Fellowship** at the SETI Institute (an independent research position); the Institute's title for it is "Frank Drake Postdoctoral Fellow", and its profile page is https://www.seti.org/people/dingshan-deng/. Older application documents say "Mino Fellowship" and frame the work around a specific mentor; don't carry either into the site.

## Design Conventions

- Body text and captions have no `ch` width cap: they fill the page container (`--page-max`, 1200px), as the owner asked. Don't add `max-width: …ch` back to `.chapter__text`, case paragraphs, or captions.
- In `.astro` markup, never break a line between a word and an inline tag (`<a>`, `<strong>`, `<em>`), before or after it: the space is dropped and the words glue together ("WithDiskMINT", "gasin").
- Dark theme; accent gradient (`--gradient`) uses the greens/teals of the DiskMINT logo.
- Mark elements with `data-reveal` to fade them in on scroll (optional `style="--reveal-delay: 0.2s"`); `.scroll-zoom` scales visuals in using CSS scroll-driven animation.
- All motion is disabled under `prefers-reduced-motion`.
- Images go through `astro:assets` (`<Image>` / `getImage`) so they are resized and converted to WebP.
