'use client';

import { type CSSProperties, useSyncExternalStore } from 'react';
import { EFFECTS, type Holiday } from '@/lib/season';

const subscribe = () => () => {};
/** Today's holiday, set on <html> before paint. Nothing on the server. */
function useSeason() {
  const season = useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.season ?? 'default',
    () => 'default'
  );
  return season === 'default' ? null : EFFECTS[season as Holiday];
}

// Fixed pseudo-random numbers, so every visit gets the same layout.
const rnd = (i: number, k: number) => {
  const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Snow at Christmas, hearts for Valentine’s, and so on. Never catches clicks. */
export function SeasonEffects() {
  const fx = useSeason();
  if (!fx) return null;
  return (
    <div
      aria-hidden="true"
      className={`season-fx${fx.rise ? ' rise' : ''}${fx.mono ? ' mono' : ''}`}
    >
      {Array.from({ length: fx.count }, (_, i) => {
        const opacity = 0.45 + rnd(i, 2) * 0.45;
        return (
          <span
            key={i}
            style={
              {
                left: `${(rnd(i, 3) * 100).toFixed(2)}%`,
                fontSize: `${(8 + rnd(i, 1) * 14).toFixed(1)}px`,
                color: fx.colours[i % fx.colours.length],
                opacity,
                '--o': opacity,
                '--sway': `${((rnd(i, 4) - 0.5) * 90).toFixed(0)}px`,
                animationDuration: `${(11 + rnd(i, 5) * 12).toFixed(1)}s`,
                animationDelay: `-${(rnd(i, 6) * 20).toFixed(1)}s`,
              } as CSSProperties
            }
          >
            {fx.glyphs[i % fx.glyphs.length]}
          </span>
        );
      })}
    </div>
  );
}

/** A short greeting on a holiday. The space is held by CSS, so nothing jumps. */
export function SeasonGreeting() {
  const fx = useSeason();
  return (
    <p className="season-greeting">{fx && <span className="season-pill">{fx.greeting}</span>}</p>
  );
}
