import { Project } from '@/lib/types';
import { techIcons } from '../../icons';
import { segments, stackRoles } from '../constants';

export const electronOpensourceApps: Project[] = [
  {
    slug: 'dockyard',
    name: 'DockYard',
    tagline: 'A private desktop workspace for all your web apps',
    description:
      'A privacy-first desktop workspace for all your web apps. It serves as an open-source alternative to Rambox, offering session isolation, auto-hibernation, and full customization to streamline your workflow.',
    features: [
      'Session Isolation: Keep your accounts separate and secure.',
      'Auto-Hibernation: Save memory by suspending inactive apps.',
      'Full Customization: Tailor the workspace to your needs.',
      'Multiple Profiles: Manage different sets of apps easily.',
      'Tab Tiling & Layout Control: Organize your workspace efficiently.',
    ],
    icons: [
      techIcons.HTML5,
      techIcons.CSS3,
      techIcons.JavaScript,
      techIcons.TypeScript,
      techIcons.React,
      techIcons.TailwindCSS,
      techIcons.ElectronJS,
      techIcons.NODEJS,
      techIcons.JSON,
    ],
    segment: [segments.productivity, segments.opensource],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: null,
    repo_link: 'https://github.com/MayR-Labs/dockyard-electron',
    images: ['/images/tools/dockyard.webp'],
    show: true,
    priority: 0,
    is_featured: true,
  },
];
