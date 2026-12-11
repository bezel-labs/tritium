---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["app/layout.tsx","app/components/[slug]/page.tsx"]
---

# Surface: Tritium site (landing + docs shell)

Scope: landing page (`/`, Persuade) and the shared shell for docs, foundations and component pages (Read). Audience: Bezel users evaluating Tritium as the component layer for their tokens. Action: Get started / install, browse components, flip the theme. Proof: the live components themselves; no invented stats, customers or blog posts. Constraints: header = logo, Docs/Foundations/Components, theme switcher (from Bezel contexts), GitHub icon, Storybook; left nav visible on every page including the landing page (user decision); all controls are real `@bezel-labs/tritium` components; all values from Bezel variables.

## Direction contract

THESIS: The page is Tritium running on Bezel tokens, laid out with astryx.atmeta.com as design inspiration only; no components, code, assets or copy come from it. It refuses the category default of a headline over a static screenshot: every card in the first viewport is a working component that the visitor can re-theme.

OWN-WORLD: Astryx's composition in Tritium's tokens. A deep neutral ground (`--background`), a raised rounded sheet (`--muted`) carrying a bento of `--card` panels with `--radius-2xl` corners and hairline `--border`. Pill buttons (`--radius-full`). The centered nav pill-CTA. A giant "Tritium" wordmark with the Bezel gradient image clipped into it, the only saturated field besides the hero glow. Montserrat throughout, `--font-mono` for code labels. Small rounded icon squares on the principles row.

STORY: A Bezel user sees their tokens dressed as real components, toggles the context in a hero card and watches the whole site change, reads the four principles (tokens, React Aria, plain CSS, agent ready), then clicks Get started or Browse components.

FIRST VIEWPORT: Sticky header full width; sidebar at left; in the main column, centered, the gradient wordmark at roughly a third of the viewport height, then a two-line headline (second line semibold), then the pill pair "Get started" (primary) and "Browse components", then a muted meta line. Floating live cards hug both edges of the main column (no bleed: the sidebar stays visible by user decision, and bleeding clipped the cards' live text): left, a color-token card and an agent chat asking the Bezel MCP to change a token; right, a context toggle card and a contrast-check card. A soft glow from the pixel-gradient image sits under the cards. The primary action sits centered under the headline.

FORM: astryx.atmeta.com landing and docs structure, pinned by the user. seed: none (pinned) "Can you match this site https://astryx.atmeta.com/". Signature interaction: the hero context card switches the live site context (same as the header switcher). Motion grammar: hero cards rise and settle once on load, staggered; nothing loops; reduced motion shows them at rest.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Docs shell

Astryx docs anatomy: borderless sidebar with section labels and pill active state; content column about 46rem with a large title, muted lead and rule; H2 anchors; labelled code blocks (file or language label row, copy button); right "On this page" rail on a left rule with the active section marked.
