import { logo, paint } from '@/lib/data/logo';

/** The mark and the name side by side, in the text colour. Give it a label where it stands alone. */
export function Logo() {
  return (
    <svg
      viewBox={`0 0 ${78 + logo.wordWidth} 64`}
      preserveAspectRatio="xMinYMid"
      aria-hidden="true"
      dangerouslySetInnerHTML={{
        __html: paint(
          `${logo.mark}<g transform="translate(78 0)">${logo.word}</g>`,
          'currentColor',
          'var(--logo-accent)'
        ),
      }}
    />
  );
}
