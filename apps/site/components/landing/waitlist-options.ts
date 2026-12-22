/**
 * The homepage sign-up for component updates. These mirror what the Bezel API accepts on
 * POST /email/waitlist, and a check where Tritium is developed fails if they drift apart.
 */

/** The internal list ID for homepage sign-ups; never shown to visitors. */
export const WAITLIST_REASON = 'Tritium Pro Waitlist';

/** Submissions faster than this are treated as bots, so the form waits until it has passed. */
export const FORM_MIN_FILL_MS = 3_000;
