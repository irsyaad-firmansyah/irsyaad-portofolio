// Membaca content/profile.md saat build. Parser ini mengikuti format file itu:
// "- Kunci: nilai" di bagian atas, judul "## Bagian", entri "### Judul".
import { readFileSync } from 'node:fs';

// Potongan teks; `href` diisi untuk link [teks](projects/slug).
type Part = { text: string; href?: string };

type Entry = { title: string; text: string };

function splitSections(md: string) {
  const sections: Record<string, string[]> = { head: [] };
  let current = 'head';
  for (const line of md.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      current = heading[1].trim();
      sections[current] = [];
    } else {
      sections[current].push(line.trim());
    }
  }
  return sections;
}

// Paragraf dipisah baris kosong.
const paragraphs = (lines: string[] = []) =>
  lines
    .join('\n')
    .split(/\n{2,}/)
    .map((p) => p.replace(/\n/g, ' ').trim())
    .filter(Boolean);

const bullets = (lines: string[] = []) => lines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));

function parseLinks(line: string): Part[] {
  const parts: Part[] = [];
  let last = 0;
  for (const m of line.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) {
    parts.push({ text: line.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  parts.push({ text: line.slice(last) });
  return parts.filter((p) => p.text);
}

// "### Judul" diikuti satu paragraf.
function entries(lines: string[] = []) {
  const list: Entry[] = [];
  for (const line of lines) {
    const title = line.match(/^### (.+)$/);
    if (title) list.push({ title: title[1], text: '' });
    else if (line && list.length) list.at(-1)!.text = `${list.at(-1)!.text} ${line}`.trim();
  }
  return list;
}

// Build berhenti dengan pesan jelas kalau isi wajib hilang atau salah format.
function fail(message: string): never {
  throw new Error(`content/profile.md: ${message}`);
}

function load() {
  const s = splitSections(readFileSync('content/profile.md', 'utf8'));
  const fields: Record<string, string> = {};
  for (const line of s.head) {
    const m = line.match(/^- ([^:]+):\s*(.+)$/);
    if (m) fields[m[1].trim()] = m[2].trim();
  }
  for (const key of ['Name', 'Role', 'Location', 'LinkedIn', 'Email']) {
    if (!fields[key]) fail(`kolom "${key}" tidak ada`);
  }
  if (!fields['LinkedIn'].startsWith('https://')) fail('LinkedIn harus diawali https://');
  if (!/^[^\s@<>"]+@[^\s@<>"]+\.[a-z]{2,}$/i.test(fields['Email'])) fail('Email tidak valid');

  const profile = {
    fields,
    intro: paragraphs(s['Intro']),
    tools: bullets(s['Tools']).map((b) => {
      const [title, ...rest] = b.split(': ');
      return { title, text: rest.join(': ') };
    }),
    alsoBuilt: bullets(s['Also built']).map(parseLinks),
    experience: entries(s['Experience']),
    education: entries(s['Education']),
  };
  for (const [name, list] of Object.entries({
    Intro: profile.intro,
    Tools: profile.tools,
    Experience: profile.experience,
    Education: profile.education,
  })) {
    if (list.length === 0) fail(`bagian "## ${name}" kosong atau tidak ada`);
  }
  for (const part of profile.alsoBuilt.flat()) {
    if (part.href && !/^projects\/[a-z0-9-]+$/.test(part.href)) {
      fail(`link "${part.href}" di Also built harus berbentuk projects/slug`);
    }
  }
  return profile;
}

let cached: ReturnType<typeof load> | undefined;

// Di `npm run dev` file dibaca ulang supaya perubahan langsung terlihat.
export function getProfile() {
  if (!import.meta.env.PROD) return load();
  cached ??= load();
  return cached;
}
