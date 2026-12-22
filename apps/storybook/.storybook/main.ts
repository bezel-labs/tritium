import path from "node:path";
import { fileURLToPath } from "node:url";
import type { StorybookConfig } from "@storybook/react-vite";

const dirname = path.dirname(fileURLToPath(import.meta.url));
const library = path.resolve(dirname, "../../../packages/tritium");

const config: StorybookConfig = {
  stories: ["../foundations/**/*.mdx", "../stories/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@chromatic-com/storybook",
    "@storybook/addon-vitest",
    "@storybook/addon-a11y",
    "@storybook/addon-docs",
    "@storybook/addon-mcp",
  ],
  framework: "@storybook/react-vite",
  // public/ holds the Tritium logo pack files: favicon.svg (the tab icon, same as the docs site)
  // and the logos the sidebar shows (manager.ts).
  staticDirs: ["../public"],
  typescript: {
    reactDocgen: "react-docgen-typescript",
    reactDocgenTypescriptOptions: {
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: () => true,
      // Prop tables come from the library source, so docgen reads the library's own config.
      tsconfigPath: path.join(library, "tsconfig.app.json"),
      include: [path.join(library, "src/**/*.tsx")],
    },
  },
  // Storybook renders the library from source (fast reload, prop tables from the real types).
  // The Next.js site uses the built dist instead.
  viteFinal: async (viteConfig) => {
    viteConfig.resolve ??= {};
    viteConfig.resolve.alias = [
      ...(Array.isArray(viteConfig.resolve.alias) ? viteConfig.resolve.alias : []),
      { find: /^@bezel-labs\/tritium\/variables\.css$/, replacement: path.join(library, "src/bezel/variables.css") },
      { find: /^@bezel-labs\/tritium\/design-tokens\.json$/, replacement: path.join(library, "design-tokens.json") },
      { find: /^@bezel-labs\/tritium$/, replacement: path.join(library, "src/index.ts") },
    ];
    return viteConfig;
  },
};
export default config;
