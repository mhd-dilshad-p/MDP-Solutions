'use client';

import { ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { LogoShowcase } from '@/components/project/DeviceFrame';
import { ProjectCard } from '@/components/project/ProjectCard';
import { TechBadge } from '@/components/ui/TechBadge';
import {
  collabProjects,
  primaryProjects,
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

function isValidFilter(val: string | null): val is FilterId {
  return FILTERS.some((f) => f.id === val);
}

interface WorkCatalogProps {
  logoMap?: Record<string, string | null>;
  screenCountMap?: Record<string, number>;
}

export function WorkCatalog({
  logoMap = {},
  screenCountMap = {},
}: WorkCatalogProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawFilter = searchParams.get('filter');
  const activeFilter: FilterId = isValidFilter(rawFilter) ? rawFilter : 'all';

  const [showMoreWork, setShowMoreWork] = useState(false);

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

  const showCollabSection =
    collabProjects.length > 0 &&
    (activeFilter === 'all' || activeFilter === 'mobile');

  return (
    <div>
      <div
        role="group"
        aria-label="Filter projects"
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setFilter(filter.id)}
              aria-pressed={isActive}
              className={`min-h-[44px] shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-medium transition-all touch-manipulation ${
                isActive
                  ? 'border-[var(--emerald-accessible)] bg-[var(--emerald-accessible)] text-white shadow-[0_6px_14px_-4px_rgba(21,155,85,0.45)]'
                  : 'border-[var(--border-sage)] bg-white text-[var(--charcoal)] hover:border-[var(--emerald)] hover:bg-[var(--mint)]'
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:gap-8">
        {filteredPrimary.map((project, idx) => (
          <ProjectCard
            key={project.slug}
            project={project}
            logoSrc={logoMap[project.slug] ?? null}
            screenCount={screenCountMap[project.slug] ?? 0}
            band="mint"
            priority={idx < 2}
          />
        ))}
      </div>

      {filteredPrimary.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[var(--border-sage)] bg-white p-8 text-center">
          <div aria-hidden="true" className="mx-auto mb-4 flex justify-center">
            <Image
              src="/illustrations/empty.svg"
              alt=""
              width={160}
              height={120}
              className="h-28 w-auto object-contain"
            />
          </div>
          <p className="font-display text-xl font-semibold text-[var(--charcoal)]">
            No projects in this filter yet.
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-[var(--deep-green)] px-5 py-2 text-sm font-medium text-white"
          >
            Show all projects
          </button>
        </div>
      ) : null}

      {showCollabSection ? (
        <div className="mt-16 border-t border-[var(--border-light)] pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                More work
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                Frontend built by MDP for other teams.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowMoreWork((v) => !v)}
              aria-expanded={showMoreWork}
              aria-controls="more-work-panel"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full border border-[var(--border-sage)] bg-white px-5 py-2.5 text-sm font-semibold text-[var(--charcoal)] transition-colors hover:border-[var(--deep-green)] hover:bg-[var(--ivory)] sm:self-auto"
            >
              <span>
                {showMoreWork
                  ? 'Hide collaboration cards'
                  : `Show ${collabProjects.length} collaboration projects`}
              </span>
              {showMoreWork ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          <div id="more-work-panel" hidden={!showMoreWork} className="mt-8">
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {collabProjects.map((item) => (
                <CollabCard
                  key={item.slug}
                  project={item}
                  logoSrc={logoMap[item.slug] ?? null}
                />
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function CollabCard({
  project,
  logoSrc,
}: {
  project: Project;
  logoSrc: string | null;
}) {
  return (
    <article className="flex flex-col justify-between rounded-2xl border border-[var(--border-sage)] bg-white p-5 shadow-xs">
      <div>
        <div className="mb-4 flex min-h-[140px] items-center justify-center rounded-xl bg-[var(--mint)] p-4">
          <LogoShowcase logoSrc={logoSrc} projectName={project.name} compact />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <h3 className="font-display text-lg font-semibold text-[var(--charcoal)]">
            {project.name}
          </h3>
          {project.workingNameTag ? (
            <span className="rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-2 py-0.5 text-[11px] font-medium text-[var(--deep-green)]">
              working title
            </span>
          ) : null}
        </div>

        <p className="mt-1.5 text-sm text-[var(--charcoal-muted)]">{project.summary}</p>
      </div>

      <div className="mt-4 border-t border-[var(--border-light)] pt-3">
        <p className="text-xs font-semibold text-[var(--charcoal)]">
          Role: {project.role}
        </p>
        <ul className="mt-2.5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li key={tech}>
              <TechBadge label={tech} />
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
