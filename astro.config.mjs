import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  // Satu-satunya tempat alamat situs. Kalau pindah ke domain sendiri,
  // ganti `site` dan hapus `base`.
  site: 'https://irsyaad-firmansyah.github.io',
  base: '/irsyaad-portofolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
