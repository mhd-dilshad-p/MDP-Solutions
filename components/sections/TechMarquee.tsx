'use client';

import { Pause, Play } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { TechBadge } from '@/components/ui/TechBadge';
import { siteConfig } from '@/content/site';

export function TechMarquee() {
  const prefersReduced = useReducedMotion();
  const [paused, setPaused] = useState(false);

  const items = siteConfig.techMarquee;

  return (
    <div
      data-band="mint"
      aria-label="Core technologies"
      className="border-y border-[#CFE5D6] bg-gradient-to-r from-[var(--ivory)] via-[var(--mint)] to-[var(--ivory)] py-4 text-[var(--charcoal)] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
    >
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <span className="hidden shrink-0 items-center gap-2 rounded-full border border-[#CBE2D2] bg-white px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--deep-green)] lg:inline-flex">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
          Stack
        </span>

        <div
          className="marquee-container relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_28px,black_calc(100%-28px),transparent)]"
          data-paused={paused || prefersReduced ? 'true' : 'false'}
        >
          {prefersReduced ? (
            <ul className="flex flex-wrap items-center gap-2 py-1">
              {items.map((tech) => (
                <li key={tech}>
                  <TechBadge label={tech} variant="light-marquee" />
                </li>
              ))}
            </ul>
          ) : (
            <div className="marquee-track items-center gap-3 py-1">
              {[...items, ...items].map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  aria-hidden={idx >= items.length ? true : undefined}
                >
                  <TechBadge label={tech} variant="light-marquee" />
                </span>
              ))}
            </div>
          )}
        </div>

        {!prefersReduced ? (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            aria-label={paused ? 'Resume technology strip' : 'Pause technology strip'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[#CBE2D2] bg-white text-[var(--deep-green)] shadow-2xs transition-colors hover:border-[var(--emerald)] hover:bg-[var(--mint)]"
          >
            {paused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        ) : null}
      </div>
    </div>
  );
}
