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

const heroFlowRowOne = [
  '/icons/tech/flutter.png',
  '/icons/tech/dart.png',
  '/icons/tech/firebase.png',
  '/icons/tech/supabase.png',
  '/icons/tech/database.png',
  '/icons/tech/nextjs.svg',
  '/icons/tech/react.svg',
] as const;

const heroFlowRowTwo = [
  '/icons/tech/android.png',
  '/icons/tech/apple-dark.svg',
  '/icons/tech/nodejs.svg',
  '/icons/tech/python.svg',
  '/icons/tech/figma.svg',
  '/icons/tech/vscode.png',
  '/icons/tech/chrome.svg',
] as const;

const heroFlowRowThree = [
  '/icons/tech/canva.svg',
  '/icons/tech/vercel-dark.svg',
  '/icons/tech/antigravity.png',
  '/icons/tech/playstore.png',
  '/icons/tech/google.png',
  '/icons/tech/html.png',
  '/icons/tech/github.png',
] as const;

const heroVerticalLeft = [
  '/icons/tech/flutter.png',
  '/icons/tech/dart.png',
  '/icons/tech/android.png',
  '/icons/tech/apple-dark.svg',
  '/icons/tech/figma.svg',
  '/icons/tech/vscode.png',
] as const;

const heroVerticalRight = [
  '/icons/tech/firebase.png',
  '/icons/tech/supabase.png',
  '/icons/tech/database.png',
  '/icons/tech/nextjs.svg',
  '/icons/tech/nodejs.svg',
  '/icons/tech/chrome.svg',
] as const;

function HeroIconPill({ src, compact = false }: { src: string; compact?: boolean }) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-[#CBE2D2] bg-white/90 shadow-[0_8px_18px_-12px_rgba(16,59,43,0.22)] ${
        compact
          ? 'h-7 w-7 rounded-xl p-1.5 2xl:h-9 2xl:w-9 2xl:rounded-2xl 2xl:p-2'
          : 'h-9 w-9 rounded-2xl p-2'
      }`}
    >
      <Image
        src={src}
        alt=""
        width={20}
        height={20}
        className="h-full w-full object-contain"
      />
    </span>
  );
}

export function HeroSection() {
  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-16 pt-6 text-[var(--charcoal)] sm:pb-20 sm:pt-10 lg:pb-28 lg:pt-16"
    >
      {/* Subtle top-right mint atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,248,239,0.95)_0%,transparent_70%)]"
      />

      {/* Flowing Hero background icon streams matching open perimeter & under-MacBook negative spaces */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {/* Left outer vertical stream (top -> bottom, strictly in outer margin outside text container) */}
        <div className="absolute inset-y-4 left-1.5 hidden overflow-hidden opacity-65 [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] xl:block 2xl:left-5">
          <div className="hero-stream-down gap-6">
            {[...heroVerticalLeft, ...heroVerticalLeft].map((src, idx) => (
              <HeroIconPill key={`vl-${idx}`} src={src} compact />
            ))}
          </div>
        </div>

        {/* Right outer vertical stream (top -> bottom, far outside MacBook hardware) */}
        <div className="absolute inset-y-4 right-1.5 hidden overflow-hidden opacity-65 [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_86%,transparent)] xl:block 2xl:right-5">
          <div className="hero-stream-down gap-6">
            {[...heroVerticalRight, ...heroVerticalRight].map((src, idx) => (
              <HeroIconPill key={`vr-${idx}`} src={src} compact />
            ))}
          </div>
        </div>

        {/* Multi-lane horizontal alternating flow filling empty area directly below the MacBook deck */}
        <div className="absolute bottom-14 right-[4%] hidden w-[42%] flex-col gap-2.5 overflow-hidden opacity-60 [mask-image:linear-gradient(to_right,transparent,black_14%,black_86%,transparent)] lg:flex">
          <div className="hero-stream-right gap-4">
            {[...heroFlowRowOne, ...heroFlowRowOne].map((src, idx) => (
              <HeroIconPill key={`um1-${idx}`} src={src} />
            ))}
          </div>
          <div className="hero-stream-left gap-4">
            {[...heroFlowRowTwo, ...heroFlowRowTwo].map((src, idx) => (
              <HeroIconPill key={`um2-${idx}`} src={src} />
            ))}
          </div>
        </div>

        {/* Bottom continuous left -> right flow track across Hero lower margin */}
        <div className="absolute inset-x-0 bottom-2.5 hidden overflow-hidden opacity-65 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] md:block">
          <div className="hero-stream-right gap-6">
            {[...heroFlowRowThree, ...heroFlowRowOne, ...heroFlowRowThree, ...heroFlowRowOne].map(
              (src, idx) => (
                <HeroIconPill key={`hb-${idx}`} src={src} />
              )
            )}
          </div>
        </div>
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-7 md:grid-cols-12 md:gap-8 lg:gap-10">
          {/* Mobile Hero Visual FIRST on mobile (< md), flanked by subtle top->bottom vertical icon streams */}
          <div className="relative order-1 pb-1 pt-1 md:hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
            >
              <div className="absolute inset-y-4 left-2 overflow-hidden opacity-65 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]">
                <div className="hero-stream-down gap-5">
                  {[...heroVerticalLeft, ...heroVerticalLeft].map((src, idx) => (
                    <HeroIconPill key={`mvl-${idx}`} src={src} />
                  ))}
                </div>
              </div>
              <div className="absolute inset-y-4 right-2 overflow-hidden opacity-65 [mask-image:linear-gradient(to_bottom,transparent,black_16%,black_84%,transparent)]">
                <div className="hero-stream-down gap-5">
                  {[...heroVerticalRight, ...heroVerticalRight].map((src, idx) => (
                    <HeroIconPill key={`mvr-${idx}`} src={src} />
                  ))}
                </div>
              </div>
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
