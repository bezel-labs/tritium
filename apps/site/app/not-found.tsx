import { DocPage } from '@/components/doc-page';
import { Pill } from '@/components/pill';

export default function NotFound() {
  return (
    <DocPage>
      <header className="doc-header">
        <h1>Page not found</h1>
        <p className="doc-lead">That page doesn&apos;t exist. Pick one from the list on the left.</p>
      </header>
      <Pill href="/" solid>
        Back home
      </Pill>
    </DocPage>
  );
}
