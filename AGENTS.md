# AGENTS.md

moneyinpolitics.wtf is a static site built with [baker](https://github.com/datadesk/baker) and Svelte, and published to GitHub Pages by `.github/workflows/build.yml` when `main` changes.

- Node version lives in `.nvmrc`. Use it for local work and for CI.
- `npm ci` installs. `npm run build` writes the site to `_dist`. `npm start` serves it locally.
- Dictionary entries are YAML files in `_data/dictionary/`. Each entry needs exactly one `in_use:` list per definition. A repeated key breaks the whole build.
- Do not hand-edit `_dist`. Do not change `CNAME` handling in the build workflow.
- Run `npm run build` before opening a pull request. Pull requests that only edit a dictionary file still need a passing build.
- Workflows pin actions to commit SHAs, use least-privilege permissions, and set `persist-credentials: false`.
