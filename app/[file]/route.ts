import yaml from 'js-yaml';
import { logoTile } from '@/lib/data/logo';
import { aboutMarkdown } from '@/lib/utils/about-markdown';
import { publicData } from '@/lib/utils/public-data';
import { serializeToXML } from '@/lib/utils/serializers';

/** /about.md, /projects.json, /profile.json and the rest, written once at build time from lib/data. */
export const dynamic = 'force-static';
export const dynamicParams = false;

const headers = (type: string) => ({
  'Content-Type': `${type}; charset=utf-8`,
  'Access-Control-Allow-Origin': '*',
});

const files: Record<string, () => Response> = {
  'about.md': () => new Response(aboutMarkdown(), { headers: headers('text/markdown') }),
  'icon.svg': () =>
    new Response(logoTile('#0e5a42', '#fff', '#ffc24b'), { headers: headers('image/svg+xml') }),
  ...Object.fromEntries(
    Object.entries(publicData).map(([name, data]) => [
      `${name}.json`,
      () => new Response(JSON.stringify(data, null, 2), { headers: headers('application/json') }),
    ])
  ),
  'profile.xml': () =>
    new Response(serializeToXML(publicData.profile), { headers: headers('application/xml') }),
  'profile.yaml': () =>
    new Response(yaml.dump(publicData.profile, { noRefs: true }), {
      headers: headers('application/yaml'),
    }),
};

export const generateStaticParams = () => Object.keys(files).map((file) => ({ file }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  return files[file]?.() ?? new Response('Not found', { status: 404 });
}
