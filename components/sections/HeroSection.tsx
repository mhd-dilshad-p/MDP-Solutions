'use client';

import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  DesktopHeroDevices,
  MobileHeroPhone,
} from '@/components/mockups/HeroDeviceMockups';
import { MdpMonogramLottie } from '@/components/motion/LottiePlayer';
import { MagneticWrap } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { siteConfig } from '@/content/site';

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
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-3.5 py-1.5 text-xs font-semibold text-[var(--deep-green)] sm:text-sm">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--emerald)]"
                />
                <span>{siteConfig.availability}</span>
              </div>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-white px-2.5 py-1 shadow-xs"
              >
                <MdpMonogramLottie
                  variant="dark-on-light"
                  eager
                  className="h-5 w-8"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--charcoal-muted)]">
                  Studio
                </span>
              </span>
            </div>

            <h1 className="mt-5 font-display text-[clamp(2.15rem,4.6vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[var(--charcoal)]">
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

            <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-[var(--border-light)] pt-5 text-xs sm:gap-4 sm:text-sm">
              <div>
                <dt className="font-semibold text-[var(--charcoal)]">Mobile</dt>
                <dd className="text-[var(--charcoal-muted)]">Android &amp; iOS</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--charcoal)]">Web</dt>
                <dd className="text-[var(--charcoal-muted)]">Sites &amp; Panels</dd>
              </div>
              <div>
                <dt className="font-semibold text-[var(--charcoal)]">Backend</dt>
                <dd className="text-[var(--charcoal-muted)]">Firebase &amp; Supabase</dd>
              </div>
            </dl>
          </div>

          {/* Mobile Hero Visual: Independent iPhone mockup */}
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
