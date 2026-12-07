// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Set SITE_URL to your real domain before deploying (used for canonical,
// Open Graph URLs and the sitemap). Example: SITE_URL=https://marvinveliz.com npm run build
const SITE_URL = process.env.SITE_URL ?? 'https://marvinveliz.example.com';

// Hosts allowed to reach the dev/preview server.
// '.cloudshell.dev' covers Google Cloud Shell Web Preview URLs
// (e.g. 8080-cs-123456-default.cs-us-east1-abcd.cloudshell.dev).
const allowedHosts = ['localhost', '.cloudshell.dev', '.googleusercontent.com'];

export default defineConfig({
  site: SITE_URL,
  output: 'static',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  server: {
    host: '0.0.0.0',
    port: 8080,
    allowedHosts,
  },
  vite: {
    server: { allowedHosts },
    preview: { allowedHosts },
  },
});
