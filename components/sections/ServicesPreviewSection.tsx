import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { services } from '@/content/services';

const serviceVisualMap: Record<
  string,
  {
    iconSrc: string;
    illustrationSrc: string;
    width: number;
    height: number;
  }
> = {
  'mobile-apps': {
    iconSrc: '/icons/tech/flutter.png',
    illustrationSrc: '/illustrations/services/mobile-apps.png',
    width: 1327,
    height: 1186,
  },
  'websites-web-apps': {
    iconSrc: '/icons/tech/chrome.svg',
    illustrationSrc: '/illustrations/services/websites-web-apps.png',
    width: 1536,
    height: 1024,
  },
  'admin-dashboards': {
    iconSrc: '/icons/tech/figma.svg',
    illustrationSrc: '/illustrations/services/admin-dashboards.png',
    width: 1536,
    height: 1024,
  },
  'backend-maintenance': {
    iconSrc: '/icons/tech/database.png',
    illustrationSrc: '/illustrations/services/backend-maintenance.png',
    width: 1536,
    height: 1024,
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
              illustrationSrc: '/illustrations/services/mobile-apps.png',
              width: 1327,
              height: 1186,
            };

            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="group relative flex h-full flex-col justify-between rounded-3xl border border-[var(--border-sage)] bg-[var(--mint)] p-6 transition-all hover:border-[var(--emerald)] hover:shadow-[0_14px_34px_-16px_rgba(16,59,43,0.16)] sm:p-8">
                  <div className="flex flex-1 flex-col justify-between gap-4">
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

                      <span className="font-display text-sm font-bold text-[var(--emerald-accessible)]">
                        {service.number}
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-[1fr_108px] items-center gap-3 sm:grid-cols-[1fr_118px] md:grid-cols-[1fr_144px] lg:grid-cols-[1fr_184px] xl:grid-cols-[1fr_214px] xl:gap-5">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-bold tracking-tight text-[var(--charcoal)] sm:text-2xl">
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

                      <div
                        aria-hidden="true"
                        className="relative flex h-[108px] w-full items-center justify-end sm:h-[116px] md:h-[132px] lg:h-[156px] xl:h-[172px]"
                      >
                        <Image
                          src={visual.illustrationSrc}
                          alt=""
                          width={visual.width}
                          height={visual.height}
                          sizes="(max-width: 639px) 108px, (max-width: 1023px) 144px, 214px"
                          className="h-full w-full object-contain object-right drop-shadow-[0_14px_22px_rgba(16,59,43,0.16)] transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
                        />
                      </div>
                    </div>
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
