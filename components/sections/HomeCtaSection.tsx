import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';

export function HomeCtaSection() {
  return (
    <Section id="start-project" band="mint" bordered>
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
              />
              05 Start a project
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.25rem,5.4vw,4rem)] font-bold leading-[1.04] tracking-tight text-[var(--charcoal)]">
              Let&apos;s build something.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
              Tell me what you need—a new app, a website, or an admin dashboard—and
              I&apos;ll reply with next steps. {siteConfig.responseTimeNote}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col">
              <ButtonLink
                href={getWhatsAppUrl()}
                external
                variant="primary"
                className="justify-center sm:justify-start"
              >
                <LottiePlayer
                  src="/animations/call.json"
                  className="h-5 w-5 shrink-0"
                  fallback={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                />
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink
                href={getMailtoUrl('Project enquiry')}
                variant="outline-light"
                className="justify-center bg-white sm:justify-start"
              >
                <Image
                  src="/icons/social/gmail.png"
                  alt=""
                  width={18}
                  height={18}
                  className="h-4 w-4 shrink-0 object-contain"
                />
                {siteConfig.contact.email}
              </ButtonLink>
            </div>

            <div
              aria-hidden="true"
              className="mt-8 hidden max-w-[260px] rounded-2xl border border-[var(--border-sage)] bg-white/90 p-4 shadow-2xs lg:flex lg:items-center lg:gap-3"
            >
              <Image
                src="/illustrations/filling-man.svg"
                alt=""
                width={84}
                height={68}
                className="h-16 w-20 shrink-0 object-contain"
              />
              <p className="text-xs font-medium leading-relaxed text-[var(--charcoal-muted)]">
                Send your brief and get a clear scope plan within 24 hours.
              </p>
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--border-sage)] bg-white p-5 shadow-[0_14px_34px_-16px_rgba(16,59,43,0.14)] sm:p-8 lg:col-span-7">
            <EnquiryForm compact />
          </div>
        </div>
      </Container>
    </Section>
  );
}
