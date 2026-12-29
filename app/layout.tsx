import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Logo } from '@/components/logo';
import { SeasonEffects } from '@/components/season';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { profile } from '@/lib/data/profile';
import { clientEnv } from '@/lib/env/client';
import { seasonScript } from '@/lib/season';
import './globals.css';
import './seasons.css';

const hanken = localFont({
  src: './fonts/hanken-grotesk.woff2',
  weight: '400 800',
  variable: '--font-hanken',
  display: 'swap',
});

const title = `${profile.name}, software engineer`;

export const metadata: Metadata = {
  metadataBase: new URL(clientEnv.NEXT_PUBLIC_APP_URL),
  title: { default: title, template: `%s | ${profile.name}` },
  description: profile.notes.tagline,
  keywords: [
    'Aghogho Meyoron',
    'Meyoron Aghogho',
    'Young Mayor',
    'YoungMayor',
    'YoungMayorDev',
    'Software Engineer',
    'Laravel',
    'Next.js',
    'React Native',
    'Flutter',
    'Go',
  ],
  authors: [{ name: profile.name, url: clientEnv.NEXT_PUBLIC_APP_URL }],
  creator: profile.name,
  alternates: { canonical: '/', types: { 'text/markdown': '/about.md' } },
  icons: '/icon.svg',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: profile.name,
    title,
    description: profile.notes.tagline,
  },
  twitter: { card: 'summary_large_image', creator: '@youngmayor_dev' },
  robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large' } },
};

export const viewport: Viewport = { themeColor: '#0e5a42' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={hanken.variable}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* Sets <html data-season> before the first paint. */}
        <script dangerouslySetInnerHTML={{ __html: seasonScript }} />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <SiteHeader name={profile.name} logo={<Logo />} />
        {children}
        <SiteFooter />
        <SeasonEffects />
      </body>
    </html>
  );
}
