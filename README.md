# Tritium

A React component library built on React Aria Components, plain CSS and [Bezel](https://bezel.new) design tokens. This repository holds the library, its Storybook and its docs site.

The npm package is [`@bezel-labs/tritium`](packages/tritium); its [README](packages/tritium/README.md) covers installing and using it.

## Layout

| Path | What it is |
| --- | --- |
| `packages/tritium` | The published library: components, `design-tokens.json`, and the Bezel files that generate `src/bezel/` |
| `apps/storybook` | Storybook: the Foundations token pages and every component's stories, which also run as tests |
| `apps/site` | The Next.js docs site: landing page, Foundations, and a page per component that renders its stories live |

The site uses the library's built `dist`, the same files npm users get. Storybook uses the library source, for fast reloads and prop tables.

## Development

You need Node.js 22.13 or later.

```sh
npm install
npm run dev
```

`npm run dev` builds the library, then runs it in watch mode alongside Storybook on http://localhost:6006 and the site on http://localhost:3000.

| Command | What it does |
| --- | --- |
| `npm run dev` | Library watch build, Storybook and the site |
| `npm run build` | Build the library, a static Storybook and the site |
| `npm run lint` | ESLint in every workspace |
| `npm run typecheck` | TypeScript in every workspace |
| `npm test` | Run the stories as tests in headless Chromium (first run `npx playwright install chromium`) |

Design tokens: edit `packages/tritium/design-tokens.json`, then run `npm run tokens -w @bezel-labs/tritium`. The files in `packages/tritium/src/bezel/` are generated and not checked in.

### Adding a component

1. Add `packages/tritium/src/components/<name>/` and export it from `src/index.ts`.
2. Add `apps/storybook/stories/<name>.stories.tsx`, importing from `@bezel-labs/tritium`.
3. Add a line for it to `apps/storybook/stories/registry.ts` and `loaders.ts`. The docs site picks up the page, its live examples and their code from the stories.

## Deployment

Netlify builds the docs site from `netlify.toml` as a static export (`apps/site/out`) and serves it at https://tritium.bezel.new. Storybook is not deployed: it is a local development tool, served on http://localhost:6006 by `npm run dev`. The site shows its Storybook links only in development.

## Releases

semantic-release publishes `packages/tritium` from `main`. It reads every commit in the repository, so use `docs:` or `chore(site):` for changes that only touch the apps.

## License

[MIT](packages/tritium/LICENSE) © 2026 Bezel Labs
