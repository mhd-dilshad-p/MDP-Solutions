'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

interface LottiePlaylistProps {
  sources: readonly string[];
  className?: string;
  ariaLabel?: string;
  fallback?: ReactNode;
}

/**
 * Plays a sequence of Lottie JSON animations in order, switching cleanly on each
 * animation's `complete` event and repeating indefinitely.
 */
export function LottiePlaylist({
  sources,
  className = '',
  ariaLabel,
  fallback = null,
}: LottiePlaylistProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const cacheRef = useRef<Map<string, Record<string, unknown>>>(new Map());
  const [inView, setInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '140px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !inView || sources.length === 0) return;
    const node = containerRef.current;
    if (!node) return;

    const currentSrc = sources[activeIndex % sources.length];
    if (!currentSrc) return;
    const activeSrc: string = currentSrc;
    const nextSrc = sources[(activeIndex + 1) % sources.length];
    let destroyed = false;
    let anim: {
      destroy: () => void;
      addEventListener?: (name: string, cb: () => void) => void;
    } | null = null;

    async function loadJson(url: string) {
      const cached = cacheRef.current.get(url);
      if (cached) return cached;
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Failed to fetch ${url}`);
      const data = (await res.json()) as Record<string, unknown>;
      cacheRef.current.set(url, data);
      return data;
    }

    async function init() {
      const [lottieModule, animationData] = await Promise.all([
        import('lottie-web/build/player/lottie_svg.min.js'),
        loadJson(activeSrc),
      ]);
      if (destroyed || !containerRef.current) return;

      // Preload next animation in the background for seamless handoff
      if (nextSrc && nextSrc !== activeSrc && !cacheRef.current.has(nextSrc)) {
        loadJson(nextSrc).catch(() => {});
      }

      const lottie = lottieModule.default;
      containerRef.current.innerHTML = '';
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: false,
        autoplay: true,
        animationData,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
        },
      });

      anim?.addEventListener?.('complete', () => {
        if (!destroyed) {
          setActiveIndex((prev) => (prev + 1) % sources.length);
        }
      });

      setReady(true);
    }

    init().catch(() => {
      // Fallback stays visible if animation fails to load
    });

    return () => {
      destroyed = true;
      anim?.destroy();
    };
  }, [activeIndex, inView, prefersReduced, sources]);

  if (prefersReduced) {
    return (
      <div
        className={className}
        role={ariaLabel ? 'img' : undefined}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
      >
        {fallback}
      </div>
    );
  }

  return (
    <div
      className={`relative ${className}`}
      role={ariaLabel ? 'img' : undefined}
      aria-label={ariaLabel}
      aria-hidden={ariaLabel ? undefined : true}
    >
      {!ready && fallback ? (
        <div className="absolute inset-0 flex items-center justify-center">
          {fallback}
        </div>
      ) : null}
      <div
        ref={containerRef}
        className={`h-full w-full transition-opacity duration-300 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
