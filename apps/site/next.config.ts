import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Component pages render the Storybook stories, which ship as TypeScript source.
  // @bezel-labs/tritium itself comes from its built dist (already marked 'use client').
  transpilePackages: ['@tritium/storybook'],
  // Story sources are read from disk at build time for the Code tabs.
  outputFileTracingIncludes: {
    '/components/[slug]': ['../storybook/stories/**/*'],
  },
};

export default nextConfig;
