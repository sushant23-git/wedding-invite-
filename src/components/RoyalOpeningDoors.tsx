import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { INVITE_CONTENT, type Language } from '../data/inviteData';

interface RoyalOpeningDoorsProps {
  lang: Language;
  runKey: number;
  onDoorsOpening: () => void;
  onComplete: () => void;
}

type DoorStage = 'closed' | 'opening' | 'done';

export const RoyalOpeningDoors: React.FC<RoyalOpeningDoorsProps> = ({
  lang,
  runKey,
  onDoorsOpening,
  onComplete,
}) => {
  const [stage, setStage] = useState<DoorStage>('closed');
  const t = INVITE_CONTENT[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) {
      setStage('done');
      onDoorsOpening();
      onComplete();
      return;
    }

    setStage('closed');
  }, [runKey, onDoorsOpening, onComplete]);

  const handleOpenDoors = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    onDoorsOpening();
    window.setTimeout(() => {
      setStage('done');
      onComplete();
    }, 1350);
  };

  if (stage === 'done') return null;

  const isOpening = stage === 'opening';

  return (
    <div
      onClick={handleOpenDoors}
      role="button"
      tabIndex={0}
      aria-label={t.tapToOpen}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDoors();
        }
      }}
      dir={isRtl ? 'rtl' : 'ltr'}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#F4EDE0]/40 select-none focus:outline-none ${
        isOpening ? 'pointer-events-none' : 'cursor-pointer'
      }`}
      style={{ perspective: '1600px' }}
    >
      {/* Sunlit champagne-gold radiance peeking through as doors swing open */}
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,250,238,0.85)_0%,rgba(244,237,224,0.35)_45%,transparent_72%)] transition-opacity duration-700 ${
          isOpening ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Left Royal Cream & Gold Door Wing */}
      <div
        className={`relative h-full w-1/2 origin-left overflow-hidden border-r border-[#C9A25E]/65 shadow-[8px_0_28px_rgba(92,72,44,0.22)] transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening
            ? '[transform:translateX(-100%)_rotateY(-26deg)]'
            : '[transform:translateX(0)_rotateY(0deg)]'
        }`}
      >
        <img
          src="./images/royal-door-cream-wing.jpg"
          alt=""
          aria-hidden="true"
          className="h-full w-[102.5%] max-w-none object-cover object-[100%_45%]"
        />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1 bg-gradient-to-b from-[#B99352]/40 via-[#DFC289] to-[#B99352]/40" />
      </div>

      {/* Right Royal Cream & Gold Door Wing (mirrored for seamless arch symmetry) */}
      <div
        className={`relative h-full w-1/2 origin-right overflow-hidden border-l border-[#C9A25E]/65 shadow-[-8px_0_28px_rgba(92,72,44,0.22)] transition-transform duration-[1300ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening
            ? '[transform:translateX(100%)_rotateY(26deg)]'
            : '[transform:translateX(0)_rotateY(0deg)]'
        }`}
      >
        <div className="h-full w-full -scale-x-100 overflow-hidden">
          <img
            src="./images/royal-door-cream-wing.jpg"
            alt=""
            aria-hidden="true"
            className="h-full w-[102.5%] max-w-none object-cover object-[100%_45%]"
          />
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-[#B99352]/40 via-[#DFC289] to-[#B99352]/40" />
      </div>

      {/* Center Royal Seal & Tap-to-Open Medallion in Royal Grace Cream/Sage/Gold */}
      <div
        className={`pointer-events-none absolute inset-x-0 z-20 flex flex-col items-center justify-center px-6 text-center transition-all duration-500 ${
          isOpening ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div className="relative flex flex-col items-center rounded-3xl border border-[#C9A25E]/65 bg-[#FAF5EA]/94 px-7 py-6 shadow-[0_20px_55px_rgba(72,56,36,0.26),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xs sm:px-10 sm:py-7">
          {/* Corner antique-gold hairline accents */}
          <span className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 border-t border-l border-[#C9A25E]/75" />
          <span className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 border-t border-r border-[#C9A25E]/75" />
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-3.5 w-3.5 border-b border-l border-[#C9A25E]/75" />
          <span className="pointer-events-none absolute right-2.5 bottom-2.5 h-3.5 w-3.5 border-r border-b border-[#C9A25E]/75" />

          {/* Cream & Sage Monogram Crest */}
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#C9A25E]/80 bg-[radial-gradient(circle_at_35%_30%,#FFFDF8_0%,#EFE5D1_85%)] shadow-[0_6px_20px_rgba(168,136,78,0.22)] sm:h-24 sm:w-24">
            <div className="pointer-events-none absolute inset-1.5 rounded-full border border-[#3F593A]/25" />
            <span className="font-script-display whitespace-nowrap text-[26px] leading-none text-[#3F593A] sm:text-[32px]">
              {lang === 'ar' ? 'ز · ن' : 'Z & N'}
            </span>
          </div>

          <p className="mt-3 text-[10px] font-semibold tracking-[0.26em] text-[#7D6A4E] uppercase sm:text-[11px]">
            {t.doorSubtitle}
          </p>

          <h2 className="font-script-display mt-1 text-3xl text-[#3F593A] sm:text-4xl">
            {t.footer.couple}
          </h2>

          {/* Royal Sage & Gold Tap-to-Open Pill */}
          <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#C9A25E]/70 bg-[#3F593A] px-6 py-2.5 text-xs font-semibold tracking-[0.18em] text-[#FAF6EE] uppercase shadow-[0_6px_22px_rgba(63,89,58,0.28)]">
            <Sparkles className="h-3.5 w-3.5 animate-pulse text-[#EBD29A]" />
            <span>{t.tapToOpen}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
