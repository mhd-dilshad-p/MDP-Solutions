'use client';

import Image from 'next/image';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import {
  workflowStages,
  workflowTools,
  type WorkflowStage,
} from '@/content/about';

type FilterStage = 'All' | WorkflowStage;

const ALL_STAGES: readonly FilterStage[] = ['All', ...workflowStages];

/**
 * Redesigned Daily Design & Dev Workflow using MDP's forest-green, warm-ivory,
 * and lime studio aesthetic with animated stage filtering and crisp layout.
 */
export function WorkflowInteractiveFlow() {
  const prefersReduced = useReducedMotion();
  const [selected, setSelected] = useState<FilterStage>('All');

  const visibleTools =
    selected === 'All'
      ? workflowTools
      : workflowTools.filter((tool) => tool.stage === selected);

  return (
    <div className="space-y-8">
      {/* Header + Lottie integrated cleanly */}
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0F5132]">
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-[#4F8A18]" />
            Daily Design &amp; Dev Workflow
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.85rem,3vw,2.65rem)] font-bold leading-[1.1] tracking-[-0.025em] text-[#17231F]">
            The everyday tools that keep quality high.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#46594E] sm:text-base">
            Filter by phase—Plan &amp; Design, Develop, Test, or Deliver—to see
            the exact toolkit behind every build.
          </p>
        </div>

        <div aria-hidden="true" className="hidden h-24 w-28 shrink-0 lg:block">
          <LottiePlayer
            src="/animations/developer-skill.json"
            loop
            className="h-full w-full"
          />
        </div>
      </div>

      {/* Animated stage pill bar with Framer Motion layoutId (single-row swipe on mobile) */}
      <div
        role="tablist"
        aria-label="Filter workflow tools by stage"
        className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-[#D4E2D1] bg-white p-1.5 shadow-[0_10px_28px_-20px_rgba(15,81,50,0.2)] sm:w-fit"
      >
        {ALL_STAGES.map((stage) => {
          const isActive = selected === stage;
          return (
            <button
              key={stage}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelected(stage)}
              className={`relative shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] sm:text-[13px] ${
                isActive
                  ? 'text-[#F5F3EC]'
                  : 'text-[#2D4738] hover:text-[#0F5132]'
              }`}
            >
              {isActive ? (
                <motion.span
                  layoutId="workflowStagePill"
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 420, damping: 34 }
                  }
                  className="absolute inset-0 rounded-full bg-[#0F5132]"
                />
              ) : null}
              <span className="relative z-10">{stage}</span>
            </button>
          );
        })}
      </div>

      {/* Cohesive editorial tool grid with smooth AnimatePresence transitions */}
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {visibleTools.map((tool) => (
            <motion.article
              key={tool.id}
              layout
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.28 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#D4E2D1] bg-[#FCFBF7] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#0F5132]/45 hover:bg-white hover:shadow-[0_18px_38px_-24px_rgba(15,81,50,0.22)]"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <Image
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    width={40}
                    height={40}
                    className="h-10 w-10 object-contain transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="font-mono text-xs font-semibold text-[#455F4E]">
                    {tool.step}
                  </span>
                </div>

                <div className="mt-5">
                  <span className="inline-flex rounded-full bg-[#E9F4E5] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F5132]">
                    {tool.stage}
                  </span>
                  <h3 className="mt-2.5 font-display text-lg font-bold text-[#17231F]">
                    {tool.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#2F6846]">
                    {tool.role}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#46594E]">
                    {tool.description}
                  </p>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 h-[2px] w-full overflow-hidden rounded-full bg-[#E5ECE2]"
              >
                <div className="h-full w-1/3 rounded-full bg-[#159B55] transition-all duration-500 group-hover:w-full group-hover:bg-[#0F5132]" />
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
