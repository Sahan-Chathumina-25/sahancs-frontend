# Project screenshot sources

Drop original screenshots here, one folder per project (folder name = project slug),
then run:

```
npm run images
```

Processed WebP files are written to `public/projects/<slug>/` and referenced by
`data/projects.ts`.

## File naming

| File name             | Device | Required | Notes                                          |
| --------------------- | ------ | -------- | ---------------------------------------------- |
| `desktop-home.png`    | Desktop| yes      | Main landing page — used as thumbnail source.  |
| `desktop-*.png`       | Desktop| no       | Any additional page (`desktop-menu.png`, …).   |
| `mobile-home.png`     | Mobile | no       | Portrait phone capture (≈ 390×844).            |
| `mobile-*.png`        | Mobile | no       | Additional mobile captures.                    |
| `tablet-home.png`     | Tablet | no       | Landscape tablet capture (≈ 1024×1366).        |
| `tablet-*.png`        | Tablet | no       | Additional tablet captures.                    |

Rules:

- PNG, JPEG or WebP input; resized to 1600 px wide (never upscaled) and
  compressed to WebP.
- A device preview tab only appears when at least one screenshot for that
  device exists — no placeholders are shown.
- After adding files, register them in `data/projects.ts` under
  `screens.desktop` / `screens.mobile` / `screens.tablet` with `alt` and
  `caption` text, then rebuild.

## Current inventory

- `ceylon-brew-house/` — desktop-home, desktop-menu
- `personal-portfolio/` — desktop-home, desktop-projects
- `cybersecurity-research-platform/` — desktop-home, desktop-project

Mobile and tablet captures have not been supplied yet, so those preview tabs
stay hidden until files are added.
