import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { API_URL, CONTACT, LIVE, SITE_URL } from './src/config.ts';
import { NOT_BUILT } from './src/data/features.ts';

if (process.argv.includes('build')) {
  const left = [
    SITE_URL.endsWith('.example') && 'The address of the website (src/config.ts)',
    !API_URL.startsWith('https://') && 'The address of the service that saves requests (src/config.ts)',
    !CONTACT.whatsapp && !CONTACT.email && 'A WhatsApp number or an email (src/config.ts)',
    ...NOT_BUILT.map((name) => `Promised on the website, not built yet: ${name}`),
  ].filter(Boolean);
  const list = left.map((l) => `  - ${l}`).join('\n');
  if (LIVE && left.length > 0) throw new Error(`Not ready to go live:\n${list}`);
  if (left.length > 0) console.warn(`\nBefore going live (${left.length}):\n${list}\n`);
}

export default defineConfig({
  site: SITE_URL,
  integrations: [sitemap()],
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
