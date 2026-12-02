import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Đổi thành tên miền thật khi deploy, ví dụ https://tdhandmade.vn
export default defineConfig({
  site: process.env.SITE_URL || 'https://tdhandmade.vn',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
