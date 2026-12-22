# Tritium

A React component library built on [React Aria Components](https://react-aria.adobe.com/), plain CSS and [Bezel](https://bezel.new) design tokens, documented on a docs site built with Tritium itself, and in Storybook. The component set is modeled on [shadcn/ui](https://ui.shadcn.com/docs/components).

Tritium is at an early stage (`0.1.x`), so expect breaking changes.

Browse the docs and live components at https://tritium.bezel.new.

## Using Tritium in an app

Tritium components install with the [shadcn CLI](https://ui.shadcn.com/docs/cli) as source in your app, each in its own folder with its CSS Module. You need React 19 and a bundler that supports CSS Modules, which Vite and Next.js do. You don't need Tailwind, Bezel or any other Bezel package. The [installation guide](https://tritium.bezel.new/docs/installation) covers every step.

Moving off the old `@bezel-labs/tritium` npm package? See the [migration guide](https://tritium.bezel.new/docs/migration).

### Add the registry

Add Tritium's registry to your app's `components.json` (run `npx shadcn@latest init` first if you don't have one):

```json
{
  "registries": {
    "@tritium": "https://tritium.bezel.new/r/{name}.json"
  }
}
```

### Add components

```sh
npx shadcn@latest add @tritium/button @tritium/text-field
```

The CLI also adds the Tritium components they build on, the shared helpers, and their npm dependencies such as `react-aria-components`. `@tritium/all` adds every component.

### Use components

```tsx
import { Button } from '@/components/tritium/button/button';
import { TextField } from '@/components/tritium/text-field/text-field';

export function SignUp() {
  return (
    <form>
      <TextField label="Email" name="email" type="email" isRequired />
      <Button type="submit">Sign up</Button>
    </form>
  );
}
```

### Theme components

Components read their colors, typography, spacing and other values from CSS variables, each with a neutral default like shadcn/ui's, so they render in black, white and gray with nothing else set up. To apply a design, define the variables:

- **Your own CSS:** set any variable, such as `--primary` or `--radius-md`, in your app's CSS. The installation guide lists every variable and its default.
- **Your Bezel tokens:** if your app uses [Bezel Kit](https://www.npmjs.com/package/@bezel-labs/bezel-kit), import the `variables.css` it generates (by default `src/bezel/variables.css`). Its variable names match the ones in Tritium's [`design-tokens.json`](design-tokens.json).
- **Tritium's own tokens:** `npx shadcn@latest add @tritium/tokens`, then import `components/tritium/bezel/variables.css` once near your app's root.

Use one source of tokens, not two.

### Customize components

The source is in your app, so you can edit a component's `.tsx` or CSS Module directly. Class names are scoped to each component, so they never collide with your app's styles and aren't meant to be targeted directly. To style a component without editing it:

- **`className`:** every component merges the classes you pass with its own.
- **`data-slot`:** each component and its parts carry a stable attribute, such as `data-slot="button"` or `data-slot="dialog"`, with visual options in `data-variant` and `data-size`. Select these from your own CSS, for example `[data-slot='button'][data-variant='outline']`.
- **`--tritium-*` variables:** some components read local variables, such as `--tritium-sidebar-width`. Most are set by the component's own CSS, so set yours with a selector more specific than one class (for example `.app [data-slot='sidebar']`) or in the `style` prop. The installation guide lists them.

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
- Read every token with its hard-coded default, `var(--token, <default>)`, using the neutral values already used across the components. Component CSS has no theme logic: themes come from the Bezel tokens.
- Show hover and pressed as the resting color at `--opacity-hover` / `--opacity-pressed`, and set easing only through `*-timing-function` longhands.

## License

[MIT](LICENSE) © 2026 Bezel Labs

Dependencies keep their own licenses. The Bezel packages (`@bezel-labs/bezel-kit`, `@bezel-labs/crystal` and `@bezel-labs/loupe`) are licensed under [PolyForm Shield 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/), which is not an open source license.
