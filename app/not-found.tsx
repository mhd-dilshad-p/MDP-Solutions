import { ArrowLeft } from 'lucide-react';
import { LottiePlayer, MdpMonogramLottie } from '@/components/motion/LottiePlayer';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <Section band="ivory" className="flex min-h-[72dvh] items-center">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <div className="mb-6 flex flex-col items-center justify-center gap-4">
            <div className="flex h-40 w-56 items-center justify-center">
              <LottiePlayer
                src="/animations/error-404.json"
                loop
                eager
                className="h-40 w-56"
                fallback={
                  <span className="inline-flex h-20 w-24 items-center justify-center rounded-3xl bg-[var(--deep-green)] text-[var(--mint)] shadow-lg">
                    <MdpMonogramLottie
                      variant="light-on-dark"
                      eager
                      className="h-12 w-16"
                    />
                  </span>
                }
              />
            </div>
            <span className="inline-flex h-12 w-16 items-center justify-center rounded-2xl bg-[var(--deep-green)] text-[var(--mint)] shadow-md">
              <MdpMonogramLottie
                variant="light-on-dark"
                eager
                className="h-7 w-10"
              />
            </span>
          </div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--emerald-accessible)]">
            404 · Page not found
          </p>
          <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.5rem)] font-bold leading-tight text-[var(--charcoal)]">
            This page isn&apos;t here.
          </h1>
          <p className="mt-4 text-base text-[var(--charcoal-muted)] sm:text-lg">
            The link may have moved, or the URL might have a typo. Head back home or
            browse my work instead.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <ButtonLink href="/" variant="emerald">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back home
            </ButtonLink>
            <ButtonLink href="/work" variant="outline-light" className="bg-white">
              See my work
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
