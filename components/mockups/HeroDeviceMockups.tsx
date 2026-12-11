'use client';

import { motion, useReducedMotion } from 'motion/react';
import { MdpMonogramLottie } from '@/components/motion/LottiePlayer';
import { IphoneProShell } from '@/components/project/DeviceFrame';

/**
 * Pure white MacBook screen displaying a centered dark-green (#012F22) card
 * with the looping MDP monogram animation and bold MDP Solutions brand name.
 */
function MdpWebsiteDesktopScreen() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white p-6 text-[var(--charcoal)] select-none"
    >
      <div className="relative flex h-[108px] w-[148px] items-center justify-center overflow-hidden rounded-[1.5rem] bg-[#012F22] p-4 shadow-[0_22px_44px_-12px_rgba(1,47,34,0.34)] ring-1 ring-black/10 lg:h-[136px] lg:w-[184px] lg:rounded-[1.75rem] lg:p-5">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 44%, rgba(21,155,85,0.24) 0%, rgba(1,47,34,0) 72%)',
          }}
        />
        <MdpMonogramLottie
          variant="apple-icon"
          eager
          loop
          className="relative z-10 h-16 w-28 lg:h-24 lg:w-36"
        />
      </div>

      <p className="mt-3.5 font-display text-[13px] font-bold tracking-tight text-[var(--charcoal)] lg:mt-4 lg:text-[17px]">
        MDP Solutions
      </p>
    </div>
  );
}

/**
 * Pure white phone screen housing a centered dark-green (#012F22) card
 * with the looping MDP monogram animation and MDP Solutions brand name.
 */
function MdpWebsiteMobileScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white p-3 text-center text-[var(--charcoal)] select-none"
    >
      <div
        className={`relative flex aspect-square w-[76%] items-center justify-center overflow-hidden bg-[#012F22] shadow-[0_18px_36px_-10px_rgba(1,47,34,0.36)] ring-1 ring-black/10 ${
          compact ? 'rounded-2xl p-3' : 'rounded-[1.65rem] p-5'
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
          className={compact ? 'relative z-10 h-12 w-20' : 'relative z-10 h-20 w-32'}
        />
      </div>

      <p
        className={`font-display font-bold tracking-tight text-[var(--charcoal)] ${
          compact ? 'mt-2 text-[9.5px]' : 'mt-3 text-[13px]'
        }`}
      >
        MDP Solutions
      </p>
    </div>
  );
}

/**
 * Desktop Hero Composition:
 * Realistic angled MacBook Pro displaying a clean white screen with the dark-green
 * MDP animated card + MDP Solutions name, paired with a synchronized companion iPhone.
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

          {/* 16:10 Crisp White Screen Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[0.8rem] bg-white ring-1 ring-black/15">
            <MdpWebsiteDesktopScreen />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.22)_0%,transparent_36%,transparent_100%)]"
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
 * Independent Mobile-First Hero Visual:
 * Floating Apple iPhone Pro directly on the page background (no enclosing card/column),
 * showcasing a clean white screen with the dark green MDP animation card and MDP Solutions name.
 */
export function MobileHeroPhone() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="MDP Solutions mobile animated logo showcase on iPhone"
      className="relative mx-auto flex w-full max-w-[300px] items-center justify-center py-2"
    >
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
