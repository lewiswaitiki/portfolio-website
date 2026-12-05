# Lewis Waitiki – Portfolio

My portfolio site, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
Live at https://lewiswaitiki.github.io/portfolio-website/

## Running it on your computer

You need **Node.js 22.23 or newer** (check with `node -v`; download the LTS from https://nodejs.org).

```bash
npm install      # once, and again whenever package.json changes
npm run dev      # start the dev server -> http://localhost:4321/portfolio-website/
```

The dev server reloads the page as you save files. Stop it with `Ctrl + C`.

```bash
npm run build    # build the final site into dist/
npm run preview  # view that built site locally
```

## Where things are

```
src/
  data/site.ts          <- ALL the text: profile, about, services, projects, tech stack
  pages/index.astro     <- the home page; puts the sections in order
  layouts/Layout.astro  <- <head>, meta tags, scroll animation
  components/           <- one file per section (Hero, About, Projects...)
    ProjectCard.astro   <- one project card, reused for every project
    BrandIcon.astro     <- GitHub / WhatsApp / Odoo logos
  scripts/contact.ts    <- sends the contact form (FormSubmit)
  styles/global.css     <- colours, fonts, and shared classes (.btn-primary, .card...)
  utils/url.ts          <- withBase(): adds /portfolio-website/ to file links
public/                 <- copied to the site as-is: images, CV, icons, favicon
_old-site/              <- the previous HTML/CSS/JS site, kept for reference
```

## Common changes

- **Add a project:** add an entry to `projects` in `src/data/site.ts` and put its screenshot in
  `public/images/` (WebP, about 1200px wide). Set `demo` to a URL to show a "Live demo" button.
- **Add LinkedIn:** set `linkedin` in `profile` in `src/data/site.ts`.
- **Change colours:** edit the `@theme` block at the top of `src/styles/global.css`.
- **Update the CV:** replace `public/cv/lewis Resume.pdf` (or change `cv` in `site.ts`).

## How an .astro file works

```astro
---
// 1. The "frontmatter": JavaScript/TypeScript that runs at BUILD time.
import { projects } from "../data/site";
---

<!-- 2. The template: HTML, plus {curly braces} for JavaScript values. -->
<ul>
  {projects.map((p) => <li>{p.title}</li>)}
</ul>

<script>
  // 3. Optional: code that runs in the visitor's BROWSER.
</script>
```

## Going live

The site deploys automatically when changes are pushed to the `portfolio` branch
(see `.github/workflows/deploy.yml`). One-time setup: on GitHub, open the repo's
**Settings → Pages** and set **Source** to **GitHub Actions**.
