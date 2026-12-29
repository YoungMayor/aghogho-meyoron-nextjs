import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { projects } from '@/lib/data/projects';
import { books } from '@/lib/data/books';
import { techIcons } from '@/lib/data/icons';
import { profile } from '@/lib/data/profile';
import { aboutMarkdown } from '@/lib/utils/about-markdown';
import { formatYears, siteName } from '@/lib/utils/helpers';
import { publicData } from '@/lib/utils/public-data';
import { serializeToXML } from '@/lib/utils/serializers';

const visible = projects.filter((project) => project.show);
const onDisk = (path: string) => existsSync(join(process.cwd(), 'public', path));

describe('site data', () => {
  it('gives every project its own slug', () => {
    const slugs = projects.map((project) => project.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it('gives every visible project a short line for the page', () => {
    expect(visible.filter((project) => !project.tagline).map((p) => p.slug)).toEqual([]);
  });

  it('has every local picture and logo it points to', () => {
    const paths = [
      profile.avatar_url!,
      ...books.map((book) => book.cover_image),
      ...projects.flatMap((project) => project.images),
      ...Object.values(techIcons).flatMap((i) => (i.type === 'local' ? [i.value] : [])),
    ].filter((path) => path.startsWith('/'));
    expect(paths.filter((path) => !onDisk(path))).toEqual([]);
  });

  it('keeps code samples narrow enough for a phone', () => {
    const wide = projects.filter((p) => p.snippet?.code.split('\n').some((l) => l.length > 41));
    expect(wide.map((p) => p.slug)).toEqual([]);
  });
});

describe('public JSON files', () => {
  it('leaves out hidden projects and the fields only the site uses', () => {
    expect(publicData.projects).toHaveLength(visible.length);
    expect(publicData.projects[0]).not.toHaveProperty('show');
    expect(publicData.projects[0]).not.toHaveProperty('priority');
  });

  it('uses full addresses for pictures', () => {
    expect(JSON.stringify(publicData)).not.toContain('"/images/');
    expect(publicData.profile.profile.avatar_url).toMatch(/^https?:\/\/.+\/images\//);
  });

  it('escapes text in the XML version', () => {
    expect(serializeToXML({ name: 'A & <b>' })).toContain('A &amp; &lt;b&gt;');
  });
});

describe('/about.md', () => {
  const page = aboutMarkdown();

  it('has every visible project, once', () => {
    const lines = page.split('\n').filter((line) => line.startsWith('- **'));
    for (const { name } of visible) {
      const found = lines.filter(
        (l) => l.startsWith(`- **[${name}]`) || l.startsWith(`- **${name}**`)
      );
      expect([name, found.length]).toEqual([name, 1]);
    }
  });

  it('has no gaps where data was missing', () => {
    expect(page).not.toMatch(/undefined|null|\[object|\n## [^\n]+\n\n(## |$)/);
  });
});

describe('text helpers', () => {
  it('shortens links to the site name', () => {
    expect(siteName('https://www.pocketa.mlabs.ng/')).toBe('pocketa.mlabs.ng');
  });
  it('writes year ranges', () => {
    expect(formatYears('2021-03-01', '2026-02-01')).toBe('2021 to 2026');
    expect(formatYears('2026-03-01', null)).toBe('2026 to now');
    expect(formatYears('2020-02-01', '2020-04-01')).toBe('2020');
  });
});
