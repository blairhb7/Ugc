'use client';

import { useState } from 'react';

// Paste your MailerLite form action URL into Vercel as NEXT_PUBLIC_MAILERLITE_FORM_ACTION.
// It looks like: https://assets.mailerlite.com/jsonp/<account-id>/forms/<form-id>/subscribe
const ACTION = process.env.NEXT_PUBLIC_MAILERLITE_FORM_ACTION;

export default function VaultForm({ source }: { source: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  if (!ACTION) {
    return <p className="vaultNote">The Vault signup opens soon.</p>;
  }

  return (
    <form
      className="vaultForm"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = new FormData(form);
        data.append('fields[source]', source);
        data.append('ml-submit', '1');
        data.append('anticsrf', 'true');
        setState('sending');
        try {
          await fetch(ACTION, { method: 'POST', body: data, mode: 'no-cors' });
          setState('done');
          form.reset();
        } catch {
          setState('error');
        }
      }}
    >
      {state === 'done' ? (
        <p className="vaultNote">You're in. Check your inbox to confirm.</p>
      ) : (
        <>
          <input
            className="vaultInput"
            type="email"
            name="fields[email]"
            required
            placeholder="you@email.com"
            aria-label="Email address"
          />
          <button className="btn vaultBtn" type="submit" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Get the Vault'}
          </button>
          {state === 'error' && <p className="vaultNote">That didn't go through. Try again in a minute.</p>}
        </>
      )}
    </form>
  );
}
