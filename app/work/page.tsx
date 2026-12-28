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
      {/* Hero Section matching reference composition */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF8F2] via-[#F7FAF3] to-[#FAF8F2] pb-6 pt-8 sm:pb-10 sm:pt-12 lg:pb-10 lg:pt-14">
        {/* Subtle soft sage ambient background circles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(202,235,176,0.42)_0%,transparent_70%)]"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#4F8A18]"
                />
                Our Work
              </p>

              <h1 className="mt-4 font-display text-[clamp(2.4rem,5.2vw,4.15rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#102119]">
                Turning Ideas
                <br />
                into <span className="text-[#4F8A18]">Impact.</span>
              </h1>

              <p className="mt-4 max-w-md text-base leading-relaxed text-[#4C5E53] sm:text-lg">
                Innovative apps and digital solutions built with passion, designed
                for real life.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#primary-projects"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#0B2C1E] px-6 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(11,44,30,0.48)] transition-all hover:-translate-y-0.5 hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  <span>Explore Projects</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </a>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-[#CBD8CE] bg-white px-6 text-sm font-semibold text-[#102119] transition-all hover:-translate-y-0.5 hover:border-[#0B2C1E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:w-auto"
                >
                  Let&apos;s Collaborate
                </Link>
              </div>
            </div>

            {/* Right Developer Character Illustration */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[460px]">
                {/* Floating code & Flutter badges matching reference */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-8 z-20 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#1E4A35] bg-[#0B2C1E] font-mono text-sm font-bold text-[#CEFF63] shadow-[0_14px_26px_-10px_rgba(11,44,30,0.45)] sm:right-4 sm:top-12 sm:h-14 sm:w-14"
                >
                  &lt;/&gt;
                </span>
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 top-24 z-20 inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#DCE5DA] bg-white p-2 shadow-[0_14px_26px_-10px_rgba(16,59,43,0.18)] sm:right-0 sm:top-28 sm:h-12 sm:w-12"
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
                  sizes="(max-width: 639px) 360px, (max-width: 1023px) 440px, 460px"
                  className="mx-auto block h-auto max-h-[420px] w-auto object-contain sm:max-h-[470px] lg:max-h-[500px]"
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

      {/* Bottom Dark Forest-Green CTA Banner */}
      <section className="bg-[#FAF8F2] pb-16 pt-12 sm:pb-20 sm:pt-14">
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[28px] bg-[#0B2C1E] px-7 py-9 text-white shadow-[0_24px_54px_-22px_rgba(11,44,30,0.45)] sm:px-10 sm:py-11">
            {/* Layered green organic accents echoing reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-20 h-60 w-60 rounded-full bg-[#398126]/45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-64 w-64 rounded-full bg-[#245F32]/50"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 right-4 h-44 w-44 rounded-full bg-[#68AC32]/40"
            />

            <div className="relative z-10 flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-md">
                <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.65rem)] font-bold leading-tight text-[#F7FAF4]">
                  Have an idea?
                </h2>
                <p className="mt-2 text-sm text-[#C6DACB] sm:text-base">
                  Let&apos;s turn your idea into a powerful application.
                </p>
              </div>

              <div className="flex w-full flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between lg:w-auto lg:gap-8">
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center rounded-3xl border border-white/15 bg-white/95 p-2 shadow-[0_18px_38px_-14px_rgba(0,0,0,0.45)]"
                >
                  <LottiePlaylist
                    sources={WORK_CTA_ANIMATIONS}
                    className="h-28 w-36 sm:h-32 sm:w-44 lg:h-32 lg:w-48"
                  />
                </div>

                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#CEFF63] px-7 text-sm font-semibold text-[#0B2C1E] shadow-[0_12px_28px_-10px_rgba(206,255,99,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#DCFF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63]"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
