// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const site = 'https://maadhav-codes.github.io';
// GitHub Pages serves this project at /dcn/ on the account's domain.
const base = '/dcn';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'DCN',
      description:
        'A public notebook for learning web development one concept at a time, starting with HTML, CSS, and JavaScript.',
      favicon: '/favicon.png',
      head: [
        { tag: 'title', content: 'DCN' },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image',
            content: new URL(`${base}/social-card.jpg`, site).href,
          },
        },
        {
          tag: 'meta',
          attrs: {
            property: 'og:image:alt',
            content: 'A cream index card with a hand-drawn code symbol.',
          },
        },
      ],
      customCss: ['./src/styles/editorial.css'],
      expressiveCode: {
        themes: ['catppuccin-frappe'],
      },
      components: {
        Header: './src/components/Header.astro',
        Hero: './src/components/Hero.astro',
        ThemeProvider: './src/components/DarkOnly.astro',
        ThemeSelect: './src/components/DarkOnly.astro',
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/maadhav-codes',
        },
      ],
    }),
  ],
});
