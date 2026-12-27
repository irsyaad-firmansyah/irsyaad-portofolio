import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { satteri } from '@astrojs/markdown-satteri';
import { noBreak } from './src/lib/nobreak-plugin.mjs';

// Skrip tema disisipkan apa adanya di Base.astro. Astro tidak membuat hash untuk
// skrip inline, jadi hash-nya dihitung di sini dari file yang sama.
const themeScript = readFileSync(new URL('./src/theme-script.js', import.meta.url), 'utf8');
const themeHash = `sha256-${createHash('sha256').update(themeScript).digest('base64')}`;

export default defineConfig({
  // Satu-satunya tempat alamat situs. Kalau pindah ke domain sendiri,
  // ganti `site` dan hapus `base`.
  site: 'https://irsyaad-firmansyah.github.io',
  base: '/irsyaad-portofolio',
  trailingSlash: 'always',
  integrations: [sitemap()],
  markdown: { processor: satteri({ hastPlugins: [noBreak] }) },
  // Content Security Policy lewat <meta>. Astro menambahkan hash untuk skrip
  // dan gaya sendiri; sumber lain hanya dari situs ini.
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self'",
        "font-src 'self'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'none'",
      ],
      scriptDirective: { hashes: [themeHash] },
    },
  },
});
