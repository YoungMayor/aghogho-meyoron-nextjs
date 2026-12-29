import { codeToHtml } from 'shiki';
import type { Project } from '@/lib/types';

/** A few lines of real usage, coloured at build time. No highlighter reaches the browser. */
export async function CodeCard({ lang, code }: NonNullable<Project['snippet']>) {
  const html = await codeToHtml(code, { lang, theme: 'night-owl' });
  return <div className="code" dangerouslySetInnerHTML={{ __html: html }} />;
}
