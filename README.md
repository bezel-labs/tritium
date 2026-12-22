<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/site/public/brand/tritium-logo-white.svg">
    <img src="apps/site/public/brand/tritium-logo-black.svg" alt="Tritium" height="48">
  </picture>
</h1>

A React component library built on React Aria Components, CSS Modules and [Bezel](https://bezel.new) design tokens. This repository holds the library, its Storybook and its docs site.

Components install with the [shadcn CLI](https://ui.shadcn.com/docs/cli) from the registry at `https://tritium.bezel.new/r/`, as source the app owns. The library's [README](packages/tritium/README.md) covers installing and using them, and the [migration guide](https://tritium.bezel.new/docs/migration) covers moving off the old npm package.

## Layout

| Path | What it is |
| --- | --- |
| `packages/tritium` | The library: components, `design-tokens.json`, the Bezel files that generate `src/bezel/`, and `scripts/build-registry.mjs`, which builds the shadcn registry into `dist/r/` |
| `apps/storybook` | Storybook: the Foundations token pages and every component's stories, which also run as tests |
| `apps/site` | The Next.js docs site: landing page, Foundations, and a page per component that renders its stories live |

Both apps use the library source: Storybook through a Vite alias, and the site through Next.js `transpilePackages`. Their bundlers compile each component's CSS Module, the same way an app that installs a component's source does.

## Development

You need Node.js 22.13 or later.

```sh
npm install
npm run dev
```

`npm run dev` generates the design tokens, then runs Storybook on http://localhost:6006 and the site on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Storybook and the site |
| `npm run build` | Generate the tokens and the registry, then build a static Storybook and the site |
| `npm run lint` | ESLint in every workspace |
| `npm run typecheck` | TypeScript in every workspace |
| `npm test` | Run the stories as tests in headless Chromium (first run `npx playwright install chromium`) |

Design tokens: edit `packages/tritium/design-tokens.json`, then run `npm run tokens -w @bezel-labs/tritium`. The files in `packages/tritium/src/bezel/` are generated and not checked in.

### Adding a component

1. Add `packages/tritium/src/components/<name>/` and export it from `src/index.ts`.
2. Add `apps/storybook/stories/<name>.stories.tsx`, importing from `@bezel-labs/tritium`.
3. Add a line for it to `apps/storybook/stories/registry.ts` and `loaders.ts`. The docs site picks up the page, its live examples and their code from the stories.

The registry picks up the new folder on the next build: its item takes its title and description from the story, and its dependencies from the folder's imports. The build fails if an export has no registry item, if a component reads a theme variable without a fallback, or if a component imports a `@bezel-labs` package.

## Deployment

[tritium.bezel.new](https://tritium.bezel.new) is hosted on AWS (S3 and CloudFront). A deploy runs `npm run build`, copies the static Storybook into `apps/site/out/storybook/` and uploads `apps/site/out`. Registry items are served as JSON with open CORS and a five-minute cache. The site's build copies the registry from `packages/tritium/dist/r/` into `apps/site/public/r/`, so it is served at `https://tritium.bezel.new/r/{name}.json`. The [docs site](https://tritium.bezel.new) links to [Storybook](https://tritium.bezel.new/storybook/). In development, those links use http://localhost:6006.

## Releases

There are no package releases: a deploy publishes the registry, and apps pick up changes when they run `shadcn add` again. `packages/tritium` is marked `private` and is no longer published to npm. Existing versions of `@bezel-labs/tritium` stay on npm for apps that haven't migrated.

## License

[MIT](packages/tritium/LICENSE) © 2026 Bezel Labs
