'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { aboutJourney } from '@/content/about';
import { siteConfig } from '@/content/site';

/**
 * Horizontal wave-flow moving strip for Background & Journey.
 * Pauses cleanly on hover/focus and stops motion under prefers-reduced-motion.
 */
export function JourneyWaveFlow() {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  // Duplicate items only for seamless infinite loop when motion is enabled
  const trackItems = prefersReduced ? aboutJourney : [...aboutJourney, ...aboutJourney];

  return (
    <div className="space-y-10">
      {/* Top Row: Heading + Single Seamless Verified Training Card (NO nested Lottie box!) */}
      <div className="mx-auto grid max-w-[1240px] items-end gap-8 px-5 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
            Background &amp; Journey
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#17231F]">
            From structured training to shipping real products.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#46594E] sm:text-base">
            A continuous wave of hands-on learning, independent product launches,
            and client software built end to end.
          </p>
        </div>

        {/* One seamless card — Lottie sits directly inside with zero inner box */}
        <div className="lg:col-span-5">
          <div className="relative flex items-center gap-4 overflow-hidden rounded-[26px] border border-[#D4E2D3] bg-white px-5 py-4 shadow-[0_14px_34px_-24px_rgba(15,81,50,0.2)]">
            <div aria-hidden="true" className="h-20 w-20 shrink-0">
              <LottiePlayer
                src="/animations/educational.json"
                loop
                className="h-full w-full"
                fallback={
                  <Image
                    src="/illustrations/educational.svg"
                    alt=""
                    width={80}
                    height={80}
                    className="h-full w-full object-contain"
                  />
                }
              />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#0F5132]">
                Verified Training
              </p>
              <p className="mt-1 text-sm font-semibold leading-snug text-[#17231F]">
                {siteConfig.about.training}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Moving horizontal wave strip */}
      <div
        className="relative overflow-hidden py-4"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-label="Background and journey timeline wave strip"
      >
        {/* Subtle organic wave ribbon running behind the moving cards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-40 w-full -translate-y-1/2"
        >
          <path
            d="M0 82C180 18 360 146 540 82C720 18 900 146 1080 82C1260 18 1350 116 1440 82"
            stroke="#159B55"
            strokeOpacity="0.24"
            strokeWidth="2.5"
            strokeDasharray="6 8"
          />
          <path
            d="M0 98C210 148 420 26 630 88C840 150 1050 28 1260 88C1350 114 1400 106 1440 98"
            stroke="#C5F36A"
            strokeOpacity="0.45"
            strokeWidth="6"
          />
        </svg>

        {/* Soft edge fade masks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#F5F3EC] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#F5F3EC] to-transparent sm:w-20"
        />

        {prefersReduced ? (
          <div className="no-scrollbar relative z-10 mx-auto flex max-w-[1240px] gap-5 overflow-x-auto px-5 pb-3 sm:px-8">
            {aboutJourney.map((item, idx) => (
              <div
                key={item.id}
                className={`w-[300px] shrink-0 sm:w-[350px] ${
                  idx % 2 === 1 ? 'sm:mt-8' : ''
                }`}
              >
                <JourneyWaveCard item={item} />
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            className="relative z-10 flex w-max gap-5 px-4 sm:gap-7"
            animate={{ x: paused ? undefined : ['0%', '-50%'] }}
            transition={{
              x: {
                repeat: Number.POSITIVE_INFINITY,
                repeatType: 'loop',
                duration: 38,
                ease: 'linear',
              },
            }}
          >
            {trackItems.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className={`w-[290px] shrink-0 transition-transform duration-300 hover:-translate-y-1 sm:w-[360px] ${
                  idx % 2 === 1 ? 'sm:mt-10' : 'sm:mb-4'
                }`}
              >
                <JourneyWaveCard item={item} />
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function JourneyWaveCard({ item }: { item: (typeof aboutJourney)[number] }) {
  return (
    <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] border border-[#D3E1D1] bg-white/95 p-6 shadow-[0_18px_40px_-26px_rgba(15,81,50,0.22)] transition-colors duration-300 hover:border-[#159B55]/55">
      {/* Subtle wave glow corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.3)_0%,transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F4E5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F5132]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#159B55]" />
            {item.period}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4C6456]">
            {item.label}
          </span>
        </div>

        <h3 className="mt-4 font-display text-xl font-bold leading-snug text-[#17231F]">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#46594E]">
          {item.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#EAF0E7] pt-4">
        {item.highlights.map((chip) => (
          <span
            key={chip}
            className="rounded-full bg-[#F5F8F3] px-2.5 py-1 text-[11px] font-medium text-[#244132]"
          >
            {chip}
          </span>
        ))}
      </div>
    </article>
  );
}
