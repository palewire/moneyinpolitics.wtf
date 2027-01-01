import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      // No `fallback`, so no 404.html is written and GitHub Pages keeps
      // showing its own page-not-found screen.
      adapter: adapter({ pages: '_dist', assets: '_dist', strict: true }),
      // Link to files from the root of the domain, not relative to the page.
      paths: { relative: false },
      // Build only the pages listed by the routes. Following links would stop
      // the build on a broken link inside a dictionary definition.
      prerender: { crawl: false },
    }),
  ],
});
