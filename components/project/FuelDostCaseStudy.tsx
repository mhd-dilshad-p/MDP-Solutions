'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Container } from '@/components/ui/Section';
import type { Project } from '@/content/projects';
import { getWhatsAppUrl } from '@/content/site';

interface FuelDostCaseStudyProps {
  project: Project;
  nextProject: Project;
  screenshotMap: Record<string, string>;
  logoSrc: string | null;
}

const JOURNEY_STEPS = [
  {
    step: '01 / BEFORE YOU LEAVE',
    title: 'Estimate the cost',
    text: 'Enter your distance or budget to see what the trip could cost or how far your fuel will take you.',
    image: '/projects/fueldost/needed/estimate-cost.png',
    alt: 'Calculator and fuel drop coins illustration for estimating trip fuel cost',
  },
  {
    step: '02 / ON THE ROAD',
    title: 'Plan the route',
    text: 'Estimate route distance and travel time, then find nearby fuel stations when you need a stop.',
    image: '/projects/fueldost/needed/plan-route.png',
    alt: 'Folded route map with a fuel station location pin illustration',
  },
  {
    step: '03 / AFTER THE DRIVE',
    title: 'Stay ahead of expenses',
    text: 'Log trips and fill-ups, check your monthly budget, and get reminders for service, insurance and PUC.',
    image: '/projects/fueldost/needed/stay-ahead.png',
    alt: 'Vehicle calendar, service checklist, and green verified checkmark illustration',
  },
] as const;

const FEATURED_SCREENS = [
  {
    key: 'home',
    tag: 'SCREEN 01',
    title: 'Fuel calculator',
    text: 'Turn a trip distance into a cost, or a budget into a range.',
    backdropClass: 'bg-[#CDE0CB]',
  },
  {
    key: 'drive',
    tag: 'SCREEN 02',
    title: 'Drive & stations',
    text: 'Estimate a route and discover fuel stops nearby.',
    backdropClass: 'bg-[#D8E7CB]',
  },
  {
    key: 'budget',
    tag: 'SCREEN 03',
    title: 'Monthly budget',
    text: "Set a limit and track what's left for the month.",
    backdropClass: 'bg-[#CBDCCB]',
  },
  {
    key: 'reminders',
    tag: 'SCREEN 04',
    title: 'Vehicle reminders',
    text: 'Keep PUC, insurance and service dates in view.',
    backdropClass: 'bg-[#D9DFBA]',
  },
] as const;

const EXTRA_APP_CAPABILITIES = [
  { key: 'records', label: 'Trip history', description: 'Searchable log of every trip and fuel fill-up.' },
  { key: 'insights', label: 'PDF exports', description: 'Cost-per-km breakdowns and shareable PDF summaries.' },
  { key: 'report', label: 'Travel reports', description: 'Custom date-range filtering with period comparisons.' },
  { key: 'vehicles', label: 'Multi-vehicle garage', description: 'Manage cars and two-wheelers with distinct mileage profiles.' },
  { key: 'eco-drive', label: 'Eco-Drive & FuelPoints rewards', description: 'Smooth-driving challenges with partner fuel & service rewards.' },
] as const;

export function FuelDostCaseStudy({
  project,
  nextProject,
  screenshotMap,
  logoSrc,
}: FuelDostCaseStudyProps) {
  const [previewKey, setPreviewKey] = useState<string | null>(null);

  const rawCandidates: Array<{
    key: string;
    title: string;
    text: string;
    src: string | undefined;
  }> = [
      ...FEATURED_SCREENS.map((s) => ({
        key: s.key,
        title: s.title,
        text: s.text,
        src: screenshotMap[s.key],
      })),
      ...EXTRA_APP_CAPABILITIES.map((c) => ({
        key: c.key,
        title: c.label,
        text: c.description,
        src: screenshotMap[c.key],
      })),
    ];

  const previewCandidates = rawCandidates.filter(
    (item): item is { key: string; title: string; text: string; src: string } =>
      Boolean(item.src)
  );

  const activePreviewIndex = previewCandidates.findIndex((item) => item.key === previewKey);
  const activePreview = activePreviewIndex >= 0 ? previewCandidates[activePreviewIndex] : null;

  const stepPreview = useCallback(
    (delta: number) => {
      if (previewCandidates.length === 0 || activePreviewIndex < 0) return;
      const nextIdx =
        (activePreviewIndex + delta + previewCandidates.length) % previewCandidates.length;
      setPreviewKey(previewCandidates[nextIdx]?.key ?? null);
    },
    [activePreviewIndex, previewCandidates]
  );

  useEffect(() => {
    if (!previewKey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewKey(null);
      if (event.key === 'ArrowRight') stepPreview(1);
      if (event.key === 'ArrowLeft') stepPreview(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewKey, stepPreview]);

  return (
    <>
      {/* Band 1: Light Warm-Ivory Wave Case Study Hero (top bar unchanged) */}
      <section
        id="top"
        data-band="ivory"
        className="relative flex min-h-svh items-center overflow-hidden bg-gradient-to-br from-[#FCFBF6] via-[#F4FAF0] to-[#E4F4DC] pb-16 pt-28 text-[#0B2C1E] sm:pb-20 sm:pt-32 lg:pb-20 lg:pt-28"
      >
        {/* Layered Organic Wave Background System */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Upper-right sweeping mint wave & fine contour curve */}
          <svg
            viewBox="0 0 1440 520"
            fill="none"
            preserveAspectRatio="none"
            className="absolute inset-x-0 top-0 h-[62%] w-full"
          >
            <path
              d="M680 0C790 120 960 220 1160 210C1290 204 1380 245 1440 310V0H680Z"
              fill="#D2EEBC"
              fillOpacity="0.46"
            />
            <path
              d="M840 0C960 95 1110 155 1290 152C1360 151 1408 172 1440 205V0H840Z"
              fill="#B2E48C"
              fillOpacity="0.34"
            />
            <path
              d="M520 0C680 165 890 278 1130 272C1270 268 1370 315 1440 390"
              stroke="#4FA33B"
              strokeOpacity="0.22"
              strokeWidth="2"
            />
            <path
              d="M610 0C760 142 960 244 1180 238C1305 234 1390 275 1440 342"
              stroke="#7AD054"
              strokeOpacity="0.26"
              strokeWidth="1.5"
            />
          </svg>

          {/* Mid-canvas flowing road-inspired wave ribbons */}
          <svg
            viewBox="0 0 1440 280"
            fill="none"
            preserveAspectRatio="none"
            className="absolute left-0 top-[34%] h-[36%] w-full opacity-70"
          >
            <path
              d="M-40 160C190 40 420 260 720 140C1020 20 1240 210 1480 95"
              stroke="#8CD964"
              strokeOpacity="0.28"
              strokeWidth="18"
              strokeLinecap="round"
            />
            <path
              d="M-40 190C210 72 440 282 740 162C1040 42 1260 228 1480 122"
              stroke="#2C8A46"
              strokeOpacity="0.1"
              strokeWidth="3"
              strokeDasharray="10 10"
            />
          </svg>

          {/* Bottom full-width layered green waves flowing into Band 2 (#FAF6EC) */}
          <svg
            viewBox="0 0 1440 190"
            fill="none"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 h-32 w-full sm:h-40 lg:h-44"
          >
            <path
              d="M0 92C220 24 440 132 720 84C980 40 1200 112 1440 46V190H0V92Z"
              fill="#BFE89C"
              fillOpacity="0.48"
            />
            <path
              d="M0 124C260 66 510 162 820 114C1080 74 1280 130 1440 82V190H0V124Z"
              fill="#72C650"
              fillOpacity="0.34"
            />
            <path
              d="M0 146C310 110 560 176 920 142C1160 120 1320 156 1440 126V190H0V146Z"
              fill="#FAF6EC"
            />
          </svg>

          {/* Subtle ambient lime glow on the right behind the 3D illustration */}
          <div className="absolute -right-12 top-1/2 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(202,240,148,0.48)_0%,rgba(148,224,116,0.18)_48%,transparent_72%)] sm:h-[540px] sm:w-[540px]" />
        </div>

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#C6DFC0] bg-white/90 px-3.5 py-1.5 shadow-[0_8px_20px_-12px_rgba(11,44,30,0.2)] backdrop-blur-xs">
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt={`${project.name} icon`}
                    width={24}
                    height={24}
                    priority
                    className="h-6 w-6 shrink-0 object-contain"
                  />
                ) : null}
                <span className="font-display text-sm font-bold tracking-tight text-[#0B2C1E]">
                  {project.name}
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-[#C7DBC4]" />
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6D3F]">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#44A82E]" />
                  Live App
                </span>
              </div>

              <h1 className="mt-5 font-display text-[clamp(2.1rem,3.35vw,3.05rem)] font-bold leading-[1.04] tracking-[-0.025em]">
                <span className="block text-[#0B2C1E]">Know your fuel cost</span>
                <span className="block text-[#3E8514]">before you drive.</span>
              </h1>

              <p className="mt-4 max-w-[460px] text-base leading-relaxed text-[#3F5347] sm:text-[17px]">
                Plan what you&apos;ll spend, log trips and fill-ups, and keep vehicle
                renewals on your radar. All in one Android app.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {project.links.playStore ? (
                  <a
                    href={project.links.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B2C1E] px-6 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-10px_rgba(11,44,30,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                  >
                    Get it on Google Play
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#CEFF63]" aria-hidden="true" />
                  </a>
                ) : null}

                {project.links.live ? (
                  <a
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#C5DBC2] bg-white/95 px-6 py-3 text-sm font-semibold text-[#0B2C1E] shadow-[0_8px_18px_-12px_rgba(11,44,30,0.18)] transition-all hover:-translate-y-0.5 hover:border-[#0B2C1E] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                  >
                    Visit product site
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                ) : null}
              </div>

              {/* Factual feature highlights strip */}
              <dl className="mt-8 grid max-w-md grid-cols-3 gap-4 border-t border-[#CDE0CA] pt-5">
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6846]">
                    Fuel Types
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#0B2C1E]">
                    Petrol · EV
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6846]">
                    Guest Mode
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#0B2C1E]">
                    Offline Ready
                  </dd>
                </div>
                <div>
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6846]">
                    Platform
                  </dt>
                  <dd className="mt-1 font-display text-sm font-bold text-[#0B2C1E]">
                    Android + Web
                  </dd>
                </div>
              </dl>
            </div>

            {/* Right Main Frameless 3D Showcase Illustration */}
            <div className="relative flex justify-center lg:col-span-7 lg:justify-end">
              {/* Soft organic circular studio ring framing the artwork */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4FA33B]/20 bg-white/40 sm:h-[400px] sm:w-[400px] lg:h-[465px] lg:w-[465px]"
              />

              <div className="relative z-10 w-full max-w-[420px] sm:max-w-[500px] lg:max-w-[590px]">
                <Image
                  src="/work-showcase/fueldost.webp"
                  alt="FuelDost 3D showcase featuring mascot, smart fuel calculator mobile screen, motorcycle rider, and trip expense callouts"
                  width={960}
                  height={1026}
                  priority
                  sizes="(max-width: 639px) 92vw, (max-width: 1023px) 500px, 590px"
                  className="mx-auto block h-auto max-h-[430px] w-auto object-contain drop-shadow-[0_24px_38px_rgba(11,44,30,0.18)] sm:max-h-[500px] lg:max-h-[560px]"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Band 2: 01 / THE DRIVING JOURNEY (Warm Ivory) */}
      <section
        id="driving-journey"
        data-band="ivory"
        className="scroll-mt-24 bg-[#FAF6EC] py-14 text-[#14231B] sm:py-20 lg:py-24"
      >
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#356949]">
              01 <span aria-hidden="true" className="mx-1 text-[#82A08D]">/</span> THE DRIVING JOURNEY
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.08] tracking-tight text-[#14231B]">
              From the first kilometre to the next service.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4E6155] sm:text-[17px]">
              Fuel expenses can creep up, and renewal dates are easy to miss. FuelDost
              puts both in view.
            </p>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-3">
            {JOURNEY_STEPS.map((item) => (
              <article key={item.step} className="flex flex-col">
                <div className="overflow-hidden rounded-[20px]">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    width={384}
                    height={176}
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="block h-auto w-full object-cover"
                  />
                </div>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#356949]">
                  {item.step}
                </p>
                <h3 className="mt-1.5 font-display text-lg font-bold text-[#14231B] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4E6155]">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Band 3: 02 / INSIDE THE APP (Soft Sage) */}
      <section
        id="screen-tour"
        data-band="mint"
        className="scroll-mt-24 bg-[#DCE8D5] py-14 text-[#14231B] sm:py-20 lg:py-24"
      >
        <Container>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6143]">
              02 <span aria-hidden="true" className="mx-1 text-[#6C937B]">/</span> INSIDE THE APP
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.08] tracking-tight text-[#14231B]">
              What it looks like in practice.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#3D4E43] sm:text-[17px]">
              Four real screens, from calculating a trip to keeping your vehicle up to date.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_SCREENS.map((screen) => {
              const src = screenshotMap[screen.key];
              return (
                <article key={screen.key} className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => src && setPreviewKey(screen.key)}
                    aria-label={`Inspect ${screen.title} screen`}
                    className={`group relative flex w-full items-center justify-center rounded-[22px] px-6 py-6 transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] ${screen.backdropClass}`}
                  >
                    {/* Crisp Phone Shell matching editorial reference */}
                    <div className="relative w-full max-w-[196px] overflow-hidden rounded-[26px] border-[5px] border-[#111C15] bg-[#111C15] shadow-[0_18px_36px_-14px_rgba(11,44,30,0.4)]">
                      {/* Minimal Dynamic Island notch */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1.5 z-20 h-2.5 w-11 -translate-x-1/2 rounded-full bg-[#111C15]"
                      />
                      <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[20px] bg-white">
                        {src ? (
                          <Image
                            src={src}
                            alt={`FuelDost ${screen.title} mobile app screen`}
                            fill
                            sizes="(max-width: 639px) 220px, (max-width: 1023px) 200px, 210px"
                            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : null}
                      </div>
                    </div>
                  </button>

                  <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6143]">
                    {screen.tag}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#14231B]">
                    {screen.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#3D4E43]">
                    {screen.text}
                  </p>
                </article>
              );
            })}
          </div>

          {/* Also In The App Summary Strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-[#C6D8BE] bg-[#F5F8F2] px-5 py-3.5 text-sm text-[#3D4E43]">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#265639]">
              ALSO IN THE APP
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
              {EXTRA_APP_CAPABILITIES.map((cap, idx) => {
                const hasShot = Boolean(screenshotMap[cap.key]);
                return (
                  <span key={cap.key} className="inline-flex items-center gap-2.5">
                    {hasShot ? (
                      <button
                        type="button"
                        onClick={() => setPreviewKey(cap.key)}
                        className="inline-flex min-h-[32px] items-center font-medium text-[#2F4437] underline-offset-4 transition-colors hover:text-[#0B2C1E] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E]"
                      >
                        {cap.label}
                      </button>
                    ) : (
                      <span>{cap.label}</span>
                    )}
                    {idx < EXTRA_APP_CAPABILITIES.length - 1 ? (
                      <span aria-hidden="true" className="text-[#8CA394]">
                        /
                      </span>
                    ) : null}
                  </span>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* Band 4: 03 / BEHIND THE PRODUCT (Warm Ivory) */}
      <section
        id="behind-product"
        data-band="ivory"
        className="scroll-mt-24 bg-[#FAF6EC] py-14 text-[#14231B] sm:py-20 lg:py-24"
      >
        <Container>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#356949]">
              03 <span aria-hidden="true" className="mx-1 text-[#82A08D]">/</span> BEHIND THE PRODUCT
            </p>
            <h2 className="mt-2.5 font-display text-[clamp(1.75rem,3.6vw,2.65rem)] font-bold leading-[1.08] tracking-tight text-[#14231B]">
              Useful before you even sign in.
            </h2>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {/* Guest Mode Card */}
            <div className="rounded-[20px] bg-[#DCE8D5] p-7 sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6143]">
                01 <span aria-hidden="true" className="mx-1 text-[#6C937B]">/</span> GUEST MODE
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#14231B] sm:text-2xl">
                Start offline
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3D4E43] sm:text-[15px]">
                Calculate fuel costs and log fill-ups without creating an account.
              </p>
            </div>

            {/* Free Account Card */}
            <div className="rounded-[20px] bg-[#0B2C1E] p-7 text-[#F7FAF4] sm:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#CEFF63]">
                02 <span aria-hidden="true" className="mx-1 text-[#6E9B7D]">/</span> FREE ACCOUNT
              </p>
              <h3 className="mt-2 font-display text-xl font-bold text-[#F7FAF4] sm:text-2xl">
                Sync when you&apos;re ready
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#C2D8C9] sm:text-[15px]">
                Sign in to manage multiple vehicles, use route maps, and back up trip
                history to the cloud.
              </p>
            </div>
          </div>

          {/* Deliverables, Role & Tech Stack Row */}
          <dl className="mt-10 grid gap-6 border-t border-[#E2DED1] pt-7 sm:grid-cols-3">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#356949]">
                DELIVERABLES
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#14231B]">
                Android app + public product website
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#356949]">
                MY ROLE
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#14231B]">
                Product design, development, integrations &amp; Play Store launch
              </dd>
            </div>

            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#356949]">
                TECH STACK
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-[#14231B]">
                Flutter · Dart · Google Maps · Firebase
              </dd>
            </div>
          </dl>

          {project.links.github ? (
            <div className="mt-7">
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#14231B] transition-colors hover:text-[#159B55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                View GitHub repository
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          ) : null}
        </Container>
      </section>

      {/* Band 5: 04 / WORK TOGETHER (Dark Forest Green) */}
      <section
        id="work-together"
        data-band="deep-green"
        className="scroll-mt-24 border-b border-white/10 bg-[#0B2C1E] py-14 text-[#F7FAF4] sm:py-20"
      >
        <Container>
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#97C2A7]">
                04 <span aria-hidden="true" className="mx-1 text-[#567D65]">/</span> WORK TOGETHER
              </p>
              <h2 className="mt-2.5 font-display text-[clamp(1.9rem,4vw,3rem)] font-bold leading-tight text-[#F7FAF4]">
                Have an app idea?
              </h2>
              <p className="mt-3 max-w-lg text-base leading-relaxed text-[#BDD3C4]">
                Tell me what you&apos;re building. I can help you map out the screens,
                backend, and launch.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#CEFF63] px-6 py-3 text-sm font-semibold text-[#0B2C1E] transition-all hover:-translate-y-0.5 hover:bg-[#DCFF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] sm:w-auto"
                >
                  Start a project
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>

                <a
                  href={getWhatsAppUrl(
                    `Hi Dilshad, I saw ${project.name} on the MDP Solutions website and would like to enquire about a project.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-semibold text-[#F7FAF4] transition-all hover:-translate-y-0.5 hover:border-white/50 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] sm:w-auto"
                >
                  WhatsApp
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Link
                href={`/work/${nextProject.slug}`}
                className="group block rounded-[20px] border border-[#244D3A] bg-[#163B2B] p-6 transition-all hover:border-[#CEFF63]/60 hover:bg-[#194331] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] sm:p-7"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#97C2A7]">
                  NEXT CASE STUDY
                </p>
                <h3 className="mt-2 flex items-center gap-2 font-display text-2xl font-bold text-[#F7FAF4]">
                  {nextProject.name}
                  <ArrowUpRight
                    className="h-5 w-5 text-[#CEFF63] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </h3>
                <p className="mt-1.5 text-sm text-[#BDD3C4]">
                  {nextProject.tagline}
                </p>
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Lightweight Accessible Screen Lightbox for Full Inspection */}
      {activePreview ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activePreview.title} preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#061810]/85 p-4 backdrop-blur-xs"
          onClick={() => setPreviewKey(null)}
        >
          <div
            className="relative flex w-full max-w-md flex-col items-center rounded-3xl border border-white/15 bg-[#0F3323] p-6 text-[#F7FAF4] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex w-full items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-[#F7FAF4]">
                  {activePreview.title}
                </h3>
                <p className="text-xs text-[#C2D8C9]">{activePreview.text}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewKey(null)}
                aria-label="Close screen preview"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F7FAF4] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#CEFF63]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5 flex w-full items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => stepPreview(-1)}
                aria-label="Previous screen"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F7FAF4] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#CEFF63]"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative w-full max-w-[235px] overflow-hidden rounded-[28px] border-[5px] border-[#111C15] bg-[#111C15] shadow-2xl">
                <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[22px] bg-white">
                  <Image
                    src={activePreview.src}
                    alt={`FuelDost ${activePreview.title} screen`}
                    fill
                    sizes="240px"
                    className="object-cover object-top"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => stepPreview(1)}
                aria-label="Next screen"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-[#F7FAF4] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#CEFF63]"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
