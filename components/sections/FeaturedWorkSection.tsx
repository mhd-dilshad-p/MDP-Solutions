import { ArrowRight } from 'lucide-react';
import { Reveal } from '@/components/motion/Primitives';
import { ProjectCard } from '@/components/project/ProjectCard';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { featuredProjects } from '@/content/projects';
import {
  resolveAllProjectScreenshots,
  resolveProjectLogo,
} from '@/lib/project-media';

export function FeaturedWorkSection() {
  return (
    <Section
      id="featured-work"
      band="mint"
      bordered
      className="!pt-10 sm:!pt-12 lg:!pt-14"
    >
      <Container>
        <SectionHeader
          eyebrow="01 Featured work"
          title="Products and client systems shipped end to end."
          description="Own products alongside client tools—open any card to inspect the full architecture and screen-by-screen showcase."
          band="mint"
          action={
            <ButtonLink href="/work" variant="outline-light" className="bg-white">
              View all projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {featuredProjects.map((project, index) => {
            const logoSrc = resolveProjectLogo(project.slug);
            const screenCount = Object.keys(
              resolveAllProjectScreenshots(project)
            ).length;

            return (
              <Reveal key={project.slug} delay={index * 0.06}>
                <ProjectCard
                  project={project}
                  logoSrc={logoSrc}
                  screenCount={screenCount}
                  band="mint"
                  priority={index < 2}
                />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
