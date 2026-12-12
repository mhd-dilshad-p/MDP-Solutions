'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { MdpMonogramLottie } from '@/components/motion/LottiePlayer';
import { IphoneProShell } from '@/components/project/DeviceFrame';

type AppSplashLogo = {
  src: string;
  name: string;
  /** Offset from card center on MacBook Pro white viewport */
  desktopX: number;
  desktopY: number;
  /** Offset from card center on full Mobile Hero iPhone viewport */
  mobileX: number;
  mobileY: number;
  /** Offset from card center on compact companion iPhone on Desktop */
  compactX: number;
  compactY: number;
  delay: number;
};

const APP_SPLASH_LOGOS: readonly AppSplashLogo[] = [
  {
    src: '/projects/fueldost/logo.png',
    name: 'FuelDost',
    desktopX: -148,
    desktopY: -86,
    mobileX: -66,
    mobileY: -138,
    compactX: -45,
    compactY: -96,
    delay: 0,
  },
  {
    src: '/projects/havlo/logo.png',
    name: 'Havlo',
    desktopX: -4,
    desktopY: -112,
    mobileX: 0,
    mobileY: -166,
    compactX: 0,
    compactY: -116,
    delay: 0.05,
  },
  {
    src: '/projects/alizo/logo.png',
    name: 'Alizo',
    desktopX: 146,
    desktopY: -86,
    mobileX: 66,
    mobileY: -138,
    compactX: 45,
    compactY: -96,
    delay: 0.1,
  },
  {
    src: '/projects/aquakair/logo.png',
    name: 'Aqua Kair',
    desktopX: -174,
    desktopY: 10,
    mobileX: 0,
    mobileY: -102,
    compactX: 0,
    compactY: -72,
    delay: 0.15,
  },
  {
    src: '/projects/clenza/logo.png',
    name: 'Clenza',
    desktopX: 0,
    desktopY: 120,
    mobileX: 0,
    mobileY: 104,
    compactX: 0,
    compactY: 74,
    delay: 0.2,
  },
  {
    src: '/projects/adamtravels/logo-adam.png',
    name: 'Adam Travels',
    desktopX: -136,
    desktopY: 104,
    mobileX: -66,
    mobileY: 138,
    compactX: -45,
    compactY: 96,
    delay: 0.25,
  },
  {
    src: '/projects/vilavo/logo.png',
    name: 'Vilavo',
    desktopX: 174,
    desktopY: 10,
    mobileX: 66,
    mobileY: 138,
    compactX: 45,
    compactY: 96,
    delay: 0.3,
  },
  {
    src: '/projects/nadodi/logo.png',
    name: 'Nadodi Travels',
    desktopX: 136,
    desktopY: 104,
    mobileX: 0,
    mobileY: 168,
    compactX: 0,
    compactY: 116,
    delay: 0.35,
  },
];

function SplashAppOrbitLayer({
  mode,
  prefersReduced,
}: {
  mode: 'desktop' | 'mobile' | 'compact';
  prefersReduced: boolean | null;
}) {
  const pillClass =
    mode === 'desktop'
      ? 'h-9 w-9 lg:h-11 lg:w-11 rounded-xl p-1.5 shadow-[0_10px_22px_-8px_rgba(16,59,43,0.28)]'
      : mode === 'mobile'
        ? 'h-8 w-8 rounded-xl p-1 shadow-[0_8px_18px_-6px_rgba(16,59,43,0.28)]'
        : 'h-6 w-6 rounded-lg p-1 shadow-[0_6px_12px_-5px_rgba(16,59,43,0.28)]';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center"
    >
      {APP_SPLASH_LOGOS.map((app) => {
        const tx =
          mode === 'desktop'
            ? app.desktopX
            : mode === 'mobile'
              ? app.mobileX
              : app.compactX;
        const ty =
          mode === 'desktop'
            ? app.desktopY
            : mode === 'mobile'
              ? app.mobileY
              : app.compactY;

        if (prefersReduced) {
          return (
            <div
              key={app.name}
              style={{ transform: `translate3d(${tx}px, ${ty}px, 0)` }}
              className={`absolute flex items-center justify-center border border-[var(--border-sage)] bg-white ${pillClass}`}
            >
              <Image
                src={app.src}
                alt=""
                width={36}
                height={36}
                className="h-full w-full object-contain"
              />
            </div>
          );
        }

        return (
          <motion.div
            key={app.name}
            initial={{ x: 0, y: 0, scale: 0.12, opacity: 0 }}
            animate={{
              x: [0, tx, tx, 0, 0],
              y: [0, ty, ty - 4, 0, 0],
              scale: [0.12, 1.04, 1, 0.18, 0.12],
              opacity: [0, 1, 1, 0.9, 0],
            }}
            transition={{
              duration: 6.4,
              repeat: Infinity,
              repeatDelay: 0.4,
              delay: app.delay,
              times: [0, 0.15, 0.66, 0.81, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            className={`absolute flex items-center justify-center border border-[var(--border-sage)] bg-white ${pillClass}`}
          >
            <Image
              src={app.src}
              alt=""
              width={36}
              height={36}
              className="h-full w-full object-contain"
            />
          </motion.div>
        );
      })}
    </div>
  );
}

/**
 * Pure white MacBook screen displaying a centered dark-green (#012F22) card
 * with the looping MDP monogram animation and Vi-splash-style app logos jumping out & back behind the card.
 */
function MdpWebsiteDesktopScreen({ prefersReduced }: { prefersReduced: boolean | null }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white p-3 text-[var(--charcoal)] select-none sm:p-6"
    >
      <div className="pointer-events-none absolute inset-0 z-0 scale-[0.5] sm:scale-[0.66] lg:scale-[0.58] xl:scale-[0.74]">
        <SplashAppOrbitLayer mode="desktop" prefersReduced={prefersReduced} />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="relative flex h-[62px] w-[84px] items-center justify-center overflow-hidden rounded-[1rem] bg-[#012F22] p-2 shadow-[0_22px_44px_-12px_rgba(1,47,34,0.34)] ring-1 ring-black/10 sm:h-[84px] sm:w-[114px] sm:rounded-[1.25rem] sm:p-3 lg:h-[86px] lg:w-[118px] lg:rounded-[1.25rem] lg:p-3 xl:h-[112px] xl:w-[150px] xl:rounded-[1.55rem] xl:p-4">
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
            className="relative z-10 h-9 w-14 sm:h-12 sm:w-20 lg:h-12 lg:w-20 xl:h-16 xl:w-28"
          />
        </div>

        <p className="mt-1.5 rounded-full bg-white px-2 py-0.5 font-display text-[9px] font-bold tracking-tight text-[var(--charcoal)] sm:mt-2 sm:px-2.5 sm:text-[11px] lg:text-[11.5px] xl:mt-2.5 xl:text-[14px]">
          MDP Solutions
        </p>
      </div>
    </div>
  );
}

/**
 * Pure white phone screen housing a wider centered dark-green (#012F22) card
 * with the looping MDP monogram animation and 4-top / 4-bottom orbiting app logos receding behind the card.
 */
function MdpWebsiteMobileScreen({
  compact = false,
  prefersReduced,
}: {
  compact?: boolean;
  prefersReduced: boolean | null;
}) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-white p-3 text-center text-[var(--charcoal)] select-none"
    >
      <div
        className={`pointer-events-none absolute inset-0 z-0 ${
          compact ? 'scale-[0.68] sm:scale-[0.86] lg:scale-100' : ''
        }`}
      >
        <SplashAppOrbitLayer
          mode={compact ? 'compact' : 'mobile'}
          prefersReduced={prefersReduced}
        />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center">
        <div
          className={`relative flex aspect-square items-center justify-center overflow-hidden bg-[#012F22] shadow-[0_18px_36px_-10px_rgba(1,47,34,0.36)] ring-1 ring-black/10 ${
            compact ? 'w-[60%] rounded-xl p-2 sm:w-[64%] sm:rounded-2xl sm:p-2.5' : 'w-[62%] rounded-[1.5rem] p-3.5'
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
            className={compact ? 'relative z-10 h-7 w-12 sm:h-10 sm:w-16' : 'relative z-10 h-16 w-24'}
          />
        </div>

        <p
          className={`rounded-full bg-white px-2 py-0.5 font-display font-bold tracking-tight text-[var(--charcoal)] ${
            compact ? 'mt-1 text-[7.5px] sm:mt-1.5 sm:text-[9px]' : 'mt-2 text-[11.5px]'
          }`}
        >
          MDP Solutions
        </p>
      </div>
    </div>
  );
}

/**
 * Desktop Hero Composition:
 * Realistic angled MacBook Pro displaying a clean white screen with the dark-green
 * MDP animated card + Vi-splash-style orbiting app logos, paired with a companion iPhone.
 */
export function DesktopHeroDevices() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="MDP Solutions animated monogram and app icons showcased on a MacBook Pro and iPhone"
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
        className="relative z-10 mx-auto w-full lg:ml-auto lg:mr-0 lg:w-[90%] transition-transform duration-500 ease-out md:[transform:perspective(1600px)_rotateY(-7deg)_rotateX(3deg)] md:hover:[transform:perspective(1600px)_rotateY(-2deg)_rotateX(1deg)]"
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
            <MdpWebsiteDesktopScreen prefersReduced={prefersReduced} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-30 bg-[linear-gradient(118deg,rgba(255,255,255,0.22)_0%,transparent_36%,transparent_100%)]"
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

      {/* Overlapping Companion iPhone Pro scaled proportionally on all viewports */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-20 -mt-20 -ml-1 w-[104px] transition-transform duration-500 ease-out sm:-mt-24 sm:-ml-2 sm:w-[128px] lg:-mt-20 lg:-ml-2 lg:w-[114px] xl:-mt-24 xl:w-[144px] lg:[transform:perspective(1200px)_rotateY(8deg)_rotateX(2deg)] lg:hover:[transform:perspective(1200px)_rotateY(2deg)_rotateX(0deg)]"
      >
        <IphoneProShell
          size="compact"
          screenBgClass="bg-white"
          homeIndicatorTone="dark"
        >
          <MdpWebsiteMobileScreen compact prefersReduced={prefersReduced} />
        </IphoneProShell>
      </motion.div>
    </div>
  );
}

/**
 * Independent Mobile-First Hero Visual:
 * Compact Apple iPhone Pro showcased above the mobile headline,
 * featuring the dark-green MDP card and synchronized orbiting product logos.
 */
export function MobileHeroPhone() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      role="img"
      aria-label="MDP Solutions mobile animated logo and apps showcase on iPhone"
      className="relative mx-auto flex w-full max-w-[260px] items-center justify-center py-1"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(21,155,85,0.14)_0%,transparent_70%)]"
      />

      <motion.div
        initial={prefersReduced ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-[218px] sm:w-[236px]"
      >
        <IphoneProShell
          size="hero"
          screenBgClass="bg-white"
          homeIndicatorTone="dark"
        >
          <MdpWebsiteMobileScreen prefersReduced={prefersReduced} />
        </IphoneProShell>
      </motion.div>
    </div>
  );
}
