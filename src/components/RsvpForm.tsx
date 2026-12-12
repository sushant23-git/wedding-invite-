import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, Send } from 'lucide-react';
import type { InviteContent } from '../data/inviteData';

interface RsvpFormProps {
  copy: InviteContent['rsvp'];
}

interface StoredRsvp {
  name: string;
  attending: string;
  guests: string;
  message: string;
  submittedAt: string;
}

const STORAGE_KEY = 'royal-grace-mayuresh-anuja-rsvp';

export const RsvpForm: React.FC<RsvpFormProps> = ({ copy }) => {
  const [name, setName] = useState('');
  const [attending, setAttending] = useState('');
  const [guests, setGuests] = useState('1');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<StoredRsvp | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredRsvp;
        setSubmitted(parsed);
        setName(parsed.name);
        setAttending(parsed.attending);
        setGuests(parsed.guests);
        setMessage(parsed.message);
      }
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(copy.validationName);
      return;
    }
    if (!attending) {
      setError(copy.validationStatus);
      return;
    }

    setError(null);
    const payload: StoredRsvp = {
      name: name.trim(),
      attending,
      guests: guests || '1',
      message: message.trim(),
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors
    }

    setSubmitted(payload);
    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.75 },
      colors: ['#3F593A', '#D59A92', '#C9A96E', '#FAF5EA'],
    });
  };

  if (submitted) {
    const selectedOption = copy.attendingOptions.find(
      (opt) => opt.value === submitted.attending
    );

    return (
      <div className="mx-auto max-w-sm rounded-xl border border-[#CFC0A4] bg-[#FAF6EE] px-6 py-7 text-center shadow-xs">
        <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#3F593A]/12 text-[#3F593A]">
          <CheckCircle2 className="h-6 w-6" />
        </div>
        <h3 className="font-serif text-xl font-semibold text-[#3F593A]">
          {copy.thankYouTitle}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#6C6053]">
          {copy.thankYouBody}
        </p>

        <div className="mt-4 space-y-1 rounded-lg border border-[#E2D6C0] bg-[#F4EDE0]/70 px-4 py-3 text-left text-xs text-[#3B332B]">
          <p>
            <span className="font-semibold text-[#3F593A]">
              {copy.nameLabel}:{' '}
            </span>
            {submitted.name}
          </p>
          {selectedOption && (
            <p>
              <span className="font-semibold text-[#3F593A]">
                {copy.attendingLabel}{' '}
              </span>
              {selectedOption.label}
            </p>
          )}
          {submitted.attending !== 'no' && (
            <p>
              <span className="font-semibold text-[#3F593A]">
                {copy.guestsLabel}:{' '}
              </span>
              {submitted.guests}
            </p>
          )}
          {submitted.message && (
            <p className="italic text-[#6C6053]">“{submitted.message}”</p>
          )}
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 cursor-pointer text-xs font-semibold text-[#3F593A] underline decoration-[#3F593A]/40 underline-offset-4 transition-colors hover:text-[#31472D]"
        >
          {copy.editRsvp}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-sm space-y-4 text-start"
      noValidate
    >
      <div>
        <label
          htmlFor="rsvp-name"
          className="mb-1.5 block text-xs font-medium tracking-wide text-[#5B5044]"
        >
          {copy.nameLabel}
        </label>
        <input
          id="rsvp-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={copy.namePlaceholder}
          className="w-full min-h-[44px] rounded-md border border-[#D4C7AF] bg-[#FAF7F0] px-3.5 py-2.5 text-base text-[#3B332B] placeholder:text-[#9D9080] focus:border-[#3F593A] focus:ring-2 focus:ring-[#3F593A]/15 focus:outline-none sm:text-sm"
        />
      </div>

      <div>
        <label
          htmlFor="rsvp-attending"
          className="mb-1.5 block text-xs font-medium tracking-wide text-[#5B5044]"
        >
          {copy.attendingLabel}
        </label>
        <select
          id="rsvp-attending"
          value={attending}
          onChange={(e) => setAttending(e.target.value)}
          className="w-full min-h-[44px] cursor-pointer rounded-md border border-[#D4C7AF] bg-[#FAF7F0] px-3.5 py-2.5 text-base text-[#3B332B] focus:border-[#3F593A] focus:ring-2 focus:ring-[#3F593A]/15 focus:outline-none sm:text-sm"
        >
          <option value="">{copy.attendingPlaceholder}</option>
          {copy.attendingOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      {attending !== 'no' && (
        <div>
          <label
            htmlFor="rsvp-guests"
            className="mb-1.5 block text-xs font-medium tracking-wide text-[#5B5044]"
          >
            {copy.guestsLabel}
          </label>
          <input
            id="rsvp-guests"
            type="number"
            min={1}
            max={12}
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            placeholder={copy.guestsPlaceholder}
            className="w-full min-h-[44px] rounded-md border border-[#D4C7AF] bg-[#FAF7F0] px-3.5 py-2.5 text-base text-[#3B332B] placeholder:text-[#9D9080] focus:border-[#3F593A] focus:ring-2 focus:ring-[#3F593A]/15 focus:outline-none sm:text-sm"
          />
        </div>
      )}

      <div>
        <label
          htmlFor="rsvp-message"
          className="mb-1.5 block text-xs font-medium tracking-wide text-[#5B5044]"
        >
          {copy.messageLabel}
        </label>
        <textarea
          id="rsvp-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={copy.messagePlaceholder}
          className="w-full resize-y rounded-md border border-[#D4C7AF] bg-[#FAF7F0] px-3.5 py-2.5 text-base text-[#3B332B] placeholder:text-[#9D9080] focus:border-[#3F593A] focus:ring-2 focus:ring-[#3F593A]/15 focus:outline-none sm:text-sm"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-[#C28078]/40 bg-[#C28078]/10 px-3 py-2 text-xs font-medium text-[#8B3E36]"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-[#3F593A] px-5 py-3 text-sm font-medium tracking-wide text-[#FAF6EE] shadow-xs transition-colors duration-200 hover:bg-[#31472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F593A]"
      >
        <Send className="h-4 w-4" />
        <span>{copy.submit}</span>
      </button>
    </form>
  );
};
