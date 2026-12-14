import Image from 'next/image';
import { Reveal } from '@/components/motion/Primitives';
import { Container, Section } from '@/components/ui/Section';
import { processSteps } from '@/content/process';

interface StepVisual {
  imageSrc: string;
  width: number;
  height: number;
}

const stepVisuals: Record<string, StepVisual> = {
  '01': {
    imageSrc: '/illustrations/process/talk.png',
    width: 527,
    height: 543,
  },
  '02': {
    imageSrc: '/illustrations/process/plan.png',
    width: 519,
    height: 523,
  },
  '03': {
    imageSrc: '/illustrations/process/build.png',
    width: 516,
    height: 509,
  },
  '04': {
    imageSrc: '/illustrations/process/launch.png',
    width: 517,
    height: 525,
  },
  '05': {
    imageSrc: '/illustrations/process/support.png',
    width: 563,
    height: 513,
  },
};

export function ProcessSection() {
  return (
    <Section
      id="process"
      band="deep-green"
      bordered
      className="relative overflow-hidden !bg-[#062C1F]"
    >
      {/* Subtle dark-emerald atmospheric studio curves & radial top-right light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-[460px] w-[580px] rounded-full bg-[radial-gradient(circle,rgba(130,225,86,0.16)_0%,rgba(21,155,85,0.08)_42%,transparent_72%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[380px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(21,155,85,0.12)_0%,transparent_70%)]"
      />

      <Container className="relative z-10 xl:max-w-[1280px]">
        <div className="mb-10 flex flex-col gap-6 sm:mb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0D3E2D] px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#E6F4EA] shadow-xs">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full bg-[#8BE85E] shadow-[0_0_8px_rgba(139,232,94,0.8)]"
              />
              03 How I work
            </p>
            <h2 className="font-display text-[clamp(2rem,4.3vw,3.35rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              Five clear steps from <br className="hidden sm:inline" />
              first chat{' '}
              <span className="relative inline-block whitespace-nowrap text-[#A8F070]">
                to launch.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 14"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 left-0 h-3 w-full text-[#8BE85E]"
                >
                  <path
                    d="M3 10.5C68 4.2 148 3.2 216 8.8"
                    stroke="currentColor"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
            <p className="mt-4 text-base text-[#D2E6D9] sm:text-lg">
              No black boxes or surprise handoffs. You see real working builds every week.
            </p>
          </div>

          {/* Decorative ascending milestone steps & flag motif (desktop right header) */}
          <div aria-hidden="true" className="hidden shrink-0 lg:block">
            <svg
              viewBox="0 0 320 155"
              fill="none"
              className="h-[135px] w-[280px] xl:h-[148px] xl:w-[310px]"
            >
              <defs>
                <linearGradient id="stepTop" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#A8F070" />
                  <stop offset="100%" stopColor="#46AE54" />
                </linearGradient>
                <linearGradient id="stepSide" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1D6B44" />
                  <stop offset="100%" stopColor="#073123" />
                </linearGradient>
                <linearGradient id="stepMuted" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#266F4D" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#083224" stopOpacity="0.45" />
                </linearGradient>
              </defs>

              {/* Step 1 */}
              <rect x="20" y="106" width="52" height="36" rx="10" fill="url(#stepMuted)" />
              <rect x="20" y="102" width="52" height="18" rx="9" fill="#3D9062" fillOpacity="0.55" />

              {/* Step 2 */}
              <rect x="86" y="88" width="54" height="54" rx="10" fill="url(#stepMuted)" />
              <rect x="86" y="84" width="54" height="18" rx="9" fill="#52AD6F" fillOpacity="0.68" />

              {/* Step 3 */}
              <rect x="154" y="68" width="56" height="74" rx="10" fill="url(#stepMuted)" />
              <rect x="154" y="64" width="56" height="19" rx="9" fill="#77CC6E" fillOpacity="0.8" />

              {/* Step 4 Summit */}
              <rect x="224" y="48" width="64" height="96" rx="12" fill="url(#stepSide)" />
              <rect x="224" y="42" width="64" height="22" rx="10" fill="url(#stepTop)" />

              {/* Glowing Summit Flag */}
              <rect x="255" y="10" width="3.5" height="38" rx="1.75" fill="#CCF8A4" />
              <path
                d="M258.5 11.5L288 19.5L258.5 28.5V11.5Z"
                fill="#A8F070"
              />

              {/* Flowing progression path */}
              <path
                d="M16 132C58 132 54 114 96 114C136 114 132 95 174 95C212 95 208 75 256 75"
                stroke="#8BE85E"
                strokeOpacity="0.72"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4 xl:gap-5">
          {processSteps.map((item, idx) => {
            const visual = stepVisuals[item.step];

            return (
              <li
                key={item.step}
                className={idx === processSteps.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <Reveal delay={idx * 0.04} className="h-full">
                  <div className="group flex h-full flex-col justify-between rounded-[24px] border border-[#DCE8DD]/70 bg-[#FCFBF6] p-5 shadow-[0_22px_44px_-16px_rgba(2,18,12,0.55)] transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:p-5 xl:p-6">
                    <div>
                      <span className="inline-flex items-center rounded-full bg-[#DCF4CE] px-3 py-1 font-display text-xs font-bold text-[#103B2B]">
                        {item.step}
                      </span>

                      {visual ? (
                        <div
                          aria-hidden="true"
                          className="my-4 flex h-32 w-full items-center justify-center sm:h-36 lg:h-32 xl:h-36"
                        >
                          <Image
                            src={visual.imageSrc}
                            alt=""
                            width={visual.width}
                            height={visual.height}
                            sizes="(max-width: 639px) 160px, (max-width: 1023px) 180px, 160px"
                            className="h-full w-auto max-w-[156px] object-contain drop-shadow-[0_14px_20px_rgba(16,59,43,0.14)] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                          />
                        </div>
                      ) : null}

                      <h3 className="font-display text-xl font-bold tracking-tight text-[#17231D]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3D4F45]">
                        {item.description}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="mt-5 inline-block h-1 w-9 rounded-full bg-[#3BB54A] transition-all duration-300 group-hover:w-14"
                    />
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
