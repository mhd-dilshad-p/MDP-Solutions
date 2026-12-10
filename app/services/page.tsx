import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Check,
  Database,
  Globe,
  LayoutDashboard,
  MessageCircle,
  Smartphone,
} from 'lucide-react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { services } from '@/content/services';
import { getWhatsAppUrl } from '@/content/site';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Flutter mobile apps (Android & iOS), responsive websites, admin dashboards, and Firebase or Supabase backend setup and maintenance.',
  alternates: {
    canonical: '/services',
  },
};

const iconMap = {
  'mobile-apps': Smartphone,
  'websites-web-apps': Globe,
  'admin-dashboards': LayoutDashboard,
  'backend-maintenance': Database,
} as const;

const serviceToFormOption: Record<string, string> = {
  'mobile-apps': 'Mobile app',
  'websites-web-apps': 'Website',
  'admin-dashboards': 'Admin dashboard',
  'backend-maintenance': 'Backend and maintenance',
};

export default function ServicesPage() {
  return (
    <>
      <Section band="ivory" compact className="pt-10 sm:pt-14">
        <Container>
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
              />
              Services
            </p>
            <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] text-[var(--charcoal)]">
              Everything needed to take a product from idea to launch.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              Clear scope, clean engineering, and direct communication—whether
              you need a mobile app, a company website, or an internal dashboard.
            </p>
          </div>
        </Container>
      </Section>

      <Section band="mint" bordered>
        <Container>
          <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
            {services.map((service) => {
              const Icon =
                iconMap[service.id as keyof typeof iconMap] ?? Smartphone;
              const formOption =
                serviceToFormOption[service.id] || 'Not sure yet';

              return (
                <article
                  key={service.id}
                  id={service.id}
                  className="flex flex-col justify-between rounded-3xl border border-[var(--border-sage)] bg-white p-6 shadow-xs sm:p-8"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--deep-green)] text-[var(--mint)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-sm font-bold text-[var(--emerald-accessible)]">
                        {service.number}
                      </span>
                    </div>

                    <h2 className="mt-6 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-2.5 text-base leading-relaxed text-[var(--charcoal-muted)]">
                      {service.summary}
                    </p>

                    <div className="mt-6 border-t border-[var(--border-light)] pt-5">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--emerald-accessible)]">
                        What you get
                      </h3>
                      <ul className="mt-3 space-y-2.5">
                        {service.includes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[var(--charcoal)] sm:text-base"
                          >
                            <Check
                              className="mt-1 h-4 w-4 shrink-0 text-[var(--emerald-accessible)]"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="mt-5 rounded-xl bg-[var(--mint)] px-4 py-3 text-xs leading-relaxed text-[var(--charcoal-muted)] sm:text-sm">
                      <strong className="font-semibold text-[var(--charcoal)]">
                        Good fit for:{' '}
                      </strong>
                      {service.idealFor}
                    </p>
                  </div>

                  <div className="mt-6 pt-2">
                    <ButtonLink
                      href={`/contact?service=${encodeURIComponent(formOption)}`}
                      variant="emerald"
                      className="w-full sm:w-auto"
                    >
                      Start a Project
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </Section>

      <ProcessSection />

      <Section band="ivory" bordered compact>
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--border-sage)] bg-[var(--mint)] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <LottiePlayer
                src="/animations/flutter-developer.json"
                loop
                className="hidden h-24 w-24 shrink-0 sm:block"
              />
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                  Not sure which setup fits best?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--charcoal-muted)] sm:text-base">
                  Tell me what problem you want to solve and I&apos;ll suggest the
                  simplest reliable approach.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="emerald">
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={getWhatsAppUrl()}
                external
                variant="outline-light"
                className="bg-white"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
