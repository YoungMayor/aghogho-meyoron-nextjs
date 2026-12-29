import { HOLIDAYS, type Holiday, seasonOn } from '@mlabshq/brand-schema';

/** Every holiday in the coming years as [first day, last day, holiday], in days since 1970. */
function calendar(years: number) {
  const DAY = 86_400_000;
  const start = Math.floor(Date.UTC(new Date().getUTCFullYear(), 0, 1) / DAY);
  const spans: [number, number, number][] = [];
  for (let day = start; day < start + years * 366; day++) {
    const season = seasonOn(new Date(day * DAY));
    if (season === 'default') continue;
    const id = HOLIDAYS.indexOf(season as Holiday);
    const last = spans.at(-1);
    if (last && last[2] === id && last[1] === day - 1) last[1] = day;
    else spans.push([day, day, id]);
  }
  return spans;
}

/**
 * Runs in <head>, before anything is painted: puts today's holiday on
 * <html data-season>. The site is static, so the date has to be read in the
 * browser. The dates come from @mlabshq/brand-schema, shared with my other
 * sites. `?season=christmas` previews one; `?season=default` shows none.
 */
export const seasonScript = `(function(){var H=${JSON.stringify(HOLIDAYS)},C=${JSON.stringify(calendar(8))},q=new URLSearchParams(location.search).get("season"),s=q==="default"||H.indexOf(q)>=0?q:"default",d=Math.floor(Date.now()/864e5);if(!q)C.forEach(function(c){if(d>=c[0]&&d<=c[1])s=H[c[2]]});document.documentElement.dataset.season=s})()`;

export type { Holiday };

/** What drifts over the page on each holiday. */
export const EFFECTS: Record<
  Holiday,
  {
    glyphs: string[];
    colours: string[];
    count: number;
    rise?: boolean;
    mono?: boolean;
    greeting: string;
  }
> = {
  newyear: {
    glyphs: ['✦', '■', '●', '★', '▬'],
    colours: ['#FFD43B', '#FF6B9D', '#5EE7FF', '#FFFFFF', '#B197FC'],
    count: 36,
    greeting: 'Happy new year',
  },
  valentine: {
    glyphs: ['♥', '♥', '❤'],
    colours: ['#FF4D6D', '#FF8FA3', '#C9184A'],
    count: 22,
    rise: true,
    greeting: 'Happy Valentine’s Day',
  },
  womensday: {
    glyphs: ['❀', '✿', '•'],
    colours: ['#C77DFF', '#9D4EDD', '#76C893', '#FFFFFF'],
    count: 22,
    greeting: 'Happy International Women’s Day',
  },
  easter: {
    glyphs: ['✿', '❀', '✿'],
    colours: ['#FFB3C6', '#B8E0D2', '#FFE5A3', '#CDB4DB'],
    count: 22,
    greeting: 'Happy Easter',
  },
  workers: {
    glyphs: ['⚙', '•', '⚙'],
    colours: ['#5B8DEF', '#FFB020', '#C9D3E6'],
    count: 18,
    greeting: 'Happy Workers’ Day',
  },
  children: {
    glyphs: ['🎈', '●', '★', '🎈'],
    colours: ['#FF4757', '#FFD43B', '#339AF0', '#51CF66'],
    count: 20,
    rise: true,
    greeting: 'Happy Children’s Day',
  },
  programmers: {
    glyphs: ['0', '1', '{', '}', '</>', ';', '1', '0'],
    colours: ['#16DB65', '#2DD4BF', '#A78BFA'],
    count: 30,
    mono: true,
    greeting: 'Happy Programmers’ Day',
  },
  independence: {
    glyphs: ['■', '●', '▬', '■'],
    colours: ['#008751', '#FFFFFF', '#00A86B', '#FFFFFF'],
    count: 30,
    greeting: 'Happy Independence Day, Nigeria',
  },
  mentalhealth: {
    glyphs: ['🍃', '•', '❀'],
    colours: ['#95D5B2', '#52B788', '#D8F3DC'],
    count: 14,
    greeting: 'World Mental Health Day: check in on someone',
  },
  halloween: {
    glyphs: ['🍂', '🦇', '🍁'],
    colours: ['#FF8C1A', '#6A4C93', '#D96C06'],
    count: 16,
    greeting: 'Happy Halloween',
  },
  christmas: {
    glyphs: ['❄', '•', '❅', '•'],
    colours: ['#8FB8E8', '#BBD4F2', '#FFFFFF'],
    count: 34,
    greeting: 'Merry Christmas and a happy new year',
  },
};
