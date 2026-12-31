import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Check, Layers, Server, Rocket } from 'lucide-react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { Container } from '@/components/ui/Section';
import { services } from '@/content/services';
import { getWhatsAppUrl } from '@/content/site';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Flutter mobile apps (Android & iOS), responsive websites, admin dashboards, and Firebase or Supabase backend setup and maintenance.',
  alternates: {
    canonical: '/services',
  },
};

const serviceVisualMap: Record<
  string,
  {
    illustrationSrc: string;
    illustrationAlt: string;
    cardBg: string;
    blob: string;
    border: string;
    badges: { src: string; label: string }[];
  }
> = {
  'mobile-apps': {
    illustrationSrc: '/illustrations/services/mobile-apps.png',
    illustrationAlt: 'Android and iOS smartphones on a soft green stand',
    cardBg: 'from-[#FFFFFF] via-[#F7FCF8] to-[#E3F4E6]',
    blob: 'bg-[#CFEAD5]/75',
    border: 'border-[#D1E6D6] hover:border-[#4F8A18]/55',
    badges: [
      { src: '/icons/tech/android.png', label: 'Android' },
      { src: '/icons/tech/apple-dark.svg', label: 'iOS' },
      { src: '/icons/tech/playstore.png', label: 'Play Store' },
    ],
  },
  'websites-web-apps': {
    illustrationSrc: '/illustrations/services/websites-web-apps.png',
    illustrationAlt: 'Modern laptop displaying a responsive green website layout',
    cardBg: 'from-[#FFFFFF] via-[#FFFCF7] to-[#FCEFD9]',
    blob: 'bg-[#F8E2BC]/70',
    border: 'border-[#EED8B8] hover:border-[#D97706]/55',
    badges: [
      { src: '/icons/tech/nextjs.svg', label: 'Next.js' },
      { src: '/icons/tech/react.svg', label: 'React' },
      { src: '/icons/tech/vercel-dark.svg', label: 'Vercel' },
    ],
  },
  'admin-dashboards': {
    illustrationSrc: '/illustrations/services/admin-dashboards.png',
    illustrationAlt: 'Forest-green analytics admin dashboard displaying metrics and charts',
    cardBg: 'from-[#FFFFFF] via-[#F9FCF7] to-[#E7F2E2]',
    blob: 'bg-[#D5E7CE]/75',
    border: 'border-[#D3E3CE] hover:border-[#4F8A18]/55',
    badges: [
      { src: '/icons/tech/flutter.png', label: 'Flutter Web' },
      { src: '/icons/tech/nextjs.svg', label: 'Dashboards' },
    ],
  },
  'backend-maintenance': {
    illustrationSrc: '/illustrations/services/backend-maintenance.png',
    illustrationAlt: 'Firebase and Supabase 3D backend icons on a glowing green platform',
    cardBg: 'from-[#FFFFFF] via-[#F7FCF6] to-[#E3F4DC]',
    blob: 'bg-[#D1ECC6]/75',
    border: 'border-[#D1E5CA] hover:border-[#4F8A18]/55',
    badges: [
      { src: '/icons/tech/firebase.png', label: 'Firebase' },
      { src: '/icons/tech/supabase.png', label: 'Supabase' },
      { src: '/icons/tech/nodejs.svg', label: 'Node.js' },
      { src: '/icons/tech/google.png', label: 'Google Auth' },
    ],
  },
};

const serviceToFormOption: Record<string, string> = {
  'mobile-apps': 'Mobile app',
  'websites-web-apps': 'Website',
  'admin-dashboards': 'Admin dashboard',
  'backend-maintenance': 'Backend and maintenance',
};

export default function ServicesPage() {
  return (
    <div className="bg-[#FAF8F2] text-[#102119]">
      {/* Compact Editorial Hero matching /work visual language */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FBF8F0] via-[#F6FAF0] to-[#ECF5E5] pb-4 pt-5 sm:pb-6 sm:pt-7 lg:pb-4 lg:pt-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 -top-28 h-[420px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(195,232,165,0.52)_0%,rgba(220,242,202,0.22)_52%,transparent_76%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 bottom-0 h-[260px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(230,243,218,0.6)_0%,transparent_72%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-14 w-full text-[#FAF8F2] sm:h-20"
        >
          <path
            d="M0 72C260 12 520 112 860 58C1120 18 1300 42 1440 24V120H0V72Z"
            fill="currentColor"
          />
        </svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="py-2 lg:col-span-6 lg:py-4">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#4F8A18]"
                />
                Services
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.15rem,4.6vw,3.65rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#102119]">
                Everything needed to take a product from{' '}
                <span className="text-[#4F8A18]">idea to launch.</span>
              </h1>

              <p className="mt-3.5 max-w-lg text-base leading-relaxed text-[#46594E] sm:text-[17px]">
                Clear scope, clean engineering, and direct communication—whether
                you need a mobile app, a company website, or an internal dashboard.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#services-grid"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0B2C1E] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,44,30,0.48)] transition-all hover:-translate-y-0.5 hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  <span>Explore Services</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#CBD8CE] bg-white/90 px-6 text-sm font-semibold text-[#102119] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#0B2C1E] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  Start a Project
                </Link>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[470px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(195,232,165,0.42)_0%,transparent_72%)] blur-xl sm:h-[340px] sm:w-[340px]"
                />
                <Image
                  src="/illustrations/start-project-decoration.png"
                  alt="3D studio illustration with laptop, code icons, Flutter, Firebase, and Supabase tiles"
                  width={900}
                  height={620}
                  priority
                  sizes="(max-width: 639px) 340px, (max-width: 1023px) 430px, 470px"
                  className="relative z-10 mx-auto block h-auto max-h-[300px] w-auto object-contain drop-shadow-[0_20px_36px_rgba(11,44,30,0.14)] sm:max-h-[340px] lg:max-h-[365px]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Unified Pastel-Gradient Service Cards matching /work */}
      <section
        id="services-grid"
        className="scroll-mt-24 bg-[#FAF8F2] pb-16 pt-8 sm:pb-20 sm:pt-10 lg:pb-24"
      >
        <Container>
          <div className="mb-8 flex flex-col gap-4 sm:mb-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-5 rounded-full bg-[#4F8A18]"
                />
                Core Capabilities
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.55rem)] font-bold leading-[1.08] tracking-tight text-[#102119]">
                What I Build for{' '}
                <span className="text-[#4F8A18]">Your Product</span>
              </h2>
            </div>

            {/* Creative End-to-End Delivery Pipeline Strip */}
            <div
              aria-label="End-to-end delivery from UI screens and backend setup to live store and web launch"
              className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#D4E3D1] bg-gradient-to-r from-white via-[#F4FAF0] to-[#EAF5E4] px-3.5 py-2.5 shadow-[0_10px_24px_-16px_rgba(16,59,43,0.16)] sm:gap-2.5 sm:px-4"
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5D4] bg-white px-3 py-1 text-xs font-semibold text-[#102119] shadow-2xs">
                <Layers className="h-3.5 w-3.5 text-[#4F8A18]" aria-hidden="true" />
                UI Screens
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#4F8A18]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D8E5D4] bg-white px-3 py-1 text-xs font-semibold text-[#102119] shadow-2xs">
                <Server className="h-3.5 w-3.5 text-[#4F8A18]" aria-hidden="true" />
                Backend Setup
              </span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[#4F8A18]" aria-hidden="true" />
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B2C1E] px-3 py-1 text-xs font-semibold text-[#CEFF63] shadow-2xs">
                <Rocket className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Store &amp; Web Launch
              </span>
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:gap-7">
            {services.map((service) => {
              const visual = serviceVisualMap[service.id] ?? {
                illustrationSrc: '/illustrations/services/mobile-apps.png',
                illustrationAlt: service.title,
                cardBg: 'from-[#FFFFFF] via-[#F7FCF8] to-[#E3F4E6]',
                blob: 'bg-[#CFEAD5]/75',
                border: 'border-[#D1E6D6] hover:border-[#4F8A18]/55',
                badges: [],
              };
              const formOption =
                serviceToFormOption[service.id] || 'Not sure yet';

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border bg-gradient-to-br p-6 shadow-[0_14px_34px_-22px_rgba(16,59,43,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_54px_-22px_rgba(16,59,43,0.28)] sm:p-7 ${visual.cardBg} ${visual.border}`}
                >
                  {/* Ambient radial halo behind the 3D illustration */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-10 top-4 h-56 w-56 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110 sm:h-64 sm:w-64 ${visual.blob}`}
                  />

                  <div className="relative z-10">
                    {/* Main Split Row: Title/Summary Left + Frameless 3D Illustration Right */}
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-4">
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl font-bold leading-tight text-[#102119] sm:text-[1.65rem]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#3F5146] sm:text-[15px]">
                          {service.summary}
                        </p>

                        {visual.badges.length > 0 ? (
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {visual.badges.map((badge) => (
                              <span
                                key={badge.label}
                                className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white/90 px-2.5 py-1 text-xs font-medium text-[#17231D] shadow-2xs backdrop-blur-xs"
                              >
                                <Image
                                  src={badge.src}
                                  alt=""
                                  width={14}
                                  height={14}
                                  className="h-3.5 w-3.5 shrink-0 object-contain"
                                />
                                <span>{badge.label}</span>
                              </span>
                            ))}
                          </div>
                        ) : null}
                      </div>

                      <div className="relative flex w-full shrink-0 items-center justify-center sm:w-[40%]">
                        <Image
                          src={visual.illustrationSrc}
                          alt={visual.illustrationAlt}
                          width={480}
                          height={360}
                          sizes="(max-width: 639px) 84vw, (max-width: 1023px) 36vw, 220px"
                          className="h-[155px] w-full object-contain drop-shadow-[0_14px_24px_rgba(11,44,30,0.14)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-[175px]"
                        />
                      </div>
                    </div>

                    {/* Checklist */}
                    <div className="mt-6 border-t border-black/8 pt-5">
                      <h4 className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2F6846]">
                        What you get
                      </h4>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-2.5">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-sm text-[#17231D]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#0B2C1E] text-[#CEFF63]"
                            >
                              <Check className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                            <span className="leading-snug">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 rounded-2xl border border-black/6 bg-white/70 px-4 py-2.5 text-xs leading-relaxed text-[#3F5146] backdrop-blur-xs sm:text-sm">
                      <strong className="font-semibold text-[#102119]">
                        Good fit for:{' '}
                      </strong>
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="relative z-10 mt-6 flex items-center justify-between gap-3">
                    <Link
                      href={`/contact?service=${encodeURIComponent(formOption)}`}
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0B2C1E] px-5 text-sm font-semibold text-white shadow-[0_10px_22px_-10px_rgba(11,44,30,0.45)] transition-all hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                    >
                      <span>Start a Project</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      <ProcessSection />

      {/* Bottom Light Warm-Ivory Wave CTA Banner matching reference */}
      <section className="bg-[#FAF8F2] py-14 sm:py-16">
        <Container>
          <div className="relative">
            {/* Subtle outer lime wave crest peeking behind the upper-right edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 right-8 z-0 h-20 w-44 rounded-full bg-[radial-gradient(circle,rgba(190,235,140,0.65)_0%,rgba(165,220,120,0.28)_55%,transparent_76%)] sm:right-12 sm:h-24 sm:w-56"
            />

            <div className="relative z-10 overflow-hidden rounded-[30px] border border-[#DCE9D6] bg-gradient-to-r from-[#FCFCF7] via-[#F7FBF2] to-[#EEF7E6] px-7 py-8 shadow-[0_22px_50px_-24px_rgba(16,59,43,0.2)] sm:px-10 sm:py-10">
              {/* Integrated bottom-left organic green wave */}
              <svg
                aria-hidden="true"
                viewBox="0 0 260 90"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 left-0 h-16 w-48 sm:h-20 sm:w-60"
              >
                <path
                  d="M0 16C42 28 74 52 128 66C174 78 214 82 260 90H0V16Z"
                  fill="#6FC24A"
                  fillOpacity="0.45"
                />
                <path
                  d="M0 38C46 50 92 70 164 90H0V38Z"
                  fill="#217E3B"
                  fillOpacity="0.72"
                />
              </svg>

              {/* Integrated right-side layered organic green waves */}
              <svg
                aria-hidden="true"
                viewBox="0 0 420 180"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute bottom-0 right-0 h-full w-3/4 max-w-[460px] sm:w-[48%]"
              >
                <path
                  d="M90 180C160 112 248 22 420 34V180H90Z"
                  fill="#B7E58E"
                  fillOpacity="0.45"
                />
                <path
                  d="M36 180C132 138 228 84 420 96V180H36Z"
                  fill="#7CCD51"
                  fillOpacity="0.38"
                />
                <path
                  d="M170 180C244 150 326 128 420 138V180H170Z"
                  fill="#2C8C42"
                  fillOpacity="0.65"
                />
              </svg>

              <div className="relative z-10 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-md lg:max-w-lg">
                  <h2 className="font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-bold leading-[1.08] tracking-tight text-[#0C2E20]">
                    Not sure which setup fits best?
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#46594E] sm:text-base">
                    Tell me what problem you want to solve and I&apos;ll suggest the
                    simplest reliable approach.
                  </p>
                </div>

                <div className="flex w-full flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:gap-8">
                  {/* Frameless Lottie floating over soft ambient radial dome */}
                  <div
                    aria-hidden="true"
                    className="relative flex items-center justify-center self-center"
                  >
                    <div className="pointer-events-none absolute inset-0 scale-110 rounded-full bg-[radial-gradient(circle,rgba(232,248,218,0.95)_0%,rgba(205,240,175,0.42)_55%,transparent_76%)]" />
                    <LottiePlayer
                      src="/animations/our-help.json"
                      loop
                      className="relative z-10 h-32 w-36 sm:h-36 sm:w-44"
                    />
                  </div>

                  {/* Right Corner Stacked CTAs: WhatsApp on top, Start a Project underneath */}
                  <div className="flex w-full flex-col gap-2.5 sm:w-[196px] sm:shrink-0">
                    <a
                      href={getWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#D4E2CE] bg-white/95 px-6 text-sm font-semibold text-[#102119] shadow-[0_8px_18px_-12px_rgba(16,59,43,0.18)] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#4F8A18] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E]"
                    >
                      <Image
                        src="/icons/social/whatsapp.svg"
                        alt=""
                        width={18}
                        height={18}
                        className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                      />
                      <span>WhatsApp</span>
                    </a>

                    <Link
                      href="/contact"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#D8F96D] px-6 text-sm font-semibold text-[#0B2C1E] shadow-[0_12px_26px_-10px_rgba(116,184,38,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#E1FC87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E]"
                    >
                      <span>Start a Project</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
