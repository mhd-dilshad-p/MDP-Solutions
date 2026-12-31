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
  ExternalLink,
  Eye,
  FileText,
  Lightbulb,
  MapPin,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { JourneyWaveFlow } from '@/components/about/JourneyWaveFlow';
import { PhilosophySpotlight } from '@/components/about/PhilosophySpotlight';
import { RuntimeStrokeGrid } from '@/components/about/RuntimeStrokeGrid';
import { SkillsAutoMarquee } from '@/components/about/SkillsAutoMarquee';
import { WorkflowInteractiveFlow } from '@/components/about/WorkflowInteractiveFlow';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { BusinessCard3D } from '@/components/ui/BusinessCard3D';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import {
  verifiedTestimonials,
  whatYouCanExpect,
  type ExpectationItem,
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

const SNAPSHOT_TECH_ICONS = [
  { src: '/icons/tech/flutter.png', alt: 'Flutter', label: 'Flutter' },
  { src: '/icons/tech/dart.png', alt: 'Dart', label: 'Dart' },
  { src: '/icons/tech/firebase.png', alt: 'Firebase', label: 'Firebase' },
  { src: '/icons/tech/supabase.png', alt: 'Supabase', label: 'Supabase' },
  { src: '/icons/tech/nextjs.svg', alt: 'Next.js', label: 'Next.js' },
  { src: '/icons/tech/google-maps.png', alt: 'Google Maps', label: 'Maps API' },
];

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

      {/* 2. BACKGROUND & JOURNEY — Moving horizontal wave strip + seamless Verified Training card */}
      <section className="relative bg-[#F5F3EC] pb-8 pt-16 sm:pt-20 lg:pt-24">
        <JourneyWaveFlow />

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

      {/* 3. BACKGROUND & SKILLS — Ordered auto-moving carousel with real icons directly */}
      <section className="relative bg-[#EAF5E8] pb-20 pt-8 sm:pb-24 sm:pt-12">
        <Container>
          <SkillsAutoMarquee />
        </Container>
      </section>

      {/* 4. CORE RUNTIME & TARGETS — Unique stroke-lined architectural design (no nested cards) */}
      <section className="relative overflow-hidden bg-[#0B2C1E] py-20 text-[#F5F3EC] sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.14)_0%,transparent_70%)]"
        />
        <Container className="relative z-10">
          <div className="mb-10 max-w-2xl">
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
              Four clean architectural layers connecting UI, cloud data, native
              platforms, and web edge delivery.
            </p>
          </div>

          <RuntimeStrokeGrid />
        </Container>
      </section>

      {/* Wave transition back to warm ivory */}
      <div className="bg-[#0B2C1E]">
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

      {/* 5. DAILY DESIGN & DEV WORKFLOW — Cohesive animated stage flow */}
      <section className="bg-[#F5F3EC] py-16 sm:py-20 lg:py-24">
        <Container>
          <WorkflowInteractiveFlow />
        </Container>
      </section>

      {/* 6. DEVELOPMENT PHILOSOPHY — Unique interactive expanding spotlight flow */}
      <section className="border-y border-[#DCE5D8] bg-[#EEF5EB] py-16 sm:py-20 lg:py-24">
        <Container>
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-xl">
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
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#46594E] sm:text-right sm:text-base">
              The thinking behind every product I build. Hover or select a
              principle to explore.
            </p>
          </div>

          <PhilosophySpotlight />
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
                      className="rounded-2xl border border-[#E5ECE2] bg-[#F9FBF7] p-5 transition-colors hover:border-[#0F5132]/30"
                    >
                      <Icon
                        className="h-5 w-5 text-[#0F5132]"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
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

      {/* 8. TRACK RECORD SNAPSHOT — 21st.dev Asymmetric Bento Grid */}
      <section className="border-t border-[#DCE5D8] bg-[#FAF8F2] py-16 sm:py-20 lg:py-24">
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
              <h2 className="mt-2.5 font-display text-[clamp(1.75rem,2.8vw,2.45rem)] font-bold leading-tight text-[#17231F]">
                Real products and systems already shipped.
              </h2>
            </div>
            <Link
              href="/work"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F5132]"
            >
              <span className="underline-offset-4 group-hover:underline">
                Explore all work
              </span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            {/* Dark Hero Tile: Own Products */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#1B5C3F] bg-[#0B2C1E] p-6 text-[#F5F3EC] shadow-[0_20px_46px_-28px_rgba(11,44,30,0.65)] sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.2)_0%,transparent_70%)]"
              />
              <div className="relative z-10">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#C5F36A]">
                  Selected Products
                </p>
                <p className="mt-1 text-xs text-[#BCD1C3]">
                  Owned, built, and operated end to end
                </p>

                <ul className="mt-5 divide-y divide-white/10">
                  {ownProducts.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="group flex items-center justify-between gap-3 py-3 text-sm font-semibold text-[#F5F3EC] transition-colors hover:text-[#C5F36A]"
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          {project.status === 'live' ? (
                            <span
                              aria-hidden="true"
                              className="inline-block h-2 w-2 rounded-full bg-[#C5F36A] shadow-[0_0_8px_rgba(197,243,106,0.85)]"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="inline-block h-2 w-2 rounded-full bg-white/25"
                            />
                          )}
                          <span className="truncate">{project.name}</span>
                        </span>
                        <span className="flex shrink-0 items-center gap-2">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-semibold text-[#D6E6DA]">
                            {statusLabels[project.status]}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                            aria-hidden="true"
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Warm Ivory Tile: Client Systems */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[#DCE5D8] bg-white p-6 shadow-xs sm:p-7 lg:col-span-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                  Client Systems Supported
                </p>
                <p className="mt-1 text-xs text-[#54685C]">
                  Tailored tools for real businesses (masked for privacy)
                </p>

                <ul className="mt-5 divide-y divide-[#EAF0E7]">
                  {clientProjects.map((project) => (
                    <li key={project.slug}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="group block py-3 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-bold text-[#17231F] group-hover:text-[#0F5132]">
                            {project.name}
                          </span>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-[#455F4E] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0F5132]"
                            aria-hidden="true"
                          />
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#54685C]">
                          {project.tagline}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/work?filter=client"
                className="mt-4 inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#0F5132] underline-offset-4 hover:underline"
              >
                View client work
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {/* Soft Sage Tile: Platforms & Real Tech Icons */}
            <div className="flex flex-col justify-between rounded-[28px] border border-[#CFE0CC] bg-[#EAF5E8] p-6 sm:p-7 lg:col-span-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                  Platforms &amp; Stack
                </p>
                <ul className="mt-4 space-y-2.5 text-sm font-semibold text-[#17231F]">
                  {deliveredPlatforms.map((platform) => (
                    <li key={platform} className="flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#159B55]"
                      />
                      <span>{platform}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 border-t border-[#D2E2CE] pt-4">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#2F6143]">
                  Shipped with
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {SNAPSHOT_TECH_ICONS.map((icon) => (
                    <div
                      key={icon.label}
                      className="flex items-center gap-1.5"
                      title={icon.label}
                    >
                      <Image
                        src={icon.src}
                        alt={icon.alt}
                        width={20}
                        height={20}
                        className="h-5 w-5 shrink-0 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Full-Width Ribbon: End-to-End Capability */}
            <div className="flex flex-col justify-between gap-5 rounded-[28px] border border-[#D4E2D1] bg-white p-6 shadow-xs sm:p-7 md:flex-row md:items-center lg:col-span-12">
              <div className="max-w-3xl">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
                  End-to-End Delivery
                </p>
                <p className="mt-2 font-display text-lg font-bold leading-snug text-[#17231F] sm:text-xl">
                  From UI flows and Flutter mobile apps to public websites,
                  admin dashboards, cloud backends, and live Play Store
                  publishing.
                </p>
                {collabProjects.length > 0 ? (
                  <p className="mt-1.5 text-sm text-[#46594E]">
                    Also built Flutter frontends for collaborative products
                    including{' '}
                    {collabProjects.map((c) => c.name).join(', ')}.
                  </p>
                ) : null}
              </div>

              <Link
                href="/work"
                className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#0F5132] px-6 py-2.5 text-sm font-semibold text-[#F5F3EC] transition-all hover:-translate-y-0.5 hover:bg-[#156942]"
              >
                Browse All Work
                <ArrowUpRight
                  className="h-4 w-4 text-[#C5F36A]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* 9. FINAL CTA (Forest green with organic wave accent) */}
      <section className="relative bg-[#F5F3EC] pb-16 pt-6 sm:pb-20">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] border border-[#1B5C3F] bg-[#0F5132] px-7 py-10 text-[#F5F3EC] shadow-[0_24px_60px_-30px_rgba(15,81,50,0.45)] sm:px-12 sm:py-14">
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
