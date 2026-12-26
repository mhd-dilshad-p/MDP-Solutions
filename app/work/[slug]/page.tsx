import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Globe,
  Layers,
  LayoutDashboard,
  Lock,
  Smartphone,
} from 'lucide-react';
import { MonogramMark } from '@/components/BrandMark';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { DeviceFrame, LogoShowcase } from '@/components/project/DeviceFrame';
import { FuelDostCaseStudy } from '@/components/project/FuelDostCaseStudy';
import { ScreenTour } from '@/components/project/ScreenTour';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { TechBadge } from '@/components/ui/TechBadge';
import {
  getNextProject,
  getProjectBySlug,
  kindLabels,
  primaryProjects,
  statusLabels,
} from '@/content/projects';
import { getWhatsAppUrl } from '@/content/site';
import {
  resolveAllProjectScreenshots,
  resolveProjectLogo,
} from '@/lib/project-media';

export function generateStaticParams() {
  return primaryProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project || project.tier === 3) {
    return { title: 'Project not found' };
  }

  return {
    title: project.name,
    description: project.summary,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
  };
}

function getSurfaceIcon(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes('admin') || lower.includes('dashboard') || lower.includes('ledger')) {
    return LayoutDashboard;
  }
  if (lower.includes('website') || lower.includes('web')) {
    return Globe;
  }
  return Smartphone;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project || project.tier === 3) {
    notFound();
  }

  const screenshotMap = resolveAllProjectScreenshots(project);
  const logoSrc = resolveProjectLogo(project.slug);
  const firstShotKey = project.screenshots[0] ?? project.features[0]?.screenshot;
  const secondShotKey = project.screenshots[1] ?? project.features[1]?.screenshot;
  const heroSrc = firstShotKey ? screenshotMap[firstShotKey] ?? null : null;
  const secondaryHeroSrc =
    secondShotKey && secondShotKey !== firstShotKey
      ? screenshotMap[secondShotKey] ?? null
      : null;

  const totalScreens = Object.keys(screenshotMap).length;
  const isWebPrimary = project.category[0] === 'web';
  const heroFrame =
    project.slug === 'vilavo'
      ? 'phone'
      : isWebPrimary
        ? 'laptop'
        : 'phone';

  const nextProject = getNextProject(project.slug);
  if (project.slug === 'fueldost') {
    return (
      <FuelDostCaseStudy
        project={project}
        nextProject={nextProject}
        screenshotMap={screenshotMap}
        logoSrc={logoSrc}
      />
    );
  }
  const nextProjectLogo = resolveProjectLogo(nextProject.slug);
  const featureHighlights = project.features.map((f) => f.title);

  const surfaceGridCols =
    (project.surfaces?.length ?? 0) >= 4
      ? 'sm:grid-cols-2 lg:grid-cols-4'
      : (project.surfaces?.length ?? 0) === 3
        ? 'sm:grid-cols-3'
        : 'sm:grid-cols-2';

  const isWarmBrand = Boolean(project.accentColors);

  return (
    <>
      {/* 1. Flagship App Portfolio Hero — Intentional Mobile & Desktop Alignment */}
      <Section band="ivory" compact className="pt-6 sm:pt-10 lg:pt-12">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/work"
              className="link-wipe inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--emerald-accessible)] hover:text-[var(--deep-green)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All work
            </Link>

            {totalScreens > 0 ? (
              <a
                href="#screen-tour"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-3.5 py-1.5 text-xs font-semibold text-[var(--deep-green)] transition-colors hover:border-[var(--emerald)]"
              >
                <Smartphone className="h-3.5 w-3.5 text-[var(--emerald-accessible)]" aria-hidden="true" />
                {totalScreens} screens documented
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>

          <div className="mt-5 grid items-center gap-8 lg:mt-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Editorial Intro */}
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-[var(--deep-green)]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
                  />
                  {statusLabels[project.status]}
                </span>
                <span className="rounded-full border border-[var(--border-sage)] bg-white px-3 py-1 text-xs font-medium text-[var(--charcoal-muted)]">
                  {kindLabels[project.kind]}
                </span>
                {project.surfaces && project.surfaces.length > 1 ? (
                  <span className="rounded-full border border-[var(--border-sage)] bg-white px-3 py-1 text-xs font-semibold text-[var(--deep-green)]">
                    {project.surfaces.length} surfaces
                  </span>
                ) : null}
                {project.workingNameTag ? (
                  <span className="rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-3 py-1 text-xs font-semibold text-[var(--emerald-accessible)]">
                    working name
                  </span>
                ) : null}
              </div>

              <div className="mt-5 flex items-center gap-4">
                {logoSrc ? (
                  <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-sage)] bg-white p-2.5 shadow-sm sm:h-[72px] sm:w-[72px]">
                    <Image
                      src={logoSrc}
                      alt={`${project.name} logo`}
                      width={72}
                      height={72}
                      priority
                      className="h-full w-full object-contain"
                    />
                  </span>
                ) : null}
                <h1 className="font-display text-[clamp(2.15rem,5vw,3.75rem)] font-bold leading-[1.04] tracking-tight text-[var(--charcoal)]">
                  {project.name}
                </h1>
              </div>

              <p className="mt-4 text-xl font-semibold leading-snug text-[var(--deep-green)] sm:text-2xl">
                {project.tagline}
              </p>
              <p className="mt-3.5 max-w-xl text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-[17px]">
                {project.summary}
              </p>

              {project.masked ? (
                <p className="mt-5 inline-flex items-center gap-2 rounded-xl border border-[var(--border-sage)] bg-[var(--mint)] px-3.5 py-2 text-xs font-medium text-[var(--deep-green)] sm:text-sm">
                  <Lock className="h-4 w-4 shrink-0 text-[var(--emerald-accessible)]" aria-hidden="true" />
                  Client project, details masked for privacy.
                </p>
              ) : null}

              {/* Crisp Aligned Primary & Secondary CTA Strip */}
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                {project.links.playStore ? (
                  <ButtonLink
                    href={project.links.playStore}
                    external
                    variant="emerald"
                    className="w-full sm:w-auto"
                  >
                    <Image
                      src="/icons/tech/playstore.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                    Google Play Store
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : null}
                {project.links.live ? (
                  <ButtonLink
                    href={project.links.live}
                    external
                    variant={project.links.playStore ? 'outline-light' : 'emerald'}
                    className="w-full bg-white sm:w-auto"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Live website
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : null}
                {project.links.github ? (
                  <ButtonLink
                    href={project.links.github}
                    external
                    variant="outline-light"
                    className="w-full bg-white sm:w-auto"
                  >
                    <Image
                      src="/icons/tech/github.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-4 w-4 shrink-0 object-contain"
                    />
                    GitHub repository
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : null}
                {totalScreens > 0 ? (
                  <ButtonLink
                    href="#screen-tour"
                    variant="secondary"
                    className="w-full sm:w-auto"
                  >
                    Screen tour
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : null}
                {project.links.apkComingSoon ? (
                  <span className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-4 py-2 text-sm font-medium text-[var(--deep-green)]">
                    APK coming soon
                  </span>
                ) : null}
              </div>
            </div>

            {/* Right Studio Hardware Stage (Distinct Responsive Mobile vs Desktop Composition) */}
            <div className="lg:col-span-6">
              <div
                className={`relative flex flex-col items-center justify-center overflow-hidden rounded-[2rem] border px-5 py-8 shadow-[0_24px_54px_-18px_rgba(16,59,43,0.22)] sm:px-8 sm:py-10 ${
                  isWarmBrand
                    ? 'border-[#F0CBA4] bg-[radial-gradient(circle_at_50%_25%,#FFF9F2_0%,#F6E3CE_100%)]'
                    : 'border-[var(--border-sage)] bg-[radial-gradient(circle_at_50%_25%,#EAF8EF_0%,#D6ECDD_100%)]'
                }`}
              >
                {/* Decorative flowing wave + subtle studio grid */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 600 300"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-52 w-full opacity-75"
                >
                  <path
                    d="M0,130 C160,65 300,200 450,120 C525,80 570,95 600,115 L600,300 L0,300 Z"
                    fill={isWarmBrand ? 'rgba(248, 202, 160, 0.35)' : 'rgba(21, 155, 85, 0.12)'}
                  />
                </svg>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-30"
                  style={{
                    backgroundImage:
                      'radial-gradient(rgba(16,59,43,0.18) 1px, transparent 1px)',
                    backgroundSize: '18px 18px',
                  }}
                />

                {/* Mobile Single-Focus Apple iPhone Pro Hero (< md) */}
                <div className="relative z-10 w-full md:hidden">
                  {heroSrc ? (
                    <div className="mx-auto w-[224px]">
                      <DeviceFrame
                        frame={heroFrame}
                        src={heroSrc}
                        alt={`${project.name} main screen`}
                        projectName={project.name}
                        surfaceLabel={
                          project.surfaces?.[0] || project.features[0]?.title || project.tagline
                        }
                        highlights={featureHighlights}
                        masked={project.masked}
                        priority
                      />
                    </div>
                  ) : (
                    <div className="flex justify-center py-6">
                      <LogoShowcase logoSrc={logoSrc} projectName={project.name} />
                    </div>
                  )}
                </div>

                {/* Tablet & Desktop Staggered Dual-iPhone Showcase (md+) */}
                <div className="relative z-10 hidden w-full items-center justify-center md:flex">
                  {heroSrc && secondaryHeroSrc ? (
                    <div className="relative flex w-full items-center justify-center py-1">
                      <div className="relative z-20 w-[205px] -rotate-3 transition-transform duration-300 hover:rotate-0 lg:w-[218px]">
                        <DeviceFrame
                          frame={heroFrame}
                          src={heroSrc}
                          alt={`${project.name} primary screen`}
                          projectName={project.name}
                          highlights={featureHighlights}
                          masked={project.masked}
                          priority
                        />
                      </div>
                      <div className="relative z-10 -ml-10 mt-10 w-[186px] rotate-4 transition-transform duration-300 hover:rotate-1 lg:-ml-12 lg:w-[198px]">
                        <DeviceFrame
                          frame={heroFrame}
                          src={secondaryHeroSrc}
                          alt={`${project.name} secondary screen`}
                          projectName={project.name}
                          highlights={featureHighlights.slice(1)}
                          masked={project.masked}
                          priority
                        />
                      </div>
                    </div>
                  ) : heroSrc ? (
                    <DeviceFrame
                      frame={heroFrame}
                      src={heroSrc}
                      alt={`${project.name} main screen`}
                      projectName={project.name}
                      surfaceLabel={
                        project.surfaces?.[0] || project.features[0]?.title || project.tagline
                      }
                      highlights={featureHighlights}
                      masked={project.masked}
                      priority
                      className={heroFrame === 'phone' ? 'max-w-[238px]' : 'w-full'}
                    />
                  ) : (
                    <div className="py-8">
                      <LogoShowcase logoSrc={logoSrc} projectName={project.name} />
                    </div>
                  )}
                </div>

                {heroSrc ? (
                  <div className="relative z-20 mt-5 flex flex-wrap items-center justify-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[var(--deep-green)] shadow-xs">
                      <Layers className="h-3.5 w-3.5 text-[var(--emerald-accessible)]" aria-hidden="true" />
                      {totalScreens > 1
                        ? `${totalScreens} app screens inside`
                        : 'Interactive preview below'}
                    </span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      {/* 2. Balanced Story + Summary Sidebar, Full-Width Surfaces Architecture & Interactive Screen Tour */}
      <Section band="mint" bordered>
        <Container>
          {/* Row A: Editorial Story paired cleanly alongside Sticky Summary Card */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            <div className="space-y-9 lg:col-span-7">
              {project.overview ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                    01 · Overview
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                    How it fits together.
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
                    {project.overview}
                  </p>
                </div>
              ) : null}

              {project.problem ? (
                <div className="border-t border-[var(--border-light)] pt-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                    02 · The problem
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                    What needed fixing.
                  </h2>
                  <p className="mt-3.5 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
                    {project.problem}
                  </p>
                </div>
              ) : null}

              <div className="border-t border-[var(--border-light)] pt-7">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                  {project.problem ? '03 · My role' : '02 · My role'}
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                  End-to-end delivery.
                </h2>
                <p className="mt-3.5 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
                  {project.role}
                </p>
              </div>
            </div>

            <aside
              aria-label="Project details"
              className="lg:col-span-5"
            >
              <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-6 shadow-sm sm:p-7">
                <div className="flex items-center justify-between gap-3 border-b border-[var(--border-light)] pb-4">
                  <h2 className="font-display text-lg font-bold text-[var(--charcoal)]">
                    Project summary
                  </h2>
                  <span className="rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-2.5 py-0.5 text-xs font-semibold text-[var(--deep-green)]">
                    {statusLabels[project.status]}
                  </span>
                </div>

                <dl className="mt-5 space-y-5 text-sm">
                  {project.surfaces && project.surfaces.length > 0 ? (
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--charcoal-muted)]">
                        Deliverables ({project.surfaces.length})
                      </dt>
                      <dd className="mt-1.5 font-medium leading-relaxed text-[var(--charcoal)]">
                        {project.surfaces.join(' · ')}
                      </dd>
                    </div>
                  ) : null}

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--charcoal-muted)]">
                      Tech stack
                    </dt>
                    <dd className="mt-2 flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <TechBadge key={tech} label={tech} />
                      ))}
                    </dd>
                  </div>

                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--charcoal-muted)]">
                      Source &amp; links
                    </dt>
                    <dd className="mt-2 flex flex-col items-start gap-2">
                      {project.links.playStore ? (
                        <a
                          href={project.links.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-wipe text-sm font-semibold text-[var(--emerald-accessible)]"
                        >
                          Google Play Store listing
                          <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.links.live ? (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-wipe text-sm font-semibold text-[var(--emerald-accessible)]"
                        >
                          Live website
                          <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.links.github ? (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-wipe text-sm font-semibold text-[var(--emerald-accessible)]"
                        >
                          GitHub repository
                          <ArrowUpRight className="inline h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                      {project.links.privateRepo ? (
                        <p className="inline-flex items-center gap-1.5 text-xs text-[var(--charcoal-muted)]">
                          <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          Private repository, source available on request.
                        </p>
                      ) : null}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>

          {/* Row B: Full-Width Platform Surfaces & Specialized Engine Cards */}
          {(project.surfaces && project.surfaces.length > 0) || project.slug === 'fueldost' ? (
            <div className="mt-14 border-t border-[var(--border-light)] pt-12">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                    System architecture
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                    Built across {project.surfaces?.length ?? 1}{' '}
                    {(project.surfaces?.length ?? 1) === 1 ? 'surface' : 'connected surfaces'}.
                  </h2>
                </div>
              </div>

              {project.surfaces && project.surfaces.length > 0 ? (
                <div className={`mt-6 grid gap-3.5 ${surfaceGridCols}`}>
                  {project.surfaces.map((surface, index) => {
                    const SurfaceIcon = getSurfaceIcon(surface);
                    return (
                      <div
                        key={surface}
                        className="flex items-start gap-3.5 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--mint)] text-[var(--deep-green)]">
                          <SurfaceIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                            Surface {String(index + 1).padStart(2, '0')}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold leading-snug text-[var(--charcoal)]">
                            {surface}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : null}

              {project.slug === 'fueldost' ? (
                <div className="mt-4 grid gap-3.5 md:grid-cols-3">
                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                    <LottiePlayer
                      src="/animations/calculate.json"
                      loop
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--charcoal)]">
                        Mileage &amp; Budget Engine
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                        Real-time km/L calculations, cost per km estimates, and monthly fuel budget pacing.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                    <LottiePlayer
                      src="/animations/map-distance.json"
                      loop
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--charcoal)]">
                        Live GPS &amp; Station Tracking
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                        Trip distance tracking with eco-drive scoring, FuelPoints rewards, and station finder.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                    <LottiePlayer
                      src="/animations/map-history.json"
                      loop
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--charcoal)]">
                        Trip History &amp; Cloud Reports
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                        Synced route history logs, period-over-period comparisons, and downloadable PDF statements.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
              {project.slug === 'alizo' || project.slug === 'nadodi' ? (
                <div className="mt-4 grid gap-3.5 md:grid-cols-2">
                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                    <LottiePlayer
                      src="/animations/map-distance.json"
                      loop
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--charcoal)]">
                        Live Route &amp; Dispatch Sync
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                        Real-time location updates connecting riders, stores, and operators across active trips.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                    <LottiePlayer
                      src="/animations/map-history.json"
                      loop
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-[var(--charcoal)]">
                        Booking &amp; Trip Audit Trail
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                        Structured route timelines, QR confirmations, and status transitions logged end to end.
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}
              {project.slug === 'clenza' ? (
                <div className="mt-4 flex items-center gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-4 shadow-xs">
                  <Image
                    src="/illustrations/active-sports.svg"
                    alt=""
                    width={72}
                    height={56}
                    className="h-14 w-16 shrink-0 object-contain"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[var(--charcoal)]">
                      Club &amp; Community Workflows
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[var(--charcoal-muted)]">
                      Structured web platform built for organizing club members, activities, and schedules.
                    </p>
                  </div>
                </div>
              ) : null}
            </div>
          ) : null}

          {/* Row C: Flagship Screen Tour & All Screens Gallery Wall */}
          {project.features.length > 0 ? (
            <div
              id="screen-tour"
              className="mt-14 scroll-mt-24 border-t border-[var(--border-light)] pt-12"
            >
              <ScreenTour
                projectName={project.name}
                features={project.features}
                screenshotMap={screenshotMap}
                logoSrc={logoSrc}
                accentColor={project.accentColors?.primary}
                masked={project.masked}
              />
            </div>
          ) : null}

          {project.challenges && project.challenges.length > 0 ? (
            <div className="mt-14 border-t border-[var(--border-light)] pt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                Challenges and decisions
              </p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                {project.challenges.map((ch) => (
                  <div
                    key={ch.title}
                    className="rounded-2xl border border-[var(--border-sage)] bg-white p-6"
                  >
                    <h3 className="font-display text-xl font-semibold text-[var(--charcoal)]">
                      {ch.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--charcoal-muted)]">
                      {ch.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {project.outcome ? (
            <div className="mt-14 border-t border-[var(--border-light)] pt-12">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                Outcome and learnings
              </p>
              <p className="mt-3 max-w-3xl text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
                {project.outcome}
              </p>
            </div>
          ) : null}
        </Container>
      </Section>

      {/* 3. Want something similar? CTA + Next project with logo (Deep Green) */}
      <Section band="deep-green" bordered compact>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--mint)]">
                Next step
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,3rem)] font-bold leading-tight text-[var(--ivory)]">
                Want something similar for your business?
              </h2>
              <p className="mt-3 max-w-xl text-base text-[var(--soft-sage)]">
                Tell me what you are building and I&apos;ll help map out the screens,
                backend, and launch plan.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <ButtonLink
                  href="/contact"
                  variant="emerald"
                  className="w-full sm:w-auto"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={getWhatsAppUrl(
                    `Hi Dilshad, I saw ${project.name} on the MDP Solutions website and would like to enquire about a project.`
                  )}
                  external
                  variant="outline-dark"
                  className="w-full sm:w-auto"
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

            <div className="lg:col-span-5">
              <Link
                href={`/work/${nextProject.slug}`}
                className="group block rounded-3xl border border-[var(--border-dark)] bg-[#144734] p-6 transition-colors hover:border-[var(--mint)] sm:p-7"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--soft-sage)]">
                  Next case study
                </p>
                <div className="mt-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/20 bg-white p-1.5 shadow-xs">
                      {nextProjectLogo ? (
                        <Image
                          src={nextProjectLogo}
                          alt={`${nextProject.name} logo`}
                          width={40}
                          height={40}
                          className="h-full w-full object-contain"
                        />
                      ) : (
                        <MonogramMark className="h-5 w-auto text-[var(--deep-green)]" />
                      )}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[var(--ivory)]">
                      {nextProject.name}
                    </h3>
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-[var(--mint)] transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 text-sm text-[var(--soft-sage)]">
                  {nextProject.tagline}
                </p>
              </Link>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
