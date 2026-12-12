'use client';

import Image from 'next/image';
import { motion } from 'motion/react';

export interface HeroTechItem {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly iconSrc: string;
  readonly zone: 'upper' | 'left' | 'right';
}

interface TechEcosystemTileProps {
  item: HeroTechItem;
  index: number;
  prefersReduced: boolean | null;
  className?: string;
}

/**
 * Physical warm-ivory technology card displaying an official large brand logo,
 * readable name, and subtle category accent with restrained hover glow.
 */
export function TechEcosystemTile({
  item,
  index,
  prefersReduced,
  className = '',
}: TechEcosystemTileProps) {
  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 14, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.48,
        delay: prefersReduced ? 0 : 0.05 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex flex-col items-center justify-between rounded-[20px] border border-[#D8E2D6] bg-gradient-to-b from-white/95 to-[#FBF8F1]/95 px-3 py-3 text-center shadow-[0_14px_30px_-14px_rgba(15,81,50,0.16),0_2px_6px_-2px_rgba(23,35,29,0.05)] ring-1 ring-inset ring-white/85 backdrop-blur-[6px] transition-all duration-200 hover:-translate-y-1 hover:border-[#159B55]/55 hover:shadow-[0_22px_38px_-14px_rgba(21,155,85,0.28),0_0_0_1px_rgba(21,155,85,0.14)] ${className}`}
    >
      <span className="text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#0F5132]/75">
        {item.category}
      </span>

      <div
        aria-hidden="true"
        className="my-1.5 flex h-12 w-12 items-center justify-center transition-transform duration-200 group-hover:scale-105 xl:h-[52px] xl:w-[52px]"
      >
        <Image
          src={item.iconSrc}
          alt=""
          width={56}
          height={56}
          className="h-full w-full object-contain drop-shadow-[0_4px_10px_rgba(15,81,50,0.08)]"
        />
      </div>

      <span className="font-display text-[13px] font-semibold leading-tight tracking-tight text-[#17231D]">
        {item.name}
      </span>
    </motion.div>
  );
}
