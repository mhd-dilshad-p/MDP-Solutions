'use client';

import { ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import {
  collabProjects,
  primaryProjects,
  statusLabels,
  type Project,
} from '@/content/projects';

type FilterId = 'all' | 'client' | 'product' | 'mobile' | 'web';

const FILTERS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'client', label: 'Client work' },
  { id: 'product', label: 'My products' },
  { id: 'mobile', label: 'Mobile apps' },
  { id: 'web', label: 'Web' },
];

const PRIMARY_COVERS: Record<string, { src: string; cardBg: string; blob: string }> = {
  fueldost: {
    src: '/work-showcase/fueldost.webp',
    cardBg: 'from-[#FFFFFF] via-[#FAFDF6] to-[#ECF6E1]',
    blob: 'bg-[#DCEFC7]/75',
  },
  havlo: {
    src: '/work-showcase/havlo.webp',
    cardBg: 'from-[#FFFFFF] via-[#FFFCF7] to-[#FFF1DD]',
    blob: 'bg-[#FFE4BE]/70',
  },
  alizo: {
    src: '/work-showcase/alizo.webp',
    cardBg: 'from-[#FFFFFF] via-[#FAF9FE] to-[#ECE8FB]',
    blob: 'bg-[#DDD5F8]/75',
  },
  vilavo: {
    src: '/work-showcase/vilavo.webp',
    cardBg: 'from-[#FFFFFF] via-[#F9FDF7] to-[#E6F4DF]',
    blob: 'bg-[#D3ECC7]/75',
  },
  clenza: {
    src: '/work-showcase/clenza.webp',
    cardBg: 'from-[#FFFFFF] via-[#F8FCFD] to-[#E5F0F4]',
    blob: 'bg-[#D2E6EC]/75',
  },
  nadodi: {
    src: '/work-showcase/nadodi.webp',
    cardBg: 'from-[#FFFFFF] via-[#F9FDF6] to-[#E8F4E0]',
    blob: 'bg-[#D5EBC8]/75',
  },
  aquakair: {
    src: '/work-showcase/aquakair.webp',
    cardBg: 'from-[#FFFFFF] via-[#F6FCFE] to-[#E0F2FA]',
    blob: 'bg-[#CBE9F6]/75',
  },
  adamtravels: {
    src: '/work-showcase/adamtravels.webp',
    cardBg: 'from-[#FFFFFF] via-[#F7FBFE] to-[#E4F0FA]',
    blob: 'bg-[#CFE4F6]/75',
  },
};

const COLLAB_COVERS: Record<string, string> = {
  mindora: '/work-showcase/collab-mindora.webp',
  'agritech-ai': '/work-showcase/collab-agritech-ai.webp',
  tripmate: '/work-showcase/collab-tripmate.webp',
  aeronest: '/work-showcase/collab-aeronest.webp',
  cinego: '/work-showcase/collab-cinego.webp',
  'jf-cloths': '/work-showcase/collab-jf-cloths.webp',
};

const COLLAB_SHORT_DESC: Record<string, string> = {
  mindora: 'AI mental health support app.',
  'agritech-ai': 'Smart AI farming assistant.',
  tripmate: 'Trip planning & expense tracker.',
  aeronest: 'Flight & trip booking app.',
  cinego: 'Movie ticket booking app.',
  'jf-cloths': 'Fashion & apparel booking.',
};

function isValidFilter(val: string | null): val is FilterId {
  return FILTERS.some((f) => f.id === val);
}

interface WorkCatalogProps {
  logoMap?: Record<string, string | null>;
}

export function WorkCatalog({ logoMap = {} }: WorkCatalogProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawFilter = searchParams.get('filter');
  const activeFilter: FilterId = isValidFilter(rawFilter) ? rawFilter : 'all';

  function setFilter(next: FilterId) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === 'all') {
      params.delete('filter');
    } else {
      params.set('filter', next);
    }
    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : '/work', { scroll: false });
  }

  const filteredPrimary = useMemo(() => {
    const matches = primaryProjects.filter((p) => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'client') return p.kind === 'client';
      if (activeFilter === 'product') return p.kind === 'product';
      if (activeFilter === 'mobile') return p.category.includes('mobile');
      if (activeFilter === 'web') {
        return p.category.includes('web') || p.category.includes('dashboard');
      }
      return true;
    });

    return [...matches].sort((a, b) => {
      const aFeat = a.featured ? 0 : 1;
      const bFeat = b.featured ? 0 : 1;
      if (aFeat !== bFeat) return aFeat - bFeat;
      return a.tier - b.tier;
    });
  }, [activeFilter]);

  return (
    <>
      {/* Primary Flagship Products Section */}
      <section
        id="primary-projects"
        className="scroll-mt-24 bg-[#FAF8F2] pb-16 pt-6 sm:pb-20 sm:pt-8"
      >
        <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-5 rounded-full bg-[#4F8A18]"
                />
                Primary Projects
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3.6vw,2.65rem)] font-bold leading-[1.08] tracking-tight text-[#102119]">
                Our Flagship{' '}
                <span className="text-[#4F8A18]">Products</span>
              </h2>
              <p className="mt-1.5 text-sm text-[#4C5E53] sm:text-base">
                Powerful solutions built end to end for real-world needs.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter projects"
              className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setFilter(filter.id)}
                    aria-pressed={isActive}
                    className={`min-h-[40px] shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-semibold transition-all touch-manipulation sm:text-sm ${
                      isActive
                        ? 'border-[#0B2C1E] bg-[#0B2C1E] text-white shadow-[0_8px_18px_-8px_rgba(11,44,30,0.45)]'
                        : 'border-[#D4E0D5] bg-white text-[#1C2F25] hover:border-[#4F8A18] hover:bg-[#F1F8EC]'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPrimary.length > 0 ? (
            <div className="mt-8 grid gap-6 lg:grid-cols-2 lg:gap-7">
              {filteredPrimary.map((project, idx) => (
                <FlagshipShowcaseCard
                  key={project.slug}
                  project={project}
                  logoSrc={logoMap[project.slug] ?? null}
                  priority={idx < 2}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-[#DCE5DA] bg-white p-8 text-center">
              <div aria-hidden="true" className="mx-auto mb-4 flex justify-center">
                <Image
                  src="/illustrations/empty.svg"
                  alt=""
                  width={160}
                  height={120}
                  className="h-28 w-auto object-contain"
                />
              </div>
              <p className="font-display text-xl font-semibold text-[#102119]">
                No projects in this filter yet.
              </p>
              <button
                type="button"
                onClick={() => setFilter('all')}
                className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[#0B2C1E] px-5 py-2 text-sm font-semibold text-white"
              >
                Show all projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Collaborative Projects Band */}
      <section
        id="collaborative-projects"
        className="relative overflow-hidden border-y border-[#DCE9D6] bg-gradient-to-b from-[#EFF7EA] via-[#F4FAF0] to-[#FAF8F2] py-14 sm:py-20"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#D9EFCF]/70 blur-3xl"
        />
        <div className="relative z-10 mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-[2px] w-5 rounded-full bg-[#4F8A18]"
                />
                Collaborative Projects
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.75rem,3.4vw,2.55rem)] font-bold leading-[1.08] tracking-tight text-[#102119]">
                Projects We&apos;ve Built{' '}
                <span className="text-[#4F8A18]">Together</span>
              </h2>
              <p className="mt-1.5 text-sm text-[#4C5E53] sm:text-base">
                Frontend built by MDP for other teams across diverse domains.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 self-start rounded-full border border-[#BFE09A] bg-[#DCF2BF] px-5 text-xs font-semibold text-[#173314] transition-all hover:-translate-y-0.5 hover:bg-[#CEECAA] sm:self-auto sm:text-sm"
            >
              Let&apos;s Collaborate
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {collabProjects.map((project) => {
              const coverSrc = COLLAB_COVERS[project.slug];
              const shortText =
                COLLAB_SHORT_DESC[project.slug] ?? project.summary;
              return (
                <article
                  key={project.slug}
                  className="group flex flex-col rounded-[22px] border border-[#D8E5D4] bg-white p-2.5 text-center shadow-[0_12px_28px_-20px_rgba(16,59,43,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8A18]/50 hover:shadow-[0_18px_36px_-18px_rgba(16,59,43,0.24)]"
                >
                  <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[15px] bg-[#EEF5EA]">
                    {coverSrc ? (
                      <Image
                        src={coverSrc}
                        alt={`${project.name} project artwork`}
                        fill
                        sizes="(max-width: 639px) 46vw, (max-width: 1023px) 30vw, 190px"
                        className="scale-[1.04] object-cover transition-transform duration-300 group-hover:scale-[1.08]"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col items-center justify-start px-1 pb-1.5 pt-3">
                    <h3 className="font-display text-sm font-bold leading-snug text-[#102119]">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-[12px] leading-snug text-[#4E6155]">
                      {shortText}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

function FlagshipShowcaseCard({
  project,
  logoSrc,
  priority = false,
}: {
  project: Project;
  logoSrc: string | null;
  priority?: boolean;
}) {
  const cover = PRIMARY_COVERS[project.slug];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[28px] border border-[#DCE5DA] bg-gradient-to-br shadow-[0_14px_34px_-22px_rgba(16,59,43,0.18)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F8A18]/50 hover:shadow-[0_26px_54px_-22px_rgba(16,59,43,0.28)] sm:flex-row sm:items-center ${
        cover?.cardBg ?? 'from-[#FFFFFF] via-[#FAFDF7] to-[#EAF5E4]'
      }`}
    >
      {/* Unified organic pastel backdrop halo sweeping organically behind the artwork */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-16 -right-12 h-64 w-64 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110 sm:h-72 sm:w-72 ${
          cover?.blob ?? 'bg-[#DCEFC7]/75'
        }`}
      />

      {/* Left Info Column */}
      <div className="relative z-10 flex flex-1 flex-col justify-between p-6 sm:w-[49%] sm:py-7 sm:pl-7 sm:pr-2">
        <div>
          <div className="flex items-center gap-3">
            {logoSrc ? (
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/90 bg-white p-1.5 shadow-[0_8px_20px_-8px_rgba(16,59,43,0.18)]">
                <Image
                  src={logoSrc}
                  alt={`${project.name} logo`}
                  width={48}
                  height={48}
                  className="h-full w-full object-contain"
                />
              </span>
            ) : null}
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold leading-tight text-[#102119] sm:text-2xl">
                {project.name}
              </h3>
              <p className="mt-0.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#356949]">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
                {statusLabels[project.status]}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#42554A] sm:text-[15px]">
            {project.tagline}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Link
            href={`/work/${project.slug}`}
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#0B2C1E] px-5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(11,44,30,0.45)] transition-all hover:bg-[#154A33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B2C1E] sm:text-[13px]"
          >
            <span>View Project</span>
            <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Right Seamless Artwork Stage (no divider, no inner box) */}
      <div className="relative z-10 flex shrink-0 items-center justify-center px-4 pb-5 pt-1 sm:w-[51%] sm:px-3 sm:py-4">
        {cover ? (
          <Image
            src={cover.src}
            alt={`${project.name} showcase illustration`}
            width={640}
            height={540}
            priority={priority}
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 310px"
            className="h-[220px] w-full object-contain drop-shadow-[0_14px_24px_rgba(11,44,30,0.12)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-[245px]"
          />
        ) : null}
      </div>
    </article>
  );
}
