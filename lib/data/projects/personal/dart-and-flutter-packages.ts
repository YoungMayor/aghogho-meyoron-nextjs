import { Project } from '@/lib/types';
import { cloudinaryImage } from '@/lib/utils/helpers';
import { techIcons } from '../../icons';
import { segments, stackRoles } from '../constants';

export const dartPackages: Project[] = [
  {
    slug: 'mayr_dart_extensions',
    name: 'mayr_dart_extensions',
    tagline: 'Everyday Dart, shorter and easier to read',
    snippet: {
      lang: 'dart',
      code: `'hello world'.camelCase;
// helloWorld

'08012345678'.mask();
// 08*******78`,
    },
    description:
      'A comprehensive set of handy Dart extensions to make your code cleaner, shorter, and more expressive. It provides utility methods for Strings, Numbers, Dates, Collections, and more.',
    features: [
      'String extensions (capitalization, truncation, etc.).',
      'Number extensions for formatting and calculations.',
      'DateTime and Duration utility methods.',
      'Collection extensions (List, Map, Set) for easier manipulation.',
      'Type conversion and validation helpers.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_dart_extensions',
    repo_link: 'https://github.com/MayR-Labs/mayr_dart_extensions',
    images: [cloudinaryImage.dartCodeshot('mayr_dart_extensions')],
    show: true,
    priority: 8,
  },
  {
    slug: 'mayr_fake_api',
    name: 'mayr_fake_api',
    tagline: 'Build the app before the API exists',
    snippet: {
      lang: 'dart',
      code: `await MayrFakeApi.init(
  basePath: 'assets/api',
  attachTo: dio,
);

// Now answered by a local JSON file
await dio.get('$api/user/profile');`,
    },
    description:
      'A pure Dart package that intercepts API calls and returns fake JSON responses from local files during development. It streamlines development by simulating backend responses without needing a live server.',
    features: [
      'Intercepts network requests and serves data from local JSON files.',
      'Works with both pure Dart and Flutter applications.',
      'Supports folder-structured routing (e.g., /api/user/profile.json).',
      'Supports multiple HTTP methods (GET, POST, PUT, DELETE).',
      'Built-in 404 simulation and error handling.',
      'Dynamic data support with Faker-powered placeholders.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_fake_api',
    repo_link: 'https://github.com/MayR-Labs/mayr_dart_fake_api',
    images: [],
    show: true,
    priority: 4,
  },
  {
    slug: 'mayr_stateman',
    name: 'mayr_stateman',
    tagline: 'Loading, success and error states without the mess',
    snippet: {
      lang: 'dart',
      code: `state.setStatusLoading();
state.setSuccessWithPayload(user);

if (state.isSuccessWithPayload) {
  print(state.payload);
}`,
    },
    description:
      'A lightweight and intuitive state utility for Dart. Easily manage and track states, statuses, messages, and payloads with simple, chainable methods.',
    features: [
      'Simple & Lightweight: Pure Dart state management with zero dependencies.',
      'Comprehensive Status Management: Handle idle, loading, success, error, etc.',
      'Fluent API: Chain multiple state updates elegantly.',
      'Type-Safe Payloads and Message Support.',
      'Visual Feedback: Emoji representations for each status.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_stateman',
    repo_link: 'https://github.com/YoungMayor/mayr_dart_stateman',
    images: [
      cloudinaryImage.dartCodeshot('mayr_stateman'),
      cloudinaryImage.dartCodeshot('mayr_stateman_getters'),
      cloudinaryImage.dartCodeshot('mayr_stateman_setters'),
    ],
    show: true,
    priority: 7,
  },
  {
    slug: 'mayr_i18n_generation',
    name: 'mayr_i18n_generation',
    tagline: 'Translation keys your editor can complete',
    snippet: {
      lang: 'dart',
      code: `// Before: a typo fails quietly
'app.welcome'.tr();

// After: the compiler checks it
I18nKeys.app.welcome.tr();`,
    },
    description:
      'Provides automatic type-safe translation key generation for projects using mayr_i18n. It scans JSON language files and generates structured Dart classes.',
    features: [
      'Scans JSON language files to generate Dart classes.',
      'Provides code completion for translation keys.',
      'Ensures type safety for localization.',
      'Supports nested JSON structures.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_i18n_generation',
    repo_link: 'https://github.com/YoungMayor/mayr_dart_i18n_generation',
    images: [cloudinaryImage.dartCodeshot('mayr_i18n_generation')],
    show: true,
    priority: 11,
  },
  {
    slug: 'mayr_i18n',
    name: 'mayr_i18n',
    tagline: 'Translations from plain JSON files',
    snippet: {
      lang: 'dart',
      code: `'app.welcome'.tr(
  args: {'name': 'Mayor'},
);
// Welcome, Mayor!
// In Gen Z: Yo Mayor, what’s good?`,
    },
    description:
      'A Dart-based, JSON-powered internationalization (i18n) library. It allows managing translations in plain JSON files and provides CLI tools for verification and syncing.',
    features: [
      'JSON-based translation management.',
      'CLI tools for key verification, syncing, and auditing.',
      'Dynamic string translation with variable interpolation.',
      'Helper extension `.tr()` for easy translation lookup.',
      'Supports nested keys and multiple languages.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.Bash, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_i18n',
    repo_link: 'https://github.com/YoungMayor/mayr_dart_i18n',
    images: [cloudinaryImage.dartCodeshot('mayr_i18n')],
    show: true,
    priority: 5,
  },
  {
    slug: 'mayr_validator',
    name: 'mayr_validator',
    tagline: 'Laravel-style validation for Dart and Flutter',
    snippet: {
      lang: 'dart',
      code: `final error = MayrValidator(email)
    .required()
    .email()
    .run();`,
    },
    description:
      'A powerful yet elegant validation library for Dart and Flutter, inspired by Laravel validator syntax and philosophy.',
    features: [
      'Fluent API for chaining validation rules.',
      'Reusable validator groups for complex patterns.',
      'Custom validator support.',
      'Global configuration for defaults and messages.',
      'Integrates seamlessly with Flutter TextFormField.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_validator',
    repo_link: 'https://github.com/MayR-Labs/dart_validator',
    images: [],
    show: true,
    priority: 1,
  },
  {
    slug: 'mayr_events',
    name: 'mayr_events',
    tagline: 'Events and listeners, the way Laravel does them',
    snippet: {
      lang: 'dart',
      code: `MayrEvents.on<OrderPlacedEvent>(
  ProcessOrderListener(),
);

MayrEvents.onError('log', logError);`,
    },
    description:
      "An event and listener system for Dart and Flutter, inspired by Laravel's events. Define an event, attach listeners, and let hooks, queues and retries handle the rest.",
    features: [
      'Functional API: no class extension needed for listeners',
      'Hooks: beforeHandle, shouldHandle and onError',
      'Queued listeners with retry and timeout',
      'Once-only listeners',
      'Async listeners with isolate support',
    ],
    icons: [techIcons.Dart, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_events',
    repo_link: 'https://github.com/MayR-Labs/dart_events',
    images: [],
    show: true,
    priority: 2,
  },
  {
    slug: 'mayr_result',
    name: 'mayr_result',
    tagline: 'Errors as values, not surprises',
    snippet: {
      lang: 'dart',
      code: `MayrResult<int, String> half(int n) {
  if (n.isOdd) return Err('It is odd');
  return Ok(n ~/ 2);
}`,
    },
    description:
      'A lightweight Result type for Dart that represents success or failure, so errors are handled as values instead of thrown exceptions.',
    features: [
      'Ok and Err outcomes',
      'when, onOk and onErr handlers',
      'Type-safe values and errors',
    ],
    icons: [techIcons.Dart, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_result',
    repo_link: 'https://github.com/YoungMayor/mayr_dart_result',
    images: [],
    show: true,
    priority: 6,
  },
];

export const flutterPackages: Project[] = [
  {
    slug: 'mayr_storage',
    name: 'mayr_storage',
    tagline: 'One API for simple, secure and fast storage',
    snippet: {
      lang: 'dart',
      code: `class Storage {
  static final token =
      'TOKEN'.secureStorage<String>();
}

await Storage.token.write('abc123');`,
    },
    description:
      'Simple and unified storage solution for Flutter apps. Easily manage SharedPreferences, EncryptedSharedPreferences, and GetStorage with a clean, consistent API.',
    features: [
      'Unified API for SharedPreferences, EncryptedSharedPreferences, and GetStorage.',
      'Type-safe key definition.',
      'Simple methods: read(), write(), delete().',
      'Supports multiple data types (String, int, bool, List, etc.).',
      'Zero boilerplate setup.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.Flutter, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_storage',
    repo_link: 'https://github.com/MayR-Labs/flutter_storage',
    images: [cloudinaryImage.dartCodeshot('mayr_storage')],
    show: true,
    priority: 3,
  },
  {
    slug: 'mayr_md_cms',
    name: 'mayr_md_cms',
    tagline: 'Update app pages by editing Markdown',
    snippet: {
      lang: 'dart',
      code: `MayrMdCms.network(
  'https://example.com/content.md',
)`,
    },
    description:
      'A flexible Flutter widget that fetches and renders Markdown content from local assets, network URLs, or custom sources with built-in loading and error handling.',
    features: [
      'Fetch and render Markdown from assets, URLs, or custom sources.',
      'Automatic handling of links (browser, clipboard, custom actions).',
      'Support for internal link actions.',
      'Fully customizable loading and error widgets.',
      'Customizable Markdown stylesheet.',
    ],
    icons: [
      techIcons.Dart,
      techIcons.JSON,
      techIcons.Flutter,
      techIcons.Markdown,
      techIcons.GitHubActions,
    ],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_md_cms',
    repo_link: 'https://github.com/MayR-Labs/mayr_flutter_md_cms',
    images: [cloudinaryImage.dartCodeshot('mayr_md_cms')],
    show: true,
    priority: 10,
  },
  {
    slug: 'mayr_flutter_extensions',
    name: 'mayr_flutter_extensions',
    tagline: 'Less boilerplate in every build method',
    snippet: {
      lang: 'dart',
      code: `context.isPhone;

context.showSnackBar(
  'Hello World!',
);`,
    },
    description:
      'A comprehensive set of handy Flutter-specific extensions to make your Flutter code cleaner, shorter, and more expressive. Designed to work alongside mayr_dart_extensions.',
    features: [
      'BuildContext extensions for simplified access to theme, media query, etc.',
      'Widget extensions for padding, alignment, and more.',
      'Image extensions.',
      'Reduces boilerplate code in UI development.',
    ],
    icons: [techIcons.Dart, techIcons.JSON, techIcons.Flutter, techIcons.GitHubActions],
    segment: [segments.devtools, segments.opensource, segments.package],
    stack_role: [stackRoles.creator, stackRoles.maintainer],
    demo_link: 'https://pub.dev/packages/mayr_flutter_extensions',
    repo_link: 'https://github.com/MayR-Labs/mayr_flutter_extensions',
    images: [cloudinaryImage.dartCodeshot('mayr_flutter_extensions')],
    show: true,
    priority: 9,
  },
];
