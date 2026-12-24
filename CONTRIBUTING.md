# Contributing to this portfolio

This is a **static** site: React, TypeScript and Vite, published on GitHub Pages.
Changes that need a server or a database should be discussed first.

## Run it locally

```bash
npm install
npm run dev
```

## How work happens

1. **Open an issue first**, for bugs and ideas alike, so the change is agreed before any code.
2. Create a branch from `main`, named by area: `design/…`, `web/…`, `content/…`, `seo/…`, `fix/…`, `docs/…`.
3. Write [Conventional Commits](https://www.conventionalcommits.org/), such as `fix(menu): …`, in small steps.
4. Open a pull request with `Closes #N`. It's merged with **Rebase and merge** once the checks are green.

If the change is visible, say in the pull request how you reviewed it on desktop and on a phone.
Every push to `main` publishes the site, so `main` must always be ready to publish.

## Checks

| What | Command |
|---|---|
| Lint | `npm run lint` |
| Type-check and build | `npm run build` |

GitHub runs both on every pull request, plus a scan of the full history for secrets.

## Content

- Text lives in `src/data/`. Set `draft: true` on an entry to keep it off the site.
- Photos live in `public/projects/`. Every photo needs alt text that describes it.
- Only publish facts: no invented numbers, quotes or reviews. If something is missing, use a placeholder.

## Secrets

Never commit keys, passwords or a filled-in `.env`. Everything in this repository is public.
