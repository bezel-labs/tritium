# Tritium

A React component library built on [React Aria Components](https://react-aria.adobe.com/), vanilla CSS and [Bezel](https://bezel.new) design tokens, documented in Storybook. The component set follows [shadcn/ui](https://ui.shadcn.com/docs/components).

## Getting started

```sh
npm install
npm run dev     # generates tokens, then starts Storybook on :6006
npm run lint
npm run tokens  # regenerate src/bezel/* from design-tokens.json
```

`src/bezel/variables.css`, `contexts.ts` and `fonts.ts` are generated and gitignored, so run `npm run tokens` before the first build.

## Usage

Components are exported from `src/index.ts` (a source export for now; there is no library build yet).

```tsx
import '<path-to>/src/bezel/variables.css'; // consumer loads the Bezel tokens
import { Button, TextField } from 'tritium';
```

## Conventions

- One folder per component in `src/components/<kebab-name>/` with `<name>.tsx`, `<name>.css` and `<name>.stories.tsx`. Export the component and its types from `src/index.ts`.
- Wrap one React Aria Components primitive, derive the props type from it, and document custom props with JSDoc.
- Plain CSS, one file per component. Classes are `.tritium-<component>`, `--variant`, `--size-*` and `__part`. State styles key off React Aria data attributes such as `[data-hovered]` and `[data-focus-visible]`.
- Values come from Bezel tokens. Component-local values are custom properties named `--tritium-<component>-*`.
- Shared styles for field parts (label, description, error) live in `src/components/_shared/field.css`.
- Stories are the tests (`Components/<Name>`, autodocs, Default plus state stories).
