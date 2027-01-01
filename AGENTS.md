# AGENTS.md

moneyinpolitics.wtf is a static site built with [SvelteKit](https://svelte.dev/docs/kit) as static files, and published to GitHub Pages by `.github/workflows/build.yml` when `main` changes.

- Node version lives in `.nvmrc`. Use it for local work and for CI.
- `npm ci` installs. `npm run build` writes the site to `_dist`. `npm start` serves it locally at port 3000.
- Dictionary entries are YAML files in `_data/dictionary/`. Each entry needs exactly one `in_use:` list per definition. A repeated key breaks the whole build.
- Do not hand-edit `_dist`. Do not change `CNAME` handling in the build workflow.
- Run `npm run build` before opening a pull request. Pull requests that only edit a dictionary file still need a passing build.
- Workflows pin actions to commit SHAs, use least-privilege permissions, and set `persist-credentials: false`.
- The page templates in `src/` keep HTML tags touching on purpose. A space or line break between two tags can show up on the page.
- Files in `static/` are published at the same path. The images and fonts keep the file names they have always had, because other sites link to them. If you replace `social.png`, give it a new name and update `social_image` in `_data/meta.aml`.
- The canonical and share links repeat the domain (`moneyinpolitics.wtf/moneyinpolitics.wtf/`). This copies what the site already published; see `src/lib/components/Head.svelte`.

## Maintenance policy

- Dependabot opens security fixes only for npm and GitHub Actions. Do not add routine version updates.
- The dictionary stays open to contributions. New and corrected words are welcome.
