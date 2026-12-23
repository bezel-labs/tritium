'use client';

import { Link as AriaLink } from 'react-aria-components';
import { STORYBOOK_URL } from '@/lib/site';
import { CopyButton } from '../code-block';
import { ArrowRight } from '../icons';
import { GUIDE_VIDEOS, VideoPanel } from './video-panel';

// ---------- The guides, in Bezel's own recordings ----------

const GUIDE = {
  lead: 'Style with Bezel',
  body: 'Change a color, font or corner radius in Bezel and watch every Tritium component restyle live. When it looks right, sync the tokens to your project. No component code to touch.',
  note: 'Free to start. No credit card required.',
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
  { title: 'Decide', text: 'Pick colors, type and radii in Bezel’s guides.', detail: 'design-tokens.json' },
  { title: 'Preview', text: 'See every edit on Tritium components as you make it.', detail: 'Live preview' },
  { title: 'Sync', text: 'Pull the tokens into your repo.', detail: 'npx bezel sync' },
  { title: 'Ship', text: 'Every component follows. No code changes.', detail: 'variables.css' },
];

const INSTALL_MCP = 'npx @bezel-labs/bezel-kit@latest install-mcp';

/** Each direction, as the one command that does it. */
const SYNC = [
  { direction: 'Bezel to code', step: 'npx bezel sync' },
  { direction: 'Code to Bezel', step: 'push-design-tokens' },
];

/** Bezel's design guides styling Tritium: try them, then follow the token to production. */
export function BezelSection() {
  return (
    <section className="bezel-section" aria-labelledby="bezel-title">
      <GuideRow />

      <div className="agent-row">
        <div className="agent-row__copy">
          <h3>Sync both ways with the Bezel MCP</h3>
          <p>Your coding agent keeps tokens and code in step, in either direction.</p>
          <div className="agent-row__install">
            <code>{INSTALL_MCP}</code>
            <CopyButton text={INSTALL_MCP} className="agent-row__copy-button" />
          </div>
          <div className="agent-row__links">
            <AriaLink href={STORYBOOK_URL} target="_blank" rel="noreferrer" className="arrow-link">
              Open Storybook <ArrowRight width={14} height={14} />
            </AriaLink>
            <AriaLink href="https://bezel.new" target="_blank" rel="noreferrer" className="arrow-link">
              Meet Bezel <ArrowRight width={14} height={14} />
            </AriaLink>
          </div>
        </div>
        <dl className="sync-directions">
          {SYNC.map((way) => (
            <div key={way.direction} className="sync-direction">
              <dt>{way.direction}</dt>
              <dd>
                <code>{way.step}</code>
              </dd>
            </div>
          ))}
        </dl>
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
