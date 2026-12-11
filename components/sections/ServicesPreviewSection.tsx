import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { services } from '@/content/services';

const serviceVisualMap: Record<
  string,
  { iconSrc: string; illustrationSrc: string }
> = {
  'mobile-apps': {
    iconSrc: '/icons/tech/flutter.png',
    illustrationSrc: '/illustrations/instant-connectivity.svg',
  },
  'websites-web-apps': {
    iconSrc: '/icons/tech/chrome.svg',
    illustrationSrc: '/illustrations/web-design.svg',
  },
  'admin-dashboards': {
    iconSrc: '/icons/tech/figma.svg',
    illustrationSrc: '/illustrations/visual-data.svg',
  },
  'backend-maintenance': {
    iconSrc: '/icons/tech/database.png',
    illustrationSrc: '/illustrations/connect-members.svg',
  },
};

export function ServicesPreviewSection() {
  return (
    <Section id="services" band="ivory" bordered>
      <Container>
        <SectionHeader
          eyebrow="02 Services"
          title="What I build."
          description="From the first screen sketch to store launch and ongoing maintenance, everything stays under one roof."
          band="ivory"
          action={
            <ButtonLink href="/services" variant="outline-light" className="bg-white">
              Explore services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          }
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((service, idx) => {
            const visual = serviceVisualMap[service.id] ?? {
              iconSrc: '/icons/tech/flutter.png',
              illustrationSrc: '/illustrations/web-design.svg',
            };

            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="group relative flex h-full flex-col justify-between rounded-3xl border border-[var(--border-sage)] bg-[var(--mint)] p-6 transition-all hover:border-[var(--emerald)] hover:shadow-[0_14px_34px_-16px_rgba(16,59,43,0.16)] sm:p-8">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[var(--border-sage)] bg-white p-2 shadow-xs">
                        <Image
                          src={visual.iconSrc}
                          alt=""
                          width={32}
                          height={32}
                          className="h-full w-full object-contain"
                        />
                      </span>

                      <div className="flex items-center gap-3">
                        <div
                          aria-hidden="true"
                          className="hidden h-14 w-20 items-center justify-center rounded-2xl border border-[var(--border-sage)] bg-white/90 p-1.5 sm:flex"
                        >
                          <Image
                            src={visual.illustrationSrc}
                            alt=""
                            width={72}
                            height={48}
                            className="h-full w-full object-contain"
                          />
                        </div>
                        <span className="font-display text-sm font-bold text-[var(--emerald-accessible)]">
                          {service.number}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-[var(--charcoal)] sm:text-2xl">
                      <Link
                        href={`/services#${service.id}`}
                        className="after:absolute after:inset-0 focus-visible:outline-none"
                      >
                        {service.title}
                      </Link>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--charcoal-muted)] sm:text-base">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center gap-2 border-t border-[var(--border-sage)] pt-4 text-sm font-semibold text-[var(--deep-green)]">
                    <span>See what&apos;s included</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
