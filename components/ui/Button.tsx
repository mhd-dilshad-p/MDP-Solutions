import Link from 'next/link';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant =
  | 'primary'
  | 'emerald'
  | 'secondary'
  | 'outline-light'
  | 'outline-dark';

const variantStyles: Record<Variant, string> = {
  primary:
    'bg-[var(--deep-green)] text-[var(--ivory)] hover:bg-[var(--charcoal)] border border-transparent shadow-[0_8px_20px_-6px_rgba(16,59,43,0.38)]',
  emerald:
    'bg-[var(--emerald-accessible)] text-white hover:bg-[var(--deep-green)] border border-transparent shadow-[0_8px_20px_-6px_rgba(21,155,85,0.42)]',
  secondary:
    'bg-[var(--ivory)] text-[var(--deep-green)] hover:bg-[var(--mint)] border border-transparent shadow-sm',
  'outline-light':
    'bg-transparent text-[var(--charcoal)] border border-[rgba(16,59,43,0.24)] hover:border-[var(--deep-green)] hover:bg-[var(--mint)]',
  'outline-dark':
    'bg-transparent text-[var(--ivory)] border border-[rgba(234,248,239,0.32)] hover:border-[var(--mint)] hover:bg-[rgba(234,248,239,0.1)]',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 min-h-[44px] text-sm sm:text-base font-medium tracking-tight transition-all duration-200 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed touch-manipulation';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  children: ReactNode;
  external?: boolean;
}

export function ButtonLink({
  href,
  variant = 'primary',
  className = '',
  children,
  external = false,
  ...rest
}: ButtonLinkProps) {
  const classes = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  children: ReactNode;
}

export function ActionButton({
  variant = 'primary',
  className = '',
  type = 'button',
  children,
  ...rest
}: ActionButtonProps) {
  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
