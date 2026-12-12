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
 * Clean borderless technology mark displaying a large official brand logo
 * and readable technology name directly on the studio canvas with subtle hover lift.
 */
export function TechEcosystemTile({
  item,
  index,
  prefersReduced,
  className = '',
  compact = false,
  ariaHidden,
}: TechEcosystemTileProps & { compact?: boolean; ariaHidden?: boolean }) {
  return (
    <motion.div
      aria-hidden={ariaHidden}
      initial={prefersReduced ? false : { opacity: 0, y: 12, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.45,
        delay: prefersReduced ? 0 : 0.045 * Math.min(index, 8),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group relative flex shrink-0 flex-col items-center justify-center gap-1.5 px-2 py-1.5 text-center transition-transform duration-200 hover:-translate-y-1 ${className}`}
    >
      <div
        aria-hidden="true"
        className={`flex items-center justify-center transition-transform duration-200 group-hover:scale-110 ${
          compact ? 'h-11 w-11' : 'h-12 w-12 xl:h-[52px] xl:w-[52px]'
        }`}
      >
        <Image
          src={item.iconSrc}
          alt=""
          width={56}
          height={56}
          className="h-full w-full object-contain drop-shadow-[0_8px_16px_rgba(15,81,50,0.12)] group-hover:drop-shadow-[0_12px_22px_rgba(21,155,85,0.28)]"
        />
      </div>

      <span className="font-display text-[12.5px] font-semibold leading-tight tracking-tight text-[#17231D] sm:text-[13px]">
        {item.name}
      </span>
    </motion.div>
  );
}
