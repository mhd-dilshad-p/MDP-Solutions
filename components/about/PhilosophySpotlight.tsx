'use client';

import { motion, useReducedMotion } from 'motion/react';
import { Code2, Compass, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import {
  philosophyPrinciples,
  type PhilosophyPrinciple,
} from '@/content/about';

function getPhilosophyIcon(name: PhilosophyPrinciple['iconName']) {
  switch (name) {
    case 'compass':
      return Compass;
    case 'code':
      return Code2;
    case 'users':
      return Users;
    case 'trending':
      return TrendingUp;
  }
}

/**
 * Unique interactive spotlight accordion (desktop) + horizontal scroll-snap flow
 * (mobile) for "Beyond writing code." — distinct from every other About section.
 */
export function PhilosophySpotlight() {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div>
      {/* Desktop interactive expanding horizontal flow */}
      <div className="hidden gap-3.5 lg:flex lg:min-h-[340px]">
        {philosophyPrinciples.map((principle, idx) => {
          const Icon = getPhilosophyIcon(principle.iconName);
          const isActive = idx === activeIndex;
          return (
            <motion.button
              key={principle.number}
              type="button"
              onClick={() => setActiveIndex(idx)}
              onMouseEnter={() => setActiveIndex(idx)}
              layout
              transition={
                prefersReduced
                  ? { duration: 0 }
                  : { type: 'spring', stiffness: 280, damping: 30 }
              }
              aria-expanded={isActive}
              className={`group relative flex flex-col justify-between overflow-hidden rounded-[28px] border p-7 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#159B55] ${
                isActive
                  ? 'flex-[2.4] border-[#0F5132] bg-[#0F5132] text-[#F5F3EC] shadow-[0_24px_50px_-28px_rgba(15,81,50,0.5)]'
                  : 'flex-1 border-[#D3E1D1] bg-white text-[#17231F] hover:border-[#159B55]/50'
              }`}
            >
              {/* Subtle lime glow on active panel */}
              {isActive ? (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(197,243,106,0.28)_0%,transparent_70%)]"
                />
              ) : null}

              <div className="relative z-10 flex w-full items-center justify-between">
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl transition-colors ${
                    isActive
                      ? 'bg-[#C5F36A] text-[#0B2C1E]'
                      : 'bg-[#EEF5EB] text-[#0F5132] group-hover:bg-[#E1F0DC]'
                  }`}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span
                  className={`font-display text-3xl font-bold tracking-tight ${
                    isActive ? 'text-[#C5F36A]' : 'text-[#455F4E]'
                  }`}
                >
                  {principle.number}
                </span>
              </div>

              <div className="relative z-10 mt-10">
                <h3
                  className={`font-display text-2xl font-bold leading-snug ${
                    isActive ? 'text-[#F5F3EC]' : 'text-[#17231F]'
                  }`}
                >
                  {principle.title}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isActive ? 'text-[#D6E6DA]' : 'text-[#46594E]'
                  }`}
                >
                  {isActive ? principle.description : principle.summary}
                </p>
                {isActive ? (
                  <div
                    aria-hidden="true"
                    className="mt-6 h-1 w-20 rounded-full bg-[#C5F36A]"
                  />
                ) : null}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Mobile & Tablet swipeable flow */}
      <div className="lg:hidden">
        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3">
          {philosophyPrinciples.map((principle) => {
            const Icon = getPhilosophyIcon(principle.iconName);
            return (
              <article
                key={principle.number}
                className="flex w-[84vw] max-w-[330px] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-[#0F5132]/20 bg-[#0F5132] p-6 text-[#F5F3EC] sm:w-[48%] sm:max-w-none"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5F36A] text-[#0B2C1E]">
                    <Icon className="h-5 w-5" strokeWidth={2} />
                  </span>
                  <span className="font-display text-2xl font-bold text-[#C5F36A]">
                    {principle.number}
                  </span>
                </div>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-bold text-[#F5F3EC]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#D6E6DA]">
                    {principle.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-1 text-right text-xs font-medium text-[#455F4E]">
          Swipe to explore all 4 principles →
        </p>
      </div>
    </div>
  );
}

