import { Skill } from '@/lib/types';
import { techIcons } from './icons';

/** Only what I use. The full set of logos is in ./icons. */
export const skills: Skill[] = [
  {
    name: 'Backend',
    description: null,
    type: 'tech',
    icons: [
      techIcons.PHP,
      techIcons.Laravel,
      techIcons.Livewire,
      techIcons.Inertia,
      techIcons.Go,
      techIcons.NODEJS,
      techIcons.ExpressJS,
      techIcons.Python,
      techIcons.Django,
    ],
    show: true,
    priority: 1,
  },
  {
    name: 'Web',
    description: null,
    type: 'tech',
    icons: [
      techIcons.TypeScript,
      techIcons.JavaScript,
      techIcons.React,
      techIcons.NextJS,
      techIcons.VueJS,
      techIcons.NuxtJS,
      techIcons.TailwindCSS,
      techIcons.HTML5,
      techIcons.CSS3,
    ],
    show: true,
    priority: 2,
  },
  {
    name: 'Mobile and desktop',
    description: null,
    type: 'tech',
    icons: [
      techIcons.ReactNative,
      techIcons.Expo,
      techIcons.Flutter,
      techIcons.Dart,
      techIcons.ElectronJS,
    ],
    show: true,
    priority: 3,
  },
  {
    name: 'Data',
    description: null,
    type: 'tech',
    icons: [
      techIcons.MySQL,
      techIcons.PostgreSQL,
      techIcons.SQLite,
      techIcons.Redis,
      techIcons.MongoDB,
      techIcons.Drizzle,
      techIcons.Supabase,
      techIcons.Firebase,
    ],
    show: true,
    priority: 4,
  },
  {
    name: 'Shipping',
    description: null,
    type: 'tech',
    icons: [
      techIcons.Docker,
      techIcons.GitHubActions,
      techIcons.Cloudflare,
      techIcons.Vercel,
      techIcons.Netlify,
      techIcons.AWS,
      techIcons.Nginx,
      techIcons.Linux,
      techIcons.Sentry,
    ],
    show: true,
    priority: 5,
  },
  {
    name: 'Quality',
    description: null,
    type: 'tech',
    icons: [techIcons.Pest, techIcons.PHPStan, techIcons.Vitest, techIcons.Biome, techIcons.Git],
    show: true,
    priority: 6,
  },
  {
    name: 'Payments and AI',
    description: null,
    type: 'tech',
    icons: [techIcons.Paystack, techIcons.GoogleGemini],
    show: true,
    priority: 7,
  },

  {
    name: 'Technical Strategy',
    description:
      'I map technical debt and plan migrations that let a product keep growing while it is being repaired.',
    type: 'soft',
    icons: [],
    show: true,
    priority: 0,
  },
  {
    name: 'Open Source',
    description:
      'I write Dart, Go and JavaScript tools for my own work and give them away in case they help with yours.',
    type: 'soft',
    icons: [],
    show: true,
    priority: 0,
  },
  {
    name: 'Mentoring',
    description: 'I mentor developers with code reviews, career advice and regular check-ins.',
    type: 'soft',
    icons: [],
    show: true,
    priority: 0,
  },
];

export const technicalSkills = skills.filter((s) => s.type === 'tech' && s.show);

export const softSkills = skills.filter((s) => s.type === 'soft' && s.show);
