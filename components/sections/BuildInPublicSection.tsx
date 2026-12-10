import { ArrowUpRight, Camera } from 'lucide-react';
import Link from 'next/link';
import { Reveal } from '@/components/motion/Primitives';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { siteConfig } from '@/content/site';

export function BuildInPublicSection() {
  const instagram = siteConfig.socials.find((s) => s.platform === 'instagram');

  return (
    <Section id="build-in-public" band="ivory" bordered>
      <Container>
        <SectionHeader
          eyebrow="04 Build in public"
          title={siteConfig.buildInPublic.heading}
          description={siteConfig.buildInPublic.description}
          band="ivory"
          action={
            instagram ? (
              <ButtonLink href={instagram.href} external variant="outline-light" className="bg-white">
                <Camera className="h-4 w-4" aria-hidden="true" />
                {siteConfig.buildInPublic.ctaLabel}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            ) : null
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {siteConfig.buildInPublic.posts.map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.05}>
              <article className="group relative flex h-full flex-col justify-between rounded-2xl border border-[var(--border-sage)] bg-white p-5 shadow-xs transition-all hover:border-[var(--emerald)] hover:shadow-[0_14px_30px_-16px_rgba(16,59,43,0.16)]">
                <div>
                  <div className="flex aspect-[4/3] w-full flex-col justify-between rounded-xl border border-[var(--border-sage)] bg-[var(--mint)] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--deep-green)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--mint)]">
                        {post.tag}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[var(--deep-green)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="font-display text-base font-bold leading-snug text-[var(--charcoal)]">
                      {post.title}
                    </p>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[var(--charcoal-muted)]">
                    {post.caption}
                  </p>
                </div>

                <Link
                  href={post.href}
                  className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--emerald-accessible)] after:absolute after:inset-0 focus-visible:outline-none"
                >
                  <span>Read case study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
