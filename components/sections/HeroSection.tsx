'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Code2, Database, Smartphone } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { DesktopHeroDevices } from '@/components/mockups/HeroDeviceMockups';
import { MagneticWrap } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import {
  TechEcosystemTile,
  type HeroTechItem,
} from '@/components/ui/TechEcosystemTile';
import { siteConfig } from '@/content/site';

const HERO_CAPABILITIES = [
  {
    title: 'Apps & Web',
    detail: 'Android, iOS & Web',
    href: '/work',
    Icon: Smartphone,
  },
  {
    title: 'Backend & Cloud',
    detail: 'Firebase & Supabase',
    href: '/services',
    Icon: Database,
  },
  {
    title: 'Full-Stack',
    detail: 'Product Development',
    href: '/services',
    Icon: Code2,
  },
] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const ecosystem: readonly HeroTechItem[] = siteConfig.hero.techEcosystem;

  const mobileRowOne = ecosystem.slice(0, 9);
  const mobileRowTwo = ecosystem.slice(9);
  const desktopRowTwo = [...ecosystem.slice(9), ...ecosystem.slice(0, 9)];

  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-5 pt-3 text-[var(--charcoal)] sm:pb-6 sm:pt-4 lg:pb-5 lg:pt-3 xl:pb-6 xl:pt-4"
    >
      {/* Subtle pale sage & emerald ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-[500px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(231,240,228,0.92)_0%,rgba(184,229,160,0.18)_46%,transparent_72%)]"
      />

      <Container className="relative z-10 xl:max-w-[1360px]">
        <div className="grid items-start gap-5 lg:grid-cols-12 lg:grid-rows-[auto_auto_auto_auto] lg:gap-x-6 lg:gap-y-4 xl:gap-x-8">
          {/* Block A: Headline (Mobile 1st; Desktop top-left, bottom-aligned cleanly to CTA block) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end lg:pt-2">
            <h1 className="font-display text-[clamp(2.35rem,4.4vw,4.15rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#17231D]">
              Ideas into <br className="hidden sm:inline" />
              digital{' '}
              <span className="relative inline-block whitespace-nowrap">
                reality.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full text-[#159B55]/90 sm:-bottom-1.5 sm:h-3.5"
                >
                  <path
                    d="M4 13.5C64 4.2 146 2.8 216 10.2"
                    stroke="currentColor"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
          </div>

          {/* Block B1: Enlarged MacBook + Side-by-Side Companion iPhone filling Right 7 cols cleanly */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 lg:self-center">
            <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[540px] lg:max-w-none">
              <DesktopHeroDevices />
            </div>
          </div>

          {/* Block C: Supporting Description + Primary & Secondary CTA Buttons */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-xl text-base leading-relaxed text-[#42544B] sm:text-[17px]">
              {siteConfig.hero.subline}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 lg:mt-5">
              <MagneticWrap>
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  className="w-full bg-[#0F5132] px-6 py-3.5 text-base font-semibold text-white hover:bg-[#0B3E26] sm:w-auto"
                >
                  {siteConfig.hero.primaryCta}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </MagneticWrap>

              <ButtonLink
                href="/work"
                variant="outline-light"
                className="w-full border-[#DCE5DA] bg-[#FBF8F1] px-6 py-3.5 text-base font-semibold text-[#17231D] hover:border-[#0F5132] hover:bg-white sm:w-auto"
              >
                {siteConfig.hero.secondaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Block D: Enhanced Full-Width 3-Card Capability Strip across all 12 cols */}
          <div className="lg:col-span-12 lg:col-start-1 lg:row-start-3 lg:pt-2">
            <ul
              aria-label="Core capabilities"
              className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:gap-5"
            >
              {HERO_CAPABILITIES.map(({ title, detail, href, Icon }) => (
                <li key={title}>
                  <Link
                    href={href}
                    className="group flex items-center justify-between gap-2.5 rounded-2xl border border-[#D4E3D8] bg-white/95 px-4 py-3.5 shadow-[0_12px_28px_-16px_rgba(15,81,50,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#159B55]/55 hover:bg-white hover:shadow-[0_18px_36px_-14px_rgba(15,81,50,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] sm:px-3.5 sm:py-3.5 lg:gap-3 lg:px-5 lg:py-4"
                  >
                    <div className="flex min-w-0 items-center gap-3 lg:gap-3.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#CBE2D2] bg-gradient-to-br from-[#EAF8EF] via-[#F4FBF6] to-white text-[#0F5132] shadow-2xs transition-colors duration-300 group-hover:border-[#159B55] group-hover:from-[#0F5132] group-hover:to-[#159B55] group-hover:text-white lg:h-11 lg:w-11"
                      >
                        <Icon className="h-5 w-5" strokeWidth={1.85} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-display text-sm font-bold tracking-tight text-[#17231D] sm:text-[14px] lg:text-[15px]">
                          {title}
                        </p>
                        <p className="text-xs leading-snug text-[#42544B] lg:text-[13px]">
                          {detail}
                        </p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E1ECE4] bg-[#FBF8F1] text-[#0F5132] transition-all duration-300 group-hover:border-[#0F5132] group-hover:bg-[#0F5132] group-hover:text-white lg:h-8 lg:w-8"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Block B2: Mobile-Only Borderless Two-Row Auto-Rotating Ping-Pong Carousel */}
          <div
            aria-label="Core technology ecosystem"
            className="space-y-4 overflow-hidden pt-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:hidden"
          >
            {/* Row 1: Right -> Left -> Back alternating */}
            <div className="overflow-hidden">
              <div className="hero-pingpong-rtl gap-6">
                {[...mobileRowOne, ...mobileRowOne].map((item, idx) => (
                  <TechEcosystemTile
                    key={`mr1-${item.id}-${idx}`}
                    item={item}
                    index={idx % mobileRowOne.length}
                    compact
                    prefersReduced={prefersReduced}
                    ariaHidden={idx >= mobileRowOne.length ? true : undefined}
                    className="w-[82px]"
                  />
                ))}
              </div>
            </div>

            {/* Row 2: Left -> Right -> Back alternating */}
            <div className="overflow-hidden">
              <div className="hero-pingpong-ltr gap-6">
                {[...mobileRowTwo, ...mobileRowTwo].map((item, idx) => (
                  <TechEcosystemTile
                    key={`mr2-${item.id}-${idx}`}
                    item={item}
                    index={idx % mobileRowTwo.length}
                    compact
                    prefersReduced={prefersReduced}
                    ariaHidden={idx >= mobileRowTwo.length ? true : undefined}
                    className="w-[82px]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Block E (Desktop): Full-Width Dual Opposite-Direction Borderless Tech Marquees */}
          <div
            aria-label="Technology stack marquee"
            className="hidden pt-4 lg:col-span-12 lg:col-start-1 lg:row-start-4 lg:block xl:pt-5"
          >
            <div className="marquee-container space-y-2.5 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
              {prefersReduced ? (
                <div className="flex flex-wrap items-center justify-center gap-6">
                  {ecosystem.map((item, idx) => (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={idx}
                      prefersReduced={prefersReduced}
                      className="w-[86px]"
                    />
                  ))}
                </div>
              ) : (
                <>
                  {/* Top Row: Right -> Left */}
                  <div className="marquee-track items-center gap-8 xl:gap-11">
                    {[...ecosystem, ...ecosystem].map((item, idx) => (
                      <TechEcosystemTile
                        key={`dt-rtl-${item.id}-${idx}`}
                        item={item}
                        index={idx % ecosystem.length}
                        prefersReduced={prefersReduced}
                        ariaHidden={idx >= ecosystem.length ? true : undefined}
                        className="w-[88px] xl:w-[94px]"
                      />
                    ))}
                  </div>

                  {/* Bottom Row: Left -> Right */}
                  <div className="marquee-track-reverse items-center gap-8 xl:gap-11">
                    {[...desktopRowTwo, ...desktopRowTwo].map((item, idx) => (
                      <TechEcosystemTile
                        key={`dt-ltr-${item.id}-${idx}`}
                        item={item}
                        index={idx % desktopRowTwo.length}
                        prefersReduced={prefersReduced}
                        ariaHidden={idx >= desktopRowTwo.length ? true : undefined}
                        className="w-[88px] xl:w-[94px]"
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
