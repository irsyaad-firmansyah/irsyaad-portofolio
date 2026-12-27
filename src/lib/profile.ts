// Membaca content/profile.md saat build. Parser ini mengikuti format file itu:
// "- Kunci: nilai" di bagian atas, judul "## Bagian", pekerjaan "### Jabatan, Perusahaan".
import { readFileSync } from 'node:fs';

type Point = { text: string; layer?: string };

export type Job = {
  role: string;
  company: string;
  meta: string;
  summary: string;
  points: Point[];
};

function splitSections(md: string) {
  const sections: Record<string, string[]> = { head: [] };
  let current = 'head';
  for (const line of md.split(/\r?\n/)) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      current = heading[1].trim();
      sections[current] = [];
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

const joinLines = (lines: string[] = []) =>
  lines.map((l) => l.trim()).filter(Boolean).join(' ');

function parseJobs(lines: string[] = []) {
  const jobs: Job[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    const title = line.match(/^### (.+)$/);
    if (title) {
      const [role, ...company] = title[1].split(', ');
      jobs.push({ role, company: company.join(', '), meta: '', summary: '', points: [] });
      continue;
    }
    const job = jobs.at(-1);
    if (!job || !line) continue;

    if (line.startsWith('- ')) {
      const m = line.slice(2).match(/^(.*?)\s*\(layer: ([^)]+)\)$/);
      job.points.push(m ? { text: m[1], layer: m[2] } : { text: line.slice(2) });
    } else if (line.startsWith('Summary: ')) {
      job.summary = line.slice('Summary: '.length);
    } else if (!job.meta) {
      job.meta = line; // baris tanggal dan lokasi
    }
  }
  return jobs;
}

function load() {
  const s = splitSections(readFileSync('content/profile.md', 'utf8'));
  const fields: Record<string, string> = {};
  for (const line of s.head) {
    const m = line.match(/^- ([^:]+):\s*(.+)$/);
    if (m) fields[m[1].trim()] = m[2].trim();
  }
  return {
    fields,
    opening: joinLines(s['Opening line']),
    jobs: parseJobs(s['Work']),
    education: joinLines(s['Education']),
  };
}

let profile: ReturnType<typeof load> | undefined;

export function getProfile() {
  profile ??= load();
  return profile;
}
