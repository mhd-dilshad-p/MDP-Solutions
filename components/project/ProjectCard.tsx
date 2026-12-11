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

  const isWarm = Boolean(project.accentColors);
  const isDark = band === 'deep-green';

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
    : isWarm
      ? 'border-[#EFCBA6] bg-[#FFFBF6] text-[var(--charcoal)] shadow-[0_14px_34px_-16px_rgba(120,58,10,0.14)] hover:border-[#D97706] hover:shadow-[0_24px_48px_-18px_rgba(120,58,10,0.2)]'
      : 'border-[var(--border-sage)] bg-white text-[var(--charcoal)] shadow-[0_14px_34px_-16px_rgba(16,59,43,0.14)] hover:border-[var(--emerald)] hover:shadow-[0_24px_48px_-18px_rgba(16,59,43,0.22)]';

  const gridColsClass =
    surfaceTiles.length >= 4
      ? 'grid-cols-2 sm:grid-cols-4'
      : surfaceTiles.length === 3
        ? 'grid-cols-2 sm:grid-cols-3'
        : surfaceTiles.length === 2
          ? 'grid-cols-2'
          : 'grid-cols-1';

  const statusPillClass =
    project.status === 'in-development'
      ? 'bg-[#FFF0D6] text-[#6E3F00] border-[#F4D092]'
      : 'bg-[#DFF4E6] text-[#103B2B] border-[#BEE3CB]';

  const statusDotColor =
    project.status === 'in-development' ? '#D97706' : '#159B55';

  const ctaCircleClass = isWarm
    ? 'bg-[#C45100] text-white group-hover:bg-[#A14200]'
    : 'bg-[var(--emerald-accessible)] text-white group-hover:bg-[var(--deep-green)]';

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
      className={`group relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-3xl border p-5 transition-all active:scale-[0.99] sm:p-6 ${cardSurface}`}
    >
      {/* Decorative soft curved wave artwork behind the surface tiles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-14 h-56 w-full opacity-90"
      >
        <defs>
          <linearGradient id={`wave-${project.slug}`} x1="0" y1="0" x2="1" y2="1">
            <stop
              offset="0%"
              stopColor={isWarm ? '#FFEBD3' : '#DCF3E4'}
              stopOpacity="0.65"
            />
            <stop
              offset="100%"
              stopColor={isWarm ? '#F8CAA0' : '#B7E2C7'}
              stopOpacity="0.45"
            />
          </linearGradient>
        </defs>
        <path
          d="M0,115 C140,70 250,155 390,115 C490,85 550,65 600,90 L600,220 C460,245 310,200 175,220 C85,233 30,220 0,205 Z"
          fill={`url(#wave-${project.slug})`}
        />
      </svg>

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

      <div className="relative z-10">
        {/* Row 1: Status metadata & diagonal open arrow */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusPillClass}`}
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
            {totalSurfaceCount >= 4 ? (
              <span
                className={`hidden rounded-full px-2.5 py-0.5 text-[11px] font-semibold sm:inline-block ${
                  isWarm
                    ? 'bg-[#FFE7CB] text-[#6E3F00]'
                    : 'bg-[#DFF4E6] text-[#103B2B]'
                }`}
              >
                Multi-surface Platform
              </span>
            ) : project.workingNameTag ? (
              <span className="rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-2 py-0.5 text-[11px] font-medium text-[var(--deep-green)]">
                working name
              </span>
            ) : null}
          </div>

          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[var(--border-sage)] bg-white text-[var(--deep-green)] shadow-2xs transition-colors group-hover:border-[var(--emerald-accessible)] group-hover:bg-[var(--emerald-accessible)] group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        {/* Row 2: Brand Logo Pedestal + Title/Subtitle + Surfaces Pill */}
        <div className="mt-4 flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-3.5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[var(--border-sage)] bg-white p-2 shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:scale-105 sm:h-16 sm:w-16">
              {logoSrc ? (
                <Image
                  src={logoSrc}
                  alt={`${project.name} logo`}
                  width={64}
                  height={64}
                  priority={priority}
                  loading={priority ? 'eager' : 'lazy'}
                  className="h-full w-full object-contain"
                />
              ) : (
                <MonogramMark className="h-7 w-auto text-[var(--deep-green)]" />
              )}
            </div>

            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold leading-snug tracking-tight text-[var(--charcoal)] sm:text-[1.35rem]">
                <Link
                  href={`/work/${project.slug}`}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {project.name}
                </Link>
              </h3>
              <p className="mt-0.5 truncate text-xs font-medium text-[var(--charcoal-muted)] sm:text-sm">
                {subtitle}
              </p>
            </div>
          </div>

          <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[var(--deep-green)] px-3 py-1.5 text-xs font-semibold text-white shadow-xs">
            <LayoutGrid className="h-3.5 w-3.5 text-[var(--emerald)]" aria-hidden="true" />
            {totalSurfaceCount} {totalSurfaceCount === 1 ? 'Surface' : 'Surfaces'}
          </span>
        </div>

        {/* Row 3: Elevated Surface Architecture Tiles */}
        <div className={`mt-5 grid gap-2.5 ${gridColsClass}`}>
          {surfaceTiles.map((tile) => {
            const TileIcon = tile.Icon;
            return (
              <div
                key={tile.title}
                className="flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-2xl border border-black/6 bg-white/95 px-2.5 py-3.5 text-center shadow-[0_8px_20px_-10px_rgba(16,59,43,0.18)] backdrop-blur-[2px] transition-transform duration-200 group-hover:-translate-y-0.5"
              >
                <TileIcon
                  className="h-6 w-6 shrink-0"
                  style={{ color: tile.iconColor }}
                  aria-hidden="true"
                />
                <p className="mt-2 line-clamp-1 font-display text-xs font-bold text-[var(--charcoal)]">
                  {tile.title}
                </p>
                <span
                  className="mt-1 inline-block max-w-full truncate rounded-full px-2 py-0.5 text-[10px] font-semibold"
                  style={{
                    backgroundColor: tile.tagBg,
                    color: tile.tagText,
                  }}
                >
                  {tile.tag}
                </span>
              </div>
            );
          })}
        </div>

        {/* Row 4: Tagline & Privacy badge */}
        <p className="mt-4 text-sm font-medium leading-relaxed text-[var(--charcoal)] sm:text-[15px]">
          {project.tagline}
        </p>

        {project.masked ? (
          <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--charcoal-muted)]">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Client project, details masked for privacy.
          </p>
        ) : null}

        {/* Row 5: Tech stack pills with authentic PNG icons */}
        <ul className="mt-3.5 flex flex-wrap gap-1.5" aria-label="Tech stack">
          {project.stack.slice(0, 4).map((tech) => (
            <li key={tech}>
              <TechBadge label={tech} />
            </li>
          ))}
          {project.stack.length > 4 ? (
            <li className="inline-flex items-center rounded-full border border-[var(--border-sage)] bg-white px-2.5 py-1 text-xs font-semibold text-[var(--charcoal-muted)]">
              +{project.stack.length - 4}
            </li>
          ) : null}
        </ul>
      </div>

      {/* Row 6: Bottom Conversion Footer */}
      <div className="relative z-10 mt-5 flex items-center justify-between border-t border-[var(--border-light)] pt-4">
        <span className="text-sm font-semibold text-[var(--deep-green)] transition-colors group-hover:text-[var(--emerald-accessible)]">
          {screenCount > 0
            ? `View case study & ${screenCount} screens`
            : 'Explore case study'}
        </span>
        <span
          aria-hidden="true"
          className={`inline-flex h-9 w-9 items-center justify-center rounded-full shadow-xs transition-all duration-200 ${ctaCircleClass}`}
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </span>
      </div>
    </div>
  );
}
