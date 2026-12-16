import type { Metadata } from 'next';
import { DocPage } from '@/components/doc-page';

export const metadata: Metadata = {
  title: 'Code of conduct',
  description: 'Community standards for Tritium, how to report a concern and how maintainers respond.',
};

export default function CodeOfConductPage() {
  return (
    <DocPage
      toc={[
        { id: 'participation', label: 'Working together' },
        { id: 'unacceptable-conduct', label: 'Unacceptable conduct' },
        { id: 'reporting', label: 'Report a concern' },
        { id: 'enforcement', label: 'How we respond' },
      ]}
    >
      <header className="doc-header">
        <h1>Code of conduct</h1>
        <p className="doc-lead">
          Everyone is welcome in the Tritium community. This code applies to contributors, users and maintainers
          in project spaces and when representing Tritium in public.
        </p>
      </header>

      <h2 id="participation">Working together</h2>
      <p>
        Treat people of every background, identity, ability and experience level with respect. In issues,
        discussions and pull requests, give people room to ask questions and explain your reasoning.
        When reviewing a change, describe the problem you see and suggest a way to improve it.
      </p>
      <p>
        Respect personal boundaries. If someone asks you to stop contacting them, stop. If your words or
        actions hurt someone, listen, apologize and change your behavior.
      </p>

      <h2 id="unacceptable-conduct">Unacceptable conduct</h2>
      <p>
        We do not tolerate harassment, discrimination, personal attacks, threats, intimidation, sexualized
        comments or imagery, or unwanted sexual attention. Sharing private information without permission
        and retaliating against anyone who raises a concern are also prohibited.
      </p>

      <h2 id="reporting">Report a concern</h2>
      <p>
        If you experience or witness a violation, email <a href="mailto:support@bezel.new">support@bezel.new</a>{' '}
        privately. Include what happened, when and where it happened, and any links or screenshots you feel
        comfortable sharing. Please keep sensitive details out of public issues.
      </p>

      <h2 id="enforcement">How we respond</h2>
      <p>
        Maintainers review reports, hear from those involved and share details only with people who need them
        to address the concern. Anyone involved in the incident must step aside from reviewing the report.
      </p>
      <p>
        Depending on the severity and any previous incidents, maintainers may remove content, issue a warning,
        restrict participation temporarily or permanently ban someone from the project.
      </p>
    </DocPage>
  );
}
