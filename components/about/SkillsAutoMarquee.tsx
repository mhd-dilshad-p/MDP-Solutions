'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { capabilitySlides } from '@/content/about';

const AUTO_ADVANCE_MS = 3800;

/**
 * Ordered, animated auto-moving horizontal carousel for Background & Skills.
 * Real brand icons sit directly on the card surface (zero nested boxes).
 * Includes spring active-card focus, animated progress indicator, touch-swipe,
 * keyboard controls, and full prefers-reduced-motion support.
 */
export function SkillsAutoMarquee() {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const count = capabilitySlides.length;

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

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const handleScroll = () => {
      const firstChild = el.children[0] as HTMLElement | undefined;
      if (!firstChild) return;
      const gap = Number.parseFloat(window.getComputedStyle(el).columnGap || '16') || 16;
      const step = firstChild.offsetWidth + gap;
      if (step <= 0) return;
      const next = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.min(count - 1, Math.max(0, next)));
    };
    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, [count]);

  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const timer = window.setInterval(() => {
      goToIndex(activeIndex + 1);
    }, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [activeIndex, goToIndex, isPaused, prefersReduced]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Background and skills"
    >
      {/* Header row */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
            Background &amp; Skills
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.75rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
            What I build across mobile, web, and cloud.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToIndex(activeIndex - 1)}
            aria-label="Previous skill slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => goToIndex(activeIndex + 1)}
            aria-label="Next skill slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Ordered animated carousel track */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Skills slides"
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 pt-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159B55] sm:gap-5"
      >
        {capabilitySlides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <motion.article
              key={slide.id}
              onClick={() => goToIndex(idx)}
              animate={
                prefersReduced
                  ? undefined
                  : {
                      scale: isActive ? 1 : 0.96,
                      y: isActive ? -3 : 4,
                    }
              }
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className={`group relative flex w-[84vw] max-w-[330px] shrink-0 cursor-pointer snap-start flex-col justify-between overflow-hidden rounded-[26px] border p-5 transition-colors duration-300 sm:w-[46%] sm:max-w-none sm:p-6 lg:w-[31%] ${
                isActive
                  ? 'border-[#159B55]/75 bg-white shadow-[0_22px_44px_-26px_rgba(15,81,50,0.28)]'
                  : 'border-[#CFE0CC] bg-white/92 shadow-[0_12px_28px_-22px_rgba(15,81,50,0.14)] hover:border-[#159B55]/45'
              }`}
            >
              {/* Animated active top sweep */}
              <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-[#0F5132] via-[#159B55] to-[#C5F36A] transition-transform duration-300 ${
                  isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />

              <div>
                {/* Top Row: Direct official brand icons (NO inner card/box) */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    {slide.icons.map((icon) => (
                      <motion.div
                        key={icon.src}
                        animate={
                          !prefersReduced && isActive ? { y: [0, -2, 0] } : undefined
                        }
                        transition={{ duration: 2.2, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
                      >
                        <Image
                          src={icon.src}
                          alt={icon.alt}
                          width={38}
                          height={38}
                          className="h-9 w-9 object-contain sm:h-10 sm:w-10"
                        />
                      </motion.div>
                    ))}
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6143]">
                    {slide.tag}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#17231F] sm:mt-6 sm:text-xl">
                  {slide.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46594E]">
                  {slide.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455F4E] sm:mt-6">
                <span>
                  0{idx + 1} / 0{count}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-[2px] rounded-full transition-all duration-300 ${
                    isActive ? 'w-14 bg-[#159B55]' : 'w-8 bg-[#D1E0CE]'
                  }`}
                />
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Animated pagination pills */}
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-0.5" role="group" aria-label="Skills pagination">
          {capabilitySlides.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Go to ${slide.title}`}
                aria-current={isActive ? 'true' : undefined}
                className="inline-flex h-8 min-w-[24px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                <span
                  className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                    isActive ? 'w-9 bg-[#C8DBC4]' : 'w-2 bg-[#B7CBB3]'
                  }`}
                >
                  {isActive && !prefersReduced && !isPaused ? (
                    <motion.span
                      key={`skill-prog-${activeIndex}`}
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

        <p className="text-xs font-medium text-[#455F4E] sm:hidden">
          Swipe to explore
        </p>
      </div>
    </div>
  );
}
