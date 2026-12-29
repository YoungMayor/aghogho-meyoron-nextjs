import { z } from 'zod';

/** The site's own address, for the sitemap, link previews and the JSON files. Netlify sets `URL`. */
export const clientEnv = z
  .object({ NEXT_PUBLIC_APP_URL: z.url().transform((url) => url.replace(/\/$/, '')) })
  .parse({
    NEXT_PUBLIC_APP_URL:
      process.env.NEXT_PUBLIC_APP_URL || process.env.URL || 'http://localhost:3000',
  });
