'use client';

import Image from 'next/image';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { runtimeGroups } from '@/content/about';

/**
 * Unique stroke-lined architectural showcase for Core Runtime & Targets.
 * Zero nested white boxes or card-inside-card clutter: luminous icons sit
 * directly on the deep forest-green canvas linked by animated lime rails.
 */
export function RuntimeStrokeGrid() {
  const prefersReduced = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(runtimeGroups[0]!.id);

  return (
    <div className="relative">
      {/* Subtle animated horizontal signal line across the top of the layers */}
      <div
        aria-hidden="true"
        className="relative mb-6 hidden h-px w-full bg-white/15 lg:block"
      >
        <motion.div
          className="h-full w-40 bg-gradient-to-r from-transparent via-[#C5F36A] to-transparent"
          animate={prefersReduced ? undefined : { x: ['0%', '620%'] }}
          transition={{
            repeat: Number.POSITIVE_INFINITY,
            duration: 5.5,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* 4 open stroke-lined columns separated by clean architectural hairlines */}
      <div className="grid gap-y-10 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4 lg:gap-x-0">
        {runtimeGroups.map((group, idx) => {
          const isActive = activeId === group.id;
          return (
            <motion.div
              key={group.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              onMouseEnter={() => setActiveId(group.id)}
              onFocus={() => setActiveId(group.id)}
              className={`group relative flex flex-col border-t border-white/18 pt-6 transition-colors duration-300 lg:border-l lg:border-t-0 lg:px-7 lg:pt-2 ${
                idx === 0 ? 'lg:border-l-0 lg:pl-0' : ''
              } ${idx === runtimeGroups.length - 1 ? 'lg:pr-0' : ''}`}
            >
              {/* Active glowing hairline indicator */}
              <span
                aria-hidden="true"
                className={`absolute left-0 top-0 h-[2px] w-full origin-left bg-[#C5F36A] transition-transform duration-300 lg:-left-px lg:h-full lg:w-[2px] lg:origin-top ${
                  isActive ? 'scale-100 opacity-100' : 'scale-0 opacity-0'
                }`}
              />

              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[#C5F36A]">
                  {group.code}
                </span>
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'bg-[#C5F36A] shadow-[0_0_12px_rgba(197,243,106,0.9)]'
                      : 'bg-white/25'
                  }`}
                />
              </div>

              <h3 className="mt-3 font-display text-xl font-bold text-[#F5F3EC]">
                {group.category}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#BED2C4]">
                {group.subtitle}
              </p>

              {/* Stroke-lined open tool rows — zero inner filled cards! */}
              <ul className="mt-6 divide-y divide-white/12">
                {group.tools.map((tool) => (
                  <li
                    key={tool.name}
                    className="flex items-start gap-3.5 py-4 first:pt-0 last:pb-0"
                  >
                    <Image
                      src={tool.logo}
                      alt={tool.name}
                      width={tool.wide ? 72 : 30}
                      height={30}
                      className={`mt-0.5 shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 ${
                        tool.wide ? 'h-5 w-auto max-w-[68px]' : 'h-7 w-7'
                      } ${tool.invertOnDark ? 'brightness-0 invert' : ''}`}
                    />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-bold text-[#F5F3EC]">
                        {tool.name}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#BBD0C2]">
                        {tool.role}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
