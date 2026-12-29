import WebIcon from '@mayrlabs/web-icon/next';
import type { Icon as IconData } from '@/lib/types';

/** A devicon, simpleicons or local logo from lib/data/icons.ts. Always sits next to its label. */
export function Icon({ icon, size = 24 }: { icon: IconData; size?: number }) {
  return (
    <span aria-hidden="true" className={`icon${icon.mono ? ' mono' : ''}`}>
      <WebIcon icon={`${icon.type}:${icon.value}`} name={icon.label} size={size} unoptimized />
    </span>
  );
}

/** The technologies behind a project or a job, as a row of small logos. */
export function IconRow({ icons, size = 24 }: { icons: readonly IconData[]; size?: number }) {
  return (
    <ul className="icons">
      {icons.map((icon) => (
        <li key={icon.label} title={icon.label}>
          <Icon icon={icon} size={size} />
          <span className="sr-only">{icon.label}</span>
        </li>
      ))}
    </ul>
  );
}
