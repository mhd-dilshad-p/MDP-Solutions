'use client';

import { ArrowUpRight, Layers } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { MdpMonogramLottie } from '@/components/motion/LottiePlayer';
import { IphoneProShell } from '@/components/project/DeviceFrame';

/**
 * MDP Solutions animated brand logo screen rendered inside the MacBook viewport,
 * inspired directly by app/apple-icon.png (#012F22 forest surface + warm ivory monogram animation).
 */
function MdpWebsiteDesktopScreen() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#012F22] text-[#FDF1DE] select-none"
    >
      {/* Subtle studio emerald radial backlight + grid */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 52% 48%, rgba(21,155,85,0.28) 0%, rgba(16,59,43,0.45) 42%, #012F22 82%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(rgba(234,248,239,0.28) 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Top capsule bar (clean wordmark matching main header) */}
      <div className="relative z-10 px-3 pt-2.5 lg:px-5 lg:pt-3.5">
        <div className="flex items-center justify-between gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 backdrop-blur-md lg:px-4 lg:py-1.5">
          <span className="whitespace-nowrap font-display text-[8.5px] font-bold tracking-tight text-[#FDF1DE] lg:text-[10px]">
            MDP Solutions
          </span>

          <div className="flex items-center gap-0.5 rounded-full bg-black/25 px-1 py-0.5 text-[6.5px] font-medium text-[var(--mint)] lg:gap-1 lg:px-1.5 lg:text-[7.5px]">
            <span className="rounded-full bg-[var(--emerald-accessible)] px-1.5 py-0.5 text-white lg:px-2">
              Work
            </span>
            <span className="px-1 lg:px-1.5">Services</span>
            <span className="px-1 lg:px-1.5">About</span>
            <span className="px-1 lg:px-1.5">Contact</span>
          </div>

          <span className="hidden items-center gap-0.5 whitespace-nowrap rounded-full bg-[#FDF1DE] px-2.5 py-1 text-[7.5px] font-semibold text-[#012F22] lg:inline-flex">
            Start a Project
            <ArrowUpRight className="h-2 w-2" />
          </span>
        </div>
      </div>

      {/* Centerpiece Apple-Icon Style MDP Logo Animation */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 text-center">
        <div className="relative flex items-center justify-center rounded-[1.35rem] border border-white/15 bg-[#012F22]/85 px-6 py-4 shadow-[0_18px_40px_-10px_rgba(0,0,0,0.45)] ring-1 ring-[#159B55]/35 lg:px-8 lg:py-5">
          <MdpMonogramLottie
            variant="apple-icon"
            eager
            loop
            className="h-16 w-28 lg:h-24 lg:w-40"
          />
        </div>
        <p className="mt-2.5 font-display text-[11px] font-bold tracking-tight text-[#FDF1DE] lg:text-[15px]">
          MDP Solutions
        </p>
        <p className="mt-0.5 text-[7px] font-medium tracking-wide text-[var(--mint)]/85 lg:text-[8.5px]">
          Flutter Apps · Websites · Admin Systems
        </p>
      </div>

      {/* Bottom studio telemetry dock */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/12 bg-black/25 px-4 py-1.5 text-[6.5px] text-[var(--mint)] lg:px-5 lg:py-2 lg:text-[7.5px]">
        <span className="inline-flex items-center gap-1.5 font-medium">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
          FuelDost · Havlo · Alizo · Vilavo
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[#FDF1DE]">
          <Layers className="h-2.5 w-2.5 text-[var(--emerald)]" />
          Kerala, India
        </span>
      </div>
    </div>
  );
}

/**
 * Pure white phone screen housing a centered dark-green (#012F22) card
 * with ONLY the looping apple-icon MDP monogram animation inside.
 */
function MdpWebsiteMobileScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white p-3 select-none"
    >
      <div
        className={`relative flex aspect-square w-[82%] items-center justify-center overflow-hidden bg-[#012F22] shadow-[0_18px_36px_-10px_rgba(1,47,34,0.38)] ring-1 ring-black/10 ${
          compact ? 'rounded-2xl p-3' : 'rounded-[1.75rem] p-5'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(21,155,85,0.24) 0%, rgba(1,47,34,0) 72%)',
          }}
        />
        <MdpMonogramLottie
          variant="apple-icon"
          eager
          loop
          className={compact ? 'relative z-10 h-14 w-24' : 'relative z-10 h-24 w-36'}
        />
      </div>
    </div>
  );
}

/**
 * Desktop Hero Composition:
 * Realistic angled MacBook Pro displaying the MDP Solutions apple-icon animated logo stage,
 * paired with a companion iPhone displaying the synchronized mobile logo splash.
 */
export function DesktopHeroDevices() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="MDP Solutions animated monogram showcased on a MacBook Pro and iPhone"
      className="relative mx-auto w-full max-w-[660px] py-4 lg:py-6"
    >
      {/* Soft natural studio mint lighting behind hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-6 rounded-[3rem] bg-[radial-gradient(circle_at_55%_45%,rgba(21,155,85,0.16),rgba(234,248,239,0.75)_45%,transparent_72%)]"
      />

      {/* MacBook Pro Hardware Assembly */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 ml-auto w-full lg:w-[90%] transition-transform duration-500 ease-out md:[transform:perspective(1600px)_rotateY(-7deg)_rotateX(3deg)] md:hover:[transform:perspective(1600px)_rotateY(-2deg)_rotateX(1deg)]"
      >
        <div className="relative mx-auto w-[94%] rounded-t-[1.35rem] rounded-b-[0.45rem] bg-gradient-to-b from-[#2A332F] via-[#171E1B] to-[#111714] p-[8px] pb-[10px] shadow-[0_28px_60px_-15px_rgba(16,59,43,0.34)] ring-1 ring-white/15">
          {/* Top Camera Notch */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 top-[8px] z-20 flex h-3 w-16 -translate-x-1/2 items-center justify-center rounded-b-md bg-[#0E1311]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#1C2A23] ring-1 ring-white/10" />
          </div>

          {/* 16:10 Screen Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.8rem] bg-[#012F22] ring-1 ring-black/20">
            <MdpWebsiteDesktopScreen />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.14)_0%,transparent_36%,transparent_100%)]"
            />
          </div>
        </div>

        {/* Metallic Hinge + Unibody Deck Base */}
        <div aria-hidden="true" className="relative mx-auto w-full">
          <div className="mx-auto h-1.5 w-[90%] rounded-b-sm bg-gradient-to-r from-[#232B27] via-[#0F1412] to-[#232B27]" />
          <div className="relative h-3.5 w-full rounded-b-[0.85rem] rounded-t-[2px] border-t border-white/60 bg-gradient-to-b from-[#E5EAE7] via-[#C3CCC7] to-[#98A49E] shadow-[0_18px_36px_-10px_rgba(16,59,43,0.38)]">
            <div className="mx-auto h-1.5 w-20 rounded-b-md bg-gradient-to-b from-[#98A49E] to-[#B7C1BC]" />
          </div>
        </div>
      </motion.div>

      {/* Overlapping Companion iPhone Pro on Desktop (lg+) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 -mt-28 -ml-2 hidden w-[148px] transition-transform duration-500 ease-out lg:block xl:w-[164px] lg:[transform:perspective(1200px)_rotateY(8deg)_rotateX(2deg)] lg:hover:[transform:perspective(1200px)_rotateY(2deg)_rotateX(0deg)]"
      >
        <IphoneProShell
          size="compact"
          screenBgClass="bg-white"
          homeIndicatorTone="dark"
        >
          <MdpWebsiteMobileScreen compact />
        </IphoneProShell>
      </motion.div>
    </div>
  );
}

/**
 * Enhanced Independent Mobile-First Hero Visual:
 * Floating Apple iPhone Pro directly on the page background (no enclosing card/column),
 * showcasing a clean white screen with a dark green card housing the MDP monogram animation.
 */
export function MobileHeroPhone() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="MDP Solutions mobile animated logo showcase on iPhone"
      className="relative mx-auto flex w-full max-w-[300px] items-center justify-center py-2"
    >
      {/* Subtle soft ambient glow behind the floating hardware (no visible card box) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(21,155,85,0.14)_0%,transparent_70%)]"
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[236px]"
      >
        <IphoneProShell
          size="hero"
          screenBgClass="bg-white"
          homeIndicatorTone="dark"
        >
          <MdpWebsiteMobileScreen />
        </IphoneProShell>
      </motion.div>
    </div>
  );
}
