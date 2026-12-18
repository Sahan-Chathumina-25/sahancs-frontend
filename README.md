# Sahan Chathumina — Portfolio

Personal portfolio site for **Sahan Chathumina**, Full-Stack Web Developer
([sahancs.dev](https://sahancs.dev)).

## Stack

- **Next.js 16** (App Router) with `output: "export"` — fully static
- **TypeScript** + **Tailwind CSS 4**
- **lucide-react** icons, `next/font` typography (Bebas Neue / Manrope / Playfair Display)
- No client framework beyond React — reveals use a small IntersectionObserver + CSS transitions

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Local dev server |
| `npm run build` | Static export to `./out` |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run images` | Regenerate optimised images from `assets/source` |

## Content & structure

```
app/            routes: /, /about, /projects, /projects/[slug], /expertise, /contact
components/     UI by feature area (home, about, projects, expertise, contact, layout)
data/           typed content — site config, categories, projects, skills, journey
assets/source/  source images (portrait, screenshots) — never shipped directly
public/         static files: optimised WebP, cv.pdf, icons
scripts/        image optimisation, OG generation, local preview server
```

Edit content in `data/`. Adding a project: append to `data/projects.ts`
(slugs are used for static routes via `generateStaticParams`) and drop matching
screenshots in `assets/source/screenshots/`, then run `npm run images`.

## Environment

Copy `.env.example` to `.env.local` for local overrides. Both values have working
defaults baked into `data/site.ts`:

- `NEXT_PUBLIC_SITE_URL` — canonical URL, Open Graph, sitemap
- `NEXT_PUBLIC_CONTACT_ENDPOINT` — contact form POST target

## Contact form

The form posts JSON `{ name, email, message, company }` to the endpoint above
(the honeypot `company` field is invisible to people). Subject is folded into the
message body because the backend has no subject field. Failures surface an honest
error plus a `mailto:` fallback.

> The backend must allow this origin: set `CORS_ORIGINS=https://sahancs.dev`
> in the Vercel project environment.

## Deployment

Pushes to `main` run `.github/workflows/deploy.yml`, which lints, typechecks,
builds and publishes `./out` to **GitHub Pages** (Pages source: *GitHub Actions*).
