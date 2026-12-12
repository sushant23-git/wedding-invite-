import { useCallback, useEffect, useState } from 'react';
import {
  ArrowUp,
  Check,
  ChevronDown,
  Copy,
  Globe,
  Music,
  RotateCcw,
  VolumeX,
} from 'lucide-react';
import {
  CornerFloralCluster,
  FloralSideBorders,
  FlourishDivider,
  SectionBadge,
} from './components/BotanicalOrnament';
import { CountdownTimer } from './components/CountdownTimer';
import { RevealOnScroll } from './components/RevealOnScroll';
import { RoyalOpeningDoors } from './components/RoyalOpeningDoors';
import { RsvpForm } from './components/RsvpForm';
import { ScratchHeart } from './components/ScratchHeart';
import { VenueMapCard } from './components/VenueMapCard';
import {
  EVENT_ISO_START,
  INVITE_CONTENT,
  type Language,
} from './data/inviteData';
import { ambientAudio } from './utils/ambientAudio';

export function App() {
  const [lang, setLang] = useState<Language>('en');
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [heroEntered, setHeroEntered] = useState(false);
  const [doorRunKey, setDoorRunKey] = useState(0);
  const [showDoors, setShowDoors] = useState(true);

  const t = INVITE_CONTENT[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
  }, [lang, isRtl]);

  useEffect(() => {
    return () => {
      ambientAudio.stop();
    };
  }, []);

  const handleDoorsOpening = useCallback(() => {
    setHeroEntered(true);
  }, []);

  const handleDoorsComplete = useCallback(() => {
    setShowDoors(false);
  }, []);

  const handleReplayDoors = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setHeroEntered(false);
    setShowDoors(true);
    setDoorRunKey((k) => k + 1);
  };

  const handleToggleMusic = () => {
    const nextState = ambientAudio.toggle();
    setMusicPlaying(nextState);
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(t.accommodation.code);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } catch {
      setCopiedCode(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToWelcome = () => {
    document
      .getElementById('welcome-section')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      className="relative min-h-screen overflow-x-hidden bg-[#E7DECB]"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      {/* Opening Royal Doors Intro */}
      {showDoors && (
        <RoyalOpeningDoors
          lang={lang}
          runKey={doorRunKey}
          onDoorsOpening={handleDoorsOpening}
          onComplete={handleDoorsComplete}
        />
      )}

      {/* Ambient blurred full-viewport backdrop on wide desktop screens */}
      <div
        className="pointer-events-none fixed inset-0 hidden opacity-35 sm:block"
        aria-hidden="true"
      >
        <img
          src="./images/hero-palace.jpg"
          alt=""
          className="h-full w-full scale-110 object-cover blur-2xl"
        />
        <div className="absolute inset-0 bg-[#E7DECB]/70" />
      </div>

      {/* Main Centered Royal Invitation Scroll */}
      <main className="paper-surface relative mx-auto w-full max-w-[600px] overflow-hidden border-[#D5C7AE] shadow-[0_24px_70px_-20px_rgba(59,51,43,0.3)] sm:border-x">
        {/* Top Floating Controls */}
        <div
          className={`absolute top-3.5 right-3.5 left-3.5 z-30 flex items-center justify-between gap-2 transition-all duration-700 sm:top-4 sm:right-4 sm:left-4 ${
            heroEntered
              ? 'translate-y-0 opacity-100'
              : '-translate-y-3 opacity-0'
          }`}
          style={{ transitionDelay: heroEntered ? '450ms' : '0ms' }}
        >
          <button
            type="button"
            onClick={handleToggleMusic}
            aria-pressed={musicPlaying}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CFC0A4]/85 bg-[#FAF6EE]/92 px-3 py-1.5 text-xs font-medium text-[#3F593A] shadow-xs backdrop-blur-xs transition-colors duration-200 hover:bg-[#FAF6EE]"
          >
            {musicPlaying ? (
              <Music className="h-3.5 w-3.5 animate-pulse text-[#3F593A]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#6C6053]" />
            )}
            <span>{musicPlaying ? t.musicMute : t.musicPlay}</span>
          </button>

          <button
            type="button"
            onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
            className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full bg-[#3F593A] px-3.5 py-1.5 text-xs font-medium text-[#FAF6EE] shadow-sm transition-colors duration-200 hover:bg-[#31472D]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{t.langLabel}</span>
          </button>
        </div>

        {/* PAGE 1 HERO: Full-viewport height (100dvh) on all screen sizes */}
        <header className="relative flex h-[100dvh] min-h-[580px] max-h-[980px] w-full flex-col justify-between overflow-hidden">
          <img
            src="./images/hero-palace.jpg"
            alt="Royal palace garden courtyard framed by champagne silk curtains"
            className={`absolute inset-0 h-full w-full object-cover object-[50%_72%] transition-transform duration-[1400ms] ease-out ${
              heroEntered ? 'scale-100' : 'scale-108'
            }`}
          />

          {/* Soft sunbeam glow over archway */}
          <div
            className="animate-sunbeam pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_34%,rgba(255,252,244,0.72)_0%,transparent_60%)]"
            aria-hidden="true"
          />

          {/* Subtle gradient blend into parchment at bottom edge */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F4EDE0] via-[#F4EDE0]/70 to-transparent"
            aria-hidden="true"
          />

          {/* Hero Couple Overlay centered cleanly in upper archway sky */}
          <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-10 pt-14 pb-[25dvh] text-center sm:px-16 sm:pt-16 sm:pb-[24dvh]">
            <div
              className={`flex flex-col items-center transition-all duration-700 ease-out ${
                heroEntered
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-5 opacity-0'
              }`}
              style={{ transitionDelay: heroEntered ? '180ms' : '0ms' }}
            >
              <SectionBadge icon="crest" />
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#5B5044] uppercase sm:text-sm">
                {t.eyebrow}
              </p>
              <FlourishDivider compact />
            </div>

            <div
              className={`transition-all duration-700 ease-out ${
                heroEntered
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-6 scale-95 opacity-0'
              }`}
              style={{ transitionDelay: heroEntered ? '340ms' : '0ms' }}
            >
              <h1 className="font-script-display mt-0.5 text-[46px] leading-none text-[#3F593A] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] sm:text-6xl">
                {t.groomName}
              </h1>
              <p className="mt-1 text-xs font-medium text-[#4D4236] sm:text-sm">
                {t.groomLineage}
              </p>
              <p className="text-[11px] text-[#6C6053] sm:text-xs">
                {t.groomCredentials}
              </p>
            </div>

            <span
              className={`my-1.5 font-serif text-base italic text-[#8D7C62] transition-all duration-500 sm:my-2.5 sm:text-lg ${
                heroEntered ? 'scale-100 opacity-100' : 'scale-75 opacity-0'
              }`}
              style={{ transitionDelay: heroEntered ? '460ms' : '0ms' }}
            >
              {t.ampersand}
            </span>

            <div
              className={`transition-all duration-700 ease-out ${
                heroEntered
                  ? 'translate-y-0 scale-100 opacity-100'
                  : 'translate-y-6 scale-95 opacity-0'
              }`}
              style={{ transitionDelay: heroEntered ? '560ms' : '0ms' }}
            >
              <h2 className="font-script-display text-[46px] leading-none text-[#3F593A] drop-shadow-[0_1px_1px_rgba(255,255,255,0.85)] sm:text-6xl">
                {t.brideName}
              </h2>
              <p className="mt-1 text-xs font-medium text-[#4D4236] sm:text-sm">
                {t.brideLineage}
              </p>
              <p className="text-[11px] text-[#6C6053] sm:text-xs">
                {t.brideCredentials}
              </p>
            </div>
          </div>

          {/* Bottom Scroll Cue */}
          <div
            className={`relative z-20 flex justify-center pb-4 transition-all duration-700 sm:pb-5 ${
              heroEntered
                ? 'translate-y-0 opacity-100'
                : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: heroEntered ? '750ms' : '0ms' }}
          >
            <button
              type="button"
              onClick={scrollToWelcome}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#CFC0A4]/90 bg-[#FAF6EE]/90 px-4 py-1.5 text-[11px] font-medium tracking-wider text-[#3F593A] uppercase shadow-xs backdrop-blur-xs transition-colors hover:bg-[#FAF6EE]"
            >
              <span>{t.scrollCue}</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </button>
          </div>
        </header>

        {/* BODY: Botanical Watercolor Bordered Editorial Invitation
            Padding px-11 (44px) on mobile & sm:px-20 (80px) on wider screens
            strictly clears the w-8 / sm:w-12 floral vine borders on all screen sizes */}
        <div
          id="welcome-section"
          className="relative px-11 pt-12 pb-16 sm:px-20 sm:pt-14 sm:pb-20"
        >
          <FloralSideBorders />
          <CornerFloralCluster position="top-left" />
          <CornerFloralCluster position="top-right" />
          <CornerFloralCluster position="bottom-left" />
          <CornerFloralCluster position="bottom-right" />

          <div className="relative z-20 mx-auto w-full max-w-[340px] space-y-12 text-center sm:max-w-[420px] sm:space-y-14">
            {/* Welcome Message */}
            <RevealOnScroll>
              <section aria-label="Welcome" className="pt-2">
                <FlourishDivider compact />
                <p className="mx-auto max-w-xs font-serif text-[15px] leading-relaxed text-[#463C32] sm:max-w-sm sm:text-[17px]">
                  {t.welcomeMessage}
                </p>
                <FlourishDivider compact />
              </section>
            </RevealOnScroll>

            {/* Scratch to Reveal */}
            <RevealOnScroll>
              <section id="scratch-reveal" aria-labelledby="heading-scratch">
                <SectionBadge icon="sparkle" />
                <h2
                  id="heading-scratch"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.scratch.heading}
                </h2>
                <FlourishDivider compact />
                <ScratchHeart copy={t.scratch} isRtl={isRtl} />
              </section>
            </RevealOnScroll>

            {/* Romantic Candlelit Reception Vignette */}
            <RevealOnScroll>
              <section aria-label="Wedding Floral Vignette">
                <div className="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-[#D4C6AA] bg-[#FAF6EE] p-1.5 shadow-sm">
                  <div className="relative overflow-hidden rounded-md">
                    <img
                      src="./images/floral-vignette.jpg"
                      alt="Sunlit royal wedding floral table centerpiece with roses and candles"
                      className="h-44 w-full object-cover sm:h-52"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#3B332B]/15 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </section>
            </RevealOnScroll>

            {/* Counting Down to Forever */}
            <RevealOnScroll>
              <section id="countdown" aria-labelledby="heading-countdown">
                <h2
                  id="heading-countdown"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.countdown.heading}
                </h2>
                <FlourishDivider compact />
                <CountdownTimer
                  targetDateIso={EVENT_ISO_START}
                  copy={t.countdown}
                />
              </section>
            </RevealOnScroll>

            {/* Program Timeline */}
            <RevealOnScroll>
              <section id="timeline" aria-labelledby="heading-timeline">
                <SectionBadge icon="clock" />
                <h2
                  id="heading-timeline"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.timeline.heading}
                </h2>
                <FlourishDivider compact />

                <div className="mx-auto w-full max-w-sm space-y-6">
                  {t.timeline.groups.map((group) => (
                    <div key={group.date} className="space-y-3">
                      <h3 className="text-xs font-semibold tracking-[0.14em] text-[#5E5245] uppercase">
                        {group.date}
                      </h3>
                      <div className="space-y-3">
                        {group.events.map((ev) => (
                          <div
                            key={`${group.date}-${ev.time}-${ev.title}`}
                            className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-2.5 text-sm sm:gap-3"
                          >
                            <span className="min-w-0 text-end text-xs font-semibold text-[#3F593A] sm:text-sm">
                              {ev.time}
                            </span>
                            <span
                              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C28078]"
                              aria-hidden="true"
                            />
                            <div className="min-w-0 text-start">
                              <p className="font-serif text-[15px] font-semibold text-[#3B332B] sm:text-base">
                                {ev.title}
                              </p>
                              {ev.subtitle && (
                                <p className="text-xs text-[#6C6053]">
                                  {ev.subtitle}
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>

            {/* Venue */}
            <RevealOnScroll>
              <section id="venue" aria-labelledby="heading-venue">
                <SectionBadge icon="pin" />
                <h2
                  id="heading-venue"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.venue.heading}
                </h2>
                <FlourishDivider compact />
                <VenueMapCard copy={t.venue} />
              </section>
            </RevealOnScroll>

            {/* Dress Code */}
            <RevealOnScroll>
              <section id="dress-code" aria-labelledby="heading-dress">
                <SectionBadge icon="dress" />
                <h2
                  id="heading-dress"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.dressCode.heading}
                </h2>
                <FlourishDivider compact />

                <div className="mx-auto max-w-xs space-y-5">
                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#3F593A]">
                      {t.dressCode.womenLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#5B5044]">
                      {t.dressCode.womenDesc}
                    </p>
                    <div
                      className="mt-2.5 flex items-center justify-center gap-2"
                      aria-hidden="true"
                    >
                      <span className="h-3.5 w-3.5 rounded-full border border-[#CFC0A4] bg-[#E8C5C0]" />
                      <span className="h-3.5 w-3.5 rounded-full border border-[#CFC0A4] bg-[#D9D1E4]" />
                      <span className="h-3.5 w-3.5 rounded-full border border-[#CFC0A4] bg-[#3F593A]" />
                      <span className="h-3.5 w-3.5 rounded-full border border-[#CFC0A4] bg-[#1F4E5F]" />
                      <span className="h-3.5 w-3.5 rounded-full border border-[#CFC0A4] bg-[#7A2E3A]" />
                    </div>
                  </div>

                  <div>
                    <h3 className="font-serif text-base font-semibold text-[#3F593A]">
                      {t.dressCode.menLabel}
                    </h3>
                    <p className="mt-1 text-sm text-[#5B5044]">
                      {t.dressCode.menDesc}
                    </p>
                  </div>
                </div>
              </section>
            </RevealOnScroll>

            {/* Pre-Wedding Events */}
            <RevealOnScroll>
              <section id="pre-wedding" aria-labelledby="heading-pre-wedding">
                <SectionBadge icon="henna" />
                <h2
                  id="heading-pre-wedding"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.preWedding.heading}
                </h2>
                <FlourishDivider compact />

                <div className="mx-auto w-full max-w-sm space-y-5">
                  {t.preWedding.groups.map((group) => (
                    <div key={group.date} className="space-y-2.5">
                      <h3 className="text-xs font-semibold tracking-[0.14em] text-[#5E5245] uppercase">
                        {group.date}
                      </h3>
                      {group.events.map((ev) => (
                        <div
                          key={`${group.date}-${ev.title}`}
                          className="grid grid-cols-[1fr_auto_1fr] items-baseline gap-2.5 text-sm sm:gap-3"
                        >
                          <span className="min-w-0 text-end text-xs font-semibold text-[#3F593A] sm:text-sm">
                            {ev.time}
                          </span>
                          <span
                            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A25E]"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 text-start">
                            <p className="font-serif text-[15px] font-semibold text-[#3B332B] sm:text-base">
                              {ev.title}
                            </p>
                            {ev.subtitle && (
                              <p className="text-xs text-[#6C6053]">
                                {ev.subtitle}
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </section>
            </RevealOnScroll>

            {/* Transportation */}
            <RevealOnScroll>
              <section id="transportation" aria-labelledby="heading-transport">
                <SectionBadge icon="shuttle" />
                <h2
                  id="heading-transport"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.transportation.heading}
                </h2>
                <FlourishDivider compact />
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#5B5044] sm:max-w-sm">
                  {t.transportation.description}
                </p>
              </section>
            </RevealOnScroll>

            {/* Accommodation */}
            <RevealOnScroll>
              <section
                id="accommodation"
                aria-labelledby="heading-accommodation"
              >
                <SectionBadge icon="hotel" />
                <h2
                  id="heading-accommodation"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.accommodation.heading}
                </h2>
                <FlourishDivider compact />
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#5B5044] sm:max-w-sm">
                  {t.accommodation.descriptionPrefix}
                  <span className="font-semibold text-[#3F593A]">
                    {t.accommodation.code}
                  </span>
                  {t.accommodation.descriptionSuffix}
                </p>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="mt-3 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[#CFC0A4] bg-[#FAF6EE] px-4 py-1.5 text-xs font-medium text-[#3F593A] transition-colors hover:bg-[#EFE6D6]"
                >
                  {copiedCode ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>{t.accommodation.copied}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>
                        {t.accommodation.copyCode}: {t.accommodation.code}
                      </span>
                    </>
                  )}
                </button>
              </section>
            </RevealOnScroll>

            {/* Gifts */}
            <RevealOnScroll>
              <section id="gifts" aria-labelledby="heading-gifts">
                <SectionBadge icon="gift" />
                <h2
                  id="heading-gifts"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.gifts.heading}
                </h2>
                <FlourishDivider compact />
                <p className="mx-auto max-w-xs text-sm leading-relaxed text-[#5B5044] sm:max-w-sm">
                  {t.gifts.description}
                </p>
              </section>
            </RevealOnScroll>

            {/* RSVP */}
            <RevealOnScroll>
              <section id="rsvp" aria-labelledby="heading-rsvp">
                <SectionBadge icon="mail" />
                <h2
                  id="heading-rsvp"
                  className="font-script-display text-[34px] text-[#3F593A] sm:text-[42px]"
                >
                  {t.rsvp.heading}
                </h2>
                <FlourishDivider compact />
                <RsvpForm copy={t.rsvp} />
              </section>
            </RevealOnScroll>

            {/* Closing Sign-off */}
            <RevealOnScroll>
              <footer className="pt-4 pb-6">
                <p className="font-script-display text-3xl text-[#3F593A] sm:text-4xl">
                  {t.footer.closing}
                </p>
                <p className="mt-2 font-serif text-lg font-medium tracking-wide text-[#5B5044]">
                  {t.footer.couple}
                </p>
                <FlourishDivider />
                <div className="flex flex-col items-center gap-2 text-xs text-[#7D6F5E]">
                  <span>{t.footer.brand}</span>
                  <div className="flex flex-wrap items-center justify-center gap-4">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 font-medium text-[#3F593A] transition-colors hover:text-[#31472D]"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                      <span>{t.footer.backToTop}</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReplayDoors}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 font-medium text-[#6C6053] transition-colors hover:text-[#3F593A]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.footer.replayDoors}</span>
                    </button>
                  </div>
                </div>
              </footer>
            </RevealOnScroll>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
