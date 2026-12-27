// Email dari jawaban pemilik repo, bukan dari content/.
export const email = 'firmansyahirsyaad@gmail.com';

// Link internal yang ikut `base` di astro.config.mjs.
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}
