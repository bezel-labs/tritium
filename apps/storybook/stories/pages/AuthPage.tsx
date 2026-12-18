import { useState } from 'react';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Form,
  TextField,
} from '@bezel-labs/tritium';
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
      width="16"
      height="16"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export function AuthPage({ initialMode = 'signup' }: { initialMode?: 'signup' | 'login' }) {
  const [signup, setSignup] = useState(initialMode === 'signup');
  const [submitted, setSubmitted] = useState(false);
  return (
    <main className="wave wave-auth">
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
                strokeWidth="4"
                strokeLinecap="round"
                opacity={0.4 + 0.6 * Math.abs(Math.sin(i / 21))}
              />
            );
          })}
        </svg>
        <div>
          <h1>Meet your listeners.</h1>
          <p>See which tracks bring fans back, where they tune in, and how your audience grows.</p>
        </div>
      </section>
      <div className="wave-stack">
        <Brand />
        <Card>
          <CardHeader>
            <CardTitle>{signup ? 'Create an account' : 'Welcome back'}</CardTitle>
            <CardDescription>
              {signup ? 'Set up your Waveform workspace.' : 'Sign in to your Waveform workspace.'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div onChange={() => setSubmitted(false)}>
              <Form
                key={String(signup)}
                className="wave-stack"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSubmitted(true);
                }}
              >
                {signup && (
                  <TextField
                    label="Name"
                    name="name"
                    autoComplete="name"
                    placeholder="Alex Morgan"
                    startContent={<Icon name="name" />}
                    isRequired
                  />
                )}
                <TextField
                  label="Email"
                  name="email"
                  autoComplete="email"
                  type="email"
                  placeholder="alex@example.com"
                  startContent={<Icon name="email" />}
                  isRequired
                />
                <TextField
                  label="Password"
                  name="password"
                  type="password"
                  autoComplete={signup ? 'new-password' : 'current-password'}
                  placeholder="Enter a sample password"
                  startContent={<Icon name="password" />}
                  isRequired
                />
                <Button type="submit">{signup ? 'Create account' : 'Sign in'} →</Button>
                <small role="status">
                  {submitted
                    ? 'Demo complete. No account or session was created.'
                    : 'Demo only. Use sample details.'}
                </small>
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
              setSubmitted(false);
            }}
          >
            {signup ? 'Sign in' : 'Create an account'}
          </Button>
        </div>
      </div>
    </main>
  );
}
