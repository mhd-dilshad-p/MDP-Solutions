import type { Metadata } from 'next';
import { Suspense } from 'react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { WorkCatalog } from '@/components/project/WorkCatalog';
import { Container, Section } from '@/components/ui/Section';
import { projects } from '@/content/projects';
import {
  resolveAllProjectScreenshots,
  resolveProjectLogo,
  warnDraftProjects,
} from '@/lib/project-media';

export const metadata: Metadata = {
  title: 'Work',
  description:
    'Mobile apps, websites, and admin dashboards built by Mohammed Dilshad P at MDP Solutions—including own products and masked client systems.',
  alternates: {
    canonical: '/work',
  },
};

export default function WorkPage() {
  warnDraftProjects(projects);

  const logoMap: Record<string, string | null> = {};
  const screenCountMap: Record<string, number> = {};
  for (const project of projects) {
    logoMap[project.slug] = resolveProjectLogo(project.slug);
    screenCountMap[project.slug] = Object.keys(
      resolveAllProjectScreenshots(project)
    ).length;
  }

  return (
    <Section band="mint" className="min-h-[80dvh] pt-10 sm:pt-14">
      <Container>
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="max-w-3xl lg:col-span-8">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
              />
              Selected Work
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] text-[var(--charcoal)]">
              Apps, websites, and dashboards built to ship.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              Select any project below to open its full detail page, architecture
              notes, and interactive device screen tour.
            </p>
          </div>
          <div
            aria-hidden="true"
            className="hidden justify-end lg:col-span-4 lg:flex"
          >
            <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-3 shadow-xs">
              <LottiePlayer
                src="/animations/flutter-developer.json"
                loop
                className="h-32 w-40"
              />
            </div>
          </div>
        </div>

        <div className="mt-10">
          <Suspense
            fallback={
              <div className="py-12 text-sm text-[var(--charcoal-muted)]">
                Loading projects...
              </div>
            }
          >
            <WorkCatalog
              logoMap={logoMap}
              screenCountMap={screenCountMap}
            />
          </Suspense>
        </div>
      </Container>
    </Section>
  );
}
