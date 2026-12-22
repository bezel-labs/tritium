import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Every route is pre-rendered, so the site ships as static files (out/).
  output: 'export',
  // The component library and the Storybook stories both ship as TypeScript source with
  // CSS Modules, so Next compiles them like the site's own code.
  transpilePackages: ['@bezel-labs/tritium', '@tritium/storybook'],
};

export default nextConfig;
