import '@bezel-labs/tritium/variables.css';
import './site.css';
import { FONTS } from '@bezel-labs/tritium';
import { fontsHref } from '@bezel-labs/loupe';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { contextScript } from '@/components/apply-context';
import { LivePreview } from '@/components/live-preview';
import { Providers } from '@/components/providers';
import { SiteShell } from '@/components/site-shell';

// Icons and the share image come from the Tritium logo pack (public/ and public/brand/).
export const metadata: Metadata = {
  metadataBase: new URL('https://tritium.bezel.new'),
  title: { default: 'Tritium', template: '%s · Tritium' },
  description: 'Accessible React components built on React Aria, plain CSS and Bezel design tokens.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
  openGraph: {
    siteName: 'Tritium',
    images: [{ url: '/brand/tritium-social-on-black-1200x630.png', width: 1200, height: 630, alt: 'Tritium' }],
  },
  twitter: { card: 'summary_large_image', images: ['/brand/tritium-social-on-black-1200x630.png'] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The <head> script below adds the saved context class before hydration.
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: contextScript() }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* The fonts the Bezel tokens name (packages/tritium/src/bezel/fonts.ts). */}
        <link rel="stylesheet" href={fontsHref(FONTS)} />
      </head>
      <body>
        <LivePreview />
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
