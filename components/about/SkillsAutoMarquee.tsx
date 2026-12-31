'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { capabilitySlides } from '@/content/about';

/**
 * Ordered, auto-moving horizontal carousel for Background & Skills.
 * Uses real brand icons directly on the card surface (no nested icon boxes).
 * Pauses cleanly on hover/focus and respects prefers-reduced-motion.
 */
export function SkillsAutoMarquee() {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [isPaused, setIsPaused] = useState(false);

  // Smooth auto-advance via gentle scrollBy that stops when hovered/focused
  useEffect(() => {
    if (prefersReduced || isPaused) return;
    const el = trackRef.current;
    if (!el) return;

    const timer = window.setInterval(() => {
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (el.scrollLeft >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const firstChild = el.children[0] as HTMLElement | undefined;
        const step = firstChild ? firstChild.offsetWidth + 20 : 340;
        el.scrollBy({ left: step, behavior: 'smooth' });
      }
    }, 3400);

    return () => window.clearInterval(timer);
  }, [prefersReduced, isPaused]);

  const scrollStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.children[0] as HTMLElement | undefined;
    const step = firstChild ? firstChild.offsetWidth + 20 : 340;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    if (direction === 1 && el.scrollLeft >= maxScroll - 8) {
      el.scrollTo({ left: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
      return;
    }
    el.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      role="region"
      aria-roledescription="carousel"
      aria-label="Background and skills"
    >
      {/* Header row with aligned controls */}
      <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
            Background &amp; Skills
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
            What I build across mobile, web, and cloud.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollStep(-1)}
            aria-label="Previous skill slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollStep(1)}
            aria-label="Next skill slide"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6D8C2] bg-white text-[#0F5132] transition-colors hover:border-[#0F5132] hover:bg-[#F3F8F1] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Ordered auto-moving track */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label="Skills slides"
        className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 pt-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159B55]"
      >
        {capabilitySlides.map((slide, idx) => (
          <article
            key={slide.id}
            className="group relative flex w-[84%] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[26px] border border-[#CFE0CC] bg-white/95 p-6 shadow-[0_14px_34px_-24px_rgba(15,81,50,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#159B55]/60 sm:w-[46%] lg:w-[31%]"
          >
            {/* Subtle top hairline sweep */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#0F5132] via-[#159B55] to-[#C5F36A] transition-transform duration-300 group-hover:scale-x-100"
            />

            <div>
              {/* Top Row: Direct official brand icons (NO inner card/box) + Tag */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {slide.icons.map((icon) => (
                    <Image
                      key={icon.src}
                      src={icon.src}
                      alt={icon.alt}
                      width={36}
                      height={36}
                      className="h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  ))}
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6143]">
                  {slide.tag}
                </span>
              </div>

              <h3 className="mt-6 font-display text-xl font-bold leading-snug text-[#17231F]">
                {slide.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#46594E]">
                {slide.description}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-[#455F4E]">
              <span>0{idx + 1} / 0{capabilitySlides.length}</span>
              <span
                aria-hidden="true"
                className="h-[2px] w-8 rounded-full bg-[#D1E0CE] transition-all duration-300 group-hover:w-14 group-hover:bg-[#159B55]"
              />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
