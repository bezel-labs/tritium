import { PageText } from './PageText';
import './pages.css';

export function Brand() {
  return (
    <PageText scale="4xl" as="strong" className="wave-brand">
      <svg aria-hidden="true" width="var(--size-8)" height="var(--size-8)" viewBox="0 0 32 32">
        <rect width="100%" height="100%" rx="var(--radius-lg)" fill="var(--primary)" />
        <path
          d="M6 15v3m5-8v12m5-16v20m5-15v10m5-7v4"
          stroke="var(--primary-foreground)"
          strokeWidth="var(--border-2)"
          strokeLinecap="round"
        />
      </svg>
      Waveform
    </PageText>
  );
}
