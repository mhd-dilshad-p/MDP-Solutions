'use client';

import Image from 'next/image';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  DesktopHeroDevices,
  MobileHeroPhone,
} from '@/components/mockups/HeroDeviceMockups';
import { MagneticWrap } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { siteConfig } from '@/content/site';

const heroCapabilities = [
  {
    title: 'Mobile',
    detail: 'Android & iOS',
    icon: '/icons/tech/flutter.png',
  },
  {
    title: 'Web',
    detail: 'Sites & Panels',
    icon: '/icons/tech/html.png',
  },
  {
    title: 'Backend',
    detail: 'Firebase & Supabase',
    icon: '/icons/tech/database.png',
  },
] as const;

type HeroAmbientIcon = {
  src: string;
  positionClass: string;
  delay: string;
  responsiveClass: string;
  sizeClass?: string;
};

/**
 * Surrounding tech stack badges framing ONLY the Hero section outer background.
 * Kept off text/buttons and behind content so contrast and legibility stay intact.
 */
const heroSurroundingIcons: readonly HeroAmbientIcon[] = [
  {
    src: '/icons/tech/flutter.png',
    positionClass: 'left-4 top-5 xl:left-6 xl:top-7',
    delay: '0s',
    responsiveClass: 'hidden xl:flex',
  },
  {
    src: '/icons/tech/dart.png',
    positionClass: 'left-[22%] top-3.5 xl:left-[26%] xl:top-4',
    delay: '0.7s',
    responsiveClass: 'hidden lg:flex',
  },
  {
    src: '/icons/tech/react.svg',
    positionClass: 'left-[45%] top-3',
    delay: '1.2s',
    responsiveClass: 'hidden md:flex',
  },
  {
    src: '/icons/tech/nextjs.svg',
    positionClass: 'right-[23%] top-3.5',
    delay: '1.8s',
    responsiveClass: 'hidden md:flex',
  },
  {
    src: '/icons/tech/firebase.png',
    positionClass: 'right-4 top-4 xl:right-8 xl:top-7',
    delay: '0.4s',
    responsiveClass: 'hidden md:flex',
  },
  {
    src: '/icons/tech/supabase.png',
    positionClass: 'right-4 top-1/2 -translate-y-1/2 xl:right-7',
    delay: '1.4s',
    responsiveClass: 'hidden 2xl:flex',
  },
  {
    src: '/icons/tech/figma.svg',
    positionClass: 'left-4 top-1/2 -translate-y-1/2 xl:left-7',
    delay: '2.1s',
    responsiveClass: 'hidden 2xl:flex',
  },
  {
    src: '/icons/tech/android.png',
    positionClass: 'left-5 bottom-4 xl:left-8 xl:bottom-6',
    delay: '0.9s',
    responsiveClass: 'hidden md:flex',
  },
  {
    src: '/icons/tech/apple-dark.svg',
    positionClass: 'left-[22%] bottom-3.5',
    delay: '1.6s',
    responsiveClass: 'hidden xl:flex',
  },
  {
    src: '/icons/tech/nodejs.svg',
    positionClass: 'left-[35%] bottom-3.5',
    delay: '2.4s',
    responsiveClass: 'hidden lg:flex',
  },
  {
    src: '/icons/tech/python.svg',
    positionClass: 'right-[24%] bottom-3.5',
    delay: '0.5s',
    responsiveClass: 'hidden xl:flex',
  },
  {
    src: '/icons/tech/vscode.png',
    positionClass: 'right-[12%] bottom-3.5',
    delay: '1.1s',
    responsiveClass: 'hidden lg:flex',
  },
  {
    src: '/icons/tech/chrome.svg',
    positionClass: 'right-4 bottom-4 xl:right-8 xl:bottom-6',
    delay: '1.9s',
    responsiveClass: 'hidden md:flex',
  },
  {
    src: '/icons/tech/canva.svg',
    positionClass: 'right-[39%] top-3',
    delay: '2.7s',
    responsiveClass: 'hidden 2xl:flex',
  },
  {
    src: '/icons/tech/vercel-dark.svg',
    positionClass: 'right-[37%] bottom-3.5',
    delay: '0.8s',
    responsiveClass: 'hidden 2xl:flex',
  },
  {
    src: '/icons/tech/antigravity.png',
    positionClass: 'left-[13%] bottom-3.5',
    delay: '2.2s',
    responsiveClass: 'hidden 2xl:flex',
  },
];

export function HeroSection() {
  return (
    <section
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-14 pt-10 text-[var(--charcoal)] sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16"
    >
      {/* Subtle top-right mint atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,248,239,0.95)_0%,transparent_70%)]"
      />

      {/* Surrounding ambient tech stack icons — strictly perimeter/background of Hero only */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {heroSurroundingIcons.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            style={{ animationDelay: item.delay }}
            className={`hero-icon-float absolute h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-sage)]/75 bg-white/80 p-2 opacity-65 shadow-[0_10px_24px_-14px_rgba(16,59,43,0.22)] ${item.responsiveClass} ${item.positionClass}`}
          >
            <Image
              src={item.src}
              alt=""
              width={24}
              height={24}
              className="h-full w-full object-contain"
            />
          </div>
        ))}
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Left editorial intro (shared accessible H1 across mobile and desktop) */}
          <div className="md:col-span-5">
            <h1 className="font-display text-[clamp(2.15rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[var(--charcoal)]">
              {siteConfig.hero.headline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              {siteConfig.hero.subline}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <MagneticWrap>
                <ButtonLink
                  href="/contact"
                  variant="emerald"
                  className="w-full px-6 py-3.5 text-base font-semibold sm:w-auto"
                >
                  {siteConfig.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </MagneticWrap>

              <ButtonLink
                href="/work"
                variant="outline-light"
                className="w-full bg-white px-6 py-3.5 text-base sm:w-auto"
              >
                {siteConfig.hero.secondaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>

            <ul
              aria-label="Core capabilities"
              className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--border-light)] pt-5 text-xs sm:gap-4 sm:text-sm"
            >
              {heroCapabilities.map((item) => (
                <li
                  key={item.title}
                  className="flex flex-col items-start gap-2 lg:flex-row lg:items-center lg:gap-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-sage)] bg-white p-1.5 shadow-2xs"
                  >
                    <Image
                      src={item.icon}
                      alt=""
                      width={24}
                      height={24}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold text-[var(--charcoal)]">
                      {item.title}
                    </p>
                    <p className="text-[var(--charcoal-muted)]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile Hero Visual: Floating iPhone mockup framed cleanly by corner tech icons */}
          <div className="relative py-2 md:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 select-none"
            >
              {[
                { src: '/icons/tech/flutter.png', cls: 'left-1 top-5', delay: '0s' },
                { src: '/icons/tech/firebase.png', cls: 'right-1 top-8', delay: '0.8s' },
                { src: '/icons/tech/database.png', cls: 'left-2 bottom-8', delay: '1.5s' },
                { src: '/icons/tech/nextjs.svg', cls: 'right-2 bottom-6', delay: '2.1s' },
              ].map((badge) => (
                <span
                  key={badge.src}
                  style={{ animationDelay: badge.delay }}
                  className={`hero-icon-float absolute flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-sage)]/75 bg-white/85 p-1.5 opacity-65 shadow-xs ${badge.cls}`}
                >
                  <Image
                    src={badge.src}
                    alt=""
                    width={20}
                    height={20}
                    className="h-full w-full object-contain"
                  />
                </span>
              ))}
            </div>
            <div className="relative z-10">
              <MobileHeroPhone />
            </div>
          </div>

          {/* Desktop / Tablet Hero Visual: MacBook Pro (+ companion iPhone on lg+) */}
          <div className="hidden md:col-span-7 md:block">
            <DesktopHeroDevices />
          </div>
        </div>
      </Container>
    </section>
  );
}
