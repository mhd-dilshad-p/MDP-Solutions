import type { Metadata } from 'next';
import { ArrowUpRight, Clock, Mail, MessageCircle } from 'lucide-react';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';
import { SERVICE_OPTIONS } from '@/lib/enquiry-schema';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Start a Flutter app, website, or admin dashboard project with Mohammed Dilshad P at MDP Solutions. Send an enquiry or chat on WhatsApp.',
  alternates: {
    canonical: '/contact',
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const sp = await searchParams;
  const matchedService = SERVICE_OPTIONS.find((opt) => opt === sp.service);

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
              Start a project
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.1rem,5.2vw,4rem)] font-bold leading-[1.05] text-[var(--charcoal)]">
              Tell me what you&apos;re building.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              Share a quick overview below or message directly on WhatsApp. I work
              with founders, small businesses, and agencies across Kerala and
              beyond.
            </p>
          </div>
        </Container>
      </Section>

      <Section band="mint" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-5 shadow-sm sm:p-8">
                <h2 className="mb-6 font-display text-2xl font-semibold text-[var(--charcoal)]">
                  Project enquiry
                </h2>
                <EnquiryForm
                  defaultService={matchedService ?? 'Mobile app'}
                />
              </div>
            </div>

            <aside aria-label="Direct contact options" className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-6 shadow-xs sm:p-7">
                <h2 className="font-display text-xl font-semibold text-[var(--charcoal)]">
                  Prefer a direct message?
                </h2>
                <p className="mt-2 flex items-center gap-2 text-sm text-[var(--charcoal-muted)]">
                  <Clock className="h-4 w-4 shrink-0 text-[var(--emerald-accessible)]" aria-hidden="true" />
                  <span>{siteConfig.responseTimeNote}</span>
                </p>

                <div className="mt-6 flex flex-col gap-3">
                  <ButtonLink
                    href={getWhatsAppUrl()}
                    external
                    variant="primary"
                    className="w-full justify-center"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Message on WhatsApp
                  </ButtonLink>
                  <ButtonLink
                    href={getMailtoUrl('Project enquiry')}
                    variant="outline-light"
                    className="w-full justify-center bg-[var(--ivory)]"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.contact.email}
                  </ButtonLink>
                </div>
              </div>

              <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-6 shadow-xs sm:p-7">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                  Elsewhere
                </h2>
                <ul className="mt-4 space-y-3">
                  {siteConfig.socials.map((social) => (
                    <li key={social.platform}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-wipe inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[var(--charcoal)]"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={siteConfig.externalPortfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-wipe inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-[var(--deep-green)]"
                    >
                      <span>{siteConfig.externalPortfolioLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
