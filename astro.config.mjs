// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { rehypeSidenotes } from './src/plugins/rehype-sidenotes.mjs';

// SITE and BASE are set by the GitHub Pages workflow. Locally they fall back
// to the custom domain.
export default defineConfig({
  site: process.env.SITE ?? 'https://gusgalvao.com',
  base: process.env.BASE ?? '/',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'pt'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', pt: 'pt-BR' } } }),
  ],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-dimmed' } },
    rehypePlugins: [rehypeSidenotes],
  },
});
