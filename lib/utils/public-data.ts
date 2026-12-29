import { academicRecords } from '@/lib/data/academic_history';
import { articles } from '@/lib/data/articles';
import { books } from '@/lib/data/books';
import { careerItems } from '@/lib/data/career_history';
import { faqs } from '@/lib/data/faq';
import { hobbies } from '@/lib/data/hobbies';
import { profile } from '@/lib/data/profile';
import { projects } from '@/lib/data/projects';
import { clientPortfolios } from '@/lib/data/projects/clients/portfolios';
import {
  dartPackages,
  flutterPackages,
} from '@/lib/data/projects/personal/dart-and-flutter-packages';
import { electronOpensourceApps } from '@/lib/data/projects/personal/electron-opensource-apps';
import { personalGames } from '@/lib/data/projects/personal/games';
import { goCLIs } from '@/lib/data/projects/personal/go-cli';
import { jsPackages } from '@/lib/data/projects/personal/js-packages';
import { personalApps } from '@/lib/data/projects/personal/mobile-apps';
import { softSkills, technicalSkills } from '@/lib/data/skills';
import { socialLinks } from '@/lib/data/social_links';
import { testimonials } from '@/lib/data/testimonials';
import { clientEnv } from '@/lib/env/client';
import type { HasVisibility } from '@/lib/types';
import { getVisibleItems, sortByPriority } from './data';

/** Turns '/images/…' into a full address, so the JSON is useful away from this site. */
function withFullUrls<T>(value: T): T {
  if (typeof value === 'string') {
    return (value.startsWith('/images/') ? clientEnv.NEXT_PUBLIC_APP_URL + value : value) as T;
  }
  if (Array.isArray(value)) return value.map(withFullUrls) as T;
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value).map(([key, inner]) => [key, withFullUrls(inner)])
    ) as T;
  }
  return value;
}

/** Visible items, without the two fields that only matter to this site. */
const list = <T extends HasVisibility>(items: T[]) =>
  getVisibleItems(items).map((item) => {
    const copy: Partial<T> = { ...item };
    delete copy.show;
    delete copy.priority;
    return copy as Omit<T, keyof HasVisibility>;
  });

const socials = list(socialLinks);
const skills = { technical: list(technicalSkills), soft: list(softSkills) };

/** Each entry is served as a static file: `projects` is /projects.json. */
export const publicData = withFullUrls({
  profile: {
    profile: { ...profile, social_links: socials },
    skills,
    experience: list(careerItems),
    education: list(academicRecords),
    projects: list(projects),
    books: list(books),
    hobbies: list(hobbies),
    testimonials: list(testimonials),
    faq: faqs,
  },
  projects: list(projects),
  apps: list(personalApps),
  games: list(personalGames),
  'open-source': [
    ...list(goCLIs),
    ...list(electronOpensourceApps),
    ...list(sortByPriority([...dartPackages, ...flutterPackages])),
    ...list(jsPackages),
  ],
  clients: list(clientPortfolios),
  books: list(books),
  articles: list(articles),
  skills,
  experience: list(careerItems),
  education: list(academicRecords),
  testimonials: list(testimonials),
  socials,
});
