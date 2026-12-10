import type { ReactNode } from 'react';

export type BandKind = 'ivory' | 'mint' | 'deep-green';

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

interface SectionProps {
  id?: string;
  band: BandKind;
  children: ReactNode;
  className?: string;
  compact?: boolean;
  bordered?: boolean;
}

export function Section({
  id,
  band,
  children,
  className = '',
  compact = false,
  bordered = false,
}: SectionProps) {
  const bandStyles: Record<BandKind, string> = {
    ivory: 'bg-[var(--ivory)] text-[var(--charcoal)]',
    mint: 'bg-[var(--mint)] text-[var(--charcoal)]',
    'deep-green': 'bg-[var(--deep-green)] text-[var(--ivory)]',
  };

  const borderStyle = bordered
    ? band === 'deep-green'
      ? 'border-t border-[var(--border-dark)]'
      : 'border-t border-[var(--border-light)]'
    : '';

  const padding = compact ? 'py-12 sm:py-16 lg:py-20' : 'py-16 sm:py-24 lg:py-28';

  return (
    <section
      id={id}
      data-band={band}
      className={`relative w-full ${bandStyles[band]} ${borderStyle} ${padding} ${className}`}
    >
      {children}
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  band = 'ivory',
  action,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  band?: BandKind;
  action?: ReactNode;
}) {
  const isDark = band === 'deep-green';
  const eyebrowColor = isDark ? 'text-[var(--soft-sage)]' : 'text-[var(--emerald-accessible)]';
  const descColor = isDark ? 'text-[var(--soft-sage)]' : 'text-[var(--charcoal-muted)]';

  return (
    <div className="mb-10 flex flex-col gap-6 sm:mb-14 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <p
          className={`mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] ${eyebrowColor}`}
        >
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--emerald)]"
          />
          {eyebrow}
        </p>
        <h2 className="font-display text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-[1.08] tracking-tight">
          {title}
        </h2>
        {description ? (
          <p className={`mt-4 text-base sm:text-lg ${descColor}`}>{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
