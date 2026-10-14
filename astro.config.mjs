// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from "@astrojs/markdown-satteri";
import sitemap from '@astrojs/sitemap';
import { externalLinks } from './src/plugins/external-links';
import { headingAnchors } from './src/plugins/heading-anchors';

// https://astro.build/config
export default defineConfig({
  site: 'https://bojanlukic.dev',
  integrations: [
    sitemap({
      filter: (page) => {
        const path = new URL(page).pathname;
        return path !== '/schemamap.xml' && path !== '/llms.txt' && !path.startsWith('/schema/');
      },
    }),
  ],
  markdown: {
    processor: satteri({
      hastPlugins: [externalLinks, headingAnchors],
    }),
  },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "form-action 'self'",
        "object-src 'none'",
        "img-src 'self'",
      ],
      styleDirective: {
        resources: [{ resource: "'unsafe-inline'", kind: "attribute" }],
      },
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Jersey 15',
      cssVariable: '--font-jersey-20',
      display: 'swap',
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: [
              './src/assets/fonts/Jersey20-Regular.woff2',
              './src/assets/fonts/Jersey20-Regular.woff',
            ],
          },
        ],
      },
    },
  ],
});
