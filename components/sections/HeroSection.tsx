'use client';

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Monitor,
  Smartphone,
} from 'lucide-react';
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
    title: 'Mobile Apps',
    detail: 'Android & iOS',
    Icon: Smartphone,
  },
  {
    title: 'Web Apps',
    detail: 'Websites & Dashboards',
    Icon: Monitor,
  },
  {
    title: 'Backend',
    detail: 'Firebase & Supabase',
    Icon: Database,
  },
  {
    title: 'Full-Stack',
    detail: 'Product Development',
    Icon: Code2,
  },
] as const;

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const ecosystem: readonly HeroTechItem[] = siteConfig.hero.techEcosystem;
  const upperTech = ecosystem.filter((t) => t.zone === 'upper');
  const leftTech = ecosystem.filter((t) => t.zone === 'left');
  const lowerRightTech = ecosystem.filter((t) => t.zone === 'right');

  const mobileRowOne = ecosystem.slice(0, 4);
  const mobileRowTwo = ecosystem.slice(4, 8);

  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-10 pt-4 text-[var(--charcoal)] sm:pb-12 sm:pt-6 lg:pb-12 lg:pt-6 xl:pb-14 xl:pt-8"
    >
      {/* Subtle pale sage & emerald ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-12 h-[540px] w-[720px] rounded-full bg-[radial-gradient(circle,rgba(231,240,228,0.92)_0%,rgba(184,229,160,0.18)_46%,transparent_72%)]"
      />

      <Container className="relative z-10 xl:max-w-[1360px]">
        <div className="grid items-start gap-6 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr] lg:gap-x-6 lg:gap-y-5 xl:gap-x-8">
          {/* Block A: Headline (Mobile 1st; Desktop top-left) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:pt-2">
            <h1 className="font-display text-[clamp(2.35rem,4.5vw,4.1rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[#17231D]">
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

          {/* Block B1: Expanded Device Showcase + Desktop Borderless Tech Constellation (Mobile 2nd right under Headline; Desktop Right 7 cols) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-3 lg:row-start-1 lg:self-center">
            <div className="relative">
              {/* Subtle curved orbital track behind desktop borderless technology icons */}
              <svg
                aria-hidden="true"
                viewBox="0 0 740 460"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              >
                <ellipse
                  cx="395"
                  cy="265"
                  rx="320"
                  ry="200"
                  stroke="#0F5132"
                  strokeOpacity="0.14"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <circle cx="110" cy="145" r="4" fill="#B8E5A0" />
                <circle cx="670" cy="145" r="4" fill="#B8E5A0" />
                <circle cx="395" cy="65" r="4.5" fill="#159B55" fillOpacity="0.45" />
              </svg>

              {/* Desktop Upper Arc Row: Flutter, Dart, Firebase, Supabase (borderless icons + labels) */}
              <div
                aria-label="Core and cloud technologies"
                className="relative z-20 mb-1 hidden items-end justify-end gap-8 pr-6 lg:flex xl:mb-2 xl:gap-12 xl:pr-10"
              >
                {upperTech.map((item, idx) => {
                  const archOffset =
                    idx === 0 || idx === upperTech.length - 1
                      ? 'translate-y-2.5'
                      : 'translate-y-0';
                  return (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={idx}
                      prefersReduced={prefersReduced}
                      className={`w-[88px] xl:w-[98px] ${archOffset}`}
                    />
                  );
                })}
              </div>

              {/* Main Stage: Left (Next.js, Web) + Right-aligned Enlarged MacBook & iPhone + Bottom-Right Under-MacBook (Android, iOS) */}
              <div className="relative z-10 flex items-start justify-center lg:justify-end lg:gap-2 xl:gap-4">
                {/* Desktop Left Side Icons: Next.js, Web */}
                <div className="hidden shrink-0 flex-col gap-5 pt-4 lg:flex xl:gap-6 xl:pt-6">
                  {leftTech.map((item, idx) => (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={4 + idx}
                      prefersReduced={prefersReduced}
                      className={`w-[86px] xl:w-[96px] ${
                        idx === 0 ? 'translate-x-2' : ''
                      }`}
                    />
                  ))}
                </div>

                {/* Enlarged MacBook + Foreground Companion iPhone + Android & iOS tucked into open space under MacBook */}
                <div className="relative mx-auto w-full max-w-[356px] sm:max-w-[510px] lg:ml-auto lg:mr-0 lg:max-w-[500px] xl:max-w-[605px]">
                  <DesktopHeroDevices />

                  {/* Android & iOS neatly filling the open horizontal area under the MacBook deck, right of the iPhone */}
                  <div
                    aria-label="Mobile platforms"
                    className="hidden items-center justify-center gap-8 lg:absolute lg:bottom-2 lg:left-[150px] lg:right-2 lg:z-30 lg:flex xl:bottom-3 xl:left-[186px] xl:gap-12"
                  >
                    {lowerRightTech.map((item, idx) => (
                      <TechEcosystemTile
                        key={item.id}
                        item={item}
                        index={6 + idx}
                        prefersReduced={prefersReduced}
                        className="w-[88px] xl:w-[96px]"
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Block C: Supporting Description + Primary & Secondary CTA Buttons (Mobile 3rd right below Devices; Desktop Left mid) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <p className="max-w-xl text-base leading-relaxed text-[#42544B] sm:text-[17px]">
              {siteConfig.hero.subline}
            </p>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 lg:mt-6">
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

          {/* Block B2: Mobile-Only Borderless Two-Row Auto-Rotating Ping-Pong Carousel (Mobile 4th) */}
          <div
            aria-label="Core technology ecosystem"
            className="space-y-4 overflow-hidden py-1 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] lg:hidden"
          >
            {/* Row 1: Right -> Left -> Back alternating */}
            <div className="overflow-hidden">
              <div className="hero-pingpong-rtl gap-6">
                {[...mobileRowOne, ...mobileRowOne].map((item, idx) => (
                  <TechEcosystemTile
                    key={`mr1-${item.id}-${idx}`}
                    item={item}
                    index={idx}
                    compact
                    prefersReduced={prefersReduced}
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
                    index={idx}
                    compact
                    prefersReduced={prefersReduced}
                    className="w-[82px]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Block D: Structured 2x2 Capability Cards utilizing lower-left space cleanly */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-3 lg:pt-1">
            <ul
              aria-label="Core capabilities"
              className="grid grid-cols-2 gap-3 border-t border-[#DCE5DA] pt-5"
            >
              {HERO_CAPABILITIES.map(({ title, detail, Icon }) => (
                <li
                  key={title}
                  className="flex items-start gap-2.5 rounded-2xl border border-[#DCE5DA]/85 bg-white/75 p-3 shadow-[0_8px_20px_-14px_rgba(15,81,50,0.12)]"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#DCE5DA] bg-[#FBF8F1] text-[#0F5132]"
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.85} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-xs font-bold text-[#17231D]">
                      {title}
                    </p>
                    <p className="text-[11px] leading-snug text-[#42544B]">
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
