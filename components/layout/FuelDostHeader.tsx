'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Menu, X } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { getWhatsAppUrl, siteConfig } from '@/content/site';

const SECTION_LINKS = [
  { id: 'driving-journey', label: 'Journey', num: '01' },
  { id: 'screen-tour', label: 'Screens', num: '02' },
  { id: 'behind-product', label: 'Product', num: '03' },
  { id: 'work-together', label: 'Connect', num: '04' },
] as const;

const PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.fueldost.fuel_dost';
const LIVE_SITE_URL = 'https://fueldostwebsite.vercel.app/';

export function FuelDostHeader() {
  const prefersReduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('driving-journey');
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScrollY = useRef(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Scroll-hide when scrolling down past hero threshold; reveal when scrolling up or near top
  useEffect(() => {
    lastScrollY.current = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 24);

      if (menuOpen || currentY <= 80) {
        setHidden(false);
      } else {
        const delta = currentY - lastScrollY.current;
        if (delta > 6) {
          setHidden(true);
        } else if (delta < -6) {
          setHidden(false);
        }
      }

      lastScrollY.current = currentY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [menuOpen]);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sections = SECTION_LINKS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    setMenuOpen(true);
    setHidden(false);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeMenu = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog?.open) dialog.close();
    setMenuOpen(false);
    document.body.style.overflow = '';
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setMenuOpen(false);
      document.body.style.overflow = '';
      triggerRef.current?.focus();
    };
    dialog.addEventListener('close', onClose);
    return () => {
      dialog.removeEventListener('close', onClose);
      document.body.style.overflow = '';
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      <header
        data-hidden={hidden ? 'true' : 'false'}
        data-scrolled={scrolled ? 'true' : 'false'}
        className={`fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4 lg:px-8 ${
          prefersReduced ? '' : 'transition-all duration-300 ease-out'
        } ${
          hidden
            ? 'pointer-events-none -translate-y-[120%] opacity-0'
            : 'pointer-events-none translate-y-0 opacity-100'
        }`}
      >
        <div
          className={`pointer-events-auto mx-auto flex max-w-[1240px] items-center justify-between gap-2 rounded-full border px-2.5 py-2 backdrop-blur-md sm:gap-4 sm:px-3.5 sm:py-2 ${
            prefersReduced ? '' : 'transition-colors duration-300'
          } ${
            scrolled
              ? 'border-[#CEFF63]/30 bg-[#0B2C1E]/95 shadow-[0_18px_42px_-12px_rgba(0,0,0,0.58)]'
              : 'border-white/15 bg-[#0F3323]/88 shadow-[0_14px_34px_-12px_rgba(0,0,0,0.45)]'
          }`}
        >
          {/* Left: Back to Work button + FuelDost context badge */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <Link
              href="/work"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 text-xs font-semibold text-[#EDF7F0] transition-colors hover:border-[#CEFF63]/55 hover:bg-white/14 hover:text-[#CEFF63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] sm:px-3.5 sm:text-[13px]"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Back to Work</span>
              <span className="sm:hidden">Work</span>
            </Link>

            <span aria-hidden="true" className="hidden h-5 w-px bg-white/15 sm:block" />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top of FuelDost case study"
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-full px-1.5 text-left transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63]"
            >
              <Image
                src="/projects/fueldost/logo.png"
                alt=""
                width={24}
                height={24}
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span className="font-display text-sm font-bold tracking-tight text-[#CEFF63] sm:text-[15px]">
                FuelDost
              </span>
            </button>
          </div>

          {/* Center: Contextual page section jump links (Desktop) */}
          <nav
            aria-label="FuelDost case study sections"
            className="hidden items-center gap-1 lg:flex"
          >
            {SECTION_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative inline-flex min-h-[38px] items-center rounded-full px-3.5 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] ${
                    isActive
                      ? 'text-[#CEFF63]'
                      : 'text-[#C8DFCF] hover:text-[#F7FAF4]'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-3.5 right-3.5 h-[2px] rounded-full bg-[#CEFF63]"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Right: Lime CTA (Desktop) & Menu trigger (Mobile/Tablet) */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-[40px] items-center justify-center gap-1.5 rounded-full bg-[#CEFF63] px-5 text-[13px] font-semibold text-[#0B2C1E] shadow-[0_10px_24px_-8px_rgba(206,255,99,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#DCFF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] sm:inline-flex"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>

            <button
              ref={triggerRef}
              type="button"
              onClick={openMenu}
              aria-expanded={menuOpen}
              aria-controls="fueldost-mobile-menu"
              aria-label="Open FuelDost page menu"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#CEFF63] px-3.5 text-xs font-semibold text-[#0B2C1E] transition-colors hover:bg-[#DCFF88] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CEFF63] lg:hidden"
            >
              <Menu className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* Dark Forest-Green Mobile / Tablet Menu Dialog */}
      <dialog
        id="fueldost-mobile-menu"
        ref={dialogRef}
        aria-label="FuelDost navigation"
        className="m-0 h-dvh max-h-dvh w-full max-w-full bg-[#092418]/96 p-0 text-[#F7FAF4] backdrop-blur-md backdrop:bg-black/60 lg:hidden"
      >
        <div className="flex h-full flex-col justify-between px-5 py-5">
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
              <div className="flex items-center gap-2.5">
                <Image
                  src="/projects/fueldost/logo.png"
                  alt=""
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
                <span className="font-display text-lg font-bold text-[#CEFF63]">
                  FuelDost
                </span>
              </div>
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation menu"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 bg-white/8 text-[#F7FAF4] hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-[#CEFF63]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#97C2A7]">
              On this page
            </p>
            <nav aria-label="Case study sections" className="mt-2.5">
              <ul className="space-y-1.5">
                {SECTION_LINKS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={closeMenu}
                      className="flex min-h-[48px] items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 font-display text-lg font-semibold text-[#F7FAF4] transition-colors hover:border-[#CEFF63]/45 hover:text-[#CEFF63]"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs font-semibold text-[#97C2A7]">
                        {item.num}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex min-h-[46px] items-center justify-between rounded-full border border-white/20 bg-white/8 px-5 text-sm font-semibold text-[#F7FAF4]"
              >
                <span>Get it on Google Play</span>
                <ArrowUpRight className="h-4 w-4 text-[#CEFF63]" aria-hidden="true" />
              </a>
              <a
                href={LIVE_SITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="inline-flex min-h-[46px] items-center justify-between rounded-full border border-white/20 bg-white/8 px-5 text-sm font-semibold text-[#F7FAF4]"
              >
                <span>Visit product site</span>
                <ArrowUpRight className="h-4 w-4 text-[#CEFF63]" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="space-y-3 border-t border-white/12 pt-5">
            <Link
              href="/contact"
              onClick={closeMenu}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#CEFF63] px-6 text-sm font-semibold text-[#0B2C1E]"
            >
              <span>Start a project</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={getWhatsAppUrl(
                'Hi Dilshad, I saw FuelDost on the MDP Solutions website and would like to enquire about a project.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-semibold text-[#F7FAF4]"
            >
              <Image
                src="/icons/social/whatsapp.svg"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4 rounded-[4px] object-contain"
              />
              <span>WhatsApp</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 text-xs font-medium text-[#97C2A7]">
              <Link href="/work" onClick={closeMenu} className="hover:text-[#CEFF63]">
                ← All Work
              </Link>
              {siteConfig.nav.map((navItem) => (
                <Link
                  key={navItem.href}
                  href={navItem.href}
                  onClick={closeMenu}
                  className="hover:text-[#CEFF63]"
                >
                  {navItem.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
