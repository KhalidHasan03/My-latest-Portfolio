# Khalid Hasan Shafi — Portfolio

Laravel Full-Stack Developer portfolio. React 19 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide.

## Run

```bash
npm install
npm run dev
npm run build
npm run preview
```

## Deploy (Netlify)

- Build command: `npm run build`
- Publish directory: `dist`
- SPA fallback configured in `netlify.toml`

## Content

All editable content lives in `src/data/`:

- `profile.ts` — identity, links, contact
- `projects.ts` — case studies
- `skills.ts` — tech stack
- `services.ts` — services + industries
- `experience.ts` — experience, education, research
- `github-sync.config.json` — auto-discovery rules and status overrides
- `github-repos.json` — generated list of non-curated public GitHub repositories

## GitHub repos sync

`.github/workflows/sync-github-repos.yml` runs daily and on manual dispatch with the built-in `GITHUB_TOKEN`:

- Fetches public owner repos, skips curated case studies from `projects.ts`, profile/denylisted repos, and Laravel's default README.
- Writes deterministic `src/data/github-repos.json` and commits only when content changes.
- Optionally set a `NETLIFY_BUILD_HOOK` repository secret to trigger a redeploy after changes.
