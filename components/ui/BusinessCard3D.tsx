'use client';

import Image from 'next/image';
import { RotateCw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';

interface BusinessCard3DProps {
  frontSrc: string;
  backSrc: string;
  ownerName: string;
}

/**
 * Interactive CSS 3D double-sided business card rendered directly from the owner's
 * print PDF faces, featuring pointer-reactive tilt, specular sheen, floating shadow,
 * and click/keyboard 180-degree flip.
 */
export function BusinessCard3D({
  frontSrc,
  backSrc,
  ownerName,
}: BusinessCard3DProps) {
  const prefersReduced = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({
    rx: -4,
    ry: 8,
    glareX: 30,
    glareY: 25,
    hovering: false,
  });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 18,
      ry: (px - 0.5) * 24,
      glareX: px * 100,
      glareY: py * 100,
      hovering: true,
    });
  }

  function handlePointerLeave() {
    setTilt({
      rx: -4,
      ry: 8,
      glareX: 30,
      glareY: 25,
      hovering: false,
    });
  }

  const baseRotateY = flipped ? 180 : 0;
  const rotX = prefersReduced ? 0 : tilt.rx;
  const rotY = prefersReduced ? baseRotateY : baseRotateY + (flipped ? -tilt.ry : tilt.ry);

  const shadowX = prefersReduced ? 0 : -tilt.ry * 0.9;
  const shadowY = prefersReduced ? 22 : 26 + tilt.rx * 0.7;

  return (
    <div className="mx-auto flex w-full max-w-[490px] flex-col items-center">
      {/* 3D Perspective Stage */}
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full py-4 sm:py-6"
        style={{ perspective: '1300px' }}
      >
        {/* Soft dynamic ground shadow reacting to card tilt */}
        <div
          aria-hidden="true"
          className="pointer-events-none mx-auto h-8 w-[84%] rounded-full bg-[#0B2C1E]/22 blur-2xl transition-transform duration-300"
          style={{
            position: 'absolute',
            left: '8%',
            bottom: '4px',
            transform: `translate3d(${shadowX}px, ${Math.max(0, shadowY - 18)}px, 0) scale(${
              tilt.hovering ? 1.03 : 0.96
            })`,
          }}
        />

        {/* Interactive flip button wrapping the physical 3D slab */}
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          aria-label={
            flipped
              ? `Show front of ${ownerName} business card`
              : `Flip ${ownerName} business card to see services, phone, email, and QR code`
          }
          aria-pressed={flipped}
          className="group relative block aspect-[1400/800] w-full cursor-pointer rounded-[20px] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159B55]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="relative h-full w-full"
            style={{
              transformStyle: 'preserve-3d',
              transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
              transition: tilt.hovering
                ? 'transform 0.14s ease-out'
                : 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {/* Subtle mid-depth card thickness layers physically between Front (+2px) and Back (-2px) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[20px] bg-[#D7E0D3]"
              style={{ transform: 'translateZ(0px)' }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-[20px] bg-[#BCCBB7]"
              style={{ transform: 'translateZ(-1px)' }}
            />

            {/* FRONT FACE */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[20px] border border-[#D4DFD0] bg-[#FAF4E8] shadow-[0_22px_48px_-20px_rgba(11,44,30,0.34)]"
              style={{
                transform: 'translateZ(2px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <Image
                src={frontSrc}
                alt={`${ownerName} — MDP Solutions business card front`}
                fill
                priority
                sizes="(max-width: 639px) 92vw, 490px"
                className="object-cover"
              />
              {/* Pointer-reactive foil sheen */}
              {!prefersReduced ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.hovering ? 0.55 : 0.22,
                    background: `radial-gradient(380px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.68), transparent 58%)`,
                  }}
                />
              ) : null}
            </div>

            {/* BACK FACE */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[20px] border border-[#D4DFD0] bg-[#FAF4E8] shadow-[0_22px_48px_-20px_rgba(11,44,30,0.34)]"
              style={{
                transform: 'rotateY(180deg) translateZ(2px)',
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
              }}
            >
              <Image
                src={backSrc}
                alt={`${ownerName} — MDP Solutions business card back with services, contact details, and website QR code`}
                fill
                sizes="(max-width: 639px) 92vw, 490px"
                className="object-cover"
              />
              {!prefersReduced ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                  style={{
                    opacity: tilt.hovering ? 0.55 : 0.22,
                    background: `radial-gradient(380px circle at ${100 - tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.62), transparent 58%)`,
                  }}
                />
              ) : null}
            </div>
          </div>
        </button>
      </div>

      {/* Tactile Card Controls */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#CBD8CE] bg-white px-4 text-xs font-semibold text-[#0B2C1E] shadow-2xs transition-all hover:-translate-y-0.5 hover:border-[#0B2C1E] hover:bg-[#F5FAF3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
        >
          <RotateCw
            className={`h-3.5 w-3.5 transition-transform duration-500 ${
              flipped ? 'rotate-180 text-[#3E8514]' : 'text-[#0B2C1E]'
            }`}
            aria-hidden="true"
          />
          <span>{flipped ? 'Show Front' : 'Flip for Contact & QR'}</span>
        </button>

        <div
          role="group"
          aria-label="Business card side"
          className="inline-flex items-center rounded-full border border-[#D4E2D6] bg-white/85 p-1 text-[11px] font-semibold"
        >
          <button
            type="button"
            onClick={() => setFlipped(false)}
            aria-pressed={!flipped}
            className={`min-h-[30px] rounded-full px-3 transition-colors ${
              !flipped
                ? 'bg-[#0B2C1E] text-[#CEFF63]'
                : 'text-[#4C5E53] hover:text-[#0B2C1E]'
            }`}
          >
            Front
          </button>
          <button
            type="button"
            onClick={() => setFlipped(true)}
            aria-pressed={flipped}
            className={`min-h-[30px] rounded-full px-3 transition-colors ${
              flipped
                ? 'bg-[#0B2C1E] text-[#CEFF63]'
                : 'text-[#4C5E53] hover:text-[#0B2C1E]'
            }`}
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
}
