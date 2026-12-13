import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import yaml from 'js-yaml';

// The site URL comes from `website` in content/contact.yaml.
// For a GitHub Pages address without a custom domain use https://<username>.github.io
// and name the repository <username>.github.io (so the site is served at the root).
const contact = yaml.load(readFileSync(new URL('../content/contact.yaml', import.meta.url), 'utf8'));

// https://astro.build/config
export default defineConfig({
  site: contact.website || 'https://example.github.io',
  output: 'static',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
