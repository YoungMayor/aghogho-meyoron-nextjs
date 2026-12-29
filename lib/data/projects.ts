import { Project } from '@/lib/types';
import { schoolvilleProjects } from './projects/clients/schoolville';
import { companyProjects } from './projects/clients/company';
import { clientPortfolios } from './projects/clients/portfolios';
import { personalApps } from './projects/personal/mobile-apps';
import { personalGames } from './projects/personal/games';
import { personalStartups } from './projects/personal/startups';
import { personalWebApps } from './projects/personal/web-apps';
import { electronOpensourceApps } from './projects/personal/electron-opensource-apps';
import { dartPackages, flutterPackages } from './projects/personal/dart-and-flutter-packages';
import { jsPackages } from './projects/personal/js-packages';
import { goCLIs } from './projects/personal/go-cli';

export const projects: Project[] = [
  ...schoolvilleProjects,
  ...companyProjects,
  ...personalApps,
  ...personalGames,
  ...goCLIs,
  ...electronOpensourceApps,
  ...dartPackages,
  ...flutterPackages,
  ...jsPackages,
  ...clientPortfolios,
  ...personalWebApps,
  ...personalStartups,
  // ...legacyProjects, // I have more than enough projects now
];

export const featuredProjects: Project[] = projects.filter(
  (project) => project.is_featured === true
);
