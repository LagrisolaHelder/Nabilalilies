import { useState } from 'react';
import { Check } from 'lucide-react';
import { supabase } from '../lib/supabase';

const benefits = [
  'Early access to new collections',
  'Members-only bundles & offers',
  'Free standard delivery on orders over £40',
];

export default function SignUp() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error

  async function handleSubmit(event) {
    event.preventDefault();
    if (!email) return;
    setStatus('submitting');
    const { error } = await supabase.from('newsletters').insert({ email });
    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setEmail('');
    }
  }

  return (
    <section id="signup" data-reveal className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <div className="rounded-xl border border-border bg-surface p-8 shadow-card md:p-12">
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-12">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-text md:text-3xl">
              Join the Lilies Club
            </h2>
            <p className="mt-3 text-sm text-text-muted md:text-base">
              Sign up for fresh arrivals, member offers and more.
            </p>
            <ul className="mt-6 space-y-3">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm text-text">
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="h-12 w-full rounded-lg border border-border bg-bg px-4 text-sm text-text placeholder:text-text-muted focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            />
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="h-12 w-full rounded-lg bg-accent px-7 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:opacity-50 sm:w-auto"
            >
              {status === 'submitting' ? 'Signing up...' : 'Sign Up'}
            </button>
          </form>
        </div>

        {status === 'success' && (
          <p className="mt-4 text-sm text-green-600">Thanks! You&apos;re on the list.</p>
        )}
        {status === 'error' && (
          <p className="mt-4 text-sm text-red-600">Something went wrong. Please try again.</p>
        )}
      </div>
    </section>
  );
}
