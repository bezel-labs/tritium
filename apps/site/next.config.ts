import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Every route is pre-rendered, so the site ships as static files (out/). Storybook's static build
  // is copied into out/storybook, putting both apps on one domain: the site at /, Storybook at /storybook/.
  output: 'export',
  // Component pages render the Storybook stories, which ship as TypeScript source.
  // @bezel-labs/tritium itself comes from its built dist (already marked 'use client').
  transpilePackages: ['@tritium/storybook'],
};

export default nextConfig;
