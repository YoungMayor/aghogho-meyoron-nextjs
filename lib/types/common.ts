export interface Icon {
  /** devicon, simpleicons.org, or a file in /public */
  type: 'dev' | 'simple' | 'local';
  value: string;
  label: string;
  slug?: string;
  /** A black or very dark logo, lightened in dark mode */
  mono?: boolean;
}

export interface HasVisibility {
  show: boolean;
  priority: number;
}

export interface Person {
  name: string;
  titles: readonly string[];
  avatar_url: string | null;
  biography: string;
  profile_link: string | null;
}
