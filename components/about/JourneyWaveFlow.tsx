'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { aboutJourney } from '@/content/about';
import { siteConfig } from '@/content/site';

const AUTO_ADVANCE_MS = 4500;

/**
 * Interactive horizontal wave-flow carousel for Background & Journey.
 * Features staggered wave elevations, active-card spring emphasis,
 * animated SVG wave ribbon, auto-advance progress bar (pauses on hover/touch),
 * prev/next controls, clickable dots, and native mobile swipe-snap.
 */
export function JourneyWaveFlow() {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = aboutJourney.length;

  const goToIndex = useCallback(
    (index: number) => {
      const el = trackRef.current;
      if (!el) return;
      const targetIdx = ((index % count) + count) % count;
      const card = el.children[targetIdx] as HTMLElement | undefined;
      if (!card) return;
      el.scrollTo({
        left: card.offsetLeft - el.offsetLeft,
        behavior: prefersReduced ? 'auto' : 'smooth',
      });
      setActiveIndex(targetIdx);
    },
    [count, prefersReduced]
  );

  // Sync active index on manual swipe/scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const handleScroll = () => {
      const firstCard = el.children[0] as HTMLElement | undefined;
      if (!firstCard) return;
      const gap = Number.parseFloat(window.getComputedStyle(el).columnGap || '20') || 20;
      const step = firstCard.offsetWidth + gap;
      if (step <= 0) return;
      const next = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.min(count - 1, Math.max(0, next)));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [count]);

  // Auto-advance timer (pauses on hover, focus, or touch)
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const id = window.setInterval(() => {
      goToIndex(activeIndex + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [activeIndex, goToIndex, isPaused, prefersReduced]);

  return (
    <div
      className="space-y-8 sm:space-y-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Background and journey timeline"
    >
      {/* Top Row: Heading + Single Seamless Verified Training Card */}
      <div className="mx-auto grid max-w-[1240px] items-end gap-6 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
            Background &amp; Journey
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3.2vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#17231F]">
            From structured training to shipping real products.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#46594E] sm:text-base">
            A continuous wave of hands-on learning, independent product launches,
            and client software built end to end.
          </p>
        </div>

        {/* One seamless card — Lottie sits directly inside with zero inner box */}
        <div className="lg:col-span-5">
          <div className="flex flex-col items-start gap-3 rounded-[24px] border border-[#D4E2D3] bg-white px-5 py-4 shadow-[0_14px_34px_-24px_rgba(15,81,50,0.2)] sm:flex-row sm:items-center sm:gap-4 sm:rounded-[26px]">
            <div aria-hidden="true" className="h-16 w-16 shrink-0 sm:h-20 sm:w-20">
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

      {/* Wave ribbon + interactive staggered carousel */}
      <div className="relative overflow-hidden py-3">
        {/* Animated organic SVG wave path behind cards */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-36 w-full -translate-y-1/2 sm:h-44"
        >
          <path
            d="M0 82C180 18 360 146 540 82C720 18 900 146 1080 82C1260 18 1350 116 1440 82"
            stroke="#159B55"
            strokeOpacity="0.28"
            strokeWidth="2.5"
            strokeDasharray="6 8"
          />
          <motion.path
            d="M0 98C210 148 420 26 630 88C840 150 1050 28 1260 88C1350 114 1400 106 1440 98"
            stroke="#C5F36A"
            strokeOpacity="0.6"
            strokeWidth="6"
            initial={prefersReduced ? undefined : { pathLength: 0.25, pathOffset: 0 }}
            animate={prefersReduced ? undefined : { pathOffset: [0, 1] }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 9,
              ease: 'linear',
            }}
          />
        </svg>

        <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
          <div
            ref={trackRef}
            tabIndex={0}
            aria-label="Journey milestone cards"
            className="no-scrollbar relative z-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159B55] sm:gap-6"
          >
            {aboutJourney.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.article
                  key={item.id}
                  onClick={() => goToIndex(idx)}
                  animate={
                    prefersReduced
                      ? undefined
                      : {
                          y: isActive ? 0 : idx % 2 === 1 ? 14 : 6,
                          scale: isActive ? 1 : 0.97,
                        }
                  }
                  transition={{ type: 'spring', stiffness: 260, damping: 26 }}
                  className={`group relative flex w-[84vw] max-w-[330px] shrink-0 cursor-pointer snap-start flex-col justify-between overflow-hidden rounded-[26px] border p-5 transition-colors duration-300 sm:w-[360px] sm:max-w-none sm:p-6 ${
                    isActive
                      ? 'border-[#159B55]/70 bg-white shadow-[0_22px_48px_-26px_rgba(15,81,50,0.28)]'
                      : 'border-[#D3E1D1] bg-white/92 shadow-[0_12px_28px_-22px_rgba(15,81,50,0.16)] hover:border-[#159B55]/45'
                  }`}
                >
                  {/* Animated active top accent line */}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#0F5132] via-[#159B55] to-[#C5F36A] transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F4E5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F5132]">
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isActive ? 'bg-[#159B55]' : 'bg-[#6D8B74]'
                          }`}
                        />
                        {item.period}
                      </span>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#4C6456]">
                        0{idx + 1} / 0{count}
                      </span>
                    </div>

                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6846]">
                      {item.label}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-bold leading-snug text-[#17231F] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#46594E]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[#EAF0E7] pt-3.5">
                    {item.highlights.map((chip) => (
                      <span
                        key={chip}
                        className="rounded-full bg-[#F5F8F3] px-2.5 py-1 text-[11px] font-medium text-[#244132]"
                      >
                        {chip}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* Controls: Animated progress pills + Prev/Next buttons */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-1" role="group" aria-label="Journey pagination">
              {aboutJourney.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    aria-label={`Go to ${item.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className="inline-flex h-8 min-w-[26px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
                  >
                    <span
                      className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                        isActive ? 'w-10 bg-[#CFE0CC]' : 'w-2 bg-[#BFCDBB]'
                      }`}
                    >
                      {isActive && !prefersReduced && !isPaused ? (
                        <motion.span
                          key={`progress-${activeIndex}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
                          className="absolute inset-0 origin-left bg-[#0F5132]"
                        />
                      ) : isActive ? (
                        <span className="absolute inset-0 bg-[#0F5132]" />
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => goToIndex(activeIndex - 1)}
                aria-label="Previous journey milestone"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goToIndex(activeIndex + 1)}
                aria-label="Next journey milestone"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
