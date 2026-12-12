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
  const rightTech = ecosystem.filter((t) => t.zone === 'right');

  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-12 pt-5 text-[var(--charcoal)] sm:pb-14 sm:pt-8 lg:pb-14 lg:pt-8 xl:pb-16 xl:pt-10"
    >
      {/* Subtle pale sage & emerald ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-12 h-[520px] w-[680px] rounded-full bg-[radial-gradient(circle,rgba(231,240,228,0.92)_0%,rgba(184,229,160,0.16)_46%,transparent_72%)]"
      />

      <Container className="relative z-10 xl:max-w-[1300px]">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-6 lg:gap-y-6 xl:gap-x-10">
          {/* Slot 1: Left Editorial Content (Desktop left ~42% top) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
            {/* Studio descriptor badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DCE5DA] bg-[#E7F0E4] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#0F5132] sm:text-sm">
              <span
                aria-hidden="true"
                className="h-2 w-2 shrink-0 rounded-full bg-[#159B55]"
              />
              <span>{siteConfig.hero.studioBadge}</span>
            </div>

            {/* Editorial Display Headline */}
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#17231D]">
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

            {/* Supporting studio description */}
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#42544B] sm:text-[16.5px]">
              {siteConfig.hero.subline}
            </p>

            {/* Primary and Secondary CTA Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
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

          {/* Slot 2: Locked Device Showcase + 8 Individual Technology Ecosystem Cards */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="relative">
              {/* Subtle curved orbital track behind upper & side technology tiles (Desktop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 720 470"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              >
                <ellipse
                  cx="360"
                  cy="285"
                  rx="318"
                  ry="215"
                  stroke="#0F5132"
                  strokeOpacity="0.14"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <circle cx="105" cy="145" r="4" fill="#B8E5A0" />
                <circle cx="615" cy="145" r="4" fill="#B8E5A0" />
                <circle cx="360" cy="70" r="4.5" fill="#159B55" fillOpacity="0.45" />
              </svg>

              {/* Desktop Upper Arc Row: Flutter, Dart, Firebase, Supabase */}
              <div
                aria-label="Core and cloud technologies"
                className="relative z-20 mb-2 hidden items-end justify-center gap-3 lg:flex xl:mb-3 xl:gap-4"
              >
                {upperTech.map((item, idx) => {
                  const archOffset =
                    idx === 0 || idx === upperTech.length - 1
                      ? 'translate-y-4'
                      : 'translate-y-0';
                  return (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={idx}
                      prefersReduced={prefersReduced}
                      className={`h-[112px] w-[114px] xl:h-[122px] xl:w-[126px] ${archOffset}`}
                    />
                  );
                })}
              </div>

              {/* Lower Ecosystem Stage: Left (Next.js, Web) + Locked Center Devices + Right (Android, iOS) */}
              <div className="relative z-10 flex items-center justify-center lg:justify-between lg:gap-2 xl:gap-4">
                {/* Desktop Left Side Tiles: Next.js, Web */}
                <div className="hidden shrink-0 flex-col gap-3 lg:flex xl:gap-4">
                  {leftTech.map((item, idx) => (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={4 + idx}
                      prefersReduced={prefersReduced}
                      className={`h-[112px] w-[112px] xl:h-[120px] xl:w-[122px] ${
                        idx === 0 ? 'translate-x-2' : ''
                      }`}
                    />
                  ))}
                </div>

                {/* Locked Existing MacBook Pro + Companion iPhone Pro Showcase */}
                <div className="mx-auto w-full max-w-[332px] sm:max-w-[490px] lg:min-w-0 lg:flex-1 lg:max-w-[340px] xl:max-w-[420px]">
                  <DesktopHeroDevices />
                </div>

                {/* Desktop Right Side Tiles: Android, iOS */}
                <div className="hidden shrink-0 flex-col gap-3 lg:flex xl:gap-4">
                  {rightTech.map((item, idx) => (
                    <TechEcosystemTile
                      key={item.id}
                      item={item}
                      index={6 + idx}
                      prefersReduced={prefersReduced}
                      className={`h-[112px] w-[112px] xl:h-[120px] xl:w-[122px] ${
                        idx === 0 ? '-translate-x-2' : ''
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Mobile / Portrait Tablet Clean 2-Column Technology Grid (Section 6) */}
              <div
                aria-label="Core technology ecosystem"
                className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-4 lg:hidden"
              >
                {ecosystem.map((item, idx) => (
                  <TechEcosystemTile
                    key={item.id}
                    item={item}
                    index={idx}
                    prefersReduced={prefersReduced}
                    className="min-h-[116px] w-full"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Slot 3: Four Bottom Capability Highlights (Preserved untouched) */}
          <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2">
            <ul
              aria-label="Core capabilities"
              className="grid grid-cols-2 gap-3.5 border-t border-[#DCE5DA] pt-4 sm:grid-cols-4 sm:gap-2.5 lg:gap-2"
            >
              {HERO_CAPABILITIES.map(({ title, detail, Icon }) => (
                <li
                  key={title}
                  className="flex items-start gap-2 sm:flex-col sm:gap-1.5 lg:border-r lg:border-[#DCE5DA]/75 lg:pr-2 lg:last:border-r-0 lg:last:pr-0"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[#DCE5DA] bg-[#FBF8F1] text-[#0F5132] shadow-2xs"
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
