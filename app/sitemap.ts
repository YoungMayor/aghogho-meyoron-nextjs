import type { MetadataRoute } from 'next';
import { books } from '@/lib/data/books';
import { clientEnv } from '@/lib/env/client';
import { getVisibleItems } from '@/lib/utils/data';

export default function sitemap(): MetadataRoute.Sitemap {
  const site = clientEnv.NEXT_PUBLIC_APP_URL;
  return [
    { url: site, priority: 1 },
    ...getVisibleItems(books).map(({ slug }) => ({ url: `${site}/books/${slug}`, priority: 0.7 })),
  ];
}
