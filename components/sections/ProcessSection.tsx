import { Reveal } from '@/components/motion/Primitives';
import { Container, Section, SectionHeader } from '@/components/ui/Section';
import { processSteps } from '@/content/process';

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
          {processSteps.map((item, idx) => (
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
          ))}
        </ol>
      </Container>
    </Section>
  );
}
