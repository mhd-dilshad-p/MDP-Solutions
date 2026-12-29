'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  Bike,
  Globe,
  LayoutGrid,
  Lock,
  Monitor,
  Smartphone,
  Store,
  Users,
} from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useRef, useState } from 'react';
import { MonogramMark } from '@/components/BrandMark';
import type { BandKind } from '@/components/ui/Section';
import { TechBadge } from '@/components/ui/TechBadge';
import {
  kindLabels,
  statusLabels,
  type Project,
} from '@/content/projects';

interface ProjectCardProps {
  project: Project;
  logoSrc?: string | null;
  screenCount?: number;
  band?: BandKind;
  priority?: boolean;
}

interface SurfaceTile {
  title: string;
  tag: string;
  tagBg: string;
  tagText: string;
  Icon: typeof Smartphone;
  iconColor: string;
}

function getCardSubtitle(project: Project): string {
  switch (project.slug) {
    case 'fueldost':
      return 'Fuel Management App & Website';
    case 'havlo':
      return 'Local Multi-Service Platform';
    case 'alizo':
      return 'Multi-Service Delivery Ecosystem';
    case 'vilavo':
      return 'Import & Export Trade Accounts';
    case 'nadodi':
      return 'Taxi & Hotel Booking Platform';
    case 'clenza':
      return 'Club Management Web Platform';
    case 'aquakair':
      return 'Service & Warranty Suite';
    case 'adamtravels':
      return 'Travel Agency Booking Suite';
    default:
      return project.category.join(' · ');
  }
}

function parseSurfaceTiles(project: Project): SurfaceTile[] {
  const isWarm = Boolean(project.accentColors);

  if (project.slug === 'havlo') {
    return [
      {
        title: 'Customer App',
        tag: 'Havlo',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Users,
        iconColor: '#159B55',
      },
      {
        title: 'Partner App',
        tag: 'Havlo Partner',
        tagBg: '#FFF1D6',
        tagText: '#6E3F00',
        Icon: Store,
        iconColor: '#D97706',
      },
      {
        title: 'Rider App',
        tag: 'Havlo Rider',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Bike,
        iconColor: '#107D44',
      },
      {
        title: 'Admin & Web',
        tag: 'Site + Panel',
        tagBg: '#F3EFE9',
        tagText: '#17231D',
        Icon: Globe,
        iconColor: '#103B2B',
      },
    ];
  }

  const rawSurfaces = project.surfaces ?? [];
  if (rawSurfaces.length === 0) {
    return [
      {
        title: project.category.includes('web') ? 'Web App' : 'Mobile App',
        tag: 'Flutter / Web',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: project.category.includes('web') ? Globe : Smartphone,
        iconColor: '#159B55',
      },
    ];
  }

  return rawSurfaces.slice(0, 4).map((raw) => {
    if (raw.toLowerCase() === 'admin app') {
      return {
        title: 'Admin App',
        tag: 'Tablet & Mobile',
        tagBg: '#EEF2FF',
        tagText: '#1E293B',
        Icon: Monitor,
        iconColor: '#103B2B',
      };
    }

    const clean = raw
      .replace(/\([^)]*\)/g, '')
      .replace(/^Alizo\s+/i, '')
      .replace(/\s+Store App$/i, ' App')
      .replace(/\s+Rider App$/i, ' App')
      .trim();
    const paren = /\(([^)]+)\)/.exec(raw)?.[1];
    const lower = raw.toLowerCase();

    if (lower.includes('partner') || lower.includes('store') || lower.includes('merchant')) {
      return {
        title: clean || 'Partner App',
        tag: paren || 'Stores',
        tagBg: isWarm ? '#FFF1D6' : '#EAF8EF',
        tagText: isWarm ? '#6E3F00' : '#103B2B',
        Icon: Store,
        iconColor: '#D97706',
      };
    }

    if (lower.includes('rider') || lower.includes('driver') || lower.includes('technician')) {
      return {
        title: clean || 'Field App',
        tag: paren || 'Dispatch',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Bike,
        iconColor: '#107D44',
      };
    }

    if (lower.includes('admin') || lower.includes('dashboard') || lower.includes('hotels')) {
      return {
        title: lower.includes('hotels') ? 'Hotels Web' : clean || 'Admin Web',
        tag: paren || 'Management',
        tagBg: '#EEF2FF',
        tagText: '#1E293B',
        Icon: Monitor,
        iconColor: '#103B2B',
      };
    }

    if (
      lower.includes('website') ||
      lower.includes('public') ||
      lower.includes('web application') ||
      lower.includes('web portal') ||
      lower === 'web'
    ) {
      return {
        title: clean || 'Public Website',
        tag: paren || (project.links.live ? 'Live Web' : 'Responsive Web'),
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Globe,
        iconColor: '#159B55',
      };
    }

    if (lower.includes('mobile-first web')) {
      return {
        title: 'Accounting Web App',
        tag: 'Flutter Web',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Smartphone,
        iconColor: '#159B55',
      };
    }

    if (lower.includes('tablet')) {
      return {
        title: clean || 'Tablet App',
        tag: paren || 'Responsive',
        tagBg: '#EAF8EF',
        tagText: '#103B2B',
        Icon: Monitor,
        iconColor: '#103B2B',
      };
    }

    return {
      title: clean,
      tag: paren || 'Android · iOS',
      tagBg: '#EAF8EF',
      tagText: '#103B2B',
      Icon: Smartphone,
      iconColor: '#159B55',
    };
  });
}

const PROJECT_COVERS: Record<string, { src: string; cardBg: string; blob: string; border: string }> = {
  fueldost: {
    src: '/work-showcase/fueldost.webp',
    cardBg: 'from-[#FFFFFF] via-[#FAFDF6] to-[#ECF6E1]',
    blob: 'bg-[#DCEFC7]/75',
    border: 'border-[#D4E6CA] hover:border-[#4F8A18]/55',
  },
  havlo: {
    src: '/work-showcase/havlo.webp',
    cardBg: 'from-[#FFFFFF] via-[#FFFCF7] to-[#FFF1DD]',
    blob: 'bg-[#FFE4BE]/70',
    border: 'border-[#EED2B0] hover:border-[#D97706]/60',
  },
  alizo: {
    src: '/work-showcase/alizo.webp',
    cardBg: 'from-[#FFFFFF] via-[#FAF9FE] to-[#ECE8FB]',
    blob: 'bg-[#DDD5F8]/75',
    border: 'border-[#DBD4F0] hover:border-[#4F8A18]/50',
  },
  vilavo: {
    src: '/work-showcase/vilavo.webp',
    cardBg: 'from-[#FFFFFF] via-[#F9FDF7] to-[#E6F4DF]',
    blob: 'bg-[#D3ECC7]/75',
    border: 'border-[#D2E5CA] hover:border-[#4F8A18]/55',
  },
  clenza: {
    src: '/work-showcase/clenza.webp',
    cardBg: 'from-[#FFFFFF] via-[#F8FCFD] to-[#E5F0F4]',
    blob: 'bg-[#D2E6EC]/75',
    border: 'border-[#D1E3E9] hover:border-[#4F8A18]/50',
  },
  nadodi: {
    src: '/work-showcase/nadodi.webp',
    cardBg: 'from-[#FFFFFF] via-[#F9FDF6] to-[#E8F4E0]',
    blob: 'bg-[#D5EBC8]/75',
    border: 'border-[#D4E6CA] hover:border-[#4F8A18]/55',
  },
  aquakair: {
    src: '/work-showcase/aquakair.webp',
    cardBg: 'from-[#FFFFFF] via-[#F6FCFE] to-[#E0F2FA]',
    blob: 'bg-[#CBE9F6]/75',
    border: 'border-[#CAE2EE] hover:border-[#4F8A18]/50',
  },
  adamtravels: {
    src: '/work-showcase/adamtravels.webp',
    cardBg: 'from-[#FFFFFF] via-[#F7FBFE] to-[#E4F0FA]',
    blob: 'bg-[#CFE4F6]/75',
    border: 'border-[#CEE0EE] hover:border-[#4F8A18]/50',
  },
};

export function ProjectCard({
  project,
  logoSrc = null,
  screenCount = 0,
  band = 'ivory',
  priority = false,
}: ProjectCardProps) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
    hovering: false,
  });

  const isDark = band === 'deep-green';
  const cover = PROJECT_COVERS[project.slug];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (prefersReduced || e.pointerType !== 'mouse') return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rotateX: (0.5 - y) * 3.2,
      rotateY: (x - 0.5) * 4.2,
      spotX: x * 100,
      spotY: y * 100,
      hovering: true,
    });
  }

  function handlePointerLeave() {
    setTilt((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      hovering: false,
    }));
  }

  const surfaceTiles = parseSurfaceTiles(project);
  const subtitle = getCardSubtitle(project);
  const totalSurfaceCount = project.surfaces?.length || surfaceTiles.length;

  const cardSurface = isDark
    ? 'border-[var(--border-dark)] bg-[#144734] text-[var(--ivory)] hover:border-[rgba(234,248,239,0.45)]'
    : `bg-gradient-to-br text-[#102119] shadow-[0_14px_34px_-22px_rgba(16,59,43,0.18)] hover:shadow-[0_26px_54px_-22px_rgba(16,59,43,0.28)] ${
        cover?.cardBg ?? 'from-[#FFFFFF] via-[#FAFDF7] to-[#EAF5E4]'
      } ${cover?.border ?? 'border-[#DCE5DA] hover:border-[#4F8A18]/50'}`;

  const statusPillClass =
    project.status === 'in-development'
      ? 'bg-[#FFF0D6] text-[#6E3F00] border-[#F4D092]'
      : 'bg-[#DFF4E6] text-[#103B2B] border-[#BEE3CB]';

  const statusDotColor =
    project.status === 'in-development' ? '#D97706' : '#159B55';

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        prefersReduced
          ? undefined
          : {
              transform: `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
              transition: tilt.hovering
                ? 'transform 0.12s ease-out'
                : 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
            }
      }
      className={`group relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-[28px] border p-5 transition-all active:scale-[0.99] sm:p-6 ${cardSurface}`}
    >
      {/* Unified organic pastel glow sweeping behind the 3D artwork */}
      {!isDark ? (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -right-10 top-6 h-60 w-60 rounded-full blur-2xl transition-transform duration-500 group-hover:scale-110 sm:h-64 sm:w-64 ${
            cover?.blob ?? 'bg-[#DCEFC7]/75'
          }`}
        />
      ) : null}

      {/* Subtle cursor highlight on desktop */}
      {!prefersReduced && tilt.hovering ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-70 transition-opacity"
          style={{
            background: `radial-gradient(420px circle at ${tilt.spotX}% ${tilt.spotY}%, rgba(21,155,85,0.1), transparent 60%)`,
          }}
        />
      ) : null}

      <div className="relative z-10 flex flex-1 flex-col justify-between">
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${statusPillClass}`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: statusDotColor }}
              />
              {statusLabels[project.status]}
            </span>
            <span className="text-xs font-medium text-[var(--charcoal-muted)]">
              {kindLabels[project.kind]}
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#0B2C1E] px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
            <LayoutGrid className="h-3 w-3 text-[#CEFF63]" aria-hidden="true" />
            {totalSurfaceCount} {totalSurfaceCount === 1 ? 'Surface' : 'Surfaces'}
          </span>
        </div>

        {/* Main Unified Showcase Row: Copy Left + 3D Artwork Right */}
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-3">
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/90 bg-white p-1.5 shadow-[0_8px_20px_-8px_rgba(16,59,43,0.18)] transition-transform duration-300 group-hover:scale-105">
                  {logoSrc ? (
                    <Image
                      src={logoSrc}
                      alt={`${project.name} logo`}
                      width={48}
                      height={48}
                      priority={priority}
                      loading={priority ? 'eager' : 'lazy'}
                      className="h-full w-full object-contain"
                    />
                  ) : (
                    <MonogramMark className="h-6 w-auto text-[var(--deep-green)]" />
                  )}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[#102119] sm:text-[1.4rem]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {project.name}
                    </Link>
                  </h3>
                  <p className="truncate text-xs font-medium text-[#4A5D52]">
                    {subtitle}
                  </p>
                </div>
              </div>

              <p className="mt-3.5 text-sm leading-relaxed text-[#384A40] sm:text-[15px]">
                {project.tagline}
              </p>

              {project.masked ? (
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#4E6155]">
                  <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Client details masked.
                </p>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#0B2C1E] px-4.5 text-xs font-semibold text-white shadow-[0_10px_22px_-10px_rgba(11,44,30,0.45)] transition-colors group-hover:bg-[#154A33] sm:text-[13px]">
                <span>View Project</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </span>
              {screenCount > 0 ? (
                <span className="text-xs font-semibold text-[#356949]">
                  {screenCount} screens
                </span>
              ) : null}
            </div>
          </div>

          {cover ? (
            <div className="relative flex w-full shrink-0 items-center justify-center sm:w-[44%]">
              <Image
                src={cover.src}
                alt={`${project.name} 3D showcase illustration`}
                width={640}
                height={540}
                priority={priority}
                sizes="(max-width: 639px) 88vw, (max-width: 1023px) 40vw, 250px"
                className="h-[190px] w-full object-contain drop-shadow-[0_14px_24px_rgba(11,44,30,0.12)] transition-transform duration-300 group-hover:scale-[1.04] sm:h-[205px]"
              />
            </div>
          ) : null}
        </div>

        {/* Bottom Platform Surfaces & Tech Stack Strip */}
        <div className="mt-5 space-y-3 border-t border-black/8 pt-4">
          {/* Platform Surfaces Pills (Customer, Partner, Rider, Admin & Web, etc.) */}
          <div className="flex flex-wrap items-center gap-2" aria-label="Platform surfaces">
            {surfaceTiles.map((tile) => {
              const TileIcon = tile.Icon;
              return (
                <span
                  key={tile.title}
                  className="inline-flex items-center gap-1.5 rounded-full border border-black/8 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[#17231D] shadow-[0_2px_8px_-4px_rgba(16,59,43,0.15)] backdrop-blur-xs"
                >
                  <TileIcon
                    className="h-3.5 w-3.5 shrink-0"
                    style={{ color: tile.iconColor }}
                    aria-hidden="true"
                  />
                  <span>{tile.title}</span>
                </span>
              );
            })}
          </div>

          {/* Tech Stack Badges + Bottom Arrow */}
          <div className="flex items-center justify-between gap-2">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {project.stack.slice(0, 4).map((tech) => (
                <li key={tech}>
                  <TechBadge label={tech} />
                </li>
              ))}
              {project.stack.length > 4 ? (
                <li className="inline-flex items-center rounded-full border border-[#D4E2D6] bg-white/90 px-2.5 py-1 text-xs font-semibold text-[#4A5D52]">
                  +{project.stack.length - 4}
                </li>
              ) : null}
            </ul>

            <span
              aria-hidden="true"
              className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#0B2C1E] shadow-xs transition-all duration-200 group-hover:bg-[#0B2C1E] group-hover:text-[#CEFF63] sm:inline-flex"
            >
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
