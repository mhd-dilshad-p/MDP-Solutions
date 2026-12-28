'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandWordmark } from '@/components/BrandMark';
import { FuelDostHeader } from '@/components/layout/FuelDostHeader';
import { services } from '@/content/services';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

export function Header() {
  const pathname = usePathname();
  if (pathname === '/work/fueldost') {
    return <FuelDostHeader />;
  }
  return <DefaultHeader />;
}

function DefaultHeader() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const servicesMenuRef = useRef<HTMLLIElement>(null);
  const servicesCloseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const updateVisibility = () => {
      setScrolled(window.scrollY > 18);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
    };
  }, []);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    setIsOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setIsOpen(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    closeMenu();
    setServicesOpen(false);
  }, [pathname, closeMenu]);

  useEffect(() => {
    const handleOutsideAndEscape = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent) {
        if (e.key === 'Escape') {
          setServicesOpen(false);
        }
        return;
      }
      if (
        servicesMenuRef.current &&
        !servicesMenuRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideAndEscape);
    document.addEventListener('keydown', handleOutsideAndEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideAndEscape);
      document.removeEventListener('keydown', handleOutsideAndEscape);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      setIsOpen(false);
      document.body.style.overflow = '';
      triggerRef.current?.focus();
    };

    dialog.addEventListener('close', handleClose);
    return () => {
      dialog.removeEventListener('close', handleClose);
      document.body.style.overflow = '';
    };
  }, []);

  const isRouteActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const openServicesHover = () => {
    if (servicesCloseTimer.current) {
      clearTimeout(servicesCloseTimer.current);
      servicesCloseTimer.current = null;
    }
    setServicesOpen(true);
  };

  const closeServicesHover = () => {
    servicesCloseTimer.current = setTimeout(() => {
      setServicesOpen(false);
    }, 120);
  };

  const activeNavHref = siteConfig.nav.find((n) => isRouteActive(n.href))?.href ?? null;
  const underlineHref = hoveredHref ?? activeNavHref;

  return (
    <>
      <motion.header
        key="site-sticky-header"
        initial={prefersReduced ? false : { y: -14, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        data-scrolled={scrolled ? 'true' : 'false'}
        className={`pointer-events-none sticky top-0 z-40 w-full px-3 transition-all duration-300 sm:px-6 lg:px-8 ${
          scrolled ? 'pt-2 sm:pt-2.5' : 'pt-3 sm:pt-4'
        }`}
      >
        <div className="pointer-events-auto relative mx-auto max-w-[1280px]">
          {/* Subtle lime-green outer ambient halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-1 -bottom-1.5 top-1 -z-10 rounded-[52px] bg-[radial-gradient(ellipse_at_7%_80%,rgba(148,228,116,0.34),transparent_26%),radial-gradient(ellipse_at_94%_18%,rgba(130,222,98,0.36),transparent_28%)] blur-md"
          />

          {/* Subtle upper-right organic leaf wave crest peeking cleanly at shoulder edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-5 z-0 h-8 w-36 overflow-visible sm:right-6 sm:w-44"
          >
            <svg
              viewBox="0 0 180 34"
              fill="none"
              className="h-full w-full drop-shadow-[0_4px_10px_rgba(21,155,85,0.22)]"
            >
              <defs>
                <linearGradient id="navOuterCrestGrad" x1="0" y1="1" x2="1" y2="0">
                  <stop offset="0%" stopColor="#6CD65C" stopOpacity="0.88" />
                  <stop offset="55%" stopColor="#269A4B" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#0F5132" />
                </linearGradient>
              </defs>
              <path
                d="M12 24C44 6 88 2 132 10C152 14 166 20 176 28H12V24Z"
                fill="url(#navOuterCrestGrad)"
              />
              <path
                d="M28 21C58 8 96 6 138 14"
                stroke="#B8E5A0"
                strokeOpacity="0.72"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Floating Ivory Capsule */}
          <div
            className={`relative flex items-center justify-between gap-3 rounded-[48px] border px-3.5 py-2 transition-all duration-300 sm:px-5 sm:py-2.5 lg:px-6 lg:py-2.5 ${
              scrolled
                ? 'border-[#CEE0D3] bg-[#FBF8F1]/96 shadow-[0_18px_42px_-12px_rgba(16,59,43,0.22),0_6px_18px_-6px_rgba(15,81,50,0.12),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-xl'
                : 'border-[#DCE5DA] bg-[#FBF8F1]/92 shadow-[0_14px_34px_-12px_rgba(16,59,43,0.17),0_4px_12px_-4px_rgba(15,81,50,0.08),inset_0_1px_0_rgba(255,255,255,0.88)] backdrop-blur-lg'
            }`}
          >
            {/* Inner clipped organic left-bottom & upper-right green wave layers */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[48px]"
            >
              {/* Left-bottom silk emerald & lime wave wrapping lower-left curve */}
              <svg
                viewBox="0 0 280 72"
                fill="none"
                preserveAspectRatio="none"
                className="absolute bottom-0 left-0 h-[56px] w-[195px] sm:h-[66px] sm:w-[270px]"
              >
                <defs>
                  <linearGradient id="navLeftWaveBack" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#2EA54F" stopOpacity="0.88" />
                    <stop offset="48%" stopColor="#8DE46B" stopOpacity="0.58" />
                    <stop offset="100%" stopColor="#FBF8F1" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="navLeftWaveFront" x1="0" y1="0.2" x2="1" y2="1">
                    <stop offset="0%" stopColor="#177A3F" stopOpacity="0.95" />
                    <stop offset="55%" stopColor="#65D155" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#E7F0E4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 10C34 18 76 42 132 54C182 64 228 66 268 72H0V10Z"
                  fill="url(#navLeftWaveBack)"
                />
                <path
                  d="M0 24C26 34 62 52 114 62C154 69 192 70 226 72H0V24Z"
                  fill="url(#navLeftWaveFront)"
                />
                <path
                  d="M0 18C32 28 72 47 124 58C164 66 198 68 238 71"
                  stroke="#B8E5A0"
                  strokeOpacity="0.72"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Upper-right layered emerald & lime ribbon wave behind CTA */}
              <svg
                viewBox="0 0 260 72"
                fill="none"
                preserveAspectRatio="none"
                className="absolute right-0 top-0 h-[54px] w-[170px] sm:h-[64px] sm:w-[240px]"
              >
                <defs>
                  <linearGradient id="navRightWaveBack" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#1B8B46" stopOpacity="0.92" />
                    <stop offset="52%" stopColor="#7DE062" stopOpacity="0.62" />
                    <stop offset="100%" stopColor="#FBF8F1" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="navRightWaveFront" x1="1" y1="0" x2="0.1" y2="1">
                    <stop offset="0%" stopColor="#0F5132" stopOpacity="0.92" />
                    <stop offset="60%" stopColor="#52C44D" stopOpacity="0.42" />
                    <stop offset="100%" stopColor="#E7F0E4" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M52 0C92 10 132 28 178 36C216 42 244 48 260 56V0H52Z"
                  fill="url(#navRightWaveBack)"
                />
                <path
                  d="M96 0C132 10 168 24 210 30C234 33 250 38 260 44V0H96Z"
                  fill="url(#navRightWaveFront)"
                />
                <path
                  d="M78 2C116 14 156 30 202 36C228 40 246 44 260 50"
                  stroke="#B8E5A0"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                />
              </svg>
            </div>

            {/* LEFT: Original MDP Solutions Monogram Badge + Wordmark */}
            <Link
              href="/"
              className="relative z-10 inline-flex min-h-[42px] shrink-0 items-center rounded-full py-0.5 pr-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132]"
            >
              <BrandWordmark theme="light" size="md" showBadge />
            </Link>

            {/* CENTRE: Work, Services (with dropdown), About, Contact */}
            <nav
              aria-label="Primary"
              className="relative z-20 hidden items-center md:flex"
              onMouseLeave={() => setHoveredHref(null)}
            >
              <ul className="flex items-center gap-5 lg:gap-8 xl:gap-10">
                {siteConfig.nav.map((item) => {
                  const active = isRouteActive(item.href);
                  const showUnderline = underlineHref === item.href;
                  const isServices = item.href === '/services';

                  if (isServices) {
                    return (
                      <li
                        key={item.href}
                        ref={servicesMenuRef}
                        className="relative"
                        onMouseEnter={() => {
                          setHoveredHref(item.href);
                          openServicesHover();
                        }}
                        onMouseLeave={closeServicesHover}
                      >
                        <div className="relative inline-flex items-center gap-0.5 py-1.5">
                          <Link
                            href={item.href}
                            aria-current={active ? 'page' : undefined}
                            onClick={() => setServicesOpen(false)}
                            className={`inline-flex min-h-[36px] items-center font-display text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                              active || showUnderline
                                ? 'text-[#0F5132]'
                                : 'text-[#17231D] hover:text-[#0F5132]'
                            }`}
                          >
                            {item.label}
                          </Link>

                          <button
                            type="button"
                            onClick={() => setServicesOpen((o) => !o)}
                            aria-label="Toggle services dropdown"
                            aria-expanded={servicesOpen}
                            aria-haspopup="true"
                            className="inline-flex h-7 w-6 items-center justify-center rounded-md text-[#17231D] transition-colors hover:bg-[#E7F0E4] hover:text-[#0F5132] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0F5132]"
                          >
                            <ChevronDown
                              aria-hidden="true"
                              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                servicesOpen ? 'rotate-180' : ''
                              }`}
                              strokeWidth={2.2}
                            />
                          </button>

                          {showUnderline ? (
                            <motion.span
                              layoutId={prefersReduced ? undefined : 'nav-active-underline'}
                              transition={{
                                type: 'spring',
                                stiffness: 460,
                                damping: 34,
                              }}
                              className="absolute bottom-0 left-0 right-1 h-[3px] rounded-full bg-[linear-gradient(90deg,#25A84B_0%,#5EE24E_100%)] shadow-[0_2px_8px_rgba(37,168,75,0.45)]"
                            />
                          ) : null}
                        </div>

                        {/* Floating Ivory Services Dropdown Panel */}
                        <AnimatePresence>
                          {servicesOpen ? (
                            <motion.div
                              initial={prefersReduced ? false : { opacity: 0, y: 8, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={prefersReduced ? undefined : { opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                              className="absolute left-1/2 top-full z-50 mt-2.5 w-[310px] -translate-x-1/2 rounded-2xl border border-[#DCE5DA] bg-[#FBF8F1]/98 p-2.5 shadow-[0_22px_48px_-14px_rgba(16,59,43,0.24)] backdrop-blur-xl"
                            >
                              <ul className="space-y-1">
                                {services.map((srv) => (
                                  <li key={srv.id}>
                                    <Link
                                      href={`/services#${srv.id}`}
                                      onClick={() => setServicesOpen(false)}
                                      className="flex items-start gap-2.5 rounded-xl px-3 py-2 transition-colors hover:bg-[#E7F0E4]/80 focus-visible:outline-2 focus-visible:outline-[#0F5132]"
                                    >
                                      <span className="mt-0.5 inline-flex shrink-0 rounded-full bg-[#DCEFE2] px-2 py-0.5 font-display text-[11px] font-bold text-[#0F5132]">
                                        {srv.number}
                                      </span>
                                      <span className="min-w-0">
                                        <span className="block font-display text-sm font-semibold text-[#17231D]">
                                          {srv.title}
                                        </span>
                                        <span className="block truncate text-xs text-[#42544B]">
                                          {srv.summary}
                                        </span>
                                      </span>
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-2 border-t border-[#DCE5DA] pt-2">
                                <Link
                                  href="/services"
                                  onClick={() => setServicesOpen(false)}
                                  className="flex items-center justify-between rounded-xl px-3 py-2 font-display text-xs font-bold uppercase tracking-wider text-[#0F5132] transition-colors hover:bg-[#E7F0E4]"
                                >
                                  <span>Explore all services</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </Link>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        className={`relative inline-flex min-h-[38px] items-center py-1.5 font-display text-[15px] font-semibold tracking-[-0.01em] transition-colors duration-200 ${
                          active || showUnderline
                            ? 'text-[#0F5132]'
                            : 'text-[#17231D] hover:text-[#0F5132]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {showUnderline ? (
                          <motion.span
                            layoutId={prefersReduced ? undefined : 'nav-active-underline'}
                            transition={{
                              type: 'spring',
                              stiffness: 460,
                              damping: 34,
                            }}
                            className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-[linear-gradient(90deg,#25A84B_0%,#5EE24E_100%)] shadow-[0_2px_8px_rgba(37,168,75,0.45)]"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* RIGHT: Single Prominent Forest-Green "Start a Project ↗" Pill */}
            <div className="relative z-10 flex items-center gap-2">
              <Link
                href="/contact"
                className="group hidden min-h-[42px] items-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(135deg,#187B43_0%,#0F5132_54%,#0A3B24_100%)] px-5 py-2.5 font-display text-sm font-semibold text-white shadow-[0_12px_24px_-8px_rgba(15,81,50,0.48),0_2px_8px_rgba(184,229,160,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_28px_-6px_rgba(15,81,50,0.58)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F5132] md:inline-flex lg:px-6"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>

              {/* Mobile Compact Menu Trigger */}
              <button
                ref={triggerRef}
                type="button"
                onClick={openMenu}
                aria-label="Open navigation menu"
                aria-expanded={isOpen}
                aria-controls="mobile-nav-dialog"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#187B43_0%,#0F5132_60%,#0A3B24_100%)] px-4 text-sm font-semibold text-white shadow-[0_10px_20px_-8px_rgba(15,81,50,0.48)] transition-transform active:scale-95 md:hidden"
              >
                <Menu className="h-4 w-4" aria-hidden="true" />
                <span>Menu</span>
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Premium Ivory Floating Dropdown Navigation Dialog */}
      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        aria-label="Mobile navigation"
        className="fixed inset-x-0 top-0 m-0 mx-auto mt-[76px] max-h-[calc(100dvh-96px)] w-[calc(100%-24px)] max-w-[460px] overflow-y-auto rounded-[32px] border border-[#DCE5DA] bg-[#FBF8F1] p-0 text-[#17231D] shadow-[0_26px_60px_-14px_rgba(16,59,43,0.34)] backdrop:bg-[#072B1E]/45 backdrop:backdrop-blur-xs"
      >
        <div className="relative overflow-hidden p-5 sm:p-6">
          {/* Subtle matching organic wave in corner of mobile panel */}
          <svg
            aria-hidden="true"
            viewBox="0 0 260 80"
            fill="none"
            className="pointer-events-none absolute bottom-0 right-0 h-20 w-56 opacity-50"
          >
            <path
              d="M30 80C95 54 148 56 260 12V80H30Z"
              fill="#B8E5A0"
              fillOpacity="0.45"
            />
          </svg>

          <div className="relative z-10 flex items-center justify-between border-b border-[#DCE5DA] pb-4">
            <Link
              href="/"
              onClick={closeMenu}
              className="inline-flex min-h-[44px] items-center"
            >
              <BrandWordmark theme="light" size="sm" showBadge />
            </Link>

            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close navigation menu"
              autoFocus
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#DCE5DA] bg-[#E7F0E4] text-[#0F5132] transition-colors hover:bg-[#D8EBDD]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation links" className="relative z-10 mt-4">
            <ul className="flex flex-col gap-1.5">
              {siteConfig.nav.map((item) => {
                const active = isRouteActive(item.href);
                const isServices = item.href === '/services';
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? 'page' : undefined}
                      className={`flex min-h-[48px] items-center justify-between rounded-2xl px-4 font-display text-lg font-semibold tracking-tight transition-colors ${
                        active
                          ? 'bg-[#0F5132] text-white shadow-sm'
                          : 'text-[#17231D] hover:bg-[#E7F0E4]/85 hover:text-[#0F5132]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="h-2 w-2 rounded-full bg-[#B8E5A0]"
                        />
                      ) : (
                        <ArrowUpRight className="h-4 w-4 opacity-50" aria-hidden="true" />
                      )}
                    </Link>

                    {isServices ? (
                      <ul className="mt-1 space-y-1 pl-4">
                        {services.map((srv) => (
                          <li key={srv.id}>
                            <Link
                              href={`/services#${srv.id}`}
                              onClick={closeMenu}
                              className="flex min-h-[38px] items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-medium text-[#42544B] transition-colors hover:bg-[#E7F0E4]/65 hover:text-[#0F5132]"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-[#159B55]" aria-hidden="true" />
                              <span>{srv.title}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 mt-5 flex flex-col gap-2.5 border-t border-[#DCE5DA] pt-4">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#187B43_0%,#0F5132_60%,#0A3B24_100%)] px-6 py-3 font-display text-base font-semibold text-white shadow-[0_12px_24px_-8px_rgba(15,81,50,0.48)]"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#DCE5DA] bg-white px-5 py-2.5 text-sm font-semibold text-[#17231D]"
            >
              <Image
                src="/icons/social/whatsapp.svg"
                alt=""
                width={18}
                height={18}
                className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
              />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
