# Tritium

A React component library built on [React Aria Components](https://react-aria.adobe.com/), plain CSS and [Bezel](https://bezel.new) design tokens, documented on a docs site built with Tritium itself, and in Storybook. The component set is modeled on [shadcn/ui](https://ui.shadcn.com/docs/components).

Tritium is at an early stage (`0.1.x`), so expect breaking changes.

Browse the docs and live components at https://tritium.bezel.new.

## Using Tritium in an app

### Install

```sh
npm install @bezel-labs/tritium react-aria-components @internationalized/date
```

Tritium needs React 19. `react`, `react-dom`, `react-aria-components` and `@internationalized/date` are peer dependencies, so your app installs them and everything shares one copy. Your bundler must handle CSS imports from packages, which Vite and Next.js do.

### Load the design tokens

Tritium components read their colors, typography, spacing and other values from CSS variables. Without any of them, components still render in a neutral black, white and gray theme like shadcn/ui's, with dark mode following a `dark` class on `<html>`. To apply a design, import one file of variables near your app's root:

- **Tritium's own tokens:** `import '@bezel-labs/tritium/variables.css';`
- **Your own tokens:** if your app uses [Bezel Kit](https://www.npmjs.com/package/@bezel-labs/bezel-kit), import its generated `variables.css` instead (by default `src/bezel/variables.css`). The variable names must match the ones in Tritium's [`design-tokens.json`](design-tokens.json), so start your app's tokens from that file. A variable your app doesn't define falls back to the neutral default.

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

Each component brings its own CSS Module, and your bundler includes only the components you import.

### Customize components

Class names are scoped to each component, so they never collide with your app's styles and aren't meant to be targeted directly. To style a component:

- **`className`:** every component merges the classes you pass with its own.
- **`data-slot`:** each component and its parts carry a stable attribute, such as `data-slot="button"` or `data-slot="dialog"`, with visual options in `data-variant` and `data-size`. Select these from your own CSS, for example `[data-slot='button'][data-variant='outline']`.
- **`--tritium-*` variables:** some components read local variables you can set, such as `--tritium-sidebar-width`.

Hover and pressed states show the background at `--opacity-hover` (0.9) and `--opacity-pressed` (0.8), so a theme needs no separate hover colors.

Themes and fonts also come from the tokens: switch themes the way your Bezel setup does (for example a `dark` class on `<html>`), and load the fonts your tokens name.

## Theming

`design-tokens.json` holds the design values. To change one, edit that file and run `npm run tokens`. The files in `src/bezel/` are generated from it and are not checked in.

You don't need a Bezel account to build or theme Tritium. `bezel.json` and `design-tokens-lock.json` link this repository to the maintainers' Bezel project. To sync a fork with your own project, run `npx bezel init --project <your-project-id>`.

## Live preview

A host app can embed Storybook and push live token changes into it. To trust your app's origin, set `STORYBOOK_ALLOWED_ORIGINS` (comma-separated) in an untracked `apps/storybook/.env.local`, then restart Storybook:

```sh
STORYBOOK_ALLOWED_ORIGINS=http://localhost:3000
```

## Contributing

Issues and pull requests are welcome. This package lives in a monorepo with its Storybook and docs site; see the [repository README](https://github.com/bezel-labs/tritium#readme) for setup and scripts.

- Each component lives in `packages/tritium/src/components/<kebab-name>/` and is exported from `src/index.ts`. Its stories live in `apps/storybook/stories/`.
- Build on React Aria Components where a suitable primitive exists.
- Style each component with a CSS Module (`<name>.module.css`) imported as `styles`, and join classes with `cx` from `_shared/cx`. Use short class names (`.root`, `.content`, `.sizeSm`) and keep the `--tritium-` prefix on custom properties, which CSS Modules don't scope.
- Give every root and part a `data-slot` (`<component>`, `<component>-<part>`), placed before `{...props}`. Style another component through its `data-slot`, never its classes.
- Read every token with its hard-coded default, `var(--token, <default>)`, using the neutral values already used across the components. Colors use `light-dark(<light>, <dark>)`, and a root with such colors sets `:global(.dark) .root { color-scheme: dark; }`.
- Show hover and pressed as the resting color at `--opacity-hover` / `--opacity-pressed`, and set easing only through `*-timing-function` longhands.

## License

[MIT](LICENSE) © 2026 Bezel Labs

Dependencies keep their own licenses. The Bezel packages (`@bezel-labs/bezel-kit`, `@bezel-labs/crystal` and `@bezel-labs/loupe`) are licensed under [PolyForm Shield 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/), which is not an open source license.
