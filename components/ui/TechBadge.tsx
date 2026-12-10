import Image from 'next/image';
import {
  BellRing,
  Cpu,
  Database,
  FileText,
  Globe,
  Layers,
  LayoutDashboard,
  Radio,
  Smartphone,
} from 'lucide-react';

interface TechMeta {
  iconSrc?: string;
  invertOnDark?: boolean;
  FallbackIcon: typeof Smartphone;
}

function getTechMeta(label: string): TechMeta {
  const lower = label.toLowerCase();

  if (lower.includes('flutter')) {
    return { iconSrc: '/icons/tech/flutter.png', FallbackIcon: Smartphone };
  }
  if (lower.includes('dart')) {
    return { iconSrc: '/icons/tech/dart.png', FallbackIcon: Cpu };
  }
  if (lower.includes('firebase')) {
    return { iconSrc: '/icons/tech/firebase.png', FallbackIcon: Database };
  }
  if (lower.includes('supabase')) {
    return { iconSrc: '/icons/tech/supabase.png', FallbackIcon: Database };
  }
  if (lower.includes('google maps')) {
    return { iconSrc: '/icons/tech/google.png', FallbackIcon: Globe };
  }
  if (lower.includes('vercel')) {
    return { iconSrc: '/icons/tech/vercel.png', invertOnDark: true, FallbackIcon: Globe };
  }
  if (lower.includes('github')) {
    return { iconSrc: '/icons/tech/github.png', invertOnDark: true, FallbackIcon: Cpu };
  }
  if (lower.includes('play store') || lower.includes('playstore')) {
    return { iconSrc: '/icons/tech/playstore.png', FallbackIcon: Smartphone };
  }
  if (lower.includes('android')) {
    return { iconSrc: '/icons/tech/android.png', FallbackIcon: Smartphone };
  }
  if (lower.includes('realtime')) {
    return { FallbackIcon: Radio };
  }
  if (lower.includes('onesignal')) {
    return { FallbackIcon: BellRing };
  }
  if (lower.includes('provider') || lower.includes('bloc') || lower.includes('riverpod')) {
    return { FallbackIcon: Layers };
  }
  if (lower.includes('dashboard') || lower.includes('tablet')) {
    return { FallbackIcon: LayoutDashboard };
  }
  if (lower.includes('pdf')) {
    return { FallbackIcon: FileText };
  }
  if (lower.includes('web') || lower.includes('next')) {
    return { FallbackIcon: Globe };
  }

  return { FallbackIcon: Layers };
}

interface TechBadgeProps {
  label: string;
  variant?: 'pill' | 'dark-marquee';
}

export function TechBadge({ label, variant = 'pill' }: TechBadgeProps) {
  const { iconSrc, invertOnDark, FallbackIcon } = getTechMeta(label);

  if (variant === 'dark-marquee') {
    return (
      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[rgba(234,248,239,0.2)] bg-[rgba(234,248,239,0.08)] px-4 py-2 text-xs font-medium tracking-wide text-[var(--ivory)] sm:text-sm">
        {iconSrc ? (
          <Image
            src={iconSrc}
            alt=""
            width={16}
            height={16}
            className={`h-4 w-4 shrink-0 object-contain ${
              invertOnDark ? 'brightness-0 invert' : ''
            }`}
          />
        ) : (
          <FallbackIcon className="h-3.5 w-3.5 shrink-0 text-[var(--emerald)]" aria-hidden="true" />
        )}
        <span>{label}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-sage)] bg-white px-2.5 py-1 text-xs font-medium text-[var(--charcoal)] shadow-2xs">
      {iconSrc ? (
        <Image
          src={iconSrc}
          alt=""
          width={15}
          height={15}
          className="h-3.5 w-3.5 shrink-0 object-contain"
        />
      ) : (
        <FallbackIcon
          className="h-3.5 w-3.5 shrink-0 text-[var(--emerald-accessible)]"
          aria-hidden="true"
        />
      )}
      <span>{label}</span>
    </span>
  );
}
