import { profile } from '@/lib/data/profile';
import { clientEnv } from '@/lib/env/client';
import type { Project } from '@/lib/types';
import { formatYears } from './helpers';
import { publicData } from './public-data';

type Listed = Pick<Project, 'name' | 'tagline' | 'demo_link' | 'repo_link' | 'coming_soon'>;

const link = (text: string, url: string | null) => (url ? `[${text}](${url})` : text);
const bullets = (lines: string[]) => lines.map((line) => `- ${line}`).join('\n');
const projectList = (items: Listed[]) =>
  bullets(
    items.map((item) => {
      const name = link(item.name, item.demo_link ?? item.repo_link);
      const line = item.tagline?.replace(/\.$/, '');
      return `**${name}**${line ? `: ${line}` : ''}${item.coming_soon ? ' (coming soon)' : ''}`;
    })
  );

/** /about.md: the site as one Markdown page, from the same data as the home page. */
export function aboutMarkdown() {
  const site = clientEnv.NEXT_PUBLIC_APP_URL;
  const { experience, education, books, skills, socials, projects } = publicData;
  const listed = new Set(
    [publicData.apps, publicData.games, publicData['open-source'], publicData.clients]
      .flat()
      .map((project) => project.slug)
  );

  const sections: [string, string][] = [
    ['Selected work', projectList(projects.filter((project) => !listed.has(project.slug)))],
    ['Apps', projectList(publicData.apps)],
    ['Games', projectList(publicData.games)],
    ['Open source', projectList(publicData['open-source'])],
    ['Sites for clients', projectList(publicData.clients)],
    [
      'Experience',
      experience
        .flatMap((job) =>
          (job.roles ?? []).map(
            (role) =>
              `### ${role.role}, ${role.company_name ?? job.company_name}\n\n` +
              `${formatYears(job.start_date, job.end_date)}\n\n` +
              bullets(role.highlights ?? job.highlights ?? job.duties)
          )
        )
        .join('\n\n'),
    ],
    [
      'Skills',
      bullets(
        skills.technical.map(
          (skill) => `**${skill.name}**: ${skill.icons.map((icon) => icon.label).join(', ')}`
        )
      ),
    ],
    [
      'Education',
      bullets(
        education
          .toSorted((a, b) => b.end_year - a.end_year)
          .map(
            (record) =>
              `**${record.degree}**, ${record.school}, ` +
              formatYears(String(record.start_year), String(record.end_year))
          )
      ),
    ],
    [
      'Book',
      bullets(
        books.map((book) => `**${link(book.title, book.link)}**: ${book.short_description ?? ''}`)
      ),
    ],
    [
      'Contact',
      bullets([
        `Email: [${profile.contact.email}](mailto:${profile.contact.email})`,
        `Website: <${site}>`,
        `Résumé: <${site}/Aghogho-Meyoron-Resume.pdf>`,
        ...socials.map((social) => `${social.platform}: <${social.url}>`),
      ]),
    ],
  ];

  return [
    `# ${profile.name}`,
    `> ${profile.notes.tagline}`,
    profile.notes.about,
    ...sections.map(([title, body]) => `## ${title}\n\n${body}`),
    `The same facts as data: <${site}/profile.json>`,
  ]
    .join('\n\n')
    .concat('\n');
}
