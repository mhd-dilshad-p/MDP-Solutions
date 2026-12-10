'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { DeviceFrame, LogoShowcase } from '@/components/project/DeviceFrame';
import type { ProjectFeature } from '@/content/projects';

interface MobileCarouselProps {
  projectName: string;
  features: ProjectFeature[];
  screenshotMap: Record<string, string>;
  logoSrc?: string | null;
  accentColor?: string;
  masked?: boolean;
}

export function MobileCarousel({
  projectName,
  features,
  screenshotMap,
  logoSrc = null,
  accentColor,
  masked = false,
}: MobileCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const prevBtnRef = useRef<HTMLButtonElement>(null);
  const nextBtnRef = useRef<HTMLButtonElement>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [liveMessage, setLiveMessage] = useState('');

  const count = features.length;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let rafId = 0;

    const getNearestIndex = () => {
      const children = Array.from(track.children) as HTMLElement[];
      if (children.length === 0) return 0;
      const trackCenter = track.scrollLeft + track.clientWidth / 2;
      let bestIdx = 0;
      let bestDist = Infinity;
      children.forEach((child, idx) => {
        const childCenter = child.offsetLeft + child.offsetWidth / 2;
        const dist = Math.abs(childCenter - trackCenter);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      return bestIdx;
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const idx = getNearestIndex();
        setActiveIndex(idx);
      });
    };

    let settleTimer: ReturnType<typeof setTimeout> | null = null;
    const handleSettle = () => {
      const idx = getNearestIndex();
      setActiveIndex(idx);
      const feat = features[idx];
      if (feat) {
        setLiveMessage(`Slide ${idx + 1} of ${count}: ${feat.title}`);
      }
    };

    const onScrollEndFallback = () => {
      if (settleTimer) clearTimeout(settleTimer);
      settleTimer = setTimeout(handleSettle, 150);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    if ('onscrollend' in window) {
      track.addEventListener('scrollend', handleSettle);
    } else {
      track.addEventListener('scroll', onScrollEndFallback, { passive: true });
    }

    return () => {
      cancelAnimationFrame(rafId);
      if (settleTimer) clearTimeout(settleTimer);
      track.removeEventListener('scroll', handleScroll);
      track.removeEventListener('scrollend', handleSettle);
      track.removeEventListener('scroll', onScrollEndFallback);
    };
  }, [count, features]);

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(count - 1, index));
    const child = track.children[clamped] as HTMLElement | undefined;
    if (!child) return;

    const targetLeft =
      child.offsetLeft - (track.clientWidth - child.offsetWidth) / 2;

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });

    setActiveIndex(clamped);
    const feat = features[clamped];
    if (feat) {
      setLiveMessage(`Slide ${clamped + 1} of ${count}: ${feat.title}`);
    }

    if (clamped === 0 && document.activeElement === prevBtnRef.current) {
      nextBtnRef.current?.focus();
    } else if (clamped === count - 1 && document.activeElement === nextBtnRef.current) {
      prevBtnRef.current?.focus();
    }
  }

  return (
    <section
      aria-roledescription="carousel"
      aria-label={`${projectName} feature gallery`}
      className="lg:hidden"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-xs font-medium text-[var(--charcoal-muted)]">
          Swipe screens ({activeIndex + 1} of {count})
        </p>

        {count > 1 ? (
          <div className="flex items-center gap-2">
            <button
              ref={prevBtnRef}
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous slide"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-sage)] bg-white text-[var(--charcoal)] disabled:opacity-40 touch-manipulation"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              ref={nextBtnRef}
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === count - 1}
              aria-label="Next slide"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--border-sage)] bg-white text-[var(--charcoal)] disabled:opacity-40 touch-manipulation"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={trackRef}
        tabIndex={0}
        role="group"
        aria-label="Feature slides"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain px-4 pb-4 touch-pan-y"
      >
        {features.map((feat, idx) => {
          const imgSrc = feat.screenshot ? screenshotMap[feat.screenshot] ?? null : null;
          return (
            <div
              key={feat.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${count}`}
              className="flex w-[84%] max-w-[330px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-[var(--border-sage)] bg-white p-5 shadow-sm"
            >
              <div className="flex min-h-[260px] items-center justify-center rounded-2xl bg-[radial-gradient(circle_at_50%_25%,#16533D_0%,#09261C_100%)] px-4 py-6">
                {imgSrc ? (
                  <DeviceFrame
                    frame={feat.frame === 'browser' ? 'laptop' : 'phone'}
                    src={imgSrc}
                    alt={`${projectName} — ${feat.title}`}
                    projectName={projectName}
                    surfaceLabel={feat.title}
                    accentColor={accentColor || '#103B2B'}
                    masked={masked}
                    className={
                      feat.frame === 'browser' ? 'w-full' : 'max-w-[205px]'
                    }
                  />
                ) : (
                  <LogoShowcase logoSrc={logoSrc} projectName={projectName} />
                )}
              </div>

              <div className="mt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[var(--charcoal)]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--charcoal-muted)]">
                  {feat.text}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {count > 1 ? (
        <nav
          aria-label="Choose a feature slide"
          className="mt-2 flex flex-wrap items-center justify-center gap-1"
        >
          {features.map((feat, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={feat.title}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to slide ${idx + 1}: ${feat.title}`}
                aria-current={isCurrent ? 'true' : undefined}
                className="inline-flex min-h-[28px] min-w-[28px] items-center justify-center p-1 touch-manipulation"
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-full transition-all ${
                    isCurrent
                      ? 'w-6 bg-[var(--emerald-accessible)]'
                      : 'w-2 bg-[var(--border-sage)]'
                  }`}
                />
              </button>
            );
          })}
        </nav>
      ) : null}

      <p className="visually-hidden" role="status" aria-live="polite">
        {liveMessage}
      </p>
    </section>
  );
}
