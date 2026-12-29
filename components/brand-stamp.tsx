import type { ReactNode } from 'react';

/**
 * The page's closer: below the footer, a huge outlined wordmark cropped by the page edge, with the
 * mark tilted above it.
 *
 * `background` must be the footer's background colour. The wordmark sits in front of the mark, so its
 * fill hides the part of the mark behind the letters and only the outline shows. The stroke is
 * painted first, so the fill also covers the seams where a variable font's shapes overlap.
 */
export function BrandStamp({
  wordmark,
  mark,
  background,
  outline = 'rgb(255 255 255 / 0.18)',
  wordmarkClassName = '',
}: {
  wordmark: string;
  mark: ReactNode;
  background: string;
  outline?: string;
  wordmarkClassName?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto h-[clamp(92px,17vw,250px)] max-w-[1500px] overflow-hidden"
    >
      <div className="absolute top-[clamp(6px,1vw,14px)] left-1/2 z-0 size-[clamp(110px,17vw,240px)] -translate-x-1/2 rotate-[-8deg] opacity-95 [&>*]:size-full">
        {mark}
      </div>
      <div
        className={`absolute inset-x-0 -bottom-[calc(clamp(92px,17vw,250px)*0.36)] z-10 text-center text-[clamp(84px,19vw,300px)] leading-none whitespace-nowrap ${wordmarkClassName}`}
        style={{ color: background, WebkitTextStroke: `3px ${outline}`, paintOrder: 'stroke fill' }}
      >
        {wordmark}
      </div>
    </div>
  );
}
