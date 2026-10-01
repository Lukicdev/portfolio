// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://blukic.com',
  integrations: [sitemap()],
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
      cssVariable: '--font-jersey-15',
      display: 'swap',
      options: {
        variants: [
          {
            weight: 400,
            style: 'normal',
            src: [
              './src/assets/fonts/jersey-15-full-400-normal.woff2',
              './src/assets/fonts/jersey-15-full-400-normal.woff',
            ],
          },
        ],
      },
    },
  ],
});
