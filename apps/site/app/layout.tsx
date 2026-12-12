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

export const metadata: Metadata = {
  title: { default: 'Tritium', template: '%s · Tritium' },
  description: 'Accessible React components built on React Aria, plain CSS and Bezel design tokens.',
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/favicon.ico' }],
    apple: '/apple-touch-icon.png',
  },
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
