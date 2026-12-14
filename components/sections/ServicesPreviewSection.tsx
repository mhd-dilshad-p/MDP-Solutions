import Image from 'next/image';
import { ArrowRight, LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { services } from '@/content/services';

interface ServiceCardVisual {
  iconSrcs?: readonly string[];
  titleIconSrc?: string;
  illustrationSrc: string;
  width: number;
  height: number;
  tone: 'mint' | 'warm';
}

const serviceVisualMap: Record<string, ServiceCardVisual> = {
  'mobile-apps': {
    iconSrcs: ['/icons/tech/android.png', '/icons/tech/apple-dark.svg'],
    titleIconSrc: '/icons/tech/flutter.png',
    illustrationSrc: '/illustrations/services/mobile-apps.png',
    width: 1327,
    height: 1186,
    tone: 'mint',
  },
  'websites-web-apps': {
    iconSrcs: ['/icons/tech/chrome.svg', '/icons/tech/safari.svg'],
    illustrationSrc: '/illustrations/services/websites-web-apps.png',
    width: 1536,
    height: 1024,
    tone: 'warm',
  },
  'admin-dashboards': {
    illustrationSrc: '/illustrations/services/admin-dashboards.png',
    width: 1536,
    height: 1024,
    tone: 'warm',
  },
  'backend-maintenance': {
    iconSrcs: ['/icons/tech/database.png'],
    illustrationSrc: '/illustrations/services/backend-maintenance.png',
    width: 1536,
    height: 1024,
    tone: 'mint',
  },
};

export function ServicesPreviewSection() {
  return (
    <Section
      id="services"
      band="ivory"
      bordered
      compact
      className="relative overflow-hidden"
    >
      {/* Top-right diagonal sage & mint studio wave behind header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 z-0 h-[280px] w-[760px] max-w-full sm:h-[340px]"
      >
        <svg
          viewBox="0 0 760 340"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="servicesWaveTop" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B8E5C4" stopOpacity="0.68" />
              <stop offset="55%" stopColor="#DFF4E4" stopOpacity="0.52" />
              <stop offset="100%" stopColor="#FBFCF8" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M210 0C290 68 380 128 535 162C635 184 705 232 760 296V0H210Z"
            fill="url(#servicesWaveTop)"
          />
          <path
            d="M295 0C362 56 446 106 588 138C666 156 720 198 760 248"
            stroke="#82CF9B"
            strokeOpacity="0.38"
            strokeWidth="1.75"
          />
        </svg>
      </div>

      <Container className="relative z-10 xl:max-w-[1280px]">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
              />
              02 Services
            </p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.025em] text-[#17231D]">
              What I{' '}
              <span className="relative inline-block whitespace-nowrap">
                build.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full text-[#159B55]/85"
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
            <p className="mt-3.5 text-base text-[var(--charcoal-muted)] sm:text-lg">
              From the first screen sketch to store launch and ongoing maintenance, everything stays under one roof.
            </p>
          </div>
          <div className="shrink-0">
            <ButtonLink href="/services" variant="outline-light" className="bg-white">
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {services.map((service, idx) => {
            const visual = serviceVisualMap[service.id] ?? {
              iconSrcs: ['/icons/tech/android.png', '/icons/tech/apple-dark.svg'],
              illustrationSrc: '/illustrations/services/mobile-apps.png',
              width: 1327,
              height: 1186,
              tone: 'mint',
            };

            const cardTheme =
              visual.tone === 'mint'
                ? 'border-[#BCE3C8] bg-[linear-gradient(135deg,#F3FCF6_0%,#FCFEFC_48%,#DBF5E4_100%)] hover:border-[#159B55]'
                : 'border-[#EED7B4] bg-[linear-gradient(135deg,#FFFDF9_0%,#FFFAF0_52%,#FCEAD0_100%)] hover:border-[#159B55]';

            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article
                  className={`group relative grid h-full grid-cols-1 items-center gap-4 overflow-hidden rounded-[24px] border px-5 py-5 shadow-[0_14px_34px_-18px_rgba(16,59,43,0.16)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_20px_42px_-16px_rgba(16,59,43,0.22)] sm:grid-cols-[1fr_165px] sm:px-6 sm:py-5 md:grid-cols-[1fr_150px] lg:grid-cols-[1fr_195px] lg:px-7 lg:py-5 xl:grid-cols-[1fr_220px] xl:gap-5 ${cardTheme}`}
                >
                  {/* Subtle ambient glow matching card tone behind illustration */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-12 top-1/2 h-48 w-48 -translate-y-1/2 rounded-full blur-2xl ${
                      visual.tone === 'mint'
                        ? 'bg-[#B8E5A0]/45'
                        : 'bg-[#F6D39D]/45'
                    }`}
                  />

                  <div className="relative z-10 min-w-0">
                    <div className="flex items-center gap-2">
                      {visual.iconSrcs && visual.iconSrcs.length > 0 ? (
                        visual.iconSrcs.map((src) => (
                          <span
                            key={src}
                            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE8DF] bg-white p-2 shadow-xs sm:h-11 sm:w-11"
                          >
                            <Image
                              src={src}
                              alt=""
                              width={28}
                              height={28}
                              className="h-full w-full object-contain"
                            />
                          </span>
                        ))
                      ) : (
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE8DF] bg-white p-2 shadow-xs sm:h-11 sm:w-11">
                          <LayoutDashboard
                            aria-hidden="true"
                            className="h-5 w-5 text-[#0F5132]"
                            strokeWidth={2}
                          />
                        </span>
                      )}

                      <span className="inline-flex items-center rounded-full bg-[#DCEFE2] px-2.5 py-0.5 font-display text-xs font-bold text-[#0F5132]">
                        {service.number}
                      </span>
                    </div>

                    <h3 className="mt-3.5 font-display text-xl font-bold tracking-tight text-[#17231D] xl:text-[22px]">
                      <Link
                        href={`/services#${service.id}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {visual.titleIconSrc && service.title.includes('(Flutter)') ? (
                          <>
                            <span>{service.title.replace(' (Flutter)', '')} </span>
                            <span className="inline-flex items-center gap-1.5 whitespace-nowrap align-middle">
                              <span>(Flutter)</span>
                              <Image
                                src={visual.titleIconSrc}
                                alt=""
                                width={22}
                                height={22}
                                className="inline-block h-[22px] w-[22px] shrink-0 object-contain"
                              />
                            </span>
                          </>
                        ) : (
                          <span>{service.title}</span>
                        )}
                      </Link>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D4F45]">
                      {service.summary}
                    </p>

                    <div className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0F5132]">
                      <span>See what&apos;s included</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  <div
                    aria-hidden="true"
                    className="relative z-10 flex h-[150px] w-full items-center justify-center sm:h-[170px] sm:justify-end md:h-[165px] lg:h-[192px] xl:h-[208px]"
                  >
                    <Image
                      src={visual.illustrationSrc}
                      alt=""
                      width={visual.width}
                      height={visual.height}
                      sizes="(max-width: 639px) 220px, (max-width: 1023px) 165px, 220px"
                      className="h-full w-full object-contain object-center sm:object-right drop-shadow-[0_16px_26px_rgba(16,59,43,0.18)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
                    />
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
