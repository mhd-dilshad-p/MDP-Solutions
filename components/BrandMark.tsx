import Image from 'next/image';

export const MONOGRAM_MD_PATH =
  'M252.86 327.25 C252.78 325.19 252.44 270.84 252.11 206.48 L251.50 89.47 L220.31 121.98 C203.15 139.87 181.84 162.15 172.94 171.50 C164.05 180.85 156.46 188.62 156.09 188.76 C155.72 188.91 135.53 169.03 111.21 144.60 L67.00 100.17 L67.00 175.43 C67.00 257.14 67.07 255.96 61.44 264.09 C55.32 272.92 44.00 276.83 39.24 271.75 C34.96 267.18 35.00 268.47 35.00 143.69 L35.00 23.51 L93.25 81.66 C125.29 113.64 152.45 140.09 153.62 140.43 C154.78 140.77 156.84 140.63 158.20 140.12 C160.54 139.22 186.46 112.51 245.31 50.33 C265.03 29.50 272.74 22.00 274.91 21.52 C278.98 20.62 283.51 23.17 284.89 27.12 C285.68 29.38 286.00 68.66 286.00 163.77 L286.00 297.24 L330.25 296.75 C380.39 296.19 384.89 295.59 402.37 287.11 C472.94 252.88 476.72 157.88 409.00 120.35 C391.79 110.81 385.57 109.78 341.00 109.09 L302.50 108.50 L302.31 91.67 L302.13 74.84 L342.81 75.28 C380.06 75.68 384.23 75.89 392.17 77.84 C441.72 90.00 478.04 125.84 490.17 174.53 C494.95 193.73 493.22 219.83 485.77 241.00 C471.48 281.55 433.46 316.16 391.41 326.90 C377.41 330.47 367.11 330.98 309.25 330.99 L253.00 331.00 L252.86 327.25 Z';

export const MONOGRAM_P_PATH =
  'M472.94 398.53 C467.89 395.78 467.81 394.91 467.94 346.19 L468.06 300.86 L476.64 290.68 C492.90 271.37 502.80 250.85 508.44 224.75 L509.04 222.00 L539.36 222.00 C580.00 222.00 587.91 220.03 601.57 206.51 C631.38 177.02 618.40 125.93 578.46 115.53 C573.59 114.26 564.69 114.00 526.90 114.00 L481.22 114.00 L470.36 103.16 C464.39 97.20 455.68 89.51 451.00 86.06 C446.32 82.61 442.30 79.60 442.04 79.36 C441.79 79.12 473.07 79.05 511.54 79.21 L581.50 79.50 L591.00 82.80 C666.50 109.04 673.27 214.36 601.68 248.96 C585.85 256.62 581.41 257.24 539.50 257.69 L502.50 258.09 L502.00 317.80 L501.50 377.50 L499.12 382.29 C493.04 394.53 480.22 402.49 472.94 398.53 Z';

interface MonogramProps {
  className?: string;
  decorative?: boolean;
  title?: string;
}

export function MonogramMark({
  className = 'h-9 w-auto',
  decorative = true,
  title = 'MDP Solutions monogram',
}: MonogramProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="25 10 640 400"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      fill="currentColor"
      fillRule="evenodd"
    >
      {!decorative && <title>{title}</title>}
      <path d={MONOGRAM_P_PATH} />
      <path d={MONOGRAM_MD_PATH} />
    </svg>
  );
}

export function BrandWordmark({
  theme = 'light',
  size = 'md',
  showBadge = true,
}: {
  theme?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showBadge?: boolean;
}) {
  const iconBadge =
    theme === 'light'
      ? 'bg-[var(--deep-green)] text-[var(--mint)]'
      : 'bg-[var(--mint)] text-[var(--deep-green)]';
  const textColor = theme === 'light' ? 'text-[var(--charcoal)]' : 'text-[var(--ivory)]';

  const sizeClasses = {
    sm: { box: 'h-8 w-8 rounded-lg', mark: 'h-4 w-auto', label: 'text-sm' },
    md: { box: 'h-9 w-9 rounded-xl', mark: 'h-4.5 w-auto', label: 'text-base sm:text-[17px]' },
    lg: { box: 'h-11 w-11 rounded-xl', mark: 'h-5.5 w-auto', label: 'text-xl' },
  }[size];

  return (
    <span className="inline-flex items-center gap-2.5">
      {showBadge ? (
        <span
          className={`inline-flex shrink-0 items-center justify-center shadow-sm ${iconBadge} ${sizeClasses.box}`}
        >
          <MonogramMark className={sizeClasses.mark} />
        </span>
      ) : null}
      <span className={`whitespace-nowrap font-display font-bold tracking-tight ${textColor} ${sizeClasses.label}`}>
        MDP Solutions
      </span>
    </span>
  );
}

interface BrandLogoLockupProps {
  variant?: 'dark' | 'dark-clean' | 'light';
  className?: string;
  priority?: boolean;
}

export function BrandLogoLockup({
  variant = 'dark',
  className = 'h-24 w-auto',
  priority = false,
}: BrandLogoLockupProps) {
  const srcMap = {
    dark: '/brand/mdp-solutions-logo-dark.svg',
    'dark-clean': '/brand/mdp-solutions-logo-dark-clean.svg',
    light: '/brand/mdp-solutions-logo-light.svg',
  };

  return (
    <Image
      src={srcMap[variant]}
      alt="MDP Solutions"
      width={910}
      height={610}
      className={className}
      priority={priority}
      loading="eager"
    />
  );
}
