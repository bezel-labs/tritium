import './pages.css';

export function Brand() {
  return (
    <strong className="wave-brand">
      <svg aria-hidden="true" width="30" height="30" viewBox="0 0 32 32">
        <rect width="32" height="32" rx="10" fill="var(--primary)" />
        <path
          d="M6 15v3m5-8v12m5-16v20m5-15v10m5-7v4"
          stroke="var(--primary-foreground)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      Waveform
    </strong>
  );
}
