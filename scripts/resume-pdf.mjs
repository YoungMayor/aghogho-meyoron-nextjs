// Prints the home page to the résumé PDF. Start the site first, then: pnpm resume [address]
import { execFileSync } from 'node:child_process';
import { resolve } from 'node:path';

const site = process.argv[2] ?? 'http://localhost:3000';
const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const file = resolve('public/Aghogho-Meyoron-Resume.pdf');

execFileSync(chrome, [
  '--headless=new',
  '--no-pdf-header-footer',
  `--print-to-pdf=${file}`,
  `${site}/?season=default`,
]);
console.log(`Saved ${file}`);
