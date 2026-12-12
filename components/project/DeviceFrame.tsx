import Image from 'next/image';
import type { ReactNode } from 'react';
import { MonogramMark } from '@/components/BrandMark';

export interface BlurRegion {
  top: string;
  left: string;
  width: string;
  height: string;
  label?: string;
}

interface LogoShowcaseProps {
  logoSrc?: string | null;
  projectName: string;
  compact?: boolean;
  className?: string;
}

/**
 * Clean brand logo presentation used whenever no UI screenshot exists for a project or feature.
 */
export function LogoShowcase({
  logoSrc,
  projectName,
  compact = false,
  className = '',
}: LogoShowcaseProps) {
  return (
    <div
      className={`flex items-center justify-center rounded-2xl border border-[var(--border-sage)] bg-white shadow-[0_18px_38px_-14px_rgba(16,59,43,0.16)] ${
        compact ? 'h-24 w-24 p-4' : 'h-36 w-36 p-6 sm:h-44 sm:w-44 sm:p-8'
      } ${className}`}
    >
      {logoSrc ? (
        <Image
          src={logoSrc}
          alt={`${projectName} logo`}
          width={160}
          height={160}
          className="h-full w-full object-contain"
        />
      ) : (
        <MonogramMark
          className={
            compact
              ? 'h-9 w-auto text-[var(--deep-green)]'
              : 'h-14 w-auto text-[var(--deep-green)]'
          }
        />
      )}
    </div>
  );
}

interface IphoneProShellProps {
  children: ReactNode;
  size?: 'compact' | 'default' | 'hero';
  screenBgClass?: string;
  homeIndicatorTone?: 'dark' | 'light';
  className?: string;
}

/**
 * Authentic Apple iPhone Pro Titanium hardware silhouette shared across Hero & Detail mockups:
 * brushed Titanium outer rail, Action + Volume + Power buttons, uniform obsidian glass bezel,
 * Dynamic Island with optical front-lens glint, and subtle bottom home indicator.
 */
export function IphoneProShell({
  children,
  size = 'default',
  screenBgClass = 'bg-white',
  homeIndicatorTone = 'dark',
  className = '',
}: IphoneProShellProps) {
  const outerRadius =
    size === 'compact'
      ? 'rounded-[1.28rem] sm:rounded-[1.45rem] lg:rounded-[1.6rem]'
      : size === 'hero'
        ? 'rounded-[2.4rem]'
        : 'rounded-[2.25rem]';

  const bezelPadding =
    size === 'compact'
      ? 'rounded-[1.2rem] p-[3.5px] sm:rounded-[1.36rem] sm:p-[4px] lg:rounded-[1.5rem]'
      : size === 'hero'
        ? 'rounded-[2.28rem] p-[6px]'
        : 'rounded-[2.14rem] p-[5px] sm:p-[6px]';

  const screenRadius =
    size === 'compact'
      ? 'rounded-[1rem] sm:rounded-[1.14rem] lg:rounded-[1.26rem]'
      : size === 'hero'
        ? 'rounded-[1.92rem]'
        : 'rounded-[1.8rem]';

  const islandSize =
    size === 'compact'
      ? 'top-[5px] h-[8px] w-[32px] px-[3px] sm:top-[6px] sm:h-[9px] sm:w-[38px] sm:px-[4px]'
      : size === 'hero'
        ? 'top-[9px] h-[14px] w-[60px] px-[5px]'
        : 'top-[8px] h-[12px] w-[52px] px-[4.5px]';

  const lensSize =
    size === 'compact'
      ? 'h-[5px] w-[5px]'
      : size === 'hero'
        ? 'h-[7px] w-[7px]'
        : 'h-[6px] w-[6px]';

  return (
    <div className={`relative mx-auto w-full ${className}`}>
      {/* Titanium Left Side Hardware Keys (Action + Volume Up + Volume Down) */}
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[14%] h-[4.5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#6C7771] via-[#3A453F] to-[#232B27]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[22%] h-[7.5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#6C7771] via-[#3A453F] to-[#232B27]"
      />
      <span
        aria-hidden="true"
        className="absolute -left-[2.5px] top-[31.5%] h-[7.5%] w-[2.5px] rounded-l-sm bg-gradient-to-b from-[#6C7771] via-[#3A453F] to-[#232B27]"
      />
      {/* Titanium Right Side Power Button */}
      <span
        aria-hidden="true"
        className="absolute -right-[2.5px] top-[26%] h-[11.5%] w-[2.5px] rounded-r-sm bg-gradient-to-b from-[#6C7771] via-[#3A453F] to-[#232B27]"
      />

      {/* Brushed Titanium Chassis Rail */}
      <div
        className={`relative bg-gradient-to-br from-[#64706A] via-[#2C3530] to-[#171E1A] p-[2px] shadow-[0_32px_64px_-16px_rgba(16,59,43,0.48),0_10px_22px_-8px_rgba(0,0,0,0.28)] ring-1 ring-white/25 ${outerRadius}`}
      >
        {/* Obsidian Glass Front Bezel */}
        <div
          className={`relative bg-[#090C0B] ring-1 ring-inset ring-white/10 ${bezelPadding}`}
        >
          {/* Viewport Screen (exact 9:19.5 Apple Pro Display ratio) */}
          <div
            className={`relative aspect-[9/19.5] w-full overflow-hidden ${screenBgClass} ${screenRadius}`}
          >
            {children}

            {/* Authentic Apple Dynamic Island with sapphire front camera lens */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute left-1/2 z-20 flex -translate-x-1/2 items-center justify-end rounded-full bg-[#050706] shadow-[0_1px_2px_rgba(0,0,0,0.4)] ring-1 ring-white/10 ${islandSize}`}
            >
              <span
                className={`rounded-full bg-[radial-gradient(circle_at_35%_35%,#2B6080_0%,#0B1923_55%,#040708_100%)] ring-1 ring-[#437896]/45 ${lensSize}`}
              />
            </div>

            {/* Subtle bottom iOS Home Indicator */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-[5px] left-1/2 z-20 h-[3px] w-[33%] -translate-x-1/2 rounded-full ${
                homeIndicatorTone === 'light' ? 'bg-white/35' : 'bg-black/20'
              }`}
            />

            {/* Anti-reflective curved OLED glass specular highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(124deg,rgba(255,255,255,0.13)_0%,rgba(255,255,255,0.03)_26%,transparent_42%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

interface DeviceFrameProps {
  frame?: 'phone' | 'laptop' | 'tablet' | 'browser';
  src?: string | null;
  logoSrc?: string | null;
  alt: string;
  projectName: string;
  surfaceLabel?: string;
  highlights?: string[];
  accentColor?: string;
  accentSecondary?: string;
  masked?: boolean;
  blurRegions?: BlurRegion[];
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function DeviceFrame({
  frame = 'phone',
  src,
  logoSrc,
  alt,
  projectName,
  masked = false,
  blurRegions,
  priority = false,
  sizes = '(max-width: 767px) 84vw, (max-width: 1200px) 40vw, 360px',
  className = '',
}: DeviceFrameProps) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center py-4 ${className}`}>
        <LogoShowcase logoSrc={logoSrc} projectName={projectName} />
      </div>
    );
  }

  if (frame === 'laptop') {
    return (
      <div className={`relative mx-auto w-full ${className}`}>
        <div className="relative mx-auto w-[93%] rounded-t-[1rem] rounded-b-[0.35rem] bg-gradient-to-b from-[#2A332F] to-[#121815] p-[6px] pb-[8px] shadow-[0_22px_44px_-12px_rgba(16,59,43,0.34)] ring-1 ring-white/15">
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[6px] z-20 flex h-2 w-12 -translate-x-1/2 items-center justify-center rounded-b bg-[#0A0E0C]"
          >
            <span className="h-1 w-1 rounded-full bg-[#1C2A23]" />
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.55rem] bg-white">
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              loading={priority ? 'eager' : 'lazy'}
              sizes={sizes}
              className="object-contain object-center"
            />
            {blurRegions ? <MaskedOverlay regions={blurRegions} /> : null}
            {masked && !blurRegions ? (
              <span className="sr-only">Client details masked for privacy.</span>
            ) : null}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.12)_0%,transparent_38%)]"
            />
          </div>
        </div>
        <div aria-hidden="true" className="mx-auto w-full">
          <div className="mx-auto h-1 w-[88%] bg-[#121815]" />
          <div className="h-2.5 w-full rounded-b-lg border-t border-white/60 bg-gradient-to-b from-[#E1E7E3] via-[#BCC6C0] to-[#94A19A] shadow-[0_12px_24px_-8px_rgba(16,59,43,0.35)]">
            <div className="mx-auto h-1 w-14 rounded-b bg-[#94A19A]" />
          </div>
        </div>
      </div>
    );
  }

  if (frame === 'tablet') {
    return (
      <div
        className={`relative mx-auto w-full rounded-[1.35rem] border-[5px] border-[#252E2A] bg-[#111714] p-[5px] shadow-[0_22px_44px_-12px_rgba(16,59,43,0.34)] ring-1 ring-white/20 ${className}`}
      >
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1.5 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#24362E]"
        />
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[0.95rem] bg-white">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            sizes={sizes}
            className="object-contain object-center"
          />
          {blurRegions ? <MaskedOverlay regions={blurRegions} /> : null}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.12)_0%,transparent_38%)]"
          />
        </div>
      </div>
    );
  }

  if (frame === 'browser') {
    return (
      <div
        className={`relative overflow-hidden rounded-2xl border border-[var(--border-sage)] bg-[var(--deep-green)] shadow-[0_22px_44px_-12px_rgba(16,59,43,0.3)] ${className}`}
      >
        <div className="flex items-center justify-between border-b border-white/10 bg-[#0B2B1F] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <div className="mx-3 flex-1 truncate rounded-full bg-white/10 px-3 py-0.5 text-center text-[11px] font-medium text-[var(--mint)]">
            {projectName}
          </div>
          <span className="w-8" aria-hidden="true" />
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            loading={priority ? 'eager' : 'lazy'}
            sizes={sizes}
            className="object-contain object-top"
          />
          {blurRegions ? <MaskedOverlay regions={blurRegions} /> : null}
        </div>
      </div>
    );
  }

  // Flagship Apple iPhone Pro titanium mockup for all app detail screens
  return (
    <IphoneProShell
      size="default"
      screenBgClass="bg-white"
      homeIndicatorTone="dark"
      className={`max-w-[260px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        sizes={sizes}
        className="object-contain object-top"
      />
      {blurRegions ? <MaskedOverlay regions={blurRegions} /> : null}
    </IphoneProShell>
  );
}

function MaskedOverlay({ regions }: { regions: BlurRegion[] }) {
  return (
    <>
      {regions.map((region, idx) => (
        <div
          key={idx}
          aria-label={region.label || 'Sensitive details masked'}
          style={{
            top: region.top,
            left: region.left,
            width: region.width,
            height: region.height,
          }}
          className="pointer-events-none absolute rounded-md bg-[rgba(16,59,43,0.48)] backdrop-blur-md"
        />
      ))}
    </>
  );
}
