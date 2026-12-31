'use client';

import Image from 'next/image';
import {
  ArrowRight,
  Database,
  Globe,
  Layers,
  LayoutDashboard,
  Plug,
  Rocket,
  Smartphone,
} from 'lucide-react';
import { AboutCarousel } from '@/components/about/AboutCarousel';
import {
  capabilitySlides,
  runtimeGroups,
  workflowStages,
  workflowTools,
  type CapabilitySlide,
  type WorkflowStage,
} from '@/content/about';

function getCapabilityIcon(name: CapabilitySlide['iconName']) {
  switch (name) {
    case 'smartphone':
      return Smartphone;
    case 'layers':
      return Layers;
    case 'globe':
      return Globe;
    case 'layout':
      return LayoutDashboard;
    case 'database':
      return Database;
    case 'plug':
      return Plug;
    case 'rocket':
      return Rocket;
  }
}

const STAGE_STYLE: Record<WorkflowStage, string> = {
  'Plan & Design': 'bg-[#E5F2DF] text-[#0F5132] border-[#C7DFBF]',
  Develop: 'bg-[#0F5132] text-[#C5F36A] border-[#0F5132]',
  Test: 'bg-[#F4EDDA] text-[#5C4408] border-[#E4D5AE]',
  Deliver: 'bg-[#E3EEF2] text-[#173A4A] border-[#C7DBE2]',
};

/**
 * Carousel 1: Background & Skills (Editorial pastel capability cards)
 */
export function SkillsCarousel() {
  return (
    <AboutCarousel
      ariaLabel="Background and skills"
      slideCount={capabilitySlides.length}
      tone="light"
    >
      {capabilitySlides.map((slide) => {
        const Icon = getCapabilityIcon(slide.iconName);
        return (
          <article
            key={slide.id}
            className={`group flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-[#D4E2D3] bg-gradient-to-br p-6 shadow-[0_14px_32px_-22px_rgba(15,81,50,0.2)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F5132]/40 sm:w-[46%] lg:w-[31.5%] ${slide.tint}`}
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/90 bg-white shadow-[0_8px_18px_-10px_rgba(15,81,50,0.25)] transition-transform duration-300 group-hover:scale-105"
                  style={{ color: slide.accent }}
                >
                  <Icon className="h-5 w-5" strokeWidth={2} />
                </span>
                <span className="rounded-full border border-black/8 bg-white/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#2F6143]">
                  {slide.tag}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#17231F]">
                {slide.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#43544B]">
                {slide.description}
              </p>
            </div>

            <div className="mt-6 h-[2px] w-10 rounded-full bg-[#0F5132]/25 transition-all duration-300 group-hover:w-16 group-hover:bg-[#0F5132]" />
          </article>
        );
      })}
    </AboutCarousel>
  );
}

/**
 * Carousel 2: Core Runtime & Targets (Dark forest-green grouped architecture cards)
 */
export function RuntimeCarousel() {
  return (
    <AboutCarousel
      ariaLabel="Core runtime and targets"
      slideCount={runtimeGroups.length}
      tone="dark"
    >
      {runtimeGroups.map((group) => (
        <article
          key={group.id}
          className="flex w-[88%] shrink-0 snap-start flex-col justify-between rounded-[26px] border border-white/14 bg-[#113D2B] p-6 text-[#F5F3EC] shadow-[0_18px_40px_-22px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-[#C5F36A]/45 sm:w-[48%] lg:w-[39%]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#C5F36A]/14 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C5F36A]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#C5F36A]" />
              {group.category}
            </span>
            <p className="mt-3 text-sm leading-relaxed text-[#BFD3C5]">
              {group.subtitle}
            </p>

            <ul className="mt-5 space-y-3">
              {group.tools.map((tool) => (
                <li
                  key={tool.name}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-[#0B2C1E]/85 p-3.5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white p-1.5 shadow-xs">
                    <Image
                      src={tool.logo}
                      alt=""
                      width={28}
                      height={28}
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-bold text-[#F5F3EC]">
                      {tool.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#BDD1C3]">
                      {tool.role}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </AboutCarousel>
  );
}

/**
 * Carousel 3: Daily Design & Dev Workflow (Clean stage-badged horizontal tool strip)
 */
export function WorkflowCarousel() {
  return (
    <div className="space-y-6">
      {/* Stage flow header: Plan & Design -> Develop -> Test -> Deliver */}
      <div
        aria-label="Workflow stages"
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-[#DCE5D8] bg-white/90 px-4 py-3 shadow-2xs"
      >
        {workflowStages.map((stage, idx) => (
          <span key={stage} className="inline-flex items-center gap-2">
            <span
              className={`rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${STAGE_STYLE[stage]}`}
            >
              {stage}
            </span>
            {idx < workflowStages.length - 1 ? (
              <ArrowRight
                className="h-3.5 w-3.5 shrink-0 text-[#6F8775]"
                aria-hidden="true"
              />
            ) : null}
          </span>
        ))}
      </div>

      <AboutCarousel
        ariaLabel="Daily design and dev workflow"
        slideCount={workflowTools.length}
        tone="light"
      >
        {workflowTools.map((tool) => (
          <article
            key={tool.id}
            className="group flex w-[80%] shrink-0 snap-start flex-col justify-between rounded-[24px] border border-[#DCE5D8] bg-white p-5 shadow-[0_12px_28px_-20px_rgba(15,81,50,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-[#0F5132]/40 sm:w-[44%] lg:w-[27.5%]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2EAE0] bg-[#F8FAF6] p-2.5 transition-transform duration-300 group-hover:scale-105">
                  <Image
                    src={tool.logo}
                    alt={`${tool.name} logo`}
                    width={32}
                    height={32}
                    className="h-full w-full object-contain"
                  />
                </span>
                <span
                  className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] ${STAGE_STYLE[tool.stage]}`}
                >
                  {tool.stage}
                </span>
              </div>

              <h3 className="mt-4 font-display text-lg font-bold text-[#17231F]">
                {tool.name}
              </h3>
              <p className="text-xs font-semibold text-[#2F6846]">{tool.role}</p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#46594E]">
                {tool.description}
              </p>
            </div>
          </article>
        ))}
      </AboutCarousel>
    </div>
  );
}
