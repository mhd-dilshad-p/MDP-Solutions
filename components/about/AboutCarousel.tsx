'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';

interface AboutCarouselProps {
  ariaLabel: string;
  slideCount: number;
  children: ReactNode;
  tone?: 'light' | 'dark';
  trackClassName?: string;
}

/**
 * Accessible, independent horizontal scroll-snap carousel with prev/next buttons,
 * progress dots, touch/trackpad swipe support, keyboard arrows, and zero autoplay.
 */
export function AboutCarousel({
  ariaLabel,
  slideCount,
  children,
  tone = 'light',
  trackClassName = '',
}: AboutCarouselProps) {
  const prefersReduced = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(slideCount > 1);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    const firstChild = el.children[0] as HTMLElement | undefined;
    if (!firstChild) return;
    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '16') || 16;
    const step = firstChild.offsetWidth + gap;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      setActiveIndex(Math.min(slideCount - 1, Math.max(0, idx)));
    }
  }, [slideCount]);

  useEffect(() => {
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState]);

  const scrollToSlide = (index: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.min(slideCount - 1, Math.max(0, index));
    const target = el.children[clamped] as HTMLElement | undefined;
    if (!target) return;
    el.scrollTo({
      left: target.offsetLeft - el.offsetLeft,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.children[0] as HTMLElement | undefined;
    const styles = window.getComputedStyle(el);
    const gap = Number.parseFloat(styles.columnGap || styles.gap || '16') || 16;
    const step = firstChild ? firstChild.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollByStep(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollByStep(-1);
    }
  };

  const isDark = tone === 'dark';
  const btnBase = isDark
    ? 'border-white/20 bg-white/8 text-[#F5F3EC] hover:border-[#C5F36A]/60 hover:bg-white/14 disabled:opacity-35'
    : 'border-[#CDDACA] bg-white text-[#0F5132] hover:border-[#0F5132] hover:bg-[#F3F8F1] disabled:opacity-35';
  const dotActive = isDark ? 'bg-[#C5F36A] w-7' : 'bg-[#0F5132] w-7';
  const dotIdle = isDark ? 'bg-white/25 hover:bg-white/45 w-2' : 'bg-[#BCCAB9] hover:bg-[#829D84] w-2';

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="relative"
    >
      {/* Track */}
      <div
        ref={trackRef}
        tabIndex={0}
        aria-label={`${ariaLabel} slides`}
        className={`no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 pt-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#159B55] sm:gap-5 ${trackClassName}`}
      >
        {children}
      </div>

      {/* Controls: Progress dots + Prev/Next buttons */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="flex items-center gap-0.5" role="group" aria-label={`${ariaLabel} pagination`}>
          {Array.from({ length: slideCount }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`Go to slide ${idx + 1} of ${slideCount}`}
              aria-current={activeIndex === idx ? 'true' : undefined}
              className="group inline-flex h-7 min-w-[24px] items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
            >
              <span
                className={`block h-2 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? dotActive : dotIdle
                }`}
              />
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByStep(-1)}
            disabled={!canPrev}
            aria-label={`Previous ${ariaLabel} slide`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-2xs transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] ${btnBase}`}
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollByStep(1)}
            disabled={!canNext}
            aria-label={`Next ${ariaLabel} slide`}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-2xs transition-colors disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] ${btnBase}`}
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
