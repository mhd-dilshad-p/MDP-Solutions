'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandWordmark } from '@/components/BrandMark';
import { ButtonLink } from '@/components/ui/Button';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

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
  }, [pathname, closeMenu]);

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

  return (
    <>
      <AnimatePresence>
        <motion.header
          key="site-sticky-header"
          initial={prefersReduced ? false : { y: -12, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          data-scrolled={scrolled ? 'true' : 'false'}
          className={`sticky top-0 z-40 w-full border-b transition-all duration-300 ${
            scrolled
              ? 'border-[#DCE5DA] bg-[rgba(251,252,248,0.92)] shadow-[0_12px_30px_-14px_rgba(16,59,43,0.14)] backdrop-blur-xl'
              : 'border-[#DCE5DA]/70 bg-[rgba(251,252,248,0.82)] backdrop-blur-md'
          }`}
        >
          <div className="mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <Link
              href="/"
              className="group inline-flex min-h-[44px] items-center gap-3 rounded-full py-1 pr-2 transition-opacity hover:opacity-90"
            >
              <BrandWordmark theme="light" size="md" showBadge={false} />
              <span className="hidden items-center gap-1.5 rounded-full border border-[#DCE5DA] bg-[#E7F0E4]/90 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F5132] sm:inline-flex">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span
                    className={`absolute inline-flex h-full w-full rounded-full bg-[#159B55] opacity-70 ${
                      prefersReduced ? '' : 'animate-ping'
                    }`}
                  />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#159B55]" />
                </span>
                <span>Available</span>
              </span>
            </Link>

            {/* Desktop & Tablet animated pill track + CTA */}
            <nav
              aria-label="Primary"
              className="hidden items-center gap-2 md:flex lg:gap-3"
              onMouseLeave={() => setHoveredHref(null)}
            >
              <ul className="flex items-center gap-0.5 rounded-full border border-[#DCE5DA] bg-[#E7F0E4]/75 p-1">
                {siteConfig.nav.map((item) => {
                  const active = isRouteActive(item.href);
                  const highlighted = hoveredHref ? hoveredHref === item.href : active;

                  return (
                    <li key={item.href} className="relative">
                      <Link
                        href={item.href}
                        aria-current={active ? 'page' : undefined}
                        onMouseEnter={() => setHoveredHref(item.href)}
                        className={`relative z-10 inline-flex min-h-[38px] items-center whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                          highlighted
                            ? active
                              ? 'text-white'
                              : 'text-[#0F5132]'
                            : 'text-[var(--charcoal)] hover:text-[#0F5132]'
                        }`}
                      >
                        {highlighted ? (
                          <motion.span
                            layoutId={prefersReduced ? undefined : 'nav-sliding-pill'}
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            className={`absolute inset-0 -z-10 rounded-full ${
                              active
                                ? 'bg-[var(--emerald-accessible)] shadow-[0_6px_14px_-4px_rgba(21,155,85,0.48)]'
                                : 'bg-white shadow-xs ring-1 ring-[#DCE5DA]'
                            }`}
                          />
                        ) : null}
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div>
                <ButtonLink
                  href="/contact"
                  variant="primary"
                  className="group min-h-[42px] whitespace-nowrap px-4 py-2 text-sm font-semibold shadow-[0_10px_22px_-8px_rgba(15,81,50,0.45)] transition-transform duration-200 hover:-translate-y-0.5 lg:px-5"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </div>
            </nav>

            {/* Mobile compact menu trigger */}
            <button
              ref={triggerRef}
              type="button"
              onClick={openMenu}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              aria-controls="mobile-nav-dialog"
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[#DCE5DA] bg-[#E7F0E4] px-3.5 text-sm font-semibold text-[#0F5132] transition-colors hover:bg-[var(--soft-sage)] md:hidden"
            >
              <Menu className="h-4.5 w-4.5" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>

          {/* Scroll-linked emerald hairline progress bar */}
          {!prefersReduced ? (
            <motion.div
              aria-hidden="true"
              style={{ scaleX: smoothProgress, transformOrigin: '0% 50%' }}
              className="h-[2px] w-full bg-gradient-to-r from-[#0F5132] via-[#159B55] to-[#B8E5A0]"
            />
          ) : null}
        </motion.header>
      </AnimatePresence>

      <dialog
        ref={dialogRef}
        id="mobile-nav-dialog"
        aria-label="Mobile navigation"
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none border-0 bg-[var(--deep-green)] p-0 text-[var(--ivory)] backdrop:bg-[rgba(16,59,43,0.75)]"
      >
        <div className="flex min-h-dvh flex-col justify-between px-5 pb-8 pt-4">
          <div>
            <div className="flex items-center justify-between border-b border-[var(--border-dark)] pb-4">
              <Link
                href="/"
                onClick={closeMenu}
                className="inline-flex min-h-[44px] items-center gap-2.5 text-[var(--ivory)]"
              >
                <span className="font-display text-lg font-bold tracking-tight">
                  {siteConfig.brandName}
                </span>
              </Link>

              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                autoFocus
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[rgba(234,248,239,0.28)] bg-[rgba(234,248,239,0.1)] text-[var(--ivory)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation links" className="mt-8">
              <ul className="flex flex-col gap-2">
                <li>
                  <Link
                    href="/"
                    onClick={closeMenu}
                    aria-current={pathname === '/' ? 'page' : undefined}
                    className={`flex min-h-[56px] items-center justify-between rounded-2xl px-4 font-display text-3xl font-semibold tracking-tight transition-colors ${
                      pathname === '/'
                        ? 'bg-[var(--emerald-accessible)] text-white shadow-sm'
                        : 'text-[var(--mint)] hover:bg-[rgba(234,248,239,0.08)]'
                    }`}
                  >
                    <span>Home</span>
                    {pathname === '/' ? (
                      <span
                        aria-hidden="true"
                        className="h-2.5 w-2.5 rounded-full bg-[var(--mint)]"
                      />
                    ) : null}
                  </Link>
                </li>
                {siteConfig.nav.map((item) => {
                  const active = isRouteActive(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={closeMenu}
                        aria-current={active ? 'page' : undefined}
                        className={`flex min-h-[56px] items-center justify-between rounded-2xl px-4 font-display text-3xl font-semibold tracking-tight transition-colors ${
                          active
                            ? 'bg-[var(--emerald-accessible)] text-white shadow-sm'
                            : 'text-[var(--mint)] hover:bg-[rgba(234,248,239,0.08)]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active ? (
                          <span
                            aria-hidden="true"
                            className="h-2.5 w-2.5 rounded-full bg-[var(--mint)]"
                          />
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-[var(--border-dark)] pt-6">
            <ButtonLink
              href="/contact"
              variant="secondary"
              onClick={closeMenu}
              className="w-full justify-center py-3.5 text-base font-semibold"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={getWhatsAppUrl()}
              external
              variant="outline-dark"
              className="w-full justify-center py-3.5 text-base"
            >
              <Image
                src="/icons/social/whatsapp.svg"
                alt=""
                width={18}
                height={18}
                className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
              />
              Message on WhatsApp
            </ButtonLink>
            <p className="mt-2 text-center text-xs text-[var(--soft-sage)]">
              {siteConfig.ownerName} · {siteConfig.location}
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
