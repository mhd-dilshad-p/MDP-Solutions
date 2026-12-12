'use client';

import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Globe,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { DesktopHeroDevices } from '@/components/mockups/HeroDeviceMockups';
import { MagneticWrap } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { siteConfig } from '@/content/site';

interface TechItem {
  name: string;
  iconSrc?: string;
  isWebFallback?: boolean;
}

interface TechGroup {
  id: 'core-stack' | 'backend-cloud' | 'web' | 'platforms';
  title: string;
  items: readonly TechItem[];
  desktopPositionClass: string;
  entranceDelay: number;
}

const TECH_GROUPS: readonly TechGroup[] = [
  {
    id: 'core-stack',
    title: 'Core Stack',
    items: [
      { name: 'Flutter', iconSrc: '/icons/tech/flutter.png' },
      { name: 'Dart', iconSrc: '/icons/tech/dart.png' },
    ],
    desktopPositionClass: 'lg:left-4 lg:top-0 xl:left-6 xl:top-1',
    entranceDelay: 0.06,
  },
  {
    id: 'backend-cloud',
    title: 'Backend & Cloud',
    items: [
      { name: 'Firebase', iconSrc: '/icons/tech/firebase.png' },
      { name: 'Supabase', iconSrc: '/icons/tech/supabase.png' },
    ],
    desktopPositionClass: 'lg:right-0 lg:top-0 xl:right-2 xl:top-1',
    entranceDelay: 0.14,
  },
  {
    id: 'web',
    title: 'Web',
    items: [
      { name: 'Next.js', iconSrc: '/icons/tech/nextjs.svg' },
      { name: 'Web Development', isWebFallback: true },
    ],
    desktopPositionClass: 'lg:-left-2 lg:top-[20%] xl:left-1 xl:top-[25%]',
    entranceDelay: 0.22,
  },
  {
    id: 'platforms',
    title: 'Platforms',
    items: [
      { name: 'Android', iconSrc: '/icons/tech/android.png' },
      { name: 'iOS', iconSrc: '/icons/tech/apple-dark.svg' },
    ],
    desktopPositionClass: 'lg:right-0 lg:bottom-1 xl:right-2 xl:bottom-2',
    entranceDelay: 0.3,
  },
];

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

function TechGroupCard({
  group,
  compact = false,
  vertical = false,
  prefersReduced,
}: {
  group: TechGroup;
  compact?: boolean;
  vertical?: boolean;
  prefersReduced: boolean | null;
}) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.45,
        delay: prefersReduced ? 0 : group.entranceDelay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`rounded-[18px] border border-[#DCE5DA] bg-[#FBF8F1]/95 shadow-[0_14px_28px_-14px_rgba(15,81,50,0.16)] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159B55]/55 hover:shadow-[0_18px_32px_-12px_rgba(15,81,50,0.22)] ${
        compact ? 'p-3.5' : 'px-3.5 py-2.5 xl:px-4 xl:py-3'
      }`}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#0F5132]">
        {group.title}
      </p>
      <ul
        className={`mt-2 flex ${
          compact || vertical ? 'flex-col gap-2' : 'flex-wrap items-center gap-3'
        }`}
      >
        {group.items.map((tech) => (
          <li key={tech.name} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-[#DCE5DA] bg-white p-1 shadow-2xs"
            >
              {tech.iconSrc ? (
                <Image
                  src={tech.iconSrc}
                  alt=""
                  width={18}
                  height={18}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Globe className="h-4 w-4 text-[#0F5132]" strokeWidth={2} />
              )}
            </span>
            <span className="text-xs font-semibold leading-tight text-[#17231D]">
              {tech.name}
            </span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="hero-section"
      data-band="ivory"
      className="relative overflow-hidden bg-[var(--ivory)] pb-12 pt-5 text-[var(--charcoal)] sm:pb-14 sm:pt-8 lg:pb-12 lg:pt-6 xl:pb-14 xl:pt-8"
    >
      {/* Subtle pale sage & emerald ambient studio glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-12 h-[480px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(231,240,228,0.92)_0%,rgba(184,229,160,0.14)_46%,transparent_72%)]"
      />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-6 xl:gap-x-10">
          {/* Slot 1: Left Editorial Content (Desktop left ~42% top; Mobile step 2-5) */}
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
            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.3vw,3.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#17231D]">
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

          {/* Slot 2: Locked Device Showcase + Organized 4 Technology Groups (Desktop right ~58%; Mobile step 6-7) */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1">
            <div className="relative lg:pb-10 lg:pl-36 lg:pr-2 lg:pt-20 xl:pb-12 xl:pl-44 xl:pr-4 xl:pt-20">
              {/* Subtle orbital curve behind technology cards & hardware (Desktop) */}
              <svg
                aria-hidden="true"
                viewBox="0 0 680 500"
                fill="none"
                className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
              >
                <ellipse
                  cx="415"
                  cy="265"
                  rx="255"
                  ry="194"
                  stroke="#0F5132"
                  strokeOpacity="0.13"
                  strokeWidth="1.5"
                  strokeDasharray="6 8"
                />
                <circle cx="190" cy="115" r="4" fill="#B8E5A0" />
                <circle cx="600" cy="110" r="4" fill="#B8E5A0" />
                <circle cx="165" cy="300" r="3.5" fill="#159B55" fillOpacity="0.45" />
                <circle cx="635" cy="375" r="4" fill="#B8E5A0" />
              </svg>

              {/* Desktop Floating Technology Group Cards around locked Showcase */}
              <div className="hidden lg:block">
                {TECH_GROUPS.map((group) => (
                  <div
                    key={group.id}
                    className={`absolute z-30 ${group.desktopPositionClass}`}
                  >
                    <TechGroupCard
                      group={group}
                      vertical={group.id === 'web'}
                      prefersReduced={prefersReduced}
                    />
                  </div>
                ))}
              </div>

              {/* Locked Existing MacBook + Companion iPhone Showcase */}
              <div className="relative z-10 mx-auto w-full max-w-[332px] sm:max-w-[490px] lg:ml-auto lg:mr-0 lg:max-w-[375px] xl:max-w-[470px]">
                <DesktopHeroDevices />
              </div>

              {/* Mobile / Portrait Tablet Compact 2-Column Technology Ecosystem Cards (step 7) */}
              <div
                aria-label="Core technology ecosystem"
                className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:hidden"
              >
                {TECH_GROUPS.map((group) => (
                  <TechGroupCard
                    key={group.id}
                    group={group}
                    compact
                    prefersReduced={prefersReduced}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Slot 3: Four Bottom Capability Highlights (Desktop left bottom; Mobile step 8 in 2x2 grid) */}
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
