import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Suspense } from 'react';
import { LottiePlaylist } from '@/components/motion/LottiePlaylist';
import { WorkCatalog } from '@/components/project/WorkCatalog';
import { projects } from '@/content/projects';
import { resolveProjectLogo, warnDraftProjects } from '@/lib/project-media';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Mobile apps, websites, and admin dashboards built by Mohammed Dilshad P at MDP Solutions—including own products, client systems, and team collaborations.',
  alternates: {
    canonical: '/work',
  },
};

const WORK_CTA_ANIMATIONS = [
  '/animations/flutter-developer.json',
  '/animations/developer-skill.json',
] as const;

export default function WorkPage() {
  warnDraftProjects(projects);

  const logoMap: Record<string, string | null> = {};
  for (const project of projects) {
    logoMap[project.slug] = resolveProjectLogo(project.slug);
  }

  return (
    <div className="bg-[#FAF8F2] text-[#102119]">
      {/* Compact Hero Section with layered editorial sage wave background */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#FBF8F0] via-[#F6FAF0] to-[#ECF5E5] pb-3 pt-4 sm:pb-5 sm:pt-6 lg:pb-2 lg:pt-4">
        {/* Soft editorial organic sage glow & sweeping curve behind hero illustration */}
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

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <div className="py-2 lg:col-span-6 lg:py-4">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#4F8A18]"
                />
                Our Work
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.8vw,3.85rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#102119]">
                Turning Ideas
                <br />
                into <span className="text-[#4F8A18]">Impact.</span>
              </h1>

              <p className="mt-3 max-w-md text-base leading-relaxed text-[#46594E] sm:text-[17px]">
                Innovative apps and digital solutions built with passion, designed
                for real life.
              </p>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#primary-projects"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#0B2C1E] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,44,30,0.48)] transition-all hover:-translate-y-0.5 hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#CBD8CE] bg-white/90 px-6 text-sm font-semibold text-[#102119] backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:border-[#0B2C1E] hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  Let&apos;s Collaborate
                </Link>
              </div>
            </div>

            {/* Right Developer Character Illustration */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative w-full max-w-[330px] sm:max-w-[380px] lg:max-w-[410px]">
                {/* Floating code & Flutter badges matching reference */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#1E4A35] bg-[#0B2C1E] font-mono text-xs font-bold text-[#CEFF63] shadow-[0_14px_26px_-10px_rgba(11,44,30,0.45)] sm:right-3 sm:top-8 sm:h-12 sm:w-12 sm:text-sm"
                >
                  &lt;/&gt;
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 top-20 z-20 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#DCE5DA] bg-white p-2 shadow-[0_14px_26px_-10px_rgba(16,59,43,0.18)] sm:right-0 sm:top-24 sm:h-11 sm:w-11"
                >
                  <Image
                    src="/icons/tech/flutter.png"
                    alt=""
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </span>

                <Image
                  src="/work-showcase/hero-developer.webp"
                  alt="Developer building digital products on an MDP laptop"
                  width={1024}
                  height={1536}
                  priority
                  sizes="(max-width: 639px) 320px, (max-width: 1023px) 380px, 410px"
                  className="mx-auto block h-auto max-h-[320px] w-auto object-contain sm:max-h-[360px] lg:max-h-[395px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Flagship Primary Projects + Collaborative Projects */}
      <Suspense
        fallback={
          <div className="mx-auto max-w-[1240px] px-4 py-12 text-sm text-[#4C5E53]">
            Loading projects...
          </div>
        }
      >
        <WorkCatalog logoMap={logoMap} />
      </Suspense>

      {/* Bottom Light Warm-Ivory Wave CTA Banner matching /services */}
      <section className="bg-[#FAF8F2] pb-16 pt-12 sm:pb-20 sm:pt-14">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Subtle outer lime wave crest peeking behind the upper-right edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-4 right-8 z-0 h-20 w-44 rounded-full bg-[radial-gradient(circle,rgba(190,235,140,0.65)_0%,rgba(165,220,120,0.28)_55%,transparent_76%)] sm:right-12 sm:h-24 sm:w-56"
            />

            <div className="relative z-10 overflow-hidden rounded-[30px] border border-[#DCE9D6] bg-gradient-to-r from-[#FCFCF7] via-[#F7FBF2] to-[#EEF7E6] px-7 py-6 shadow-[0_22px_50px_-24px_rgba(16,59,43,0.2)] sm:px-10 sm:py-7">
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
                  <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.65rem)] font-bold leading-tight text-[#0C2E20]">
                    Have an idea?
                  </h2>
                  <p className="mt-2 text-sm text-[#46594E] sm:text-base">
                    Let&apos;s turn your idea into a powerful application.
                  </p>
                </div>

                <div className="flex w-full flex-col items-center gap-5 sm:flex-row sm:justify-between lg:w-auto lg:gap-8">
                  {/* Enlarged frameless alternating Lottie with zero background blur/shade */}
                  <div
                    aria-hidden="true"
                    className="relative flex items-center justify-center"
                  >
                    <LottiePlaylist
                      sources={WORK_CTA_ANIMATIONS}
                      className="h-40 w-52 sm:h-44 sm:w-56 lg:h-48 lg:w-64"
                    />
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#D8F96D] px-7 text-sm font-semibold text-[#0B2C1E] shadow-[0_12px_26px_-10px_rgba(116,184,38,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#E1FC87] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                  >
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
