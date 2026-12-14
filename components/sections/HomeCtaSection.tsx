import Image from 'next/image';
import { ArrowUpRight, Clock, Zap } from 'lucide-react';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Container, Section } from '@/components/ui/Section';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';

export function HomeCtaSection() {
  return (
    <Section
      id="start-project"
      band="mint"
      bordered
      className="relative overflow-hidden !bg-[linear-gradient(155deg,#FBFCF8_0%,#F4FBF6_56%,#EAF7EE_100%)]"
    >
      {/* Top-right layered organic emerald studio wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-8 z-0 h-[260px] w-[420px] opacity-90 sm:h-[320px] sm:w-[540px]"
      >
        <svg viewBox="0 0 540 320" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="ctaWaveTop" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#84DF66" stopOpacity="0.45" />
              <stop offset="55%" stopColor="#1D9A52" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#09452B" />
            </linearGradient>
          </defs>
          <path
            d="M170 0C225 56 268 124 380 144C462 158 510 120 540 94V0H170Z"
            fill="url(#ctaWaveTop)"
          />
          <path
            d="M235 0C275 48 335 108 430 118C485 124 522 98 540 80"
            stroke="#CCF7B4"
            strokeOpacity="0.4"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* Bottom-right sweeping multi-layer organic emerald silk wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 z-0 h-[210px] w-[780px] max-w-full sm:h-[250px]"
      >
        <svg
          viewBox="0 0 780 250"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="ctaWaveBottomMain" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#6CD65C" stopOpacity="0.38" />
              <stop offset="48%" stopColor="#1C9950" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#08442B" />
            </linearGradient>
          </defs>
          <path
            d="M0 250C140 245 235 178 390 170C532 162 630 112 780 24V250H0Z"
            fill="#DCEFE2"
            fillOpacity="0.62"
          />
          <path
            d="M140 250C280 226 365 172 502 158C622 146 708 108 780 50V250H140Z"
            fill="url(#ctaWaveBottomMain)"
          />
          <path
            d="M210 246C330 220 412 182 536 170C638 160 714 128 780 82"
            stroke="#9DF07A"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <path
            d="M285 248C395 224 468 194 580 182C664 174 726 148 780 110"
            stroke="#CCF7B4"
            strokeOpacity="0.28"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      <Container className="relative z-10 xl:max-w-[1280px]">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          {/* Left Column: Eyebrow, Heading, Intro, Direct Pills & Decoration PNG under */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--emerald-accessible)]">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[var(--emerald)]"
              />
              05 Start a project
            </p>

            <h2 className="mt-3.5 font-display text-[clamp(2.2rem,4.6vw,3.65rem)] font-bold leading-[1.03] tracking-[-0.025em] text-[#17231D]">
              Let&apos;s build <br />
              something <br />
              <span className="relative inline-block whitespace-nowrap text-[#128044]">
                real together.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 260 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#3BC153]"
                >
                  <path
                    d="M3 10.5C78 4.2 172 3.2 256 8.8"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            <p className="mt-5 max-w-md text-base leading-relaxed text-[#42544B]">
              Have an idea, a feature, or a full product in mind? Tell me what you need, and I&apos;ll turn it into a clean, working solution.
            </p>

            <div className="mt-6 flex w-full max-w-[430px] flex-col gap-3">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[52px] items-center justify-between gap-3 rounded-full bg-[linear-gradient(90deg,#063823_0%,#0B4E32_100%)] px-5 py-3 text-sm font-semibold text-white shadow-[0_14px_28px_-14px_rgba(6,56,35,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55]"
              >
                <span className="flex items-center gap-3">
                  <Image
                    src="/icons/social/whatsapp.svg"
                    alt=""
                    width={22}
                    height={22}
                    className="h-5 w-5 shrink-0 rounded-[4px] object-contain"
                  />
                  <span>Chat on WhatsApp</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={getMailtoUrl('Project enquiry')}
                className="group inline-flex min-h-[52px] items-center justify-between gap-2.5 rounded-full border border-[#DCE8DF] bg-white px-4 py-3 text-[12.5px] font-semibold text-[#17231D] shadow-[0_10px_24px_-16px_rgba(16,59,43,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#159B55] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] sm:px-5 sm:text-[13.5px]"
              >
                <span className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                  <Image
                    src="/icons/social/gmail.png"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#0F5132] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>

            {/* Supporting 3D Studio Desk Artwork neatly anchored under CTAs */}
            <div aria-hidden="true" className="mt-7 flex justify-center lg:mt-8 lg:justify-start">
              <Image
                src="/illustrations/start-project-decoration.png"
                alt=""
                width={1536}
                height={1024}
                sizes="(max-width: 639px) 300px, (max-width: 1023px) 340px, 390px"
                className="h-auto w-full max-w-[300px] object-contain drop-shadow-[0_20px_34px_rgba(16,59,43,0.16)] sm:max-w-[340px] lg:max-w-[385px]"
              />
            </div>
          </div>

          {/* Right Column: Warm Ivory Studio Form Card with Header + Usual 24h Badge */}
          <div className="rounded-[28px] border border-[#DCE8DF] bg-[#FCFCF7]/95 p-5 shadow-[0_24px_56px_-22px_rgba(16,59,43,0.18)] backdrop-blur-xs sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#E7EFE9] pb-5">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D6F5B8] text-[#0E542E] shadow-2xs"
                >
                  <Zap className="h-5 w-5" strokeWidth={2.1} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#17231D]">
                    Start Your Project
                  </h3>
                  <p className="text-xs text-[#42544B] sm:text-sm">
                    Share your idea, and let&apos;s build it together.
                  </p>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full bg-[#DCF4CE] px-3.5 py-2 text-xs text-[#103B2B] shadow-2xs">
                <Clock
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[#159B55]"
                />
                <span>
                  Usual response{' '}
                  <strong className="font-bold">within 24 hours</strong>
                </span>
              </span>
            </div>

            <EnquiryForm compact />
          </div>
        </div>
      </Container>
    </Section>
  );
}
