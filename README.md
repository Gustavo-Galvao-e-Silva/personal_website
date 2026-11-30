# my_website

Personal site built with [Astro](https://astro.build). Editorial-minimal, with a quiet Panchi Labs monkey motif.

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
```

## Make it yours

| What                 | Where                                   |
| -------------------- | --------------------------------------- |
| Name, tagline, email, socials | `src/consts.ts`                |
| Domain (for RSS/sitemap)      | `site` in `astro.config.mjs`   |
| Essays               | `src/content/writing/*.md` (`draft: true` hides one in production) |
| Projects             | `src/content/projects/*.md` (`featured: true` = Panchi Labs section + home page) |
| About page           | `src/pages/about.astro`                 |
| Colors & type        | tokens at the top of `src/styles/global.css` |
| Monkey mark          | `src/components/Mark.astro`, `public/mark.svg`, `public/favicon.svg` |

## Deploy

It's a static site, so any host works. On Vercel or Netlify, import the repo and accept the Astro defaults.
