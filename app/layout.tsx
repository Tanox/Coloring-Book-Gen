// File: /app/layout.tsx v1.7.7
import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Fredoka } from 'next/font/google';
import ClientProviders from './components/ClientProviders';
import { cn } from '@/app/lib/utils';
import { SITE_URL, SITE_NAME, SITE_TITLE, SITE_DESCRIPTION } from './lib/site';
import GoogleAnalytics from '@/components/google-analytics';

const fredoka = Fredoka({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'coloring book',
    'AI coloring book generator',
    'printable coloring pages',
    'kids activities',
    'ColorMyWorld',
  ],
  authors: [{ name: 'Sut', url: 'https://github.com/sutchan' }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: SITE_TITLE,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#ffffff',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn(fredoka.variable, 'font-sans')} suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <GoogleAnalytics />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  );
}
