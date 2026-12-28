'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  ArrowRight,
  ArrowUpRight,
  Layers,
  MapPin,
  Monitor,
  Smartphone,
  Zap,
} from 'lucide-react';
import { MonogramMark } from '@/components/BrandMark';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { Container } from '@/components/ui/Section';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';

const FOOTER_PILLARS = [
  { label: 'Mobile Apps', Icon: Smartphone },
  { label: 'Web Apps', Icon: Monitor },
  { label: 'Admin Panels', Icon: Layers },
] as const;

function getSocialIcon(platform: string) {
  if (platform === 'linkedin') {
    return (
      <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[5px] bg-[#0A66C2] text-[11px] font-extrabold leading-none text-white shadow-2xs">
        in
      </span>
    );
  }
  if (platform === 'github') {
    return (
      <Image
        src="/icons/tech/github-light.png"
        alt=""
        width={18}
        height={18}
        className="h-[18px] w-[18px] shrink-0 object-contain"
      />
    );
  }
  if (platform === 'instagram') {
    return (
      <Image
        src="/icons/social/instagram.png"
        alt=""
        width={18}
        height={18}
        className="h-[18px] w-[18px] shrink-0 rounded-[4px] object-contain"
      />
    );
  }
  return null;
}

export function Footer() {
  const pathname = usePathname();

  if (pathname === '/work/fueldost') {
    return (
      <footer className="relative w-full border-t border-white/10 bg-[#0B2C1E] py-6 text-xs text-[#C2D8C9]">
        <Container>
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p>&copy; 2026 {siteConfig.brandName}. All rights reserved.</p>
            <p>
              {siteConfig.ownerName} · {siteConfig.location}
            </p>
          </div>
        </Container>
      </footer>
    );
  }

  return (
    <footer
      data-band="deep-green"
      className="relative overflow-hidden border-t border-white/10 bg-[#05261A] pb-24 pt-14 text-[var(--ivory)] sm:pb-16 sm:pt-16 md:pb-12"
    >
      {/* Subtle overhead ambient forest light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-[280px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(21,155,85,0.16),transparent_70%)]"
      />

      {/* Continuous multi-crest glowing electric-lime & emerald bottom S-wave ribbon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 z-0 h-[195px] w-full sm:h-[235px]"
      >
        <svg
          viewBox="0 0 1440 235"
          fill="none"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="footerRibbonUpper" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#A6F252" stopOpacity="0.58" />
              <stop offset="22%" stopColor="#197843" stopOpacity="0.38" />
              <stop offset="56%" stopColor="#093B28" stopOpacity="0.25" />
              <stop offset="86%" stopColor="#56C64C" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#B8FA54" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="footerRibbonLower" x1="0.2" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor="#05261A" stopOpacity="0" />
              <stop offset="45%" stopColor="#176B44" stopOpacity="0.45" />
              <stop offset="78%" stopColor="#6AD850" stopOpacity="0.62" />
              <stop offset="100%" stopColor="#0D4F31" stopOpacity="0.88" />
            </linearGradient>
          </defs>

          {/* Back continuous organic S-wave */}
          <path
            d="M0 32C155 44 275 152 495 168C750 186 985 178 1220 112C1322 83 1392 64 1440 72V235H0V32Z"
            fill="url(#footerRibbonUpper)"
          />

          {/* Secondary overlapping electric-lime foreground crest */}
          <path
            d="M520 235C665 186 780 142 930 154C1085 166 1220 205 1440 120V235H520Z"
            fill="url(#footerRibbonLower)"
          />

          {/* Luminous ridge contour highlights */}
          <path
            d="M0 32C155 44 275 152 495 168C750 186 985 178 1220 112C1322 83 1392 64 1440 72"
            stroke="#C2FA6B"
            strokeOpacity="0.65"
            strokeWidth="2"
          />
          <path
            d="M520 235C665 186 780 142 930 154C1085 166 1220 205 1440 120"
            stroke="#A8F070"
            strokeOpacity="0.52"
            strokeWidth="1.75"
          />
        </svg>
      </div>

      <Container className="relative z-10 xl:max-w-[1280px]">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 xl:gap-10">
          {/* Column 1: Prominent Electric-Lime Brand Identity & Capabilities */}
          <div className="md:col-span-2 lg:col-span-4">
            <Link
              href="/"
              className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B4F450]"
              aria-label="MDP Solutions home"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#B4F450] text-[#05261A] shadow-[0_10px_26px_-8px_rgba(180,244,80,0.45)] transition-transform duration-200 group-hover:scale-105">
                <MonogramMark className="h-5.5 w-auto" />
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-white">
                {siteConfig.brandName}
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#CDE2D4]">
              {siteConfig.footer.blurb}
            </p>

            <ul
              aria-label="Core studio focus"
              className="mt-5 flex flex-wrap items-center gap-2"
            >
              {FOOTER_PILLARS.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#E5F2E9]"
                >
                  <Icon
                    aria-hidden="true"
                    className="h-3.5 w-3.5 text-[#A8F070]"
                    strokeWidth={1.85}
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2">
              <li>
                <Link
                  href="/"
                  className="link-wipe inline-flex min-h-[34px] items-center text-sm text-[#D6E7DC] hover:text-[#B4F450]"
                >
                  Home
                </Link>
              </li>
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-wipe inline-flex min-h-[34px] items-center text-sm text-[#D6E7DC] hover:text-[#B4F450]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Get in Touch (Email Card + WhatsApp Card + Project CTA Box) */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Get in Touch
            </h2>

            <div className="mt-4 flex flex-col gap-2.5">
              <a
                href={getMailtoUrl('Project enquiry')}
                className="group inline-flex min-h-[44px] items-center justify-between gap-2 rounded-full border border-white/15 bg-[#083324]/85 px-3.5 py-2 text-[12px] text-[#F2FAF5] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B4F450]/65 hover:bg-[#0D4330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F450] xl:text-[13px]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <Image
                    src="/icons/social/gmail.png"
                    alt=""
                    width={18}
                    height={18}
                    className="h-4 w-4 shrink-0 object-contain"
                  />
                  <span className="truncate">{siteConfig.contact.email}</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#B4F450] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center justify-between gap-2.5 rounded-full border border-white/15 bg-[#083324]/85 px-4 py-2 text-sm text-[#F2FAF5] backdrop-blur-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B4F450]/65 hover:bg-[#0D4330] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F450]"
              >
                <span className="flex items-center gap-2.5">
                  <Image
                    src="/icons/social/whatsapp.svg"
                    alt=""
                    width={18}
                    height={18}
                    className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
                  />
                  <span>WhatsApp</span>
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 text-[#B4F450] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <Link
                href="/contact"
                className="group mt-1.5 inline-flex items-center justify-between gap-3 rounded-2xl border border-[#A8F070]/45 bg-[linear-gradient(135deg,rgba(180,244,80,0.12)_0%,rgba(8,51,36,0.9)_100%)] px-4 py-3 shadow-[0_14px_30px_-14px_rgba(180,244,80,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B4F450] hover:shadow-[0_18px_36px_-12px_rgba(180,244,80,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B4F450]"
              >
                <span className="flex items-center gap-2.5">
                  <Zap
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#B4F450]"
                    strokeWidth={2.2}
                  />
                  <span className="min-w-0">
                    <span className="block text-[11px] font-medium text-[#D6E7DC]">
                      Have a project in mind?
                    </span>
                    <span className="block font-display text-sm font-bold text-[#C8FB7B]">
                      Let&apos;s build it together.
                    </span>
                  </span>
                </span>

                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B4F450] text-[#05261A] transition-transform duration-200 group-hover:scale-105"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </Link>
            </div>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-2">
            <h2 className="font-display text-sm font-semibold tracking-wide text-white">
              Connect
            </h2>
            <ul className="mt-4 space-y-2">
              {siteConfig.socials.map((social) => (
                <li key={social.platform}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group link-wipe inline-flex min-h-[36px] items-center gap-2.5 text-sm text-[#E5F2E9] hover:text-[#B4F450]"
                  >
                    {getSocialIcon(social.platform)}
                    <span>{social.label}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={siteConfig.externalPortfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group link-wipe inline-flex min-h-[36px] items-center gap-2.5 text-sm font-medium text-[#E5F2E9] hover:text-[#B4F450]"
                >
                  <Layers
                    aria-hidden="true"
                    className="h-[18px] w-[18px] shrink-0 text-[#B4F450]"
                    strokeWidth={1.85}
                  />
                  <span>{siteConfig.externalPortfolioLabel}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 opacity-75 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Hairline Divider & Bottom Row */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/15 pt-6 text-xs text-[#CBE0D3] sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {siteConfig.brandName}. All rights reserved.</p>
          <p className="inline-flex items-center gap-2">
            <MapPin
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 text-[#B4F450]"
            />
            <span>
              {siteConfig.ownerName} · {siteConfig.location}
            </span>
            <LottiePlayer
              src="/animations/indian-flag.json"
              className="inline-block h-4 w-5 shrink-0"
              fallback={<span aria-hidden="true">IN</span>}
            />
          </p>
        </div>
      </Container>
    </footer>
  );
}
