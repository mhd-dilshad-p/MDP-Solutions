import Image from 'next/image';
import { ArrowUpRight, Code2, Layers, Palette, Radio } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { Container, Section } from '@/components/ui/Section';
import { siteConfig } from '@/content/site';

interface PostVisual {
  imageSrc: string;
  width: number;
  height: number;
  tagIcons?: readonly string[];
  featuredDark?: boolean;
}

const postVisualMap: Record<string, PostVisual> = {
  'bip-1': {
    imageSrc: '/illustrations/build-in-public/fueldost.png',
    width: 666,
    height: 476,
    tagIcons: ['/icons/tech/flutter.png', '/icons/tech/firebase.png'],
    featuredDark: true,
  },
  'bip-2': {
    imageSrc: '/illustrations/build-in-public/alizo.png',
    width: 600,
    height: 445,
    tagIcons: ['/icons/tech/supabase.png'],
  },
  'bip-3': {
    imageSrc: '/illustrations/build-in-public/havlo.png',
    width: 500,
    height: 446,
  },
  'bip-4': {
    imageSrc: '/illustrations/build-in-public/vilavo.png',
    width: 535,
    height: 428,
    tagIcons: ['/icons/tech/flutter.png'],
  },
};

const HEADER_PILLS = [
  { label: '4 Featured builds', Icon: Layers },
  { label: 'Real builds', Icon: Code2 },
  { label: 'Weekly updates', Icon: Radio },
] as const;

export function BuildInPublicSection() {
  const instagram = siteConfig.socials.find((s) => s.platform === 'instagram');

  return (
    <Section
      id="build-in-public"
      band="ivory"
      bordered
      className="relative overflow-hidden"
    >
      {/* Sweeping emerald-to-sage horizon wave across header & upper cards */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[210px] z-0 h-[240px] w-full sm:top-[190px] sm:h-[280px] lg:top-[145px] lg:h-[310px]"
      >
        <svg
          viewBox="0 0 1440 310"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="bipWaveUpper" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#EAF8EF" stopOpacity="0.35" />
              <stop offset="48%" stopColor="#B8E4C0" stopOpacity="0.72" />
              <stop offset="78%" stopColor="#3DA85C" stopOpacity="0.75" />
              <stop offset="100%" stopColor="#146F3F" stopOpacity="0.88" />
            </linearGradient>
            <linearGradient id="bipWaveSoft" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FBFCF8" stopOpacity="0.15" />
              <stop offset="55%" stopColor="#E1F4E5" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#CDECD4" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path
            d="M0 175C220 148 395 198 635 178C865 158 1065 56 1440 12V255C1190 225 940 265 650 250C380 236 170 255 0 285V175Z"
            fill="url(#bipWaveUpper)"
          />
          <path
            d="M0 218C260 198 475 232 750 210C1020 188 1220 128 1440 108V310H0V218Z"
            fill="url(#bipWaveSoft)"
          />
          <path
            d="M410 182C690 186 965 110 1440 28"
            stroke="#59C46C"
            strokeOpacity="0.45"
            strokeWidth="1.75"
          />
        </svg>
      </div>

      <Container className="relative z-10 xl:max-w-[1280px]">
        {/* Header Band matching editorial layout with decoration visual + Instagram CTA card */}
        <div className="mb-10 flex flex-col gap-6 lg:mb-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[var(--emerald)]"
              />
              04 Build in public
            </p>

            <h2 className="font-display text-[clamp(2rem,4.3vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#17231D]">
              Follow the{' '}
              <span className="relative inline-block whitespace-nowrap">
                builds.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-3 w-full text-[#159B55]"
                >
                  <path
                    d="M3 10.5C52 3.8 118 2.8 176 8.2"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              {siteConfig.buildInPublic.description}
            </p>

            <ul
              aria-label="Build in public highlights"
              className="mt-5 flex flex-wrap items-center gap-2.5"
            >
              {HEADER_PILLS.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8DF] bg-white px-3 py-1.5 text-xs font-medium text-[#17231D] shadow-2xs"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#159B55]"
                    strokeWidth={2}
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:gap-4 xl:gap-6">
            {/* Decorative 3D Build Laptop Artwork */}
            <div aria-hidden="true" className="hidden lg:block">
              <Image
                src="/illustrations/build-in-public/decoration.png"
                alt=""
                width={683}
                height={410}
                sizes="300px"
                className="h-auto w-[250px] object-contain drop-shadow-[0_20px_32px_rgba(16,59,43,0.16)] xl:w-[295px]"
              />
            </div>

            {/* Instagram Follow Card */}
            {instagram ? (
              <a
                href={instagram.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-3.5 rounded-2xl border border-[#DCE8DF] bg-white px-4 py-3 shadow-[0_14px_30px_-16px_rgba(16,59,43,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#159B55] hover:shadow-[0_18px_36px_-14px_rgba(16,59,43,0.24)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                <Image
                  src="/icons/social/instagram.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 shrink-0 rounded-lg object-contain"
                />
                <div className="min-w-0">
                  <p className="inline-flex items-center gap-1 font-display text-sm font-bold text-[#17231D]">
                    <span>{siteConfig.buildInPublic.ctaLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </p>
                  <p className="text-[11px] font-medium text-[#42544B]">
                    Builds · Updates · Launches
                  </p>
                </div>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#8CE44F] text-[#082C1F] shadow-xs transition-transform duration-200 group-hover:scale-105"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </a>
            ) : null}
          </div>
        </div>

        {/* 4 Build Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.buildInPublic.posts.map((post, idx) => {
            const visual = postVisualMap[post.id] ?? {
              imageSrc: '/illustrations/build-in-public/fueldost.png',
              width: 666,
              height: 476,
            };

            const isDark = Boolean(visual.featuredDark);

            return (
              <Reveal key={post.id} delay={idx * 0.05} className="h-full">
                <article
                  className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] border p-5 transition-all duration-300 hover:-translate-y-1 ${
                    isDark
                      ? 'border-[#1C5C44] bg-[linear-gradient(155deg,#0B3D2C_0%,#0E4E37_55%,#072A1E_100%)] text-white shadow-[0_22px_42px_-16px_rgba(6,44,31,0.5)] hover:border-[#8BE85E]/70'
                      : 'border-[#DCE8DF] bg-white text-[#17231D] shadow-[0_16px_36px_-20px_rgba(16,59,43,0.16)] hover:border-[#159B55] hover:shadow-[0_20px_40px_-18px_rgba(16,59,43,0.22)]'
                  }`}
                >
                  {/* Soft ambient wash behind illustration */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-12 mx-auto h-44 w-44 rounded-full blur-2xl ${
                      isDark ? 'bg-[#62D66A]/20' : 'bg-[#DCF4CE]/70'
                    }`}
                  />

                  <div className="relative z-10 flex flex-1 flex-col">
                    {/* Top pill + corner arrow */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                          isDark
                            ? 'border-white/15 bg-[#082E21]/85 text-[#E8F6EC]'
                            : 'border-[#DCE8DF] bg-[#F7FBF8] text-[#17231D]'
                        }`}
                      >
                        {visual.tagIcons ? (
                          visual.tagIcons.map((icon) => (
                            <Image
                              key={icon}
                              src={icon}
                              alt=""
                              width={14}
                              height={14}
                              className="h-3.5 w-3.5 shrink-0 object-contain"
                            />
                          ))
                        ) : (
                          <Palette
                            aria-hidden="true"
                            className="h-3.5 w-3.5 text-[#159B55]"
                          />
                        )}
                        <span>{post.tag}</span>
                      </span>

                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-105 ${
                          isDark
                            ? 'border-white/25 bg-white/10 text-white'
                            : 'border-[#DCE8DF] bg-white text-[#0F5132]'
                        }`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    {/* Centered 3D Product PNG */}
                    <div
                      aria-hidden="true"
                      className="my-4 flex h-40 w-full items-center justify-center sm:h-44 lg:h-40 xl:h-44"
                    >
                      <Image
                        src={visual.imageSrc}
                        alt=""
                        width={visual.width}
                        height={visual.height}
                        sizes="(max-width: 639px) 220px, (max-width: 1023px) 240px, 230px"
                        className={`h-full w-auto max-w-[220px] object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04] ${
                          isDark
                            ? 'drop-shadow-[0_18px_28px_rgba(0,0,0,0.42)]'
                            : 'drop-shadow-[0_16px_26px_rgba(16,59,43,0.16)]'
                        }`}
                      />
                    </div>

                    <h3
                      className={`font-display text-lg font-bold leading-snug tracking-tight ${
                        isDark ? 'text-white' : 'text-[#17231D]'
                      }`}
                    >
                      {post.title}
                    </h3>
                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        isDark ? 'text-[#CDE3D5]' : 'text-[#42544B]'
                      }`}
                    >
                      {post.caption}
                    </p>
                  </div>

                  <div className="relative z-10 mt-5">
                    <Link
                      href={post.href}
                      className={`inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold tracking-wide transition-colors after:absolute after:inset-0 focus-visible:outline-none ${
                        isDark
                          ? 'bg-[#9BF063] text-[#082C1F] group-hover:bg-[#A9F674]'
                          : 'border border-[#CBE2D2] bg-white text-[#103B2B] group-hover:border-[#0F5132] group-hover:bg-[#0F5132] group-hover:text-white'
                      }`}
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
