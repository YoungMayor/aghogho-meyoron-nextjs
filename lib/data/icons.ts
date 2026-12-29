import { Icon } from '../types';

const devicon = (
  value: string,
  label: string,
  variant: string = 'original',
  mono?: boolean
): Icon => ({
  type: 'dev',
  value: `${value}:${variant}`,
  label,
  slug: value,
  ...(mono && { mono }),
});

const simpleicon = (value: string, label: string, mono?: boolean): Icon => ({
  type: 'simple',
  value,
  label,
  slug: value,
  ...(mono && { mono }),
});

/** For logos that neither devicon nor simpleicons has */
const localicon = (value: string, label: string): Icon => ({
  type: 'local',
  value: `/images/logos/${value}`,
  label,
  slug: value.replace(/\.\w+$/, ''),
});

export const languagesIcons = {
  HTML5: devicon('html5', 'HTML5'),
  CSS3: devicon('css3', 'CSS3'),
  SASS: devicon('sass', 'SASS'),
  JavaScript: devicon('javascript', 'JavaScript'),
  TypeScript: devicon('typescript', 'TypeScript'),
  JSON: devicon('json', 'JSON'),
  PHP: devicon('php', 'PHP'),
  Python: devicon('python', 'Python'),
  Dart: devicon('dart', 'Dart'),
  CPP: devicon('cplusplus', 'C++'),
  CSharp: devicon('csharp', 'C#'),
  Go: devicon('go', 'Go'),
  Java: devicon('java', 'Java'),
  Kotlin: devicon('kotlin', 'Kotlin'),
  Swift: devicon('swift', 'Swift'),
  Solidity: devicon('solidity', 'Solidity'),
  Less: devicon('less', 'LESS', 'plain-wordmark'),
  C: devicon('c', 'C'),
  Ruby: devicon('ruby', 'Ruby'),
  Rust: devicon('rust', 'Rust'),
  SQL: devicon('mysql', 'MySQL', 'original', true),
  // Lua: devicon('lua', 'Lua'),
};

export const frameworksIcons = {
  VueJS: devicon('vuejs', 'Vue.js'),
  NuxtJS: devicon('nuxtjs', 'Nuxt.js'),
  React: devicon('react', 'React'),
  NextJS: devicon('nextjs', 'Next.js', 'original', true),
  Laravel: devicon('laravel', 'Laravel'),
  NODEJS: devicon('nodejs', 'Node.js'),
  ExpressJS: devicon('express', 'Express.js', 'original', true),
  Django: devicon('django', 'Django', 'plain', true),
  Flutter: devicon('flutter', 'Flutter'),
  ReactNative: devicon('react', 'React Native'),
  Expo: devicon('expo', 'Expo', 'original', true),
  Livewire: devicon('livewire', 'Livewire'),
  Inertia: devicon('inertiajs', 'Inertia'),
  DOTNET: devicon('dot-net', '.NET'),
  Symfony: devicon('symfony', 'Symfony'),
  CakePHP: devicon('cakephp', 'CakePHP'),
  Yii: devicon('yii', 'Yii'),
  WordPress: devicon('wordpress', 'WordPress'),
  ElectronJS: devicon('electron', 'Electron'),
  Tauri: devicon('tauri', 'Tauri'),
  Angular: devicon('angularjs', 'Angular'),
  Svelte: devicon('svelte', 'Svelte'),
  Spring: devicon('spring', 'Spring'),
  Rails: devicon('rails', 'Rails', 'plain-wordmark'),
  FastAPI: devicon('fastapi', 'FastAPI'),
  Flask: devicon('flask', 'Flask'),
} as const;

export const librariesIcons = {
  Bootstrap: devicon('bootstrap', 'Bootstrap'),
  TailwindCSS: devicon('tailwindcss', 'Tailwind CSS'),
  Vuetify: devicon('vuetify', 'Vuetify'),
  jQuery: devicon('jquery', 'jQuery'),
  GenKit: devicon('googlecloud', 'GenKit'),
  ChartJS: devicon('chartjs', 'ChartJS'),
  MaterialUI: devicon('materialui', 'Material UI'),
  Bulma: devicon('bulma', 'Bulma', 'plain'),
  GraphQL: devicon('graphql', 'GraphQL', 'plain'),
  Apollo: devicon('apollographql', 'Apollo'),
  Redux: devicon('redux', 'Redux'),
  Pandas: devicon('pandas', 'Pandas'),
  NumPy: devicon('numpy', 'NumPy'),
  ScikitLearn: devicon('scikitlearn', 'Scikit Learn'),
  TensorFlow: devicon('tensorflow', 'TensorFlow'),
  PyTorch: devicon('pytorch', 'PyTorch'),
} as const;

export const databasesIcons = {
  MySQL: devicon('mysql', 'MySQL', 'original', true),
  SQLite: devicon('sqlite', 'SQLite'),
  PostgreSQL: devicon('postgresql', 'PostgreSQL'),
  MongoDB: devicon('mongodb', 'MongoDB'),
  Redis: devicon('redis', 'Redis'),
  Firebase: devicon('firebase', 'Firebase'),
  Supabase: devicon('supabase', 'Supabase'),
  Prisma: devicon('prisma', 'Prisma'),
  Drizzle: simpleicon('drizzle', 'Drizzle'),
  MariaDB: devicon('mariadb', 'MariaDB'),
  Oracle: devicon('oracle', 'Oracle'),
  MSSQL: devicon('microsoftsqlserver', 'MSSQL'),
  DynamoDB: devicon('dynamodb', 'DynamoDB'),
  Elasticsearch: devicon('elasticsearch', 'Elasticsearch'),
  Cassandra: devicon('cassandra', 'Cassandra'),
  Realm: devicon('realm', 'Realm'),
} as const;

export const devopsIcons = {
  Docker: devicon('docker', 'Docker'),
  AWS: devicon('amazonwebservices', 'AWS', 'original', true),
  GoogleCloud: devicon('googlecloud', 'Google Cloud'),
  Heroku: devicon('heroku', 'Heroku'),
  Vercel: devicon('vercel', 'Vercel', 'original', true),
  Netlify: devicon('netlify', 'Netlify'),
  Render: simpleicon('render', 'Render'),
  DigitalOcean: devicon('digitalocean', 'DigitalOcean'),
  CloudfareWorkers: devicon('cloudflareworkers', 'Cloudflare Workers'),
  Cloudflare: devicon('cloudflare', 'Cloudflare'),
  Azure: devicon('azure', 'Azure'),
  Kubernetes: devicon('kubernetes', 'Kubernetes'),
  Terraform: devicon('terraform', 'Terraform'),
  Ansible: devicon('ansible', 'Ansible'),
  Jenkins: devicon('jenkins', 'Jenkins'),
  CircleCI: devicon('circleci', 'CircleCI', 'plain-wordmark'),
  TravisCI: devicon('travis', 'Travis CI'),
} as const;

export const toolsIcons = {
  Git: devicon('git', 'Git'),
  GitHub: devicon('github', 'GitHub', 'original', true),
  GitLab: devicon('gitlab', 'GitLab'),
  GitHubActions: devicon('githubactions', 'GitHub Actions'),
  npm: devicon('npm', 'NPM', 'original-wordmark'),
  Yarn: devicon('yarn', 'Yarn'),
  Composer: devicon('composer', 'Composer'),
  Bash: devicon('bash', 'Bash'),
  Linux: devicon('linux', 'Linux'),
  Apache: devicon('apache', 'Apache'),
  Nginx: devicon('nginx', 'Nginx'),
  Webpack: devicon('webpack', 'Webpack'),
  Sentry: devicon('sentry', 'Sentry', 'original', true),
  Vite: devicon('vite', 'Vite'),
  Figma: devicon('figma', 'Figma'),
  Canva: devicon('canva', 'Canva'),
  Vitest: devicon('vitest', 'Vitest'),
  Biome: devicon('biome', 'Biome'),
  Pest: localicon('pest.webp', 'Pest'),
  PHPStan: localicon('phpstan.webp', 'PHPStan'),
  Homebrew: devicon('homebrew', 'Homebrew'),
  Postman: devicon('postman', 'Postman'),
  Slack: devicon('slack', 'Slack'),
  Trello: devicon('trello', 'Trello'),
  Jira: devicon('jira', 'Jira'),
  VSCode: devicon('vscode', 'VSCode'),
  IntelliJ: devicon('intellij', 'IntelliJ'),
  AndroidStudio: devicon('androidstudio', 'Android Studio'),
  Xcode: devicon('xcode', 'Xcode'),
  PyCharm: devicon('pycharm', 'PyCharm'),
  WebStorm: devicon('webstorm', 'WebStorm'),
} as const;

export const otherIcons = {
  GoogleGemini: simpleicon('googlegemini', 'Google Gemini'),
  Markdown: devicon('markdown', 'Markdown', 'original', true),
  Paystack: localicon('paystack.webp', 'Paystack'),
  RestAPI: devicon('swagger', 'Rest API'),
  API: devicon('swagger', 'API'),
} as const;

export const techIcons = {
  ...languagesIcons,
  ...frameworksIcons,
  ...librariesIcons,
  ...databasesIcons,
  ...devopsIcons,
  ...toolsIcons,
  ...otherIcons,
} as const;

export const socialIcons = {
  Github: devicon('github', 'Github', 'original', true),
  Instagram: simpleicon('instagram', 'Instagram'),
  Linkedin: devicon('linkedin', 'Linkedin'),
  Linktree: simpleicon('linktree', 'Linktree'),
  Medium: simpleicon('medium', 'Medium', true),
  TikTok: simpleicon('tiktok', 'TikTok', true),
  Whatsapp: simpleicon('whatsapp', 'Whatsapp'),
  Telegram: simpleicon('telegram', 'Telegram'),
  Website: simpleicon('awwwards', 'Website'),
} as const;

export const allIcons = {
  ...techIcons,
  ...socialIcons,
} as const;
