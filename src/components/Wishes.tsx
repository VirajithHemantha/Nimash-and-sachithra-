import React, { useState } from 'react';
import { submitToGoogleSheet } from '../googleSheets';
import { coupleNames } from '../wedding';
import './Wishes.css';

/** Guests' wishes go privately to the couple's Google Sheet; they are never shown here. */
export const Wishes: React.FC = () => {
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return setError('Please write your name.');
    if (!message.trim()) return setError('Please write your wish.');
    setState('sending');
    setError('');
    try {
      await submitToGoogleSheet('wishes', { name: name.trim(), message: message.trim() });
      setState('sent');
    } catch (err) {
      console.error(err);
      setError('Your wish could not be sent. Please try again.');
      setState('idle');
    }
  };

  return (
    <section className="wishes" id="wishes" aria-labelledby="wishes-title">
      <small>A note for the couple</small>
      <h2 id="wishes-title">Send Your Wishes</h2>
      {state === 'sent' ? (
        <p className="wishes-thanks" role="status">
          Thank you, {name.trim()}. Your wish has been sent to {coupleNames}.
        </p>
      ) : (
        <form className="wishes-form" onSubmit={handleSubmit} noValidate>
          <label>
            Your name
            <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" maxLength={150} disabled={state === 'sending'} />
          </label>
          <label>
            Your wish
            <textarea value={message} onChange={e => setMessage(e.target.value)} rows={5} maxLength={2000} disabled={state === 'sending'} />
          </label>
          {error && <p className="rsvp-error" role="alert">{error}</p>}
          <button type="submit" className="rsvp-send" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : 'Send wishes'}
          </button>
        </form>
      )}
    </section>
  );
};
