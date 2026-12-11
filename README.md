# Tritium

A React component library built on [React Aria Components](https://react-aria.adobe.com/), plain CSS and [Bezel](https://bezel.new) design tokens, documented in Storybook. The component set is modeled on [shadcn/ui](https://ui.shadcn.com/docs/components).

Tritium is at an early stage (`0.1.x`), so expect breaking changes.

Browse the components in the live Storybook at https://tritium.bezel.new.

## Using Tritium in an app

### Install

```sh
npm install @bezel-labs/tritium react-aria-components @internationalized/date
```

Tritium needs React 19. `react`, `react-dom`, `react-aria-components` and `@internationalized/date` are peer dependencies, so your app installs them and everything shares one copy. Your bundler must handle CSS imports from packages, which Vite and Next.js do.

### Load the design tokens

Tritium components read their colors, typography, spacing and other values from CSS variables. Import one file of them near your app's root:

- **Tritium's own tokens:** `import '@bezel-labs/tritium/variables.css';`
- **Your own tokens:** if your app uses [Bezel Kit](https://www.npmjs.com/package/@bezel-labs/bezel-kit), import its generated `variables.css` instead (by default `src/bezel/variables.css`). The variable names must match the ones in Tritium's [`design-tokens.json`](design-tokens.json), so start your app's tokens from that file. A variable your app doesn't define leaves the styles that use it unapplied.

Import one of the two, not both.

### Use components

```tsx
import '@bezel-labs/tritium/variables.css';
import { Button, TextField } from '@bezel-labs/tritium';

export function SignUp() {
  return (
    <form>
      <TextField label="Email" name="email" type="email" isRequired />
      <Button type="submit">Sign up</Button>
    </form>
  );
}
```

Each component brings its own CSS, and your bundler includes only the components you import.

Themes and fonts also come from the tokens: switch themes the way your Bezel setup does (for example a `dark` class on `<html>`), and load the fonts your tokens name.

## Theming

`design-tokens.json` holds the design values. To change one, edit that file and run `npm run tokens`. The files in `src/bezel/` are generated from it and are not checked in.

You don't need a Bezel account to build or theme Tritium. `bezel.json` and `design-tokens-lock.json` link this repository to the maintainers' Bezel project. To sync a fork with your own project, run `npx bezel init --project <your-project-id>`.

## Live preview

A host app can embed Storybook and push live token changes into it. To trust your app's origin, set `STORYBOOK_ALLOWED_ORIGINS` (comma-separated) in an untracked `.env.local`, then restart Storybook:

```sh
STORYBOOK_ALLOWED_ORIGINS=http://localhost:3000
```

## Contributing

Issues and pull requests are welcome. Run `npm run lint`, `npm run build` and `npm test` before opening a pull request.

- Each component lives in `src/components/<kebab-name>/` with its stories, and is exported from `src/index.ts`.
- Build on React Aria Components where a suitable primitive exists.
- Use plain CSS with `.tritium-<component>` class names, and token variables for values.

### Development setup

You need Node.js 22.13 or later.

```sh
git clone https://github.com/bezel-labs/tritium.git
cd tritium
npm install
npm run dev
```

Storybook opens on http://localhost:6006 with every component, the design token pages and two example pages built with fictional data.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Generate tokens and start Storybook |
| `npm run build` | Generate tokens and build a static Storybook |
| `npm run build:lib` | Build the npm package into `dist/` |
| `npm run lint` | Run ESLint |
| `npm test` | Run the stories as tests in headless Chromium (first run `npx playwright install chromium`) |
| `npm run tokens` | Regenerate `src/bezel/` from `design-tokens.json` |

## License

[MIT](LICENSE) © 2026 Bezel Labs

Dependencies keep their own licenses. The Bezel packages (`@bezel-labs/bezel-kit`, `@bezel-labs/crystal` and `@bezel-labs/loupe`) are licensed under [PolyForm Shield 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/), which is not an open source license.
