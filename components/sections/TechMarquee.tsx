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
      data-band="deep-green"
      aria-label="Core technologies"
      className="border-y border-[var(--border-dark)] bg-[var(--deep-green)] py-4 text-[var(--ivory)]"
    >
      <div className="mx-auto flex max-w-[1240px] items-center gap-3 px-4 sm:px-6 lg:px-8">
        <div
          className="marquee-container relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_24px,black_calc(100%-24px),transparent)]"
          data-paused={paused || prefersReduced ? 'true' : 'false'}
        >
          {prefersReduced ? (
            <ul className="flex flex-wrap items-center gap-2 py-1">
              {items.map((tech) => (
                <li key={tech}>
                  <TechBadge label={tech} variant="dark-marquee" />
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
                  <TechBadge label={tech} variant="dark-marquee" />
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
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-[rgba(234,248,239,0.24)] bg-[#144734] text-[var(--mint)] transition-colors hover:border-[var(--mint)]"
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
