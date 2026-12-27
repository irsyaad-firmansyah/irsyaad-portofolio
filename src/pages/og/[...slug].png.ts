// Gambar Open Graph 1200x630 per halaman, dibuat saat build:
// satori menyusun SVG, resvg mengubahnya ke PNG.
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getPublishedProjects, getPublishedWork } from '../../lib/content';
import { getProfile } from '../../lib/profile';

// satori tidak bisa membaca woff2, jadi font OG memakai paket v5 yang masih punya woff.
const font = (weight: number) =>
  readFileSync(
    `node_modules/@fontsource/atkinson-hyperlegible-next/files/atkinson-hyperlegible-next-latin-${weight}-normal.woff`,
  );

export const getStaticPaths: GetStaticPaths = async () => {
  const { intro } = getProfile();
  const projects = await getPublishedProjects();
  const work = await getPublishedWork();
  // Halaman utama memakai kalimat pertama perkenalan; halaman lain memakai judulnya.
  const firstSentence = intro[0].split(/(?<=\.) /)[0];
  return [
    { params: { slug: 'index' }, props: { text: firstSentence } },
    { params: { slug: '404' }, props: { text: 'Page not found' } },
    ...work.map((w) => ({ params: { slug: `work/${w.id}` }, props: { text: w.data.title } })),
    ...projects.map((p) => ({ params: { slug: `projects/${p.id}` }, props: { text: p.data.title } })),
  ];
};

// satori menerima objek seperti elemen React, jadi React tidak perlu dipasang.
const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async ({ props }) => {
  const { text } = props as { text: string };
  const { fields } = getProfile();

  // Setiap kata jadi satu kotak, jadi baris hanya pindah di spasi dan
  // "on-premise" tidak pernah terpotong di tanda hubung.
  const words = text.split(' ').map((w) => el('span', {}, w));

  const svg = await satori(
    el(
      'div',
      {
        width: 1200,
        height: 630,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 96px',
        background: '#FFFFFF',
        color: '#1F2328',
        fontFamily: 'Atkinson',
      },
      [
        el('div', { fontSize: 64, fontWeight: 700, lineHeight: 1.2 }, fields['Name']),
        el('div', { fontSize: 36, color: '#57606A', marginTop: 8 }, fields['Role']),
        el('div', { display: 'flex', flexWrap: 'wrap', columnGap: 12, fontSize: 40, lineHeight: 1.35, marginTop: 48, maxWidth: 960 }, words),
      ],
    ) as unknown as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Atkinson', data: font(400), weight: 400, style: 'normal' },
        { name: 'Atkinson', data: font(700), weight: 700, style: 'normal' },
      ],
    },
  );

  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
