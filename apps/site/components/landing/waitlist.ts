import { WAITLIST_REASON } from './waitlist-options';

/** The POST /email/waitlist body: the email, the waitlist, and the two spam checks. */
export const buildWaitlistBody = (email: string, honeypot: string, elapsedMs: number) => ({
  workEmail: email.trim(),
  reasonForContact: WAITLIST_REASON,
  honeypot,
  elapsedMs,
});
