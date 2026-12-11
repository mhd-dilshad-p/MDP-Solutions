'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BrandWordmark } from '@/components/BrandMark';
import { ButtonLink } from '@/components/ui/Button';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

export function Header() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();
  const isHome = pathname === '/';
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const updateVisibility = () => {
      setScrolled(window.scrollY > 18);
      if (!isHome) {
        setPastHero(true);
        return;
      }
      const hero = document.getElementById('hero-section');
      if (!hero) {
        setPastHero(window.scrollY > 420);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setPastHero(rect.bottom <= 96);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [isHome]);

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

  const showBar = !isHome || pastHero || isOpen;

  return (
    <>
      <AnimatePresence>
        {showBar ? (
          <motion.header
            key={isHome ? 'home-floating-header' : 'inner-sticky-header'}
            initial={
              isHome && !prefersReduced
                ? { y: -88, opacity: 0 }
                : false
            }
            animate={{ y: 0, opacity: 1 }}
            exit={
              isHome && !prefersReduced
                ? { y: -88, opacity: 0 }
                : { opacity: 0 }
            }
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className={`${
              isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
            } z-40 w-full px-3 pt-3 sm:px-6 sm:pt-4`}
          >
            <div
              className={`mx-auto flex max-w-[1180px] items-center justify-between gap-4 rounded-full border px-3.5 py-2 transition-all duration-300 sm:px-5 sm:py-2.5 ${
                scrolled
                  ? 'border-[var(--border-sage)] bg-[rgba(251,252,248,0.95)] shadow-[0_14px_34px_-12px_rgba(16,59,43,0.18)] backdrop-blur-md'
                  : 'border-[var(--border-sage)] bg-[rgba(251,252,248,0.9)] shadow-[0_8px_24px_-10px_rgba(16,59,43,0.12)] backdrop-blur-md'
              }`}
            >
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center rounded-full px-2.5 transition-opacity hover:opacity-85"
              >
                <BrandWordmark theme="light" size="md" showBadge={false} />
              </Link>

              {/* Desktop & Tablet floating capsule links + CTA */}
              <nav aria-label="Primary" className="hidden items-center gap-1.5 md:flex lg:gap-2">
                <ul className="flex items-center gap-0.5 rounded-full bg-[var(--mint)] p-1 ring-1 ring-[var(--border-sage)] lg:gap-1">
                  {siteConfig.nav.map((item) => {
                    const active = isRouteActive(item.href);
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          aria-current={active ? 'page' : undefined}
                          className={`inline-flex min-h-[38px] items-center whitespace-nowrap rounded-full px-3 text-sm font-medium transition-all duration-200 lg:px-4 ${
                            active
                              ? 'bg-[var(--emerald-accessible)] text-white shadow-[0_6px_14px_-4px_rgba(21,155,85,0.48)]'
                              : 'text-[var(--charcoal)] hover:bg-[var(--ivory)] hover:text-[var(--deep-green)]'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="ml-1 lg:ml-2">
                  <ButtonLink
                    href="/contact"
                    variant="primary"
                    className="min-h-[42px] whitespace-nowrap px-4 py-2 text-sm font-semibold lg:px-5"
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full border border-[var(--border-sage)] bg-[var(--mint)] px-3.5 text-sm font-semibold text-[var(--deep-green)] transition-colors hover:bg-[var(--soft-sage)] md:hidden"
              >
                <Menu className="h-4.5 w-4.5" aria-hidden="true" />
                <span>Menu</span>
              </button>
            </div>
          </motion.header>
        ) : null}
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
