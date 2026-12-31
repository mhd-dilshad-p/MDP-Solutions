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
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { BusinessCard3D } from '@/components/ui/BusinessCard3D';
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

  return (
    <>
      <section
        data-band="ivory"
        className="relative overflow-hidden bg-gradient-to-br from-[#FBF8F0] via-[#F6FAF0] to-[#EAF5E4] pb-14 pt-8 text-[#102119] sm:pb-16 sm:pt-12 lg:pb-20 lg:pt-14"
      >
        {/* Subtle studio glow & bottom wave divider matching /work and /services */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-[440px] w-[540px] rounded-full bg-[radial-gradient(circle,rgba(195,232,165,0.48)_0%,rgba(220,242,202,0.2)_52%,transparent_76%)]"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 96"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute bottom-0 left-0 h-12 w-full text-[var(--mint)] sm:h-16"
        >
          <path
            d="M0 56C280 8 540 94 880 46C1130 10 1310 38 1440 18V96H0V56Z"
            fill="currentColor"
          />
        </svg>

        <Container className="relative z-10">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2F6846]">
                <span
                  aria-hidden="true"
                  className="inline-block h-2 w-2 rounded-full bg-[#4F8A18]"
                />
                About
              </p>
              <h1 className="mt-3.5 font-display text-[clamp(2.05rem,3.6vw,3.15rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#102119]">
                Building software that{' '}
                <span className="text-[#4F8A18]">ships and holds up.</span>
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#46594E] sm:text-[17px]">
                {siteConfig.about.intro}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold text-[#0B2C1E] sm:text-sm">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D4E2D6] bg-white/90 px-3.5 py-1.5 shadow-2xs">
                  <MapPin className="h-3.5 w-3.5 text-[#4F8A18]" aria-hidden="true" />
                  <span>{siteConfig.location}</span>
                  <LottiePlayer
                    src="/animations/indian-flag.json"
                    className="h-4 w-5 shrink-0"
                    fallback={<span className="sr-only">India</span>}
                  />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4E2D6] bg-white/90 px-3.5 py-1.5 shadow-2xs">
                  <Award className="h-3.5 w-3.5 text-[#4F8A18]" aria-hidden="true" />
                  {siteConfig.brandName}
                </span>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  className="bg-[#0B2C1E] text-white hover:bg-[#154A33]"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4 text-[#CEFF63]" aria-hidden="true" />
                </ButtonLink>
                {resumeExists ? (
                  <ButtonLink
                    href={siteConfig.resumePath}
                    external
                    variant="outline-light"
                    className="bg-white/95"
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
                    className="bg-white/95"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    {siteConfig.externalPortfolioLabel}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </ButtonLink>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <BusinessCard3D
                frontSrc="/brand/card-front.webp"
                backSrc="/brand/card-back.webp"
                ownerName={siteConfig.ownerName}
              />
            </div>
          </div>
        </Container>
      </section>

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
