import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { submitToGoogleSheet } from '../googleSheets';
import { coupleNames, wedding } from '../wedding';
import './Rsvp.css';

type Choice = 'accept' | 'decline';

const seals: { value: Choice; word: string; line: string }[] = [
  { value: 'accept', word: 'Joyfully', line: 'accepts' },
  { value: 'decline', word: 'Regretfully', line: 'declines' },
];

export const Rsvp: React.FC = () => {
  const [name, setName] = useState('');
  const [status, setStatus] = useState<Choice | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please write your name on the card.');
    if (!status) return setError('Please press a seal to give your answer.');
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', { name: name.trim(), status });
      setIsSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('The card could not be sent. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="rsvp-post" id="rsvp" aria-labelledby="rsvp-title">
      <small>Kindly reply by {wedding.replyBy}</small>
      <h2 id="rsvp-title">Répondez s'il vous plaît</h2>

      <div className="rsvp-stage">
        <AnimatePresence mode="wait" initial={false}>
          {!isSubmitted ? (
            <motion.form
              key="card"
              className="rsvp-card"
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 30, rotate: -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.2 }}
              viewport={{ once: true }}
              exit={{ y: 120, scale: 0.55, opacity: 0, rotate: 0, transition: { duration: 0.7, ease: [0.6, 0, 0.4, 1] } }}
              transition={{ duration: 0.9 }}
            >
              <svg className="rsvp-stamp" viewBox="0 0 160 200" aria-hidden="true">
                <defs>
                  <linearGradient id="rs-foil" x2="1" y2=".6">
                    <stop stopColor="#a8692f" /><stop offset=".3" stopColor="#fff0b4" />
                    <stop offset=".55" stopColor="#d49a55" /><stop offset=".8" stopColor="#ffefb5" /><stop offset="1" stopColor="#b47b38" />
                  </linearGradient>
                  <clipPath id="rs-arch"><path d="M40 150V78a40 40 0 0 1 80 0v72z" /></clipPath>
                </defs>
                <rect x="10" y="10" width="140" height="180" fill="#5e1726" />
                <rect x="16" y="16" width="128" height="168" fill="#fbf3e2" />
                <rect x="21" y="21" width="118" height="158" fill="none" stroke="url(#rs-foil)" strokeWidth="1.2" />
                <rect x="24" y="24" width="112" height="152" fill="none" stroke="url(#rs-foil)" strokeWidth=".5" />
                <text x="80" y="38" textAnchor="middle" fontFamily="Marcellus SC, serif" fontSize="8" letterSpacing="3" fill="#5e1726">SRI LANKA</text>
                <image href="/couple/seated.webp" x="40" y="38" width="80" height="112" preserveAspectRatio="xMidYMid slice" clipPath="url(#rs-arch)" style={{ filter: 'sepia(.35)' }} />
                <path d="M40 150V78a40 40 0 0 1 80 0v72z" fill="none" stroke="url(#rs-foil)" strokeWidth="2.4" />
                <path d="M35 150V78a45 45 0 0 1 90 0v72" fill="none" stroke="url(#rs-foil)" strokeWidth=".6" />
                <g fill="url(#rs-foil)" transform="translate(80 34)">
                  <path d="M0-4c3 2 3 6 0 8c-3-2-3-6 0-8z" transform="translate(0 -1)" />
                </g>
                <g fill="url(#rs-foil)">
                  <circle cx="35" cy="150" r="2" /><circle cx="125" cy="150" r="2" />
                </g>
                <text x="80" y="166" textAnchor="middle" fontFamily="Pinyon Script, cursive" fontSize="13" fill="#5e1726">{coupleNames}</text>
                <text x="132" y="50" textAnchor="end" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize="11" fill="#5e1726">22·I</text>
                <text x="80" y="176" textAnchor="middle" fontFamily="Marcellus SC, serif" fontSize="5.5" letterSpacing="2" fill="#9a6a3a">MMXXVII</text>
              </svg>
              <svg className="rsvp-postmark" viewBox="0 0 170 90" aria-hidden="true">
                <defs><path id="rs-ring" d="M45 45m-31 0a31 31 0 1 1 62 0a31 31 0 1 1-62 0" /></defs>
                <g fill="none" stroke="currentColor">
                  <circle cx="45" cy="45" r="40" strokeWidth="1.6" />
                  <circle cx="45" cy="45" r="24" strokeWidth=".8" />
                  <path d="M88 28q10-6 20 0t20 0t20 0t20 0M88 40q10-6 20 0t20 0t20 0t20 0M88 52q10-6 20 0t20 0t20 0t20 0M88 64q10-6 20 0t20 0t20 0t20 0" strokeWidth="1.5" />
                </g>
                <text fontFamily="Marcellus SC, serif" fontSize="8" letterSpacing="1.5" fill="currentColor">
                  <textPath href="#rs-ring">KOSGAMA · LAVENRO GARDEN HOTEL ·</textPath>
                </text>
                <text x="45" y="43" textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontWeight="600" fontSize="12" fill="currentColor">22 JAN</text>
                <text x="45" y="55" textAnchor="middle" fontFamily="Marcellus SC, serif" fontSize="8" fill="currentColor">2027</text>
              </svg>

              <p className="rsvp-salute">Dear {coupleNames},</p>

              <label className="rsvp-line">
                <span className="sr-only">Your name</span>
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="your name"
                  autoComplete="name"
                  disabled={isSubmitting}
                />
              </label>

              <fieldset className="rsvp-seals" disabled={isSubmitting}>
                <legend>…would like you to know they</legend>
                {seals.map((s) => (
                  <button
                    key={s.value}
                    type="button"
                    className={`rsvp-seal ${s.value}`}
                    aria-pressed={status === s.value}
                    onClick={() => { setStatus(s.value); setError(null); }}
                  >
                    <i aria-hidden="true">{s.value === 'accept' ? '♥' : '✿'}</i>
                    <b>{s.word}</b> {s.line}
                  </button>
                ))}
              </fieldset>

              <p className="rsvp-sign">…your kind invitation.</p>

              {error && <p className="rsvp-error" role="alert">{error}</p>}

              <button type="submit" className="rsvp-send" disabled={isSubmitting}>
                {isSubmitting ? 'Sealing your card…' : 'Seal & send'}
              </button>
            </motion.form>
          ) : (
            <motion.div
              key="sent"
              className="rsvp-sent"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              role="status"
            >
              <div className="rsvp-envelope" aria-hidden="true">
                <span className="flap" />
                <motion.span
                  className="wax"
                  initial={{ scale: 2.4, opacity: 0, rotate: -40 }}
                  animate={{ scale: 1, opacity: 1, rotate: -8 }}
                  transition={{ delay: 0.55, type: 'spring', stiffness: 260, damping: 14 }}
                >
                  N&amp;S
                </motion.span>
              </div>
              <h3>{status === 'accept' ? 'See you at the Poruwa!' : 'You will be missed'}</h3>
              <p>
                {status === 'accept'
                  ? `Thank you, ${name.trim()}. Your card is on its way to us. We can't wait to celebrate with you.`
                  : `Thank you, ${name.trim()}. We'll keep you close in our hearts on our special day.`}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

