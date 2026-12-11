# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Teams already using or trying Bezel (bezel.new) for design tokens: front-end engineers and design-system owners who want to see their tokens running in real, accessible React components, and evaluate Tritium as the component layer for a Bezel project.

## Product Purpose

The docs site for `@bezel-labs/tritium`, a React component library built on React Aria Components, plain CSS and Bezel design tokens. It shows every component live, explains installation and theming, and doubles as the library's own live example: the site is built with the components it documents. Success: a Bezel user installs Tritium and themes it from their own Bezel project.

## Positioning

- Driven by Bezel tokens: every color, size, radius and font is a Bezel CSS variable; change a token in Bezel and every component follows, and contexts (themes) added in Bezel appear automatically.
- Accessible by construction: behavior, focus and screen reader support come from React Aria Components.
- Plain CSS, no runtime: one CSS file per component, `.tritium-*` classes, no Tailwind or CSS-in-JS.
- Agent ready: AI agents can read and push tokens through the Bezel MCP server and CLI.

## Operating Context

Visitors arrive from Bezel or GitHub, compare against shadcn/ui, HeroUI and similar libraries, browse component pages (live Preview / Code tabs generated from the Storybook stories), switch themes in the header, and jump to Storybook for prop tables.

## Capabilities and Constraints

- Monorepo: `packages/tritium` (library), `apps/storybook`, `apps/site` (Next.js App Router). The site consumes the built library.
- Every interactive control on the site must be a real `@bezel-labs/tritium` component.
- All visual values come from the Bezel CSS variables (`@bezel-labs/tritium/variables.css`); contexts today are `default` and `dark`.
- Status: early (0.1.x); expect breaking changes. MIT licensed.

## Brand Commitments

- Name "Tritium", shown with the Bezel mark (from the bezel.new brand assets).
- Bezel brand gradient images in `apps/site/public/brand/` (from the bezel.new site).
- astryx.atmeta.com is design inspiration only (layout and feel). Nothing is copied from it: no components, code, assets or copy. Everything on the site is Tritium components, Bezel tokens and this repo's own code.

## Evidence on Hand

- 62 components with 265 stories (`apps/storybook/stories`), 5 Foundations token pages.
- No customer logos, usage counts, testimonials or blog exist: do not fabricate them.

## Product Principles

1. The site is the demo: show real components, never screenshots.
2. Tokens first: every visual value traces back to the Bezel project.
3. Accessibility is a feature to show, not a footnote.
4. Honest about stage: early, open source, no invented proof.
