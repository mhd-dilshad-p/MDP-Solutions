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
    icon: '/icons/tech/firebase.png',
  },
] as const;

export function HeroSection() {
  return (
    <section
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-14 pt-8 text-[var(--charcoal)] sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      {/* Subtle top-right mint atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(234,248,239,0.95)_0%,transparent_70%)]"
      />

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

          {/* Mobile Hero Visual: Floating iPhone mockup */}
          <div className="md:hidden">
            <MobileHeroPhone />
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
