'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, Grid2x2, Layers } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { DeviceFrame, LogoShowcase } from '@/components/project/DeviceFrame';
import { MobileCarousel } from '@/components/project/MobileCarousel';
import type { ProjectFeature } from '@/content/projects';

interface ScreenTourProps {
  projectName: string;
  features: ProjectFeature[];
  screenshotMap: Record<string, string>;
  logoSrc?: string | null;
  accentColor?: string;
  masked?: boolean;
}

export function ScreenTour({
  projectName,
  features,
  screenshotMap,
  logoSrc = null,
  accentColor,
  masked = false,
}: ScreenTourProps) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'tour' | 'grid'>('tour');
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const screenEntries = features
    .map((feat, idx) => ({
      feat,
      idx,
      src: feat.screenshot ? screenshotMap[feat.screenshot] ?? null : null,
    }))
    .filter((entry) => Boolean(entry.src));

  useEffect(() => {
    if (prefersReduced || features.length <= 1 || viewMode !== 'tour') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idxStr = entry.target.getAttribute('data-feature-index');
            if (idxStr !== null) {
              setActiveIdx(Number(idxStr));
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -45% 0px',
        threshold: 0.1,
      }
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [features.length, prefersReduced, viewMode]);

  if (features.length === 0) return null;

  const activeFeature = features[activeIdx] ?? features[0]!;
  const activeSrc = activeFeature.screenshot
    ? screenshotMap[activeFeature.screenshot] ?? null
    : null;

  const canShowGrid = screenEntries.length >= 3;

  function selectStep(nextIdx: number) {
    const clamped = Math.max(0, Math.min(features.length - 1, nextIdx));
    setActiveIdx(clamped);
    setViewMode('tour');
    requestAnimationFrame(() => {
      itemRefs.current[clamped]?.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'nearest',
      });
    });
  }

  return (
    <div>
      {/* Section Heading + View Mode Toggle (Interactive Tour vs All Screens Gallery Wall) */}
      <div className="mb-7 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
            Key features &amp; UI
          </p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-4xl">
            Screen tour.
          </h2>
        </div>

        {canShowGrid ? (
          <div
            role="group"
            aria-label="Screen view mode"
            className="inline-flex self-start rounded-full border border-[var(--border-sage)] bg-white p-1 shadow-2xs sm:self-auto"
          >
            <button
              type="button"
              onClick={() => setViewMode('tour')}
              aria-pressed={viewMode === 'tour'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'tour'
                  ? 'bg-[var(--deep-green)] text-white'
                  : 'text-[var(--charcoal)] hover:bg-[var(--mint)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              Interactive tour
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-pressed={viewMode === 'grid'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                viewMode === 'grid'
                  ? 'bg-[var(--deep-green)] text-white'
                  : 'text-[var(--charcoal)] hover:bg-[var(--mint)]'
              }`}
            >
              <Grid2x2 className="h-3.5 w-3.5" aria-hidden="true" />
              All screens ({screenEntries.length})
            </button>
          </div>
        ) : null}
      </div>

      {viewMode === 'grid' && canShowGrid ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {screenEntries.map(({ feat, idx, src }) => {
            const isSelected = idx === activeIdx;
            return (
              <button
                key={feat.title}
                type="button"
                onClick={() => selectStep(idx)}
                className={`group flex flex-col items-center rounded-3xl border bg-white p-5 text-left transition-all hover:-translate-y-0.5 hover:border-[var(--emerald)] hover:shadow-md ${
                  isSelected
                    ? 'border-[var(--emerald-accessible)] ring-1 ring-[var(--emerald)]/30'
                    : 'border-[var(--border-sage)]'
                }`}
              >
                <div className="flex w-full items-center justify-center rounded-2xl bg-[var(--mint)] px-4 py-5">
                  <DeviceFrame
                    frame={feat.frame === 'browser' ? 'laptop' : 'phone'}
                    src={src}
                    alt={`${projectName} — ${feat.title}`}
                    projectName={projectName}
                    masked={masked}
                    className={
                      feat.frame === 'browser' ? 'w-full' : 'max-w-[168px]'
                    }
                  />
                </div>
                <div className="mt-4 w-full">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                    Screen {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-0.5 font-display text-base font-semibold leading-snug text-[var(--charcoal)] group-hover:text-[var(--deep-green)]">
                    {feat.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <>
          {/* Mobile / Tablet horizontal scroll-snap gallery */}
          <MobileCarousel
            projectName={projectName}
            features={features}
            screenshotMap={screenshotMap}
            logoSrc={logoSrc}
            accentColor={accentColor}
            masked={masked}
          />

          {/* Desktop quick-jump visual screen strip when multiple screens exist */}
          {screenEntries.length > 2 ? (
            <div
              role="group"
              aria-label="Quick-jump screen gallery"
              className="mb-8 hidden gap-2.5 overflow-x-auto pb-2 lg:flex"
            >
              {features.map((feat, idx) => {
                const thumbSrc = feat.screenshot
                  ? screenshotMap[feat.screenshot] ?? null
                  : null;
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={feat.title}
                    type="button"
                    onClick={() => selectStep(idx)}
                    aria-pressed={isActive}
                    className={`group flex shrink-0 items-center gap-2.5 rounded-2xl border p-2 pr-3.5 text-left transition-all ${
                      isActive
                        ? 'border-[var(--emerald-accessible)] bg-[var(--deep-green)] text-white shadow-sm'
                        : 'border-[var(--border-sage)] bg-white text-[var(--charcoal)] hover:border-[var(--emerald)] hover:bg-[var(--ivory)]'
                    }`}
                  >
                    <span className="relative flex h-12 w-7 shrink-0 items-center justify-center overflow-hidden rounded-md border border-black/10 bg-white">
                      {thumbSrc ? (
                        <Image
                          src={thumbSrc}
                          alt=""
                          fill
                          sizes="28px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span className="text-[10px] font-bold text-[var(--deep-green)]">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      )}
                    </span>
                    <span className="max-w-[130px]">
                      <span
                        className={`block text-[10px] font-semibold uppercase tracking-wider ${
                          isActive ? 'text-[var(--mint)]' : 'text-[var(--emerald-accessible)]'
                        }`}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="line-clamp-1 block text-xs font-semibold">
                        {feat.title}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          ) : null}

          {/* Desktop sticky app portfolio screen tour (Balanced 6 / 6 Alignment) */}
          <div className="hidden lg:grid lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="space-y-3.5 lg:col-span-6">
              {features.map((feat, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={feat.title}
                    ref={(el) => {
                      itemRefs.current[idx] = el;
                    }}
                    type="button"
                    data-feature-index={idx}
                    onClick={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                    aria-pressed={isActive}
                    className={`block w-full rounded-2xl border p-5 text-left transition-all ${
                      isActive
                        ? 'border-[var(--emerald-accessible)] bg-white shadow-[0_14px_30px_-14px_rgba(16,59,43,0.22)] ring-1 ring-[var(--emerald)]/25'
                        : 'border-[var(--border-sage)] bg-[var(--ivory)] hover:border-[var(--deep-green)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                        Screen {String(idx + 1).padStart(2, '0')}
                      </span>
                      {isActive ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--mint)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--deep-green)]">
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
                          />
                          Viewing
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 font-display text-lg font-semibold text-[var(--charcoal)] sm:text-xl">
                      {feat.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--charcoal-muted)]">
                      {feat.text}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="relative flex min-h-[460px] flex-col items-center justify-center overflow-hidden rounded-[2rem] border border-[var(--border-dark)] bg-[radial-gradient(circle_at_50%_28%,#16533D_0%,#09261C_100%)] p-8 text-[var(--ivory)] shadow-[0_28px_56px_-16px_rgba(16,59,43,0.42)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-25"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(234,248,239,0.25) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                <div className="relative z-10 w-full">
                  {activeSrc ? (
                    <DeviceFrame
                      frame={activeFeature.frame === 'browser' ? 'laptop' : 'phone'}
                      src={activeSrc}
                      alt={`${projectName} — ${activeFeature.title}`}
                      projectName={projectName}
                      surfaceLabel={activeFeature.title}
                      accentColor={accentColor || '#103B2B'}
                      masked={masked}
                      className={
                        activeFeature.frame === 'browser' ? 'w-full' : 'max-w-[272px]'
                      }
                    />
                  ) : (
                    <div className="flex justify-center py-8">
                      <LogoShowcase logoSrc={logoSrc} projectName={projectName} />
                    </div>
                  )}
                </div>

                <div className="relative z-10 mt-6 flex w-full items-center justify-between gap-3 border-t border-white/15 pt-5">
                  <button
                    type="button"
                    onClick={() => selectStep(activeIdx - 1)}
                    disabled={activeIdx === 0}
                    aria-label="Previous screen"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-[var(--ivory)] transition-colors hover:bg-white/20 disabled:opacity-35"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>

                  <div className="min-w-0 text-center">
                    <p className="truncate font-display text-sm font-semibold text-white">
                      {activeFeature.title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-[var(--mint)]">
                      Screen {activeIdx + 1} of {features.length}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectStep(activeIdx + 1)}
                    disabled={activeIdx === features.length - 1}
                    aria-label="Next screen"
                    className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/25 bg-white/10 text-[var(--ivory)] transition-colors hover:bg-white/20 disabled:opacity-35"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
