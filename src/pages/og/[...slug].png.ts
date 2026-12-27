// Gambar Open Graph 1200x630 per halaman, dibuat saat build:
// satori menyusun SVG, resvg mengubahnya ke PNG.
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { getPublishedProjects, getPublishedWork } from '../../lib/content';
import { getProfile } from '../../lib/profile';

// satori tidak bisa membaca woff2, jadi font OG memakai @fontsource/archivo v5 (woff).
const font = (weight: number) =>
  readFileSync(`node_modules/@fontsource/archivo/files/archivo-latin-${weight}-normal.woff`);

export const getStaticPaths: GetStaticPaths = async () => {
  const profile = getProfile();
  const projects = await getPublishedProjects();
  const work = await getPublishedWork();
  return [
    { params: { slug: 'index' }, props: { title: profile.opening, sub: profile.fields['Location'] } },
    { params: { slug: '404' }, props: { title: 'Page not found', sub: '' } },
    ...work.map((w) => ({
      params: { slug: `work/${w.id}` },
      props: { title: w.data.title, sub: `Case study. ${w.data.tools.join(', ')}` },
    })),
    ...projects.map((p) => ({
      params: { slug: `projects/${p.id}` },
      props: { title: p.data.title, sub: `${p.data.type}. ${p.data.status}.` },
    })),
  ];
};

// satori menerima objek seperti elemen React, jadi React tidak perlu dipasang.
const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async ({ props }) => {
  const { title, sub } = props as { title: string; sub: string };
  const name = getProfile().fields['Name'];

  // Empat kotak di kanan, mengingatkan pada diagram platform
  const layers = [0, 1, 2, 3].map((i) =>
    el('div', {
      width: 220,
      height: 44,
      flexShrink: 0,
      marginTop: i === 0 ? 0 : 18,
      border: '3px solid #16243D',
      borderLeft: `12px solid ${i === 0 ? '#F5C400' : '#16243D'}`,
      background: i === 0 ? '#F5C400' : '#FFFFFF',
    }),
  );

  const svg = await satori(
    el(
      'div',
      { width: 1200, height: 630, display: 'flex', flexDirection: 'column', background: '#FFFFFF', color: '#16243D', fontFamily: 'Archivo' },
      [
        el('div', { display: 'flex', flexGrow: 1, padding: '64px 72px' }, [
          el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flexGrow: 1, flexShrink: 1, paddingRight: 56 }, [
            el('div', { fontSize: 30, fontWeight: 600 }, name),
            el('div', { fontSize: title.length > 60 ? 54 : 64, fontWeight: 600, lineHeight: 1.15 }, title),
            el('div', { fontSize: 28, color: '#526077' }, sub || ' '),
          ]),
          el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'center', flexShrink: 0, width: 220 }, layers),
        ]),
        el('div', { height: 16, background: '#F5C400' }),
      ],
    ) as unknown as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Archivo', data: font(400), weight: 400, style: 'normal' },
        { name: 'Archivo', data: font(600), weight: 600, style: 'normal' },
      ],
    },
  );

  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
