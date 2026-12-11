import Image from 'next/image';
import { LottiePlayer } from '@/components/motion/LottiePlayer';
import { Reveal } from '@/components/motion/Primitives';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { processSteps } from '@/content/process';

const stepVisuals: Record<
  string,
  { lottieSrc?: string; imageSrc: string }
> = {
  '01': {
    lottieSrc: '/animations/communicating-group.json',
    imageSrc: '/illustrations/welcome.svg',
  },
  '02': {
    imageSrc: '/illustrations/planning.svg',
  },
  '03': {
    lottieSrc: '/animations/developer-skill.json',
    imageSrc: '/illustrations/web-design.svg',
  },
  '04': {
    imageSrc: '/illustrations/instant-connectivity.svg',
  },
  '05': {
    lottieSrc: '/animations/our-help.json',
    imageSrc: '/illustrations/filling-man.svg',
  },
};

export function ProcessSection() {
  return (
    <Section id="process" band="deep-green" bordered>
      <Container>
        <SectionHeader
          eyebrow="03 How I work"
          title="Five clear steps from first chat to launch."
          description="No black boxes or surprise handoffs. You see real working builds every week."
          band="deep-green"
        />

        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
          {processSteps.map((item, idx) => {
            const visual = stepVisuals[item.step];

            return (
              <li
                key={item.step}
                className={idx === processSteps.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
              >
                <Reveal delay={idx * 0.04} className="h-full">
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border-dark)] bg-[#144734] p-5 sm:p-6">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-display text-sm font-bold tracking-wider text-[var(--mint)]">
                          {item.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
                        />
                      </div>

                      {visual ? (
                        <div
                          aria-hidden="true"
                          className="mt-4 flex h-24 w-full items-center justify-center rounded-xl bg-[var(--ivory)] p-2.5 shadow-2xs"
                        >
                          {visual.lottieSrc ? (
                            <LottiePlayer
                              src={visual.lottieSrc}
                              className="h-20 w-24"
                              fallback={
                                <Image
                                  src={visual.imageSrc}
                                  alt=""
                                  width={88}
                                  height={76}
                                  className="h-20 w-auto object-contain"
                                />
                              }
                            />
                          ) : (
                            <Image
                              src={visual.imageSrc}
                              alt=""
                              width={88}
                              height={76}
                              className="h-20 w-auto object-contain"
                            />
                          )}
                        </div>
                      ) : null}

                      <h3 className="mt-4 font-display text-xl font-semibold text-[var(--ivory)]">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--soft-sage)]">
                        {item.description}
                      </p>
                    </div>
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
