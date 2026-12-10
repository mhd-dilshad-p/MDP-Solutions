import {
  ArrowRight,
  Database,
  Globe,
  LayoutDashboard,
  Smartphone,
} from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { services } from '@/content/services';

const iconMap = {
  'mobile-apps': Smartphone,
  'websites-web-apps': Globe,
  'admin-dashboards': LayoutDashboard,
  'backend-maintenance': Database,
} as const;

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
            const Icon =
              iconMap[service.id as keyof typeof iconMap] ?? Smartphone;

            return (
              <Reveal key={service.id} delay={idx * 0.05}>
                <article className="group relative flex h-full flex-col justify-between rounded-3xl border border-[var(--border-sage)] bg-[var(--mint)] p-6 transition-all hover:border-[var(--emerald)] hover:shadow-[0_14px_34px_-16px_rgba(16,59,43,0.16)] sm:p-8">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--deep-green)] text-[var(--mint)] shadow-xs">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--emerald-accessible)]">
                        {service.number}
                      </span>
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
