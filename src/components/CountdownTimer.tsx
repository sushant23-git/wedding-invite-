import React, { useEffect, useState } from 'react';
import type { InviteContent } from '../data/inviteData';

interface CountdownTimerProps {
  targetDateIso: string;
  copy: InviteContent['countdown'];
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calculateRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

export const CountdownTimer: React.FC<CountdownTimerProps> = ({
  targetDateIso,
  copy,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() =>
    calculateRemaining(targetDateIso)
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setTimeLeft(calculateRemaining(targetDateIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [targetDateIso]);

  if (timeLeft.completed) {
    return (
      <p className="rounded-xl border border-[#CFC0A4] bg-[#EFE6D6] px-6 py-4 text-center font-serif text-lg font-medium text-[#3F593A]">
        {copy.celebrationBegun}
      </p>
    );
  }

  const units = [
    { value: timeLeft.days, label: copy.days },
    { value: timeLeft.hours, label: copy.hours },
    { value: timeLeft.minutes, label: copy.minutes },
    { value: timeLeft.seconds, label: copy.seconds },
  ];

  return (
    <div
      className="mx-auto grid max-w-sm grid-cols-4 gap-2.5 sm:gap-3"
      role="timer"
      aria-live="polite"
    >
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center rounded-md border border-[#D4C6AA] bg-[#EAE0CC]/75 px-2 py-3 shadow-[inset_0_1px_2px_rgba(90,72,46,0.08)]"
        >
          <span className="font-serif text-2xl font-semibold tabular-nums text-[#3F593A] sm:text-3xl">
            {String(unit.value).padStart(2, '0')}
          </span>
          <span className="mt-1 text-[10px] font-medium tracking-wider text-[#6C6053] uppercase sm:text-[11px]">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
};
