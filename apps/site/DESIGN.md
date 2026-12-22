---
name: Tritium
description: The docs site for @bezel-labs/tritium, drawn entirely in Tritium components and Bezel tokens.
colors:
  primary: "oklch(0.6062 0.2076 263.803)"
  primary-foreground: "oklch(0.9897 0.0041 301.839)"
  secondary: "oklch(0.8706 0.2092 128.321)"
  tertiary: "oklch(0.8713 0.2389 136.525)"
  background: "oklch(0.9897 0.0041 301.839)"
  foreground: "oklch(0.1846 0.0639 296.339)"
  surface-subtle: "oklch(0.9607 0.006 301.651)"
  muted: "oklch(0.9252 0.0083 301.539)"
  accent-active: "oklch(0.8595 0.0127 301.372)"
  muted-foreground: "oklch(0.5854 0.0297 302.268)"
  border: "oklch(0.7923 0.0159 302.579)"
  ring: "oklch(0.724 0.0207 302.14)"
  overlay: "oklch(0 0 0 / 0.5)"
  selection: "oklch(0.5413 0.2466 293.017 / 0.3)"
  dark-background: "oklch(0.1439 0.0395 297.613)"
  dark-foreground: "oklch(0.9973 0.0013 287.34)"
  dark-surface-subtle: "oklch(0.189 0.0356 297.942)"
  dark-muted: "oklch(0.2441 0.0307 298.46)"
  dark-accent-active: "oklch(0.3325 0.0269 300.206)"
  dark-muted-foreground: "oklch(0.6488 0.0136 301.238)"
  dark-border: "oklch(0.4178 0.0219 299.532)"
typography:
  display:
    fontFamily: "Montserrat"
    fontSize: "clamp(5rem, 15vw, 13.5rem)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline-lg:
    fontFamily: "Montserrat"
    fontSize: "37px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Montserrat"
    fontSize: "33px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  headline-sm:
    fontFamily: "Montserrat"
    fontSize: "29px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Montserrat"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.3
  lead:
    fontFamily: "Montserrat"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Montserrat"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Montserrat"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Montserrat"
    fontSize: "12px"
    fontWeight: 400
  code:
    fontFamily: "Source Code Pro"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  xs: "4px"
  sm: "6px"
  md: "8px"
  lg: "10px"
  xl: "14px"
  3xl: "22px"
  4xl: "26px"
  full: "9999px"
spacing:
  size-1: "4px"
  size-2: "8px"
  size-3: "12px"
  size-4: "16px"
  size-5: "20px"
  size-6: "24px"
  size-8: "32px"
  size-10: "40px"
  size-12: "48px"
  size-16: "64px"
  size-20: "80px"
  size-24: "96px"
components:
  pill-solid:
    backgroundColor: "{colors.foreground}"
    textColor: "{colors.background}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 20px"
  pill-solid-hover:
    backgroundColor: "{colors.muted-foreground}"
    textColor: "{colors.background}"
  pill:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 20px"
  pill-hover:
    backgroundColor: "{colors.accent-active}"
  pill-sm:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    height: "32px"
    padding: "0 14px"
  nav-link:
    textColor: "{colors.muted-foreground}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: "6px 12px"
  nav-link-active:
    textColor: "{colors.foreground}"
  sidebar-item-active:
    backgroundColor: "{colors.muted}"
    textColor: "{colors.foreground}"
  sheet:
    backgroundColor: "{colors.surface-subtle}"
    rounded: "{rounded.4xl}"
    padding: "80px 40px 64px"
  panel:
    backgroundColor: "{colors.muted}"
    rounded: "{rounded.3xl}"
    padding: "32px"
  code-block:
    backgroundColor: "{colors.surface-subtle}"
    typography: "{typography.code}"
    rounded: "{rounded.xl}"
  preview-canvas:
    backgroundColor: "{colors.background}"
    rounded: "{rounded.xl}"
    padding: "40px 24px"
  icon-tile:
    rounded: "{rounded.lg}"
    size: "40px"
---

# Design System: Tritium

## Overview

**Creative North Star: "The Living Specimen"**

The site is the library running on its own tokens. Every card, toggle, badge and meter a visitor sees is a working `@bezel-labs/tritium` component wired to Bezel CSS variables, so flipping the context in the header (or in the hero's Context card) re-dresses the whole page at once. The composition takes its layout and feel from astryx.atmeta.com, and the landing hero and waitlist panels from uiarc.dev, as inspiration only; nothing is imported from either. Components, code, assets and copy are all Tritium's own.

The ground is a quiet, violet-tinted neutral that reads as paper in the default context and as midnight in dark. Depth comes from stepping tones, not from lines or shadows: the page ground, a raised `surface-subtle` sheet with very round top corners, and `muted` panels inside it. Saturation is rationed. The Bezel brand gradient appears only as masked atmospheric plates: the pixel raster rising along the hero panel's floor (from 45% down, fading upward) and the closing panel's glow. Everything else is ink on neutral, with the semantic colors shown as specimens.

Density is relaxed on the landing (generous 64 to 96px section padding, a 76rem max width) and reading-first in the docs (a 46rem column, a muted lead, a sticky "On this page" rail).

**Key Characteristics:**
- Every visual value is a Bezel CSS variable and follows the active context (`default` on `:root`, `dark` on `.dark`).
- Tonal layering: ground, then sheet, then panel; hairline `border` only for code, previews, rules and the TOC rail.
- Montserrat throughout, Source Code Pro for code and code labels.
- Site actions are pills; showcased components keep their own shapes.
- One staggered settle on the hero cards; nothing loops.

## Colors

A cool, faintly violet neutral system carrying one electric blue and two acid greens that appear mostly as live component specimens.

### Primary
- **Electric Violet** (`primary`, #7C3AED since Bezel revision 24): the library's primary. On the site itself it is used sparingly: the agent-card chat bubble, the primary-toned principle icon tile, `accent-color` and the text caret. Its heaviest use is inside showcased Tritium components (default Button, Badge), where it belongs to the component, not the page.
- **Primary Foreground** (`primary-foreground`): text and icons on a `primary` fill. **Known token issue:** since Bezel revision 24 (`primary` moved to Electric Violet 500) this pair measures 5.5:1 in the default context but 3.5:1 in the dark context, below WCAG AA for text (the hero Contrast card reports it live). The dark fix is pending a Bezel token change; it is a defect, not an accepted value. Don't set new small text on a `primary` fill until it lands.

### Secondary
- **Acid Lime** (`secondary`): secondary specimen color; appears as a principle icon tile and in component samples.

### Tertiary
- **Leaf Green** (`tertiary`): tertiary specimen color; principle icon tile and component samples.

### Neutral
- **Lavender Paper / Midnight Violet** (`background` / `dark-background`): the page ground, the sticky header and the borderless sidebar. Header and sidebar share the ground so the shell reads as one plane.
- **Violet Ink / Near-White** (`foreground` / `dark-foreground`): body text, headings, and the fill of the solid pill (inverted ink).
- **Raised Sheet** (`surface-subtle` / `dark-surface-subtle`): the landing sheet, the closing "discover" panel and code blocks.
- **Lilac Mist** (`muted` / `dark-muted`): bento panels, quiet pills, chips, inline code, the active sidebar item, icon-link hover.
- **Pressed Lilac** (`accent-active` / `dark-accent-active`): hover fill for quiet pills.
- **Muted Ink** (`muted-foreground` / `dark-muted-foreground`): leads, descriptions, inactive nav, TOC links, meta lines, footer; also the hover fill of the solid pill.
- **Hairline** (`border` / `dark-border`): 1px rules under doc headers, around code blocks and preview canvases, the TOC rail, the footer meta rule.
- **Ring** (`ring`): 2px focus outline at 2px offset on everything focusable.
- **Overlay** (`overlay`): the only shadow color.
- **Selection** (`selection`): text selection tint.

Code highlighting maps the Shiki css-variables theme onto the Bezel palette ramps (sky-blue, emerald-green, electric-violet, deep-orange, digital-blue at 600/700 in default, 300 in dark).

### Named Rules
**The Token-Only Rule.** Every color, size, radius, weight, duration and easing is a Bezel variable from `@bezel-labs/tritium/variables.css`. Site-local custom properties (`--site-text`, `--site-ease`, `--site-header-height`) only alias Bezel tokens. To change a value, change the token in Bezel, never the site CSS.

**The Rationed Gradient Rule.** The Bezel brand gradient rasters (`public/brand/*.webp`, from the bezel.new site) appear only as masked, low-opacity atmospheric plates (hero glow at 0.55 in dark and 0.28 in light; the discover panel at 0.5). They are never card fills, button fills or section backgrounds at full strength.

## Typography

**Display Font:** Montserrat (`--font-sans`)
**Body Font:** Montserrat (`--font-sans`)
**Label/Mono Font:** Source Code Pro (`--font-mono`)

**Character:** One geometric sans carrying everything, with tight negative tracking on headings and semibold (600) as the only emphasis weight; mono is reserved for code and code-block labels.

### Hierarchy
- **Headline Large** (600, `--text-9xl`, 1.1, -0.03em): doc page H1 and the closing panel title; drops to `--text-8xl` under 768px / 720px.
- **Headline** (600, `--text-8xl`, 1.15 to 1.2, -0.02em): landing section titles. The hero H1 uses this size at regular (400) weight for its first line, with the second line set semibold and on its own line.
- **Headline Small** (600, `--text-7xl`, 1.2, -0.02em): doc H2 anchors.
- **Title** (600, `--text-4xl`, 1.3 to 1.35): panel and principle titles, doc H3, the contrast ratio figure (tabular numerals).
- **Lead** (400, `--text-3xl`, 1.6): doc page lead (max 62ch, muted) and the closing panel paragraph; also the header wordmark size.
- **Body** (400, `--text-2xl`, 1.6; 1.7 in docs): running text, max 70ch in docs.
- **Body Small** (`--text-xl`): nav links, pills, panel and principle copy, TOC, hero meta line.
- **Label** (`--text-lg`): small pills, doc chips, code-block labels, swatch names, footer.

### Named Rules
**The Shifted Scale Rule.** Bezel's `--text-*` names run small, so the site maps roles onto them deliberately: `--text-2xl` (16px) is body, `--text-3xl` is lead, `--text-4xl` is panel titles, `--text-7xl` to `--text-9xl` are headings. Never use `--text-base`/`--text-sm` assuming Tailwind-like sizes.

**The No Gradient Type Rule.** No heading, number or label is gradient-filled. (The hero's gradient wordmark was retired when the hero became a panel.)

## Layout

The shell is a full-width sticky header (`--size-14`, 56px) over a row of the borderless sidebar and the main column. The header is a three-column grid: logo at start, the Docs / Foundations / Components nav centered, and at end the context switcher, GitHub icon link and a Storybook pill. The sidebar is visible on every page, the landing included (a user decision); it is sticky under the header and scrolls on its own.

Docs pages are a centered grid of a 46rem article column and a `--size-52` (208px) TOC rail, `--size-16` gap, padded `--size-12` / `--size-8` / `--size-24`. The TOC hides under 1240px.

The landing runs in five bands: the hero (one rounded `--radius-4xl` panel on `--muted`, 80rem max, inset from the main column; a three-column grid, vertically centred: the headline, a lead line with the live component count, the pill pair and the meta line in the middle, the two card stacks on the panel's edges, the right one lower); the raised sheet holding a 3-column bento (76rem max) whose rows stretch so panels in a row share one height; a principles row (a wider lead column plus three); a closing "discover" panel with a fan of live cards; and the Tritium Pro waitlist panel (the hero's `--muted` panel again: the pitch on the left, sticky beside the form, and the full sign-up form on a `--card` surface on the right; no prices), then the footer. Content bands cap at 76rem.

Spacing follows the Bezel `--size-*` 4px scale. Internal gaps sit at 8 to 20px; panels pad at 32px; sections pad at 64 to 96px vertically.

Breakpoints: 1280px (hero collapses to one column in the order centre, card stacks, the stacks wrapping and centering; bento goes to 2 columns), 1240px (TOC hides), 1024px (header nav hides), 768px (menu button appears; doc padding tightens), 720px (bento and principles to 1 column; sheet goes full-bleed), 520px (header pill hides).

## Elevation & Depth

Depth is tonal first. The ground, the `surface-subtle` sheet and the `muted` panels step up in tone with no shadows and no borders between them. Shadows exist in exactly one role: live Tritium cards that float over the page (the hero token cards and the fanned cards in the closing panel) cast a soft, long, `overlay`-colored drop so they read as objects lifted off the desk. Hairline borders are for reading surfaces (code blocks, preview canvases, doc rules, the TOC rail), not for containers.

### Shadow Vocabulary
- **Float** (`box-shadow: 0 24px 48px -28px color-mix(in oklch, var(--overlay) 22%, transparent), 0 2px 8px -4px color-mix(in oklch, var(--overlay) 14%, transparent)`): hero token cards, tilted up toward the headline (top cards 4.5°, lower cards 3.5° at 0.96 scale, set in toward the centre), which are borderless on a raised fill (`surface-subtle`, `muted` in dark).
- **Fan** (`box-shadow: 0 24px 48px -24px color-mix(in oklch, var(--overlay) 22%, transparent)`): the rotated cards in the closing panel.
- **Swatch hairline** (`box-shadow: inset 0 0 0 var(--border-default) var(--border)`): keeps pale swatch chips visible on light grounds.

### Named Rules
**The Lifted Specimen Rule.** Only floating live components cast shadows. Panels, sheets, pills and code blocks stay flat.

## Shapes

Generous, nested rounding that steps down as surfaces nest: the sheet and the discover panel at `--radius-4xl` (26px; the sheet rounds its top corners only, like a drawer rising from below), bento panels at `--radius-3xl` (22px), code blocks, preview canvases and context-pair items at `--radius-xl` (14px), icon tiles and palette tiles at `--radius-lg` (10px), swatch chips at `--radius-md` (8px), inline code at `--radius-sm` (6px). Every site action and nav link is a full pill (`--radius-full`). The agent chat bubble is the one asymmetric shape: `xl` on three corners, `xs` on the tail corner.

### Named Rules
**The Pill-for-Site-Actions Rule.** The site's own actions (pills, nav links, doc chips, icon links) are fully rounded. Showcased Tritium components keep the shapes their own tokens give them; never restyle a demo component to match the site chrome.

## Components

### Buttons (site pills)
Soft, confident capsules.
- **Shape:** full pill (`--radius-full`), 40px tall, 20px inline padding, semibold body-small text.
- **Solid:** inverted ink, `foreground` fill with `background` text; the main call to action ("Get started"). Hover fades the fill to `muted-foreground`. (The direction contract called for a primary-colored pill; the build shipped ink, which is what this records.)
- **Quiet:** `muted` fill with `foreground` text; hover `accent-active`.
- **Small:** 32px tall, 14px padding, label size; used in the header.
- **Pressed:** scales to 0.97. **Focus:** 2px `ring` outline at 2px offset. Transitions run `--duration-fast` on `--ease-out-expo`.
- **Arrow link:** semibold body-small text with a trailing 14px authored arrow SVG (a stroked shaft and chevron, never a text glyph) that slides 3px on hover; the action inside panels and principles.

### Chips
- **Doc chips:** 32px pills on `muted`, label text, semibold, linking to Storybook and source from component page headers; hover steps the fill to `border`.

### Cards / Containers
- **Sheet:** `surface-subtle`, 26px top corners, 80/40/64px padding.
- **Panel:** `muted`, 22px corners, 32px padding, a 32px gap between copy (title, muted text, arrow link) and a live demo pinned to the bottom. Demos sit directly on the panel with no inner box or frame; the panel is the only container.
- **Context pair:** the themes panel renders one identical Tritium mini `Card` per Bezel context (title "Invite", the context name as description, a full-width small "Send invite" button), each scoped to its context, at full panel height in an auto-fit grid with 12px gaps.
- **Palette grid:** five equal columns of 10px-cornered tiles, one row per Bezel ramp (sky-blue, emerald-green, electric-violet, deep-orange, hot-pink, lime-green) at steps 100/300/500/700/900, filling the remaining panel height.
- **Hero / fan cards:** real Tritium `Card` components on their own tokens, with the Float or Fan shadow. Hero cards drop the border and take a raised fill instead. They sit in two stacks that flank the headline on a centred stage inside the hero panel (`20rem / 30–36rem / 20rem`): the left stack centred on the headline, the right one lower, and in each a second card is tucked toward the centre, overlapping only the first card's bottom padding. Hero cards that only demonstrate (the agent card) say so: an "Example" badge and disabled controls, never a fake working input.

### Inputs / Fields
Not site-styled. Inputs appear only as real Tritium components (the disabled example `InputGroup`s in the hero agent card and the bento agent panel, the live search field in the components panel, the header context switcher) and use the library's own styling. A demonstration input that does nothing is disabled and labelled as an example.

### Navigation
- **Header nav:** pill links, `muted-foreground` at rest, `foreground` on hover; the current page is `foreground` and semibold. Hidden under 1024px.
- **Icon links:** 32px round targets, `muted-foreground`, `muted` fill on hover; a filled `--round` variant in the footer.
- **Sidebar:** Tritium `Sidebar` on the page ground with no border; the active item is a `muted` pill, semibold.
- **On this page:** a semibold body-small "On this page" title over a 1px `border` rail; links indent 16px (28px for depth 3) and the current section gets a 2px `foreground` marker on the rail and semibold text.

### Code Block
A labelled reading surface: `surface-subtle` with a 1px border and 14px corners, a bar holding a mono file or language label and a copy button over a hairline, then the code at line-height 1.7, scrolling past 32rem.

### Component Preview
Preview / Code tabs over a `background` canvas with a 1px border and 14px corners, at least 288px tall, centering the live story.

### Icon Tile
40px square, 10px corners, filled with a semantic tone and its matching foreground; marks each principle. The principles lead carries the inverted `foreground` tile; the three principles carry `primary`, `secondary` and `tertiary`.

### Doc Facts
A definition list for parallel facts on docs pages (`.doc-facts`): an Icon Tile, a semibold term and a muted description per row, hairline `border` rules between rows, description max 62ch. Use it instead of a bulleted list when items share a shape; never as cards.

### Doc Alert
A note in the reading column (`DocAlert`, `components/doc-blocks.tsx`): Tritium's `Alert` with `variant="info"` and `role="note"`, since a static note must not be announced as a live alert.

### Next Steps
The way forward at the end of a docs page (`NextSteps`): one row per page with a semibold title, a muted line of context and an ArrowRight; the whole row is the link, hairlines between rows, a `muted` pill background and an arrow nudge on hover, a focus ring on keyboard focus. Site actions inside docs use the shared `Pill` (`components/pill.tsx`), never underlined button-styled anchors.

### Steps (trial: Installation page)
A numbered rail for sequences where order is the information (`Steps` / `Step`, `components/doc-steps.tsx`): a `muted` circle carrying the step number in semibold tabular figures, a 1px `border` rail joining it to the next step, and the step heading (`--text-6xl`) beside the number. Never for sections that could be read in any order.

### Code Panel (Installation and component pages)
A borderless code block (`CodePanel`, `components/code-panel.tsx`): `surface-subtle` fill, `--radius-2xl`, a mono label with a file or terminal icon in the top corner and the copy button opposite, no divider under the bar, and muted line numbers for files longer than three lines. `CodeTabs` puts package-manager choices in the bar as small mono pills and copies the visible command. Used on the Installation page and every component page (Usage and the Code tab of each preview); the bordered Code Block remains only where not yet migrated.

### Foundations specimens
The Foundations pages are a reference book of the live tokens (`components/foundations/*`, data read on the server from `design-tokens.json` by `lib/tokens.ts`, values resolved in the browser):
- **Role specimen:** a role's fill as a `--radius-2xl` tile with "Aa" and the role name in its paired `-foreground`, the live WCAG ratio with an AA / Below AA badge, and the default/hover/active states as rows beneath.
- **Token rows:** swatch, variable, the other variables that share the token, and the hex; hairlines between rows.
- **Palette chart:** hue rows × step columns of tiles; hex appears on hover or focus.
- **Type specimen:** each style set in itself (largest first) beside its name and resolved values.
- **Ruler / shape tiles:** spacing bars at real length in `--primary`; radius and width tiles; a zero width is a dashed placeholder.
- Every swatch, row and tile is a button that copies `var(--name)` and flashes "Copied". Scales sort by value, and a `Viewing` toggle under the lead switches the context in place.

### Component page
Title; a one-sentence lead (the story description up to its first full stop outside code); the rest of the description as muted body under it; Storybook and Source chips. Then the first story live with a compact Preview / Code segmented switch (Tritium Tabs, default variant) over a borderless canvas on the page ground; Usage (one line pointing to Installation, then a Code Panel with the import and the first story); Examples, each a third-level heading with its own preview; and a Pager to the previous and next component in sidebar order. Generated code drops Storybook plumbing (`fn()` spies and `console.log` handlers).

### Styled by Bezel (landing)
The landing's Bezel section, between the bento sheet and the principles: a heading and lead; a token playground (controls on `surface-subtle`, one step below the toggles' `muted` selected fill, and a stage on `muted` with the masked pixel plate); then a four-step numbered pipeline on one rule (`--primary` number discs, mono detail chips); then an agent row in two columns: the sentence and its links on the left, the real Bezel MCP tool names as a ruled list top to bottom on the right. The playground shares one token preview with the hero's "Try a token" card (`components/landing/token-preview.tsx`): changing either updates both, and the selection applies to the whole landing page (header, sidebar and other routes keep the real tokens). The options are token references only (palette hue steps 600/500/700 for primary, hover and active; `--size-*` steps for corners; the font-family tokens for typeface), applied as CSS variables on the landing wrapper, and its readout shows exactly the variables a Bezel edit would write. The hero contrast card and the stage measure primary contrast on themselves, so they report the previewed pairing. The "Your token" swatch reads `--site-token-primary`, the real primary resolved at the root, so the preview never changes it.

### Principles (landing)
Two columns, read top down: on the left the claim (foreground icon tile, heading, lead), sticky while the right column scrolls; on the right the three reasons as ruled rows, each an icon tile beside its title, text and arrow link. Below 1100px the columns stack.

### Sheet (landing)
The raised `surface-subtle` sheet under the hero: the intro claim; a wide "N components, all live" wall of working components in three columns (calendar; fields, select, slider, meter; tabs, toggles, switch, checkbox, avatars, badges, buttons, Kbd); "One card, every context" (the same card in each context via ContextScope); and a foundations specimen (Aa in sans/serif/mono, a radius run, palette ramps as thin strips). Panels share one header form: title and a single quiet arrow link on one line, an optional sentence beneath; no repeated Explore links. Inside the wall, `--muted` and `--accent` point at `--background` so tracks and selected states read on the `muted` panel.

### Style Tritium with Bezel (landing)
One feature row on `surface-subtle` (`--radius-3xl`), with no separate section header; its heading is the section's h2: "Style with Bezel" explains the integration (restyle in Bezel's guides, watch every Tritium component update in the live preview, sync the tokens, no component code to touch), a ruled note on Bezel's Free plan, and "Start free in Bezel", beside Bezel's own color-guide recording (`public/product-videos/ai-assisted-color-workflow.mp4`, from bezel.new). The recording carries its own gradient frame, so `VideoPanel` (`components/landing/video-panel.tsx`) shows it unframed, edge to edge at its own aspect ratio; it plays only while in view and never autoplays under reduced motion. Then the four-step pipeline, then "Sync both ways with the Bezel MCP": the two real directions as ordered steps (`get-design-tokens-file` → `npx bezel sync`; `npx bezel diff --json` → `push-design-tokens`) with drawn chevrons, the MCP install command with a copy button, and the supporting tools. The hero "Try a token" card is the page's only interactive token preview.

### Hero Settle (motion)
The four hero cards rise 32px from 0.97 scale and a 6px blur to rest over 1.1s on `--ease-out-expo`, staggered 110ms apart after a 120ms delay. Opacity stays 1 throughout so content is never hidden. Under `prefers-reduced-motion: reduce` the animation is off and the cards render at rest. This is the only entrance animation on the site; nothing loops.

## Do's and Don'ts

### Do:
- **Do** take every value from a Bezel variable, and alias it under `--site-*` only when a site role needs a name.
- **Do** map type roles through the shifted scale: `--text-2xl` body, `--text-3xl` lead, `--text-4xl` titles, `--text-7xl` to `--text-9xl` headings.
- **Do** build depth by stepping tone (ground, `surface-subtle`, `muted`) before reaching for a border or shadow.
- **Do** make site actions full pills, with the solid ink pill for the single primary action in a group.
- **Do** show real, interactive Tritium components wherever a visual is needed, and let them keep their own shapes.
- **Do** give every focusable element the 2px `ring` outline at 2px offset.
- **Do** keep motion to one settle, transform and blur only, disabled under reduced motion.

### Don't:
- **Don't** hard-code colors, sizes or radii in site CSS; change the token in Bezel instead.
- **Don't** use gradient-filled type anywhere but the hero wordmark.
- **Don't** use the Bezel gradient rasters as full-strength fills; they are masked, low-opacity plates.
- **Don't** put shadows on panels, sheets, pills or code blocks; only floating live cards cast them.
- **Don't** show screenshots or static mockups of components.
- **Don't** animate opacity on entrance or add looping motion.
- **Don't** import components, code, assets or copy from astryx.atmeta.com; it was layout and feel inspiration only.

## Logo

The Tritium logo comes from the Tritium logo pack: a square-frame mark (a T with curved joins inside a rounded square) beside the "Tritium" wordmark, set in Space Grotesk Bold and converted to outlines, so no font is needed. Use only these files; earlier marks are retired.

- **In the UI:** `TritiumMark` and `TritiumWordmark` (`components/icons.tsx`) are the pack's `currentColor` SVGs, coloured `--foreground`. The header and footer set both at one height (`--site-logo-height`, 20px), spaced as in the pack's horizontal logo (21 units at a height of 88). On narrow screens the header shows the mark alone.
- **Hero:** the giant wordmark is `public/brand/tritium-wordmark-black.svg` used as a CSS mask over the Bezel gradient, the one place the logo takes the gradient.
- **Files:** `public/brand/` holds the black and white logo, mark and wordmark SVGs and the 1200x630 share image (`openGraph` and `twitter` in `app/layout.tsx`). `public/` holds the pack's favicons (`favicon.svg`, `favicon.ico` at 16/32/48, `apple-touch-icon.png`, `android-chrome-192/512.png`) and `site.webmanifest`, all white on black. Storybook uses the same `favicon.svg`, and its sidebar shows `tritium-logo-black.svg` or `tritium-logo-white.svg` (`apps/storybook/public`, `.storybook/manager.ts`).
- To change the logo, replace these files from a new pack export rather than editing paths by hand.
