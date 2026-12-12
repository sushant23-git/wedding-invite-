import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { CalendarPlus, ExternalLink, RotateCcw, Sparkles } from 'lucide-react';
import type { InviteContent } from '../data/inviteData';
import { downloadWeddingIcs, getGoogleCalendarUrl } from '../utils/calendar';

interface ScratchHeartProps {
  copy: InviteContent['scratch'];
  isRtl: boolean;
}

const CANVAS_SIZE = 260;

// Shared romantic heart path used identically for both the canvas foil and underlying SVG card
const HEART_SVG_PATH =
  'M130 232 C48 176 20 116 20 74 C20 42 46 22 76 22 C98 22 118 34 130 52 C142 34 162 22 184 22 C214 22 240 42 240 74 C240 116 212 176 130 232 Z';

function drawHeartPath(ctx: CanvasRenderingContext2D) {
  ctx.beginPath();
  ctx.moveTo(130, 232);
  ctx.bezierCurveTo(48, 176, 20, 116, 20, 74);
  ctx.bezierCurveTo(20, 42, 46, 22, 76, 22);
  ctx.bezierCurveTo(98, 22, 118, 34, 130, 52);
  ctx.bezierCurveTo(142, 34, 162, 22, 184, 22);
  ctx.bezierCurveTo(214, 22, 240, 42, 240, 74);
  ctx.bezierCurveTo(240, 116, 212, 176, 130, 232);
  ctx.closePath();
}

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export const ScratchHeart: React.FC<ScratchHeartProps> = ({ copy, isRtl }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const [scratchPct, setScratchPct] = useState(0);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.save();
    drawHeartPath(ctx);
    ctx.clip();

    // Metallic sage-silver foil gradient
    const grad = ctx.createRadialGradient(96, 84, 14, 130, 128, 155);
    grad.addColorStop(0, '#E4EBDD');
    grad.addColorStop(0.38, '#A5B79E');
    grad.addColorStop(0.78, '#7A9072');
    grad.addColorStop(1, '#586F51');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    // Organic fine glitter shimmer speckles
    for (let i = 0; i < 850; i += 1) {
      const x = 16 + pseudoRandom(i * 2 + 1) * 228;
      const y = 18 + pseudoRandom(i * 2 + 2) * 218;
      const alpha = 0.08 + pseudoRandom(i * 3 + 7) * 0.28;
      const size = pseudoRandom(i * 5 + 3) > 0.78 ? 2 : 1.2;
      ctx.fillStyle =
        i % 3 === 0
          ? `rgba(255, 252, 240, ${alpha})`
          : `rgba(56, 78, 51, ${alpha * 0.55})`;
      ctx.fillRect(x, y, size, size);
    }

    ctx.restore();

    // Subtle ivory-gold rim on heart
    ctx.save();
    drawHeartPath(ctx);
    ctx.strokeStyle = 'rgba(244, 237, 224, 0.85)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    setRevealed(false);
    setScratchPct(0);
    strokeCountRef.current = 0;
  }, []);

  useEffect(() => {
    paintFoil();
  }, [paintFoil]);

  const fireCelebration = useCallback(() => {
    confetti({
      particleCount: 55,
      spread: 68,
      origin: { y: 0.55 },
      colors: ['#3F593A', '#C9A96E', '#D59A92', '#F4EDE0'],
    });
  }, []);

  const revealAll = useCallback(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx?.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);
    }
    setScratchPct(100);
    setRevealed(true);
    fireCelebration();
  }, [fireCelebration]);

  const measureScratched = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;
    const data = ctx.getImageData(0, 0, CANVAS_SIZE, CANVAS_SIZE).data;
    let transparent = 0;
    let totalSampled = 0;
    for (let y = 36; y < CANVAS_SIZE - 36; y += 4) {
      for (let x = 36; x < CANVAS_SIZE - 36; x += 4) {
        const idx = (y * CANVAS_SIZE + x) * 4 + 3;
        totalSampled += 1;
        if (data[idx] < 35) transparent += 1;
      }
    }
    const pct = Math.min(100, Math.round((transparent / totalSampled) * 100));
    setScratchPct(pct);
    if (pct >= 68 && !revealed) {
      revealAll();
    }
  }, [revealAll, revealed]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_SIZE,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_SIZE,
    };
  };

  const scratchAt = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 34;

    if (lastPointRef.current) {
      ctx.beginPath();
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.arc(x, y, 17, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    lastPointRef.current = { x, y };
    strokeCountRef.current += 1;
    if (strokeCountRef.current % 7 === 0) {
      measureScratched();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchAt(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    const pt = getLocalPoint(e);
    scratchAt(pt.x, pt.y);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    measureScratched();
  };

  return (
    <div className="flex flex-col items-center">
      {/* Heart container */}
      <div className="relative flex h-[230px] w-[230px] items-center justify-center select-none sm:h-[260px] sm:w-[260px]">
        <svg
          viewBox={`0 0 ${CANVAS_SIZE} ${CANVAS_SIZE}`}
          className="absolute inset-0 h-full w-full drop-shadow-sm"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="revealedHeartBg" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FAF5EA" />
              <stop offset="100%" stopColor="#ECE1CD" />
            </linearGradient>
          </defs>
          <path
            d={HEART_SVG_PATH}
            fill="url(#revealedHeartBg)"
            stroke="#C7B698"
            strokeWidth="1.5"
          />
        </svg>

        {/* Underlying invitation details */}
        <div
          className={`relative z-0 flex flex-col items-center justify-center px-6 pb-3 text-center transition-all duration-500 ${
            revealed ? 'scale-105' : 'scale-100'
          }`}
          dir={isRtl ? 'rtl' : 'ltr'}
        >
          <span className="text-[10px] font-semibold tracking-[0.18em] text-[#3F593A] uppercase sm:text-[11px]">
            {copy.youreInvited}
          </span>
          <p className="mt-1 font-serif text-lg font-semibold text-[#3B332B] sm:text-xl">
            {copy.date}
          </p>
          <p className="mt-0.5 text-xs text-[#6C6053] sm:text-sm">{copy.day}</p>
          <p className="mt-1 inline-block rounded-full border border-[#CFC0A4] bg-[#F8F3E8] px-3 py-0.5 text-xs font-semibold text-[#3F593A]">
            {copy.time}
          </p>
        </div>

        {/* Interactive scratch foil canvas */}
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={copy.heading}
          className={`absolute inset-0 z-10 h-full w-full touch-none transition-opacity duration-500 ${
            revealed ? 'pointer-events-none opacity-0' : 'cursor-pointer opacity-100'
          }`}
        />
      </div>

      {/* Accessibility / hint controls */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#6C6053]">
        {!revealed ? (
          <>
            <span>{copy.hint}</span>
            <button
              type="button"
              onClick={revealAll}
              className="inline-flex cursor-pointer items-center gap-1 font-medium text-[#3F593A] underline decoration-[#3F593A]/40 underline-offset-4 transition-colors hover:text-[#31472D]"
            >
              <Sparkles className="h-3 w-3" />
              {copy.revealAll}
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={paintFoil}
            className="inline-flex cursor-pointer items-center gap-1.5 font-medium text-[#6C6053] transition-colors hover:text-[#3F593A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {copy.reset}
          </button>
        )}
      </div>

      {scratchPct > 0 && !revealed && (
        <span className="sr-only">
          Scratch progress {scratchPct} percent
        </span>
      )}

      {/* Save the Date CTA */}
      <div className="mt-5 flex w-full max-w-[280px] flex-col items-stretch justify-center gap-2.5 sm:max-w-none sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={downloadWeddingIcs}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[#3F593A] px-6 py-2.5 text-sm font-medium tracking-wide text-[#FAF6EE] shadow-sm transition-colors duration-200 hover:bg-[#31472D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F593A]"
        >
          <CalendarPlus className="h-4 w-4" />
          <span>{copy.saveTheDate}</span>
        </button>

        <a
          href={getGoogleCalendarUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#CFC0A4] bg-[#F8F3E8]/90 px-4 py-2 text-xs font-medium text-[#3F593A] transition-colors duration-200 hover:border-[#3F593A]/50 hover:bg-[#EFE6D6]"
        >
          <span>{copy.addGoogleCalendar}</span>
          <ExternalLink className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
};
