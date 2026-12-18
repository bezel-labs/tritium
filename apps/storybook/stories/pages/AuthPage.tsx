import { PageText } from './PageText';
import { useState } from 'react';
import { Button, Card, CardHeader, CardDescription, CardContent, Form, TextField } from '@bezel-labs/tritium';
import { Brand } from './Brand';

const icons = {
  name: 'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
  email: 'M2 5h20v14H2zM2 5l10 8 10-8',
  password: 'M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3',
};
function Icon({ name }: { name: keyof typeof icons }) {
  return (
    <svg
      aria-hidden="true"
      width="var(--size-4)"
      height="var(--size-4)"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="var(--border-2)"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export function AuthPage({
  initialMode = 'signup',
  plan,
}: {
  plan?: string;
  initialMode?: 'signup' | 'login';
}) {
  const [signup, setSignup] = useState(initialMode === 'signup');
  const [submitted, setSubmitted] = useState(false);
  const [sample, setSample] = useState(0);
  return (
    <PageText as="main" className="wave wave-auth">
      <section>
        <Brand />
        <svg className="wave-art" aria-hidden="true" viewBox="0 0 600 280">
          {Array.from({ length: 83 }, (_, i) => {
            const h = 8 + 110 * Math.pow(Math.sin(i / 26), 2) * (0.35 + 0.65 * Math.abs(Math.cos(i / 5)));
            return (
              <path
                key={i}
                d={`M${i * 7 + 12} ${140 - h}v${2 * h}`}
                stroke="var(--primary)"
                strokeWidth="var(--border-4)"
                strokeLinecap="round"
                opacity="var(--opacity-muted)"
              />
            );
          })}
        </svg>
        <div>
          <PageText variant="h1" scale="9xl">
            Meet your listeners.
          </PageText>
          <PageText scale="3xl">
            See which tracks bring fans back, where they tune in, and how your audience grows.
          </PageText>
        </div>
      </section>
      <div className="wave-stack">
        <Brand />
        <Card>
          <CardHeader>
            <PageText variant="h2" scale="5xl">
              {signup ? 'Create an account' : 'Welcome back'}
            </PageText>
            <CardDescription>
              {signup
                ? plan
                  ? `Try the ${plan} plan with sample data.`
                  : 'Set up your Waveform workspace.'
                : 'Sign in to your Waveform workspace.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="wave-row wave-sample">
              <span>Demo only. Use sample data.</span>
              <Button
                size="sm"
                variant="link"
                onPress={() => {
                  setSample((n) => n + 1);
                  setSubmitted(false);
                }}
              >
                Fill sample
              </Button>
            </div>
            <div
              onChange={() => {
                setSubmitted(false);
              }}
            >
              <Form
                key={String(signup) + sample}
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                {signup && (
                  <TextField
                    label="Name"
                    name="name"
                    defaultValue={sample ? 'Alex Morgan' : ''}
                    autoComplete="off"
                    placeholder="Alex Morgan"
                    startContent={<Icon name="name" />}
                    isRequired
                  />
                )}
                <TextField
                  label="Email"
                  name="email"
                  defaultValue={sample ? 'alex@example.com' : ''}
                  autoComplete="off"
                  type="email"
                  placeholder="alex@example.com"
                  startContent={<Icon name="email" />}
                  isRequired
                />
                <TextField
                  label="Password"
                  name="password"
                  defaultValue={sample ? 'demo-password' : ''}
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter a sample password"
                  startContent={<Icon name="password" />}
                  isRequired
                />
                <Button className="wave-submit" type="submit">
                  {signup ? 'Create account' : 'Sign in'} →
                </Button>
                <PageText role="status">
                  {submitted ? 'Demo complete. No account or session was created.' : null}
                </PageText>
              </Form>
            </div>
          </CardContent>
        </Card>
        <div className="wave-center">
          {signup ? 'Already a member?' : 'New to Waveform?'}{' '}
          <Button
            variant="link"
            onPress={() => {
              setSignup(!signup);
              setSample(0);
              setSubmitted(false);
            }}
          >
            {signup ? 'Sign in' : 'Create an account'}
          </Button>
        </div>
      </div>
    </PageText>
  );
}
