'use client';

import { Link as AriaLink } from 'react-aria-components';
import { STORYBOOK_URL } from '@/lib/site';
import { CopyButton } from '../code-block';
import { ArrowRight } from '../icons';
import { GUIDE_VIDEOS, VideoPanel } from './video-panel';

// ---------- The guides, in Bezel's own recordings ----------

const GUIDE = {
  lead: 'Style with Bezel',
  body: 'Tritium plugs straight into Bezel. Change a color, a font or a corner radius in Bezel’s guides and watch every Tritium component restyle in the live preview as you go. When it looks right, sync the tokens into your project: a full rebrand or a small restyle, with no component code to touch.',
  note: 'Bezel’s Free plan covers most projects: create your design system, use the guides and AI credits, and connect your coding agent over MCP. No credit card required.',
  video: GUIDE_VIDEOS.color,
  alt: 'A looping demo of the Bezel AI assistant taking a color request, generating a palette with color options and updating the live preview to the selected teal.',
  link: { href: 'https://bezel.new', label: 'Start free in Bezel' },
};

/** How Tritium is meant to be styled: Bezel's guides, beside Bezel's own recording of them. */
function GuideRow() {
  return (
    <article className="guide-row">
      <div className="guide-row__copy">
        <h2 id="bezel-title">{GUIDE.lead}</h2>
        <p>{GUIDE.body}</p>
        <p className="guide-row__note">{GUIDE.note}</p>
        <AriaLink href={GUIDE.link.href} target="_blank" rel="noreferrer" className="arrow-link">
          {GUIDE.link.label} <ArrowRight width={14} height={14} />
        </AriaLink>
      </div>
      <VideoPanel video={GUIDE.video} alt={GUIDE.alt} />
    </article>
  );
}

// ---------- The pipeline: how a token reaches a component ----------

const STEPS = [
  {
    title: 'Decide in a guide',
    text: 'Bezel’s guides take one decision at a time, with a live preview and WCAG contrast beside every color.',
    detail: 'design-tokens.json',
  },
  {
    title: 'Preview live',
    text: 'During development, Bezel streams each edit into Tritium’s local Storybook as you make it, before anything reaches the repo.',
    detail: 'Live preview',
  },
  {
    title: 'Sync',
    text: 'Pull the new revision into the repo. Bezel writes the CSS variables, contexts and fonts Tritium reads.',
    detail: 'npx bezel sync',
  },
  {
    title: 'Ship',
    text: 'Every component picks up the new values in every context, and no component code changes.',
    detail: 'variables.css',
  },
];

const INSTALL_MCP = 'npx @bezel-labs/bezel-kit@latest install-mcp';

const SYNC = [
  {
    direction: 'From Bezel to your project',
    text: 'Changes made in Bezel land in design-tokens.json, and every Tritium component follows.',
    steps: ['get-design-tokens-file', 'npx bezel sync'],
  },
  {
    direction: 'From your project to Bezel',
    text: 'Styles you add in code become new tokens; your agent pushes them back to Bezel, new contexts included.',
    steps: ['npx bezel diff --json', 'push-design-tokens'],
  },
];

/** Bezel's design guides styling Tritium: try them, then follow the token to production. */
export function BezelSection() {
  return (
    <section className="bezel-section" aria-labelledby="bezel-title">


      <GuideRow />

      <div className="agent-row">
        <div className="agent-row__copy">
          <h3>Sync both ways with the Bezel MCP</h3>
          <p>
            In a project built on Tritium, your coding agent uses the Bezel MCP server to keep design tokens and code
            in step. It works in both directions, and component code never needs editing.
          </p>
          <div className="agent-row__install">
            <code>{INSTALL_MCP}</code>
            <CopyButton text={INSTALL_MCP} className="agent-row__copy-button" />
          </div>
          <div className="agent-row__links">
            {STORYBOOK_URL && (
              <AriaLink href={STORYBOOK_URL} target="_blank" rel="noreferrer" className="arrow-link">
                Open Storybook <ArrowRight width={14} height={14} />
              </AriaLink>
            )}
            <AriaLink href="https://bezel.new" target="_blank" rel="noreferrer" className="arrow-link">
              Meet Bezel <ArrowRight width={14} height={14} />
            </AriaLink>
          </div>
        </div>
        <div className="sync-directions">
          {SYNC.map((way) => (
            <section key={way.direction} className="sync-direction">
              <h4>{way.direction}</h4>
              <p>{way.text}</p>
              <ol>
                {way.steps.map((step) => (
                  <li key={step}>
                    <code>{step}</code>
                  </li>
                ))}
              </ol>
            </section>
          ))}
          <p className="sync-directions__more">
            Along the way: <code>contrast-check</code>, <code>color-ramp</code>, <code>design-review</code>.
          </p>
        </div>
      </div>

      <ol className="pipeline" aria-label="From Bezel to your components">
        {STEPS.map((step) => (
          <li key={step.title} className="pipeline__step">
            <h3>{step.title}</h3>
            <p>{step.text}</p>
            <code>{step.detail}</code>
          </li>
        ))}
      </ol>
    </section>
  );
}
