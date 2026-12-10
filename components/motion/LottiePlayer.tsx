'use client';

import { useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { MonogramMark } from '@/components/BrandMark';

interface LottiePlayerProps {
  src: string;
  loop?: boolean;
  autoplay?: boolean;
  eager?: boolean;
  className?: string;
  ariaLabel?: string;
  fallback?: ReactNode;
}

export function LottiePlayer({
  src,
  loop = false,
  autoplay = true,
  eager = false,
  className = '',
  ariaLabel,
  fallback = null,
}: LottiePlayerProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(eager);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (eager || prefersReduced) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, prefersReduced]);

  useEffect(() => {
    if (prefersReduced || !inView) return;
    const node = containerRef.current;
    if (!node) return;

    let destroyed = false;
    let anim: { destroy: () => void } | null = null;

    async function init() {
      const [lottieModule, res] = await Promise.all([
        import('lottie-web/build/player/lottie_svg.min.js'),
        fetch(src),
      ]);
      if (destroyed || !res.ok || !containerRef.current) return;

      const animationData = (await res.json()) as Record<string, unknown>;
      if (destroyed || !containerRef.current) return;

      const lottie = lottieModule.default;
      containerRef.current.innerHTML = '';
      anim = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop,
        autoplay,
        animationData,
        rendererSettings: {
          preserveAspectRatio: 'xMidYMid meet',
        },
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
  }, [src, loop, autoplay, inView, prefersReduced]);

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
        className={`h-full w-full transition-opacity duration-200 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function MdpMonogramLottie({
  variant = 'dark-on-light',
  className = 'h-12 w-20',
  eager = false,
  loop = false,
  ariaLabel,
}: {
  variant?: 'dark-on-light' | 'light-on-dark' | 'apple-icon';
  className?: string;
  eager?: boolean;
  loop?: boolean;
  ariaLabel?: string;
}) {
  const src =
    variant === 'apple-icon'
      ? '/animations/mdp-apple-logo-loop.json'
      : variant === 'light-on-dark'
        ? '/animations/mdp-monogram-reveal-light.json'
        : '/animations/mdp-monogram-reveal.json';

  const fallbackColor =
    variant === 'apple-icon'
      ? 'text-[#FDF1DE]'
      : variant === 'light-on-dark'
        ? 'text-[var(--mint)]'
        : 'text-[var(--deep-green)]';

  return (
    <LottiePlayer
      src={src}
      loop={loop}
      autoplay
      eager={eager}
      className={className}
      ariaLabel={ariaLabel}
      fallback={<MonogramMark className={`h-full w-full ${fallbackColor}`} />}
    />
  );
}
