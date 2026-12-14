import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import {
  ArrowUpRight,
  Award,
  FileText,
  MapPin,
} from 'lucide-react';
import Image from 'next/image';
import {
  LottiePlayer,
  MdpMonogramLottie,
} from '@/components/motion/LottiePlayer';
import { ButtonLink } from '@/components/ui/Button';
import { Container, Section } from '@/components/ui/Section';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Mohammed Dilshad P, a Flutter app and web developer from Kerala building mobile apps, websites, and dashboards at MDP Solutions.',
  alternates: {
    canonical: '/about',
  },
};

export default function AboutPage() {
  const resumeExists = fs.existsSync(
    path.join(process.cwd(), 'public', 'Mohammed_Dilshad_P.pdf')
  );
  const portraitPath = ['portrait.webp', 'portrait.jpg', 'portrait.png'].find(
    (name) => fs.existsSync(path.join(process.cwd(), 'public', 'brand', name))
  );

  return (
    <>
      <Section band="ivory" compact className="pt-10 sm:pt-14">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
                />
                About
              </p>
              <h1 className="mt-4 font-display text-[clamp(2rem,5vw,3.75rem)] font-bold leading-[1.06] text-[var(--charcoal)]">
                {siteConfig.about.headline}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[var(--charcoal-muted)] sm:text-lg">
                {siteConfig.about.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--deep-green)]">
                <span className="inline-flex items-center gap-2 font-medium">
                  <MapPin className="h-4 w-4 text-[var(--emerald-accessible)]" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                  <LottiePlayer
                    src="/animations/indian-flag.json"
                    className="h-4 w-5 shrink-0"
                    fallback={<span className="sr-only">India</span>}
                  />
                </span>
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Award className="h-4 w-4 text-[var(--emerald-accessible)]" aria-hidden="true" />
                  {siteConfig.brandName}
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink href="/contact" variant="emerald">
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                {resumeExists ? (
                  <ButtonLink
                    href={siteConfig.resumePath}
                    external
                    variant="outline-light"
                    className="bg-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Resume PDF
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                ) : (
                  <ButtonLink
                    href={siteConfig.externalPortfolioUrl}
                    external
                    variant="outline-light"
                    className="bg-white"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.externalPortfolioLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-3xl border border-[var(--border-sage)] bg-[var(--deep-green)] shadow-[0_24px_48px_-14px_rgba(16,59,43,0.3)]">
                {portraitPath ? (
                  <Image
                    src={`/brand/${portraitPath}`}
                    alt={siteConfig.ownerName}
                    fill
                    priority
                    sizes="(max-width: 1024px) 90vw, 360px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-7 text-[var(--ivory)]">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full border border-[rgba(234,248,239,0.22)] bg-white/8 px-3 py-1 text-xs font-medium text-[var(--mint)]">
                        Founder &amp; Developer
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-[var(--emerald)]"
                      />
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <MdpMonogramLottie
                        variant="light-on-dark"
                        eager
                        className="h-20 w-32"
                      />
                      <div
                        aria-hidden="true"
                        className="mt-4 flex h-24 w-36 items-center justify-center rounded-2xl bg-[var(--ivory)] p-2 shadow-xs"
                      >
                        <Image
                          src="/illustrations/leadership.svg"
                          alt=""
                          width={120}
                          height={84}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <p className="mt-4 font-display text-2xl font-semibold text-[var(--ivory)]">
                        {siteConfig.ownerName}
                      </p>
                      <p className="mt-1 text-sm text-[var(--soft-sage)]">
                        Flutter &amp; Web Developer · Kerala
                      </p>
                    </div>

                    <div className="border-t border-[var(--border-dark)] pt-4 text-center text-xs text-[var(--soft-sage)]">
                      {siteConfig.brandName}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section band="mint" bordered>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
                Background &amp; skills
              </p>
              <h2 className="mt-3 font-display text-2xl font-semibold text-[var(--charcoal)] sm:text-3xl">
                Tools I rely on in production.
              </h2>

              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-5 shadow-xs">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                    Training
                  </p>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--charcoal)] sm:text-base">
                    {siteConfig.about.training}
                  </p>
                </div>
                <LottiePlayer
                  src="/animations/educational.json"
                  loop
                  className="hidden h-24 w-24 shrink-0 sm:block"
                  fallback={
                    <Image
                      src="/illustrations/educational.svg"
                      alt=""
                      width={96}
                      height={96}
                      className="h-24 w-24 object-contain"
                    />
                  }
                />
              </div>

              <div className="mt-4 rounded-2xl border border-[var(--border-dark)] bg-[var(--deep-green)] p-5 text-[var(--ivory)] shadow-xs">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--soft-sage)]">
                  Core runtime &amp; targets
                </p>
                <div className="mt-4 grid grid-cols-3 items-center gap-4">
                  <div className="flex h-12 items-center justify-center rounded-xl bg-white/8 px-2.5 py-2">
                    <Image
                      src="/icons/tech/dart-wordmark-dark.png"
                      alt="Dart"
                      width={60}
                      height={36}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <div className="flex h-12 items-center justify-center rounded-xl bg-white/8 px-2.5 py-2">
                    <Image
                      src="/icons/tech/firebase-wordmark-dark.png"
                      alt="Firebase"
                      width={60}
                      height={36}
                      className="h-8 w-auto object-contain"
                    />
                  </div>
                  <div className="flex h-12 items-center justify-center rounded-xl bg-white/8 px-2.5 py-2">
                    <Image
                      src="/icons/tech/vercel-light-text.png"
                      alt="Vercel"
                      width={88}
                      height={24}
                      className="h-4 w-auto object-contain"
                    />
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[var(--border-dark)] pt-3 text-xs text-[var(--soft-sage)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/icons/tech/android-light.svg"
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 object-contain"
                    />
                    Android
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/icons/tech/apple-light.png"
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 object-contain"
                    />
                    iOS
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Image
                      src="/icons/tech/github-light.png"
                      alt=""
                      width={14}
                      height={14}
                      className="h-3.5 w-3.5 object-contain"
                    />
                    GitHub CI
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {siteConfig.about.skills.map((skill) => {
                  const lower = skill.toLowerCase();
                  let iconSrc = '/icons/tech/flutter.png';
                  if (lower.includes('dart')) iconSrc = '/icons/tech/dart.png';
                  else if (lower.includes('firebase')) iconSrc = '/icons/tech/firebase.png';
                  else if (lower.includes('supabase')) iconSrc = '/icons/tech/supabase.png';
                  else if (lower.includes('maps')) iconSrc = '/icons/tech/google-maps.png';
                  else if (lower.includes('google')) iconSrc = '/icons/tech/google.png';
                  else if (lower.includes('rest') || lower.includes('database')) iconSrc = '/icons/tech/database.png';
                  else if (lower.includes('next')) iconSrc = '/icons/tech/nextjs.svg';
                  else if (lower.includes('clean')) iconSrc = '/icons/tech/figma.svg';

                  return (
                    <li
                      key={skill}
                      className="flex items-center gap-3 rounded-2xl border border-[var(--border-sage)] bg-white px-5 py-4 text-sm font-medium text-[var(--charcoal)] shadow-xs sm:text-base"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[var(--border-sage)] bg-[var(--mint)] p-1.5"
                      >
                        <Image
                          src={iconSrc}
                          alt=""
                          width={20}
                          height={20}
                          className="h-full w-full object-contain"
                        />
                      </span>
                      <span>{skill}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-sage)] bg-white p-5 shadow-xs">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--emerald-accessible)]">
                    Daily design &amp; dev workflow
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    {[
                      { src: '/icons/tech/vscode.png', label: 'VS Code' },
                      { src: '/icons/tech/antigravity.png', label: 'Antigravity' },
                      { src: '/icons/tech/figma.svg', label: 'Figma' },
                      { src: '/icons/tech/canva.svg', label: 'Canva' },
                      { src: '/icons/tech/chrome.svg', label: 'Chrome DevTools' },
                      { src: '/icons/tech/nodejs.svg', label: 'Node.js' },
                      { src: '/icons/tech/python.svg', label: 'Python' },
                    ].map((tool) => (
                      <span
                        key={tool.label}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-[var(--ivory)] px-3 py-1.5 text-xs font-medium text-[var(--charcoal)]"
                      >
                        <Image
                          src={tool.src}
                          alt=""
                          width={14}
                          height={14}
                          className="h-3.5 w-3.5 object-contain"
                        />
                        {tool.label}
                      </span>
                    ))}
                  </div>
                </div>
                <LottiePlayer
                  src="/animations/developer-skill.json"
                  loop
                  className="hidden h-20 w-24 shrink-0 sm:block"
                />
              </div>
            </div>
          </div>
        </Container>
      </Section>

      <Section band="ivory" bordered compact>
        <Container>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-[var(--border-sage)] bg-[var(--deep-green)] p-7 text-[var(--ivory)] sm:p-10 lg:flex-row lg:items-center">
            <div className="flex items-center gap-5">
              <div
                aria-hidden="true"
                className="hidden h-20 w-24 shrink-0 items-center justify-center rounded-2xl bg-[var(--ivory)] p-2 sm:flex"
              >
                <LottiePlayer
                  src="/animations/group-of-people.json"
                  loop
                  className="h-16 w-20"
                />
              </div>
              <div className="max-w-xl">
                <h2 className="font-display text-2xl font-semibold sm:text-3xl">
                  Have a project or role in mind?
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--soft-sage)] sm:text-base">
                  Send a short note about what you are building, or review my
                  broader developer portfolio anytime.
                </p>
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/contact" variant="emerald">
                Start a Project
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink href={getWhatsAppUrl()} external variant="outline-dark">
                <Image
                  src="/icons/social/whatsapp.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                />
                WhatsApp
              </ButtonLink>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
