# Gregory Ramírez Fuentes | Portfolio

Personal portfolio built with React + TypeScript + Vite, in an art deco style with light nods to Maracaibo, Venezuela.

## Pages

Hash-routed (`#/experience`), so deep links survive a refresh on GitHub Pages.

- **Home** (`#/`): intro, "Currently" strip, about, education, and a card for each page. Contact links live in the footer on every page.
- **Experience** (`#/experience`): research and engineering roles.
- **Projects** (`#/projects`): hackathon builds and side projects.
- **Websites** (`#/websites`): sites designed and built for small businesses.
- **Leadership** (`#/leadership`): SHPE at USF, FIRST Global, Copa Ka'i, IBM Z.
- **Skills** (`#/skills`): skill groups linked to where each one was used, plus certifications and badges.

Content lives in `src/data/`. Set `draft: true` on an entry to keep it off the site.

## Search and link previews

`index.html` holds the title, description, canonical URL, structured data, link preview tags and a plain summary for visitors without JavaScript. Update it when the bio or the main projects change. `public/sitemap.xml` lists only the home page, because search engines ignore the `#/` part of the other addresses.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Deployment

Deploys automatically to GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

## Design

- Colors, fonts and shared pieces (labels, buttons, headers) are in `src/index.css`.
- Ornaments are SVGs exported from Figma, in `src/assets/ornaments/`.
- The sun at the top opens the menu. `src/components/SunMenu.tsx` draws one ray per visible page.

See [CONTRIBUTING.md](CONTRIBUTING.md) to propose a change.
