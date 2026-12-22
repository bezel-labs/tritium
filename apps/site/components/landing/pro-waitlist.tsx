'use client';

import { Button, Form, TextField } from '@bezel-labs/tritium';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { BEZEL_API_URL } from '@/lib/site';
import { buildWaitlistBody } from './waitlist';
import { FORM_MIN_FILL_MS } from './waitlist-options';

type State = 'idle' | 'sending' | 'done' | 'error';

/** One email field and a button: the whole Tritium Pro waitlist sign-up. */
export function WaitlistSignup({ className, size = 'default' }: { className?: string; size?: 'sm' | 'default' }) {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [state, setState] = useState<State>('idle');

  // The fill time is measured from mount, as a delta, so a wrong system clock can't flag a person
  const mountedAt = useRef(0);
  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    const wait = FORM_MIN_FILL_MS - (Date.now() - mountedAt.current);
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    try {
      const response = await fetch(`${BEZEL_API_URL}/email/waitlist`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(buildWaitlistBody(email, honeypot, Date.now() - mountedAt.current)),
      });
      setState(response.ok ? 'done' : 'error');
    } catch {
      setState('error');
    }
  };

  if (state === 'done') {
    return (
      <p className={['waitlist-signup__done', className].filter(Boolean).join(' ')} role="status">
        You’re on the list. We’ll email you when Tritium Pro opens.
      </p>
    );
  }

  return (
    <Form
      className={['waitlist-signup', size === 'sm' && 'waitlist-signup--sm', className].filter(Boolean).join(' ')}
      onSubmit={submit}
    >
      <div className="waitlist-signup__row">
        <TextField
          aria-label="Work email"
          className="waitlist-signup__field"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          size={size}
          isRequired
          errorMessage={(v) => (v.validationDetails.typeMismatch ? 'Enter a valid email address.' : 'Enter your email to join.')}
          value={email}
          onChange={setEmail}
        />
        <Button type="submit" size={size} isPending={state === 'sending'}>
          Join the waitlist
        </Button>
      </div>
      {/* Honeypot: hidden from people and screen readers; only bots fill it in */}
      <div className="waitlist-signup__honeypot" aria-hidden="true">
        <label>
          Company website
          <input
            type="text"
            name="honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </label>
      </div>
      {state === 'error' && (
        <p className="waitlist-signup__error" role="alert">
          That didn’t go through. Check the email and try again.
        </p>
      )}
    </Form>
  );
}

/** The homepage's Tritium Pro section: what Pro is, and the same one-field sign-up as the hero. */
export function ProWaitlist() {
  return (
    <section id="waitlist" className="waitlist" aria-labelledby="waitlist-title">
      <h2 id="waitlist-title">Tritium Pro is on the way</h2>
      <p>
        More components and complete page blocks, built the same way as the free library and installed with the
        shadcn CLI. Join the waitlist and we’ll email you when it opens.
      </p>
      <WaitlistSignup />
    </section>
  );
}
