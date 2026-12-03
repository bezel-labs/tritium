// Tritium has no icon library, so these are small inline 16x16 strokes (same approach as the Sidebar story).
const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d={d} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const OverviewIcon = () => <Icon d="M2.5 2.5h4.5v5H2.5zM9 2.5h4.5v3H9zM9 7.5h4.5v6H9zM2.5 9.5H7v4H2.5z" />;
export const AccountsIcon = () => <Icon d="M1.5 6 8 2.5 14.5 6M3 6.5v5.5M6.5 6.5v5.5M9.5 6.5v5.5M13 6.5v5.5M2 13.5h12" />;
export const TransactionsIcon = () => <Icon d="M2.5 5h10M10 2.5 12.5 5 10 7.5M13.5 11h-10M6 8.5 3.5 11 6 13.5" />;
export const BudgetsIcon = () => <Icon d="M8 2.5a5.5 5.5 0 1 0 5.5 5.5H8zM9.5 2.7A5.5 5.5 0 0 1 13.3 6.5H9.5z" />;
export const ReportsIcon = () => <Icon d="M2.5 13.5h11M4 11V8M7 11V4.5M10 11V6.5M13 11V3" />;
export const SettingsIcon = () => <Icon d="M8 5.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM8 1.5v2M8 12.5v2M1.5 8h2M12.5 8h2" />;
export const WalletIcon = () => <Icon d="M2 4.5h11a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1zM2 4.5l9-2v2M10.5 9h2" />;
export const SavingsIcon = () => <Icon d="M8 2.5v11M5.5 5.2c0-1 1-1.7 2.5-1.7s2.5.7 2.5 1.7S9.5 7 8 7.2 5.5 8 5.5 9.2 6.5 11 8 11s2.5-.7 2.5-1.8" />;
export const CardIcon = () => <Icon d="M1.5 4.5h13v8h-13zM1.5 7.5h13M4 10.5h2" />;
export const TrendIcon = () => <Icon d="M2 12l4-4.5 3 2.5 5-6.5M10 3.5h4V7.5" />;
export const MenuIcon = () => <Icon d="M2 4h12M2 8h12M2 12h12" />;
export const CheckIcon = () => <Icon d="M3 8.5l3.5 3.5L13 4.5" />;
export const CloseIcon = () => <Icon d="M3.5 3.5l9 9M12.5 3.5l-9 9" />;
