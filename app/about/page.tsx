import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  Code2,
  Compass,
  ExternalLink,
  Eye,
  FileText,
  Layers,
  Lightbulb,
  MapPin,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import {
  RuntimeCarousel,
  SkillsCarousel,
  WorkflowCarousel,
} from '@/components/about/AboutCarousels';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { BusinessCard3D } from '@/components/ui/BusinessCard3D';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import {
  aboutJourney,
  philosophyPrinciples,
  verifiedTestimonials,
  whatYouCanExpect,
  type ExpectationItem,
  type PhilosophyPrinciple,
} from '@/content/about';
import {
  collabProjects,
  primaryProjects,
  statusLabels,
} from '@/content/projects';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Mohammed Dilshad P, a Flutter app and web developer from Kerala building mobile apps, websites, and dashboards at MDP Solutions.',
  alternates: {
    canonical: '/about',
  },
};

function getPhilosophyIcon(name: PhilosophyPrinciple['iconName']) {
  switch (name) {
    case 'compass':
      return Compass;
    case 'code':
      return Code2;
    case 'users':
      return Users;
    case 'trending':
      return TrendingUp;
  }
}

function getExpectationIcon(name: ExpectationItem['iconName']) {
  switch (name) {
    case 'message':
      return MessageSquare;
    case 'eye':
      return Eye;
    case 'lightbulb':
      return Lightbulb;
    case 'shield':
      return ShieldCheck;
  }
}

export default function AboutPage() {
  const resumeExists = fs.existsSync(
    path.join(process.cwd(), 'public', 'Mohammed_Dilshad_P.pdf')
  );

  const ownProducts = primaryProjects.filter((p) => p.kind === 'product');
  const clientProjects = primaryProjects.filter((p) => p.kind === 'client');
  const deliveredPlatforms = Array.from(
    new Set(
      primaryProjects.flatMap((p) => p.category).map((cat) => {
        if (cat === 'mobile') return 'Mobile Apps (Android & iOS)';
        if (cat === 'web') return 'Websites & Web Apps';
        return 'Admin Dashboards';
      })
    )
  );
  const coreTechDelivered = Array.from(
    new Set(primaryProjects.flatMap((p) => p.stack))
  ).slice(0, 8);

  return (
    <div className="bg-[#F5F3EC] text-[#17231F]">
      {/* 1. ABOUT HERO (Preserved with interactive 3D business card) */}
      <section
        data-band="ivory"
        className="relative overflow-hidden bg-gradient-to-br from-[#FBF8F0] via-[#F6FAF0] to-[#EAF5E4] pb-16 pt-8 text-[#102119] sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(195,232,165,0.48)_0%,rgba(220,242,202,0.2)_52%,transparent_76%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-12 w-full text-[#F5F3EC] sm:h-16"
        >
          <path
            d="M0 56C280 8 540 94 880 46C1130 10 1310 38 1440 18V96H0V56Z"
            fill="currentColor"
          />
        </svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#4F8A18]"
                />
                About
              </p>
              <h1 className="mt-3.5 font-display text-[clamp(2.05rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#102119]">
                Building software that{' '}
                <span className="text-[#4F8A18]">ships and holds up.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#46594E] sm:text-[17px]">
                {siteConfig.about.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0B2C1E] sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E2D6] bg-white/90 px-3.5 py-1.5 shadow-2xs">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#4F8A18]"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.location}</span>
                  <LottiePlayer
                    src="/animations/indian-flag.json"
                    className="h-4 w-5 shrink-0"
                    fallback={<span className="sr-only">India</span>}
                  />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E2D6] bg-white/90 px-3.5 py-1.5 shadow-2xs">
                  <Award
                    className="h-3.5 w-3.5 text-[#4F8A18]"
                    aria-hidden="true"
                  />
                  {siteConfig.brandName}
                </span>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  className="bg-[#0B2C1E] text-white hover:bg-[#154A33]"
                >
                  Start a Project
                  <ArrowUpRight
                    className="h-4 w-4 text-[#C5F36A]"
                    aria-hidden="true"
                  />
                </ButtonLink>
                {resumeExists ? (
                  <ButtonLink
                    href={siteConfig.resumePath}
                    external
                    variant="outline-light"
                    className="bg-white/95"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Resume PDF
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    href={siteConfig.externalPortfolioUrl}
                    external
                    variant="outline-light"
                    className="bg-white/95"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.externalPortfolioLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <BusinessCard3D
                frontSrc="/brand/card-front.webp"
                backSrc="/brand/card-back.webp"
                ownerName={siteConfig.ownerName}
              />
            </div>
          </div>
        </Container>
      </section>

      {/* 2. MY BACKGROUND & JOURNEY (Editorial visual timeline) */}
      <section className="relative bg-[#F5F3EC] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
                />
                Background &amp; Journey
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
                From structured training to shipping real products.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#46594E] sm:text-base">
                Every step has been focused on building practical, dependable
                software—combining hands-on Flutter training with independent
                product launches and client collaboration.
              </p>

              <div className="mt-6 flex items-center gap-4 rounded-2xl border border-[#DCE5D8] bg-white/90 p-4 shadow-2xs">
                <div
                  aria-hidden="true"
                  className="h-16 w-16 shrink-0 rounded-xl bg-[#EEF5EB] p-1"
                >
                  <LottiePlayer
                    src="/animations/educational.json"
                    loop
                    className="h-full w-full"
                    fallback={
                      <Image
                        src="/illustrations/educational.svg"
                        alt=""
                        width={64}
                        height={64}
                        className="h-full w-full object-contain"
                      />
                    }
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F5132]">
                    Verified Training
                  </p>
                  <p className="mt-1 text-sm font-medium leading-snug text-[#17231F]">
                    {siteConfig.about.training}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ol className="relative space-y-6 border-l border-[#C9D8C5] pl-6 sm:pl-8">
                {aboutJourney.map((item, idx) => (
                  <li key={item.id} className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-[#F5F3EC] sm:-left-[39px] ${
                        idx === 0 ? 'bg-[#0F5132]' : 'bg-[#4F8A18]'
                      }`}
                    />
                    <article className="rounded-[24px] border border-[#DCE5D8] bg-white p-6 shadow-[0_12px_30px_-22px_rgba(15,81,50,0.16)] transition-all duration-300 hover:border-[#0F5132]/35">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-[#E9F4E5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0F5132]">
                          {item.period}
                        </span>
                        <span className="text-xs font-medium text-[#586D60]">
                          {item.label}
                        </span>
                      </div>

                      <h3 className="mt-3.5 font-display text-xl font-bold text-[#17231F]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#46594E] sm:text-[15px]">
                        {item.description}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.highlights.map((chip) => (
                          <span
                            key={chip}
                            className="rounded-full border border-[#DCE5D8] bg-[#F7FAF5] px-2.5 py-1 text-xs font-medium text-[#2A4235]"
                          >
                            {chip}
                          </span>
                        ))}
                      </div>
                    </article>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Container>

        {/* Wave divider into soft sage Skills section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 72"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none mt-12 block h-10 w-full text-[#EAF5E8] sm:h-14"
        >
          <path
            d="M0 36C320 72 680 0 1080 42C1260 60 1370 46 1440 30V72H0V36Z"
            fill="currentColor"
          />
        </svg>
      </section>

      {/* 3. BACKGROUND & SKILLS — Independent Carousel 1 */}
      <section className="relative bg-[#EAF5E8] pb-20 pt-8 sm:pb-24 sm:pt-12">
        <Container>
          <div className="mb-8 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
              />
              Background &amp; Skills
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
              What I build across mobile, web, and cloud.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#46594E] sm:text-base">
              Browse the core capabilities behind every app, website, and
              business platform delivered through MDP Solutions.
            </p>
          </div>

          <SkillsCarousel />
        </Container>
      </section>

      {/* 4. CORE RUNTIME & TARGETS — Independent Carousel 2 (Dark Forest Green) */}
      <section className="relative overflow-hidden bg-[#0D3826] py-20 text-[#F5F3EC] sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.14)_0%,transparent_70%)]"
        />
        <Container className="relative z-10">
          <div className="mb-9 max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5F36A]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#C5F36A]"
              />
              Core Runtime &amp; Targets
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#F5F3EC]">
              Tools chosen for speed, stability, and scale.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#BFD3C5] sm:text-base">
              Organized by layer—from the Flutter ecosystem and cloud backends
              to target platforms and web deployment infrastructure.
            </p>
          </div>

          <RuntimeCarousel />
        </Container>
      </section>

      {/* Wave transition back to warm ivory */}
      <div className="bg-[#0D3826]">
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 68"
          fill="none"
          preserveAspectRatio="none"
          className="block h-10 w-full text-[#F5F3EC] sm:h-14"
        >
          <path
            d="M0 24C260 68 620 4 980 40C1210 62 1350 38 1440 16V68H0V24Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* 5. DAILY DESIGN & DEV WORKFLOW — Independent Carousel 3 */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mb-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
                />
                Daily Design &amp; Dev Workflow
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
                The everyday tools that keep quality high.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#46594E] sm:text-base">
                From sketching layouts and writing clean Dart or TypeScript to
                debugging responsive builds and shipping reliably.
              </p>
            </div>
            <div
              aria-hidden="true"
              className="hidden h-20 w-24 shrink-0 lg:block"
            >
              <LottiePlayer
                src="/animations/developer-skill.json"
                loop
                className="h-full w-full"
              />
            </div>
          </div>

          <WorkflowCarousel />
        </Container>
      </section>

      {/* 6. MY DEVELOPMENT PHILOSOPHY — "Beyond writing code." (Distinct from Services/Process) */}
      <section className="border-y border-[#DCE5D8] bg-[#EEF5EB] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
              />
              Development Philosophy
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.95rem,3.2vw,2.85rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#17231F]">
              Beyond writing code.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#46594E]">
              The thinking behind every product I build.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {philosophyPrinciples.map((principle) => {
              const Icon = getPhilosophyIcon(principle.iconName);
              return (
                <article
                  key={principle.number}
                  className="group relative flex flex-col justify-between rounded-[26px] border border-[#D4E2D3] bg-white p-6 shadow-[0_14px_30px_-22px_rgba(15,81,50,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F5132]/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF5EB] text-[#0F5132] transition-colors duration-300 group-hover:bg-[#0F5132] group-hover:text-[#C5F36A]">
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>
                      <span className="font-display text-sm font-bold tracking-[0.1em] text-[#455F4E]">
                        {principle.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-bold leading-snug text-[#17231F]">
                      {principle.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#46594E]">
                      {principle.description}
                    </p>
                  </div>

                  <div className="mt-6 h-1 w-10 rounded-full bg-[#C5F36A] transition-all duration-300 group-hover:w-full" />
                </article>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 7. CLIENT REVIEWS & TRUST SECTION */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
              />
              {verifiedTestimonials.length > 0
                ? 'Client Feedback'
                : 'Working Together'}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
              Good work. Clear communication. Real collaboration.
            </h2>
          </div>

          {verifiedTestimonials.length > 0 ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {verifiedTestimonials.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-[24px] border border-[#DCE5D8] bg-white p-6 shadow-xs"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#E9F4E5] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#0F5132]">
                      {review.category}
                    </span>
                    <blockquote className="mt-4 text-sm leading-relaxed text-[#17231F] sm:text-[15px]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E6ECE3] pt-4">
                    <div>
                      <p className="font-display text-sm font-bold text-[#17231F]">
                        {review.name}
                      </p>
                      <p className="text-xs text-[#54685C]">
                        {review.role} · {review.project}
                      </p>
                    </div>
                    {review.verifiedUrl ? (
                      <a
                        href={review.verifiedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE5D8] text-[#0F5132] hover:bg-[#EEF5EB]"
                        aria-label={`View verified source for ${review.name}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-[28px] border border-[#DCE5D8] bg-white p-6 shadow-[0_14px_34px_-24px_rgba(15,81,50,0.16)] sm:p-8 lg:p-10">
              <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[#E6ECE3] pb-6 sm:flex-row sm:items-end">
                <div>
                  <h3 className="font-display text-xl font-bold text-[#17231F] sm:text-2xl">
                    What You Can Expect
                  </h3>
                  <p className="mt-1.5 text-sm text-[#46594E]">
                    Verified client reviews will appear here as they are
                    published. In the meantime, here is how every collaboration
                    is handled.
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EEF5EB] px-3 py-1 text-xs font-semibold text-[#0F5132]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Direct founder collaboration
                </span>
              </div>

              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {whatYouCanExpect.map((item) => {
                  const Icon = getExpectationIcon(item.iconName);
                  return (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-[#E5ECE2] bg-[#F9FBF7] p-5"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0F5132] shadow-2xs"
                      >
                        <Icon className="h-5 w-5" strokeWidth={2} />
                      </span>
                      <h4 className="mt-4 font-display text-base font-bold text-[#17231F]">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#46594E]">
                        {item.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </Container>
      </section>

      {/* 8. MORE TRUST-BUILDING CONTENT (Compact factual snapshot from content/projects.ts) */}
      <section className="border-t border-[#DCE5D8] bg-[#FAF8F2] py-16 sm:py-20">
        <Container>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]"
                />
                Track Record Snapshot
              </p>
              <h2 className="mt-2.5 font-display text-2xl font-bold text-[#17231F] sm:text-3xl">
                Real products and systems already shipped.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132] underline-offset-4 hover:underline"
            >
              Explore all work
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {/* Selected Products */}
            <div className="rounded-[24px] border border-[#DCE5D8] bg-white p-5 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6846]">
                Selected Products
              </p>
              <ul className="mt-3.5 space-y-2">
                {ownProducts.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="group flex items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-sm font-medium text-[#17231F] transition-colors hover:bg-[#EEF5EB]"
                    >
                      <span className="truncate">{project.name}</span>
                      <span className="shrink-0 rounded-full bg-[#F3F7F1] px-2 py-0.5 text-[10px] font-semibold text-[#2F6846] group-hover:bg-white">
                        {statusLabels[project.status]}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Client Project Types */}
            <div className="rounded-[24px] border border-[#DCE5D8] bg-white p-5 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6846]">
                Client Systems Supported
              </p>
              <ul className="mt-3.5 space-y-2">
                {clientProjects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/work/${project.slug}`}
                      className="flex flex-col rounded-xl px-2.5 py-1.5 transition-colors hover:bg-[#EEF5EB]"
                    >
                      <span className="text-sm font-semibold text-[#17231F]">
                        {project.name}
                      </span>
                      <span className="text-xs text-[#54685C]">
                        {project.tagline}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href="/work?filter=client"
                className="mt-3 inline-flex items-center gap-1 px-2.5 text-xs font-semibold text-[#0F5132] hover:underline"
              >
                View client work
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Platforms & Tech */}
            <div className="rounded-[24px] border border-[#DCE5D8] bg-white p-5 shadow-2xs">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F6846]">
                Platforms &amp; Stack
              </p>
              <ul className="mt-3.5 space-y-1.5 text-sm font-medium text-[#17231F]">
                {deliveredPlatforms.map((platform) => (
                  <li key={platform} className="flex items-center gap-2">
                    <Layers
                      className="h-3.5 w-3.5 shrink-0 text-[#4F8A18]"
                      aria-hidden="true"
                    />
                    <span>{platform}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[#E6ECE3] pt-3">
                {coreTechDelivered.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full bg-[#F3F7F1] px-2.5 py-0.5 text-[11px] font-medium text-[#2A4235]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* End-to-End Capability */}
            <div className="flex flex-col justify-between rounded-[24px] border border-[#D4E2D3] bg-[#EEF5EB] p-5 shadow-2xs">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F5132]">
                  End-to-End Delivery
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#2A4235]">
                  From UI flows and Flutter mobile apps to public websites,
                  admin dashboards, cloud backends, and live store publishing.
                </p>
                {collabProjects.length > 0 ? (
                  <p className="mt-3 text-xs leading-relaxed text-[#46594E]">
                    Also contributed Flutter frontends for collaborative apps
                    including{' '}
                    {collabProjects
                      .slice(0, 3)
                      .map((c) => c.name)
                      .join(', ')}
                    .
                  </p>
                ) : null}
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Link
                  href="/work"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0F5132] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#156942]"
                >
                  Browse Work
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-[#C5F36A]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FINAL CTA (Forest green with organic wave accent) */}
      <section className="relative bg-[#F5F3EC] pb-16 pt-6 sm:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] border border-[#1B5C3F] bg-[#0F5132] px-7 py-10 text-[#F5F3EC] shadow-[0_24px_60px_-30px_rgba(15,81,50,0.45)] sm:px-12 sm:py-14">
            {/* Subtle lime glow & organic wave shapes */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.28)_0%,transparent_70%)]"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 600 180"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute bottom-0 right-0 h-32 w-80 text-white/6 sm:h-40 sm:w-[460px]"
            >
              <path
                d="M0 140C140 60 280 175 440 85C520 40 570 30 600 20V180H0V140Z"
                fill="currentColor"
              />
            </svg>

            <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5F36A]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1.5 w-1.5 rounded-full bg-[#C5F36A]"
                  />
                  Start a conversation
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.7rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#F5F3EC]">
                  Have a project or idea in mind?
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#D0E2D5]">
                  Let&apos;s turn your idea into a reliable digital product.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#C5F36A] px-6 py-3 text-sm font-semibold text-[#0B2C1E] shadow-[0_10px_24px_-12px_rgba(197,243,106,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D5FA8C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5F36A]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <ButtonLink
                  href={getWhatsAppUrl()}
                  external
                  variant="outline-dark"
                  className="border-white/25 bg-white/8 text-[#F5F3EC] hover:bg-white/15"
                >
                  <Image
                    src="/icons/social/whatsapp.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                  />
                  WhatsApp
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
