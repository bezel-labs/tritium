# Tritium

A React component library built on React Aria Components, CSS Modules and [Bezel](https://bezel.new) design tokens. This repository holds the library, its Storybook and its docs site.

The npm package is [`@bezel-labs/tritium`](packages/tritium); its [README](packages/tritium/README.md) covers installing and using it.

## Layout

| Path | What it is |
| --- | --- |
| `packages/tritium` | The published library: components, `design-tokens.json`, and the Bezel files that generate `src/bezel/` |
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
| `npm run build` | Generate the tokens, then build a static Storybook and the site |
| `npm run lint` | ESLint in every workspace |
| `npm run typecheck` | TypeScript in every workspace |
| `npm test` | Run the stories as tests in headless Chromium (first run `npx playwright install chromium`) |

Design tokens: edit `packages/tritium/design-tokens.json`, then run `npm run tokens -w @bezel-labs/tritium`. The files in `packages/tritium/src/bezel/` are generated and not checked in.

### Adding a component

1. Add `packages/tritium/src/components/<name>/` and export it from `src/index.ts`.
2. Add `apps/storybook/stories/<name>.stories.tsx`, importing from `@bezel-labs/tritium`.
3. Add a line for it to `apps/storybook/stories/registry.ts` and `loaders.ts`. The docs site picks up the page, its live examples and their code from the stories.

## Deployment

Netlify runs `npm run build` and copies the static Storybook into `apps/site/out/storybook/` before publishing `apps/site/out`. The [docs site](https://tritium.bezel.new) links to [Storybook](https://tritium.bezel.new/storybook/). In development, those links use http://localhost:6006.

## Releases

`packages/tritium` is marked `private`, so it is no longer published to npm; components will be distributed through a shadcn registry instead. Existing versions of `@bezel-labs/tritium` stay on npm.

## License

[MIT](packages/tritium/LICENSE) © 2026 Bezel Labs
