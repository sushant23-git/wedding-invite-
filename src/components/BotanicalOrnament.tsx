import React from 'react';
import {
  CalendarHeart,
  Car,
  Clock,
  Gift,
  Hotel,
  Mail,
  MapPin,
  Shirt,
  Sparkles,
} from 'lucide-react';

export type OrnamentIconType =
  | 'crest'
  | 'sparkle'
  | 'clock'
  | 'pin'
  | 'dress'
  | 'henna'
  | 'shuttle'
  | 'hotel'
  | 'gift'
  | 'mail';

const ICON_MAP: Record<OrnamentIconType, React.ReactNode> = {
  crest: (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4 text-[#3F593A]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path
        d="M12 3c1.8 2.6 4.2 4 6.5 4-1.5 2.4-1.5 5.4 0 7.8-2.3 0-4.7 1.4-6.5 4-1.8-2.6-4.2-4-6.5-4 1.5-2.4 1.5-5.4 0-7.8 2.3 0 4.7-1.4 6.5-4Z"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" fill="currentColor" stroke="none" />
    </svg>
  ),
  sparkle: <Sparkles className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  clock: <Clock className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  pin: <MapPin className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  dress: <Shirt className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  henna: <CalendarHeart className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  shuttle: <Car className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  hotel: <Hotel className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  gift: <Gift className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
  mail: <Mail className="h-4 w-4 text-[#3F593A]" strokeWidth={1.6} />,
};

export const SectionBadge: React.FC<{ icon: OrnamentIconType }> = ({ icon }) => (
  <div className="mb-2 flex items-center justify-center">
    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#CFC0A4] bg-[#F8F3E8]/90 shadow-xs">
      {ICON_MAP[icon]}
    </div>
  </div>
);

export const FlourishDivider: React.FC<{ compact?: boolean }> = ({
  compact = false,
}) => (
  <div
    className={`flex items-center justify-center gap-3 ${
      compact ? 'my-2.5 sm:my-3' : 'my-4 sm:my-5'
    }`}
    aria-hidden="true"
  >
    <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#C9B89A] sm:w-16" />
    <svg
      viewBox="0 0 36 16"
      className="h-3.5 w-8 text-[#8D7C62]"
      fill="none"
    >
      <path
        d="M2 8c5-4 9-4 13 0 4-4 8-4 13 0"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <circle cx="18" cy="8" r="2.2" fill="#3F593A" />
      <circle cx="7" cy="8" r="1.2" fill="#C28078" />
      <circle cx="29" cy="8" r="1.2" fill="#C28078" />
    </svg>
    <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#C9B89A] sm:w-16" />
  </div>
);

/**
 * Refined watercolor botanical vine border running along the left and right
 * edges of the invitation body. Uses radial/linear feather masks and high
 * brightness/multiply blending so the ivory tile background vanishes completely.
 */
export const FloralSideBorders: React.FC = () => {
  const vineStyle: React.CSSProperties = {
    backgroundImage: "url('./images/floral-vine.jpg')",
    backgroundRepeat: 'repeat-y',
    backgroundPosition: 'left top',
    backgroundSize: '108px auto',
  };

  const combinedMask =
    'linear-gradient(to right, black 0%, black 52%, transparent 96%), linear-gradient(to bottom, transparent 0%, black 3%, black 97%, transparent 100%)';

  return (
    <>
      <div
        className="pointer-events-none absolute top-14 bottom-14 left-0 z-10 w-8 overflow-hidden brightness-[1.06] contrast-[1.08] opacity-75 mix-blend-multiply sm:w-12 sm:opacity-90"
        style={{
          ...vineStyle,
          maskImage: combinedMask,
          maskComposite: 'intersect',
          WebkitMaskImage: combinedMask,
          WebkitMaskComposite: 'source-in',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-14 right-0 bottom-14 z-10 w-8 -scale-x-100 overflow-hidden brightness-[1.06] contrast-[1.08] opacity-75 mix-blend-multiply sm:w-12 sm:opacity-90"
        style={{
          ...vineStyle,
          maskImage: combinedMask,
          maskComposite: 'intersect',
          WebkitMaskImage: combinedMask,
          WebkitMaskComposite: 'source-in',
        }}
        aria-hidden="true"
      />
    </>
  );
};

export const CornerFloralCluster: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
}> = ({ position }) => {
  const transformClass =
    position === 'top-left'
      ? 'top-0 left-0'
      : position === 'top-right'
        ? 'top-0 right-0 -scale-x-100'
        : position === 'bottom-left'
          ? 'bottom-0 left-0 -scale-y-100'
          : 'bottom-0 right-0 -scale-x-100 -scale-y-100';

  return (
    <img
      src="./images/floral-corner.jpg"
      alt=""
      aria-hidden="true"
      style={{
        maskImage:
          'radial-gradient(circle at top left, black 50%, transparent 88%)',
        WebkitMaskImage:
          'radial-gradient(circle at top left, black 50%, transparent 88%)',
      }}
      className={`pointer-events-none absolute z-20 h-20 w-20 object-contain brightness-[1.05] contrast-[1.06] mix-blend-multiply opacity-85 select-none sm:h-32 sm:w-32 sm:opacity-90 ${transformClass}`}
    />
  );
};
