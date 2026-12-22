import React, { useEffect, useState } from 'react';
import { Check, Copy, Link2 } from 'lucide-react';
import { getDisplayName, getInvitationLink, prefixes, type Prefix } from '../guest';
import { coupleNames } from '../wedding';

const buildMessage = (displayName: string, link: string) => `Dear ${displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${coupleNames}`;

const field = 'w-full p-3 rounded-lg border border-stone-300 bg-white text-stone-800 outline-none focus:border-[#7a1f2b] focus:ring-2 focus:ring-[#7a1f2b]/20';
const copyButton = 'flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#225740] text-[#225740] font-medium enabled:hover:bg-[#225740] enabled:hover:text-white transition-colors disabled:border-stone-200 disabled:text-stone-400 disabled:cursor-not-allowed';

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<Prefix>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [link, setLink] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState<{ text: string; ok: boolean } | null>(null);

  const displayName = getDisplayName(prefix, guestName);
  const message = link && buildMessage(displayName, link);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2500);
    return () => window.clearTimeout(timer);
  }, [notice]);

  // A changed guest needs a new link, so the old one can't be copied by mistake.
  const edit = (change: () => void) => {
    change();
    setLink('');
    setError('');
  };

  const generate = (event: React.FormEvent) => {
    event.preventDefault();
    if (!displayName) return setError('Please enter a guest name.');
    setLink(getInvitationLink(window.location.origin, displayName));
  };

  const copy = async (text: string, success: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setNotice({ text: success, ok: true });
    } catch {
      setNotice({ text: 'Could not copy. Please select the text and copy it.', ok: false });
    }
  };

  return (
    <div className="min-h-screen bg-[#faf0df] px-4 py-10 text-stone-800" style={{ fontFamily: 'system-ui, sans-serif' }}>
      <main className="max-w-xl mx-auto bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-[#d4af6e]/40">
        <header className="text-center mb-8">
          <p className="text-4xl text-[#7a1f2b]" style={{ fontFamily: "'Pinyon Script', cursive" }}>{coupleNames}</p>
          <h1 className="mt-2 text-lg font-semibold" style={{ fontFamily: 'inherit' }}>Invitation Link Generator</h1>
        </header>

        <form onSubmit={generate} className="space-y-5" noValidate>
          <div>
            <label htmlFor="prefix" className="block mb-1.5 text-sm font-medium">Select Prefix</label>
            <select id="prefix" className={field} value={prefix}
              onChange={e => { const value = e.target.value as Prefix; edit(() => setPrefix(value)); }}>
              {prefixes.map(p => <option key={p}>{p}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="guest" className="block mb-1.5 text-sm font-medium">Guest Name</label>
            <input id="guest" className={field} value={guestName} placeholder="e.g. Sanjaya" maxLength={100} autoComplete="off"
              aria-invalid={!!error} aria-describedby={error ? 'guest-error' : undefined}
              onChange={e => { const value = e.target.value; edit(() => setGuestName(value)); }} />
            {error && <p id="guest-error" role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
          </div>

          {displayName && (
            <div className="rounded-lg bg-[#fff9eb] border border-[#d4af6e]/50 p-4 text-sm space-y-1.5 wrap-anywhere">
              <p className="font-medium">Preview</p>
              <p>Message: Dear {displayName} ❤️</p>
              <p>Invitation: We cordially invite {displayName} to celebrate our special day with us.</p>
            </div>
          )}

          <button type="submit" className="w-full flex items-center justify-center gap-2 py-3.5 rounded-lg bg-[#7a1f2b] text-white font-medium hover:bg-[#5e1726] transition-colors">
            <Link2 size={18} /> Generate Link
          </button>
        </form>

        {link && (
          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="link" className="block mb-1.5 text-sm font-medium">Generated Link</label>
              <textarea id="link" readOnly rows={2} value={link} onFocus={e => e.target.select()}
                className={field + ' resize-none text-sm break-all'} />
            </div>
            <div>
              <label htmlFor="message" className="block mb-1.5 text-sm font-medium">Invitation Message</label>
              <textarea id="message" readOnly rows={15} value={message} className={field + ' resize-none text-sm'} />
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-col sm:flex-row gap-3">
          <button type="button" className={copyButton} disabled={!link} onClick={() => copy(link, 'Link copied!')}>
            <Copy size={17} /> Copy Link Only
          </button>
          <button type="button" className={copyButton} disabled={!link} onClick={() => copy(message, 'Message copied!')}>
            <Copy size={17} /> Copy Full Message
          </button>
        </div>
      </main>

      <div role="status" className="fixed inset-x-4 bottom-6 flex justify-center pointer-events-none">
        {notice && (
          <p className={`flex items-center gap-2 px-5 py-3 rounded-full text-white shadow-lg ${notice.ok ? 'bg-[#225740]' : 'bg-red-800'}`}>
            {notice.ok && <Check size={17} />} {notice.text}
          </p>
        )}
      </div>
    </div>
  );
};
