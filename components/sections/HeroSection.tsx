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
 * Surrounding ambient tech icons scattered organically across Hero negative spaces
 * (above/under MacBook, beside companion iPhone, and flanking open margins).
 * Strictly off text/buttons and behind hardware on z-0.
 */
const heroSurroundingIcons: readonly HeroAmbientIcon[] = [
  /* Wide outer edges & top open pockets */
  {
    src: '/icons/tech/flutter.png',
    positionClass: 'left-4 top-8 xl:left-6 xl:top-10',
    delay: '0s',
    responsiveClass: 'hidden xl:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/dart.png',
    positionClass: 'left-[39%] top-5',
    delay: '0.7s',
    responsiveClass: 'hidden lg:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/react.svg',
    positionClass: 'right-[40%] top-12',
    delay: '1.2s',
    responsiveClass: 'hidden lg:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/nextjs.svg',
    positionClass: 'right-[24%] top-4',
    delay: '1.8s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/firebase.png',
    positionClass: 'right-[5%] top-8 xl:right-[6%] xl:top-9',
    delay: '0.4s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-11 w-11',
  },
  {
    src: '/icons/tech/supabase.png',
    positionClass: 'right-3 top-[46%]',
    delay: '1.4s',
    responsiveClass: 'hidden 2xl:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/figma.svg',
    positionClass: 'left-4 top-[48%]',
    delay: '2.1s',
    responsiveClass: 'hidden 2xl:flex',
    sizeClass: 'h-9 w-9',
  },

  /* Spaces beside companion iPhone & left bottom gap */
  {
    src: '/icons/tech/android.png',
    positionClass: 'left-6 bottom-6 xl:left-10 xl:bottom-8',
    delay: '0.9s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/apple-dark.svg',
    positionClass: 'right-[50%] top-[28%]',
    delay: '1.6s',
    responsiveClass: 'hidden xl:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/antigravity.png',
    positionClass: 'right-[41%] bottom-16 xl:right-[42%] xl:bottom-20',
    delay: '2.2s',
    responsiveClass: 'hidden xl:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/nodejs.svg',
    positionClass: 'left-[48%] bottom-6',
    delay: '2.4s',
    responsiveClass: 'hidden lg:flex',
    sizeClass: 'h-10 w-10',
  },

  /* Blank area directly under the MacBook deck & bottom-right quadrant */
  {
    src: '/icons/tech/database.png',
    positionClass: 'right-[33%] bottom-16 xl:right-[35%] xl:bottom-20',
    delay: '0.5s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/python.svg',
    positionClass: 'right-[23%] bottom-8',
    delay: '1.1s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/vscode.png',
    positionClass: 'right-[12%] bottom-16 xl:right-[13%] xl:bottom-20',
    delay: '1.5s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-10 w-10',
  },
  {
    src: '/icons/tech/chrome.svg',
    positionClass: 'right-4 bottom-6 xl:right-8 xl:bottom-7',
    delay: '1.9s',
    responsiveClass: 'hidden md:flex',
    sizeClass: 'h-11 w-11',
  },
  {
    src: '/icons/tech/canva.svg',
    positionClass: 'right-[3%] top-[32%]',
    delay: '2.7s',
    responsiveClass: 'hidden 2xl:flex',
    sizeClass: 'h-9 w-9',
  },
  {
    src: '/icons/tech/vercel-dark.svg',
    positionClass: 'left-[22%] bottom-5',
    delay: '0.8s',
    responsiveClass: 'hidden xl:flex',
    sizeClass: 'h-9 w-9',
  },
];

export function HeroSection() {
  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-12 pt-6 text-[var(--charcoal)] sm:pb-16 sm:pt-10 lg:pb-24 lg:pt-16"
    >
      {/* Subtle top-right mint atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,248,239,0.95)_0%,transparent_70%)]"
      />

      {/* Surrounding ambient tech stack icons — scattered cleanly across Hero negative space */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {heroSurroundingIcons.map((item, idx) => (
          <div
            key={`${item.src}-${idx}`}
            style={{ animationDelay: item.delay }}
            className={`hero-icon-float absolute items-center justify-center rounded-2xl border border-[#C6DFCD] bg-white/90 p-2 opacity-75 shadow-[0_10px_22px_-12px_rgba(16,59,43,0.22)] ${item.sizeClass ?? 'h-10 w-10'} ${item.responsiveClass} ${item.positionClass}`}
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
        <div className="grid items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Mobile Hero Visual FIRST on mobile (< md), framed cleanly on both sides by tech icons */}
          <div className="relative order-1 pb-1 pt-1 md:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 select-none"
            >
              {[
                { src: '/icons/tech/flutter.png', cls: 'left-2 top-5', delay: '0s' },
                { src: '/icons/tech/firebase.png', cls: 'right-2 top-7', delay: '0.7s' },
                { src: '/icons/tech/dart.png', cls: 'left-1 top-1/2 -translate-y-1/2', delay: '1.1s' },
                { src: '/icons/tech/react.svg', cls: 'right-1 top-[46%]', delay: '1.4s' },
                { src: '/icons/tech/database.png', cls: 'left-3 bottom-6', delay: '1.8s' },
                { src: '/icons/tech/nextjs.svg', cls: 'right-3 bottom-5', delay: '2.2s' },
              ].map((badge) => (
                <span
                  key={badge.src}
                  style={{ animationDelay: badge.delay }}
                  className={`hero-icon-float absolute flex h-9 w-9 items-center justify-center rounded-xl border border-[#C6DFCD] bg-white/90 p-1.5 opacity-80 shadow-xs ${badge.cls}`}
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

          {/* Editorial intro — underneath phone on mobile (order-2), left column on desktop (md:order-1) */}
          <div className="order-2 md:order-1 md:col-span-5">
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

          {/* Desktop / Tablet Hero Visual: MacBook Pro (+ companion iPhone on lg+) */}
          <div className="hidden md:order-2 md:col-span-7 md:block">
            <DesktopHeroDevices />
          </div>
        </div>
      </Container>
    </section>
  );
}
