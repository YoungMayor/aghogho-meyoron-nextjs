import { Project } from '@/lib/types';
import { segments, stackRoles } from '../constants';
import { techIcons } from '../../icons';

export const goCLIs: Project[] = [
  {
    slug: 'dbman',
    name: 'dbman',
    tagline: 'See the SQL before it runs, then undo it if you change your mind',
    snippet: {
      lang: 'bash',
      code: `dbman sqlite app.db
dbman app`,
    },
    description:
      'A local database manager for SQLite, PostgreSQL, MySQL and MariaDB. Every edit is shown as SQL before it runs, and many can be undone after.',
    features: [
      'Rows, table editor, SQL editor and diagram in the browser',
      'Review the exact SQL before it runs',
      'Production databases stay locked until you type their name',
      'Seed realistic data and generate TypeScript, Dart or Go types',
    ],
    icons: [
      techIcons.Go,
      techIcons.Bash,
      techIcons.PostgreSQL,
      techIcons.MySQL,
      techIcons.SQLite,
      techIcons.GitHubActions,
    ],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/dbman-go',
    images: ['/images/tools/dbman.webp'],
    show: true,
    priority: 1,
  },
  {
    slug: 'tinkpad',
    name: 'tinkpad',
    tagline: 'A scratchpad that knows your Laravel, Django or Node.js project',
    snippet: {
      lang: 'bash',
      code: `tinkpad
tinkpad python`,
    },
    description:
      'A code scratchpad in the browser for JavaScript, PHP, Python, Dart and Go that can use the models, files and packages of the project it was started in.',
    features: [
      'Laravel and Django models ready to use',
      'Any installed version of each language',
      'Results as a tree or a table, with the queries they ran',
      'A regex playground',
    ],
    icons: [
      techIcons.Go,
      techIcons.Bash,
      techIcons.Laravel,
      techIcons.Django,
      techIcons.NODEJS,
      techIcons.GitHubActions,
    ],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/tinkpad-go',
    images: ['/images/tools/tinkpad.webp'],
    show: true,
    priority: 2,
  },
  {
    slug: 'mockpit',
    name: 'mockpit',
    tagline: 'A mock API your whole team runs from one file',
    snippet: {
      lang: 'bash',
      code: `mockpit init
mockpit run`,
    },
    description:
      'A local mock API server run from one JSON or YAML file, with a dashboard to edit routes and watch requests arrive.',
    features: [
      'Routes from one JSON or YAML file',
      'Dashboard with a route editor',
      'Request history',
    ],
    icons: [techIcons.Go, techIcons.Bash, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/mockpit-go',
    images: ['/images/tools/mockpit.webp'],
    show: true,
    priority: 3,
  },
  {
    slug: 'shipcase',
    name: 'shipcase',
    tagline: 'Turns a web app into one program or a native app',
    snippet: {
      lang: 'bash',
      code: `shipcase init
shipcase build`,
    },
    description:
      'Packs a web app made with Next.js, Nuxt or Vite into a single program, or a native app, for macOS, Windows and Linux.',
    features: [
      'Server rendering and API routes keep working',
      'Builds for three systems from one computer',
      'Warns if .env values end up in the build',
    ],
    icons: [
      techIcons.Go,
      techIcons.Bash,
      techIcons.NextJS,
      techIcons.NuxtJS,
      techIcons.Vite,
      techIcons.GitHubActions,
    ],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/shipcase-go',
    images: ['/images/tools/shipcase.webp'],
    show: true,
    priority: 4,
  },
  {
    slug: 'deployer',
    name: 'deployer',
    tagline: 'Netlify, Vercel and Cloudflare deploys with one command',
    snippet: {
      lang: 'bash',
      code: `deployer init    # link a site
deployer deploy  # build and deploy`,
    },
    description:
      'Sets up and runs deploys to Netlify, Vercel and Cloudflare with one command, from your computer or CI.',
    features: ['Creates or links the site for you', 'Production on main, previews elsewhere'],
    icons: [
      techIcons.Go,
      techIcons.Bash,
      techIcons.Netlify,
      techIcons.Vercel,
      techIcons.Cloudflare,
      techIcons.GitHubActions,
    ],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/deployer-go',
    images: [],
    show: true,
    priority: 5,
  },
  {
    slug: 'secureflow',
    name: 'secureflow',
    tagline: 'Encrypts the sensitive files in a repo, decrypts them in CI',
    snippet: {
      lang: 'bash',
      code: `secureflow init
secureflow encrypt`,
    },
    description:
      'A command-line tool that encrypts sensitive files in a repo, such as Flutter private assets, and decrypts them in CI/CD pipelines.',
    features: [
      'AES-256-CBC encryption with PBKDF2',
      'Non-interactive mode for CI/CD',
      'YAML configuration',
      'Encryption reports',
    ],
    icons: [techIcons.Go, techIcons.Bash, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/secureflow-go',
    images: [],
    show: true,
    priority: 6,
  },
  {
    slug: 'cloak',
    name: 'cloak',
    tagline: 'Keeps secrets out of .env files',
    snippet: {
      lang: 'bash',
      code: `cloak init
cloak import .env`,
    },
    description:
      'An encrypted vault for secrets. Cloak injects them when the app runs, so they never sit in a .env file.',
    features: [
      'Encrypted vault on your machine',
      'Import an existing .env file',
      'Secrets injected at run time',
    ],
    icons: [techIcons.Go, techIcons.Bash, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/cloak-go',
    images: [],
    show: true,
    priority: 7,
  },
  {
    slug: 'envdoc',
    name: 'envdoc',
    tagline: 'Documents, audits and syncs .env files',
    snippet: {
      lang: 'bash',
      code: `envdoc create-example .env
envdoc audit .env`,
    },
    description:
      'A command-line tool that documents, audits, syncs, converts and validates .env files.',
    features: [
      'Example files and schemas from .env',
      'Finds duplicate and missing variables',
      'Converts between .env, JSON and YAML',
      'Validates against JSON schemas',
    ],
    icons: [techIcons.Go, techIcons.Bash, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/envdoc-go',
    images: [],
    show: true,
    priority: 8,
  },
  {
    slug: 'flagwise',
    name: 'flagwise',
    tagline: 'Builds the exact command, so you can stop searching for flags',
    snippet: {
      lang: 'bash',
      code: `flagwise
flagwise ssh-keygen`,
    },
    description:
      'An offline wizard that asks what you want to do and builds the exact command for your operating system.',
    features: ['Works offline', 'Recipes by category', 'Right for your operating system'],
    icons: [techIcons.Go, techIcons.Bash, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.cli],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/flagwise-go',
    images: [],
    show: true,
    priority: 9,
  },
];
