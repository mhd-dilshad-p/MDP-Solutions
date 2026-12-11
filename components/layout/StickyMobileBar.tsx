'use client';

import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { ButtonLink } from '@/components/ui/Button';
import { getWhatsAppUrl } from '@/content/site';

export function StickyMobileBar() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  const isContactPage = pathname === '/contact';

  useEffect(() => {
    if (isContactPage) return;

    const handleScroll = () => {
      const threshold = pathname === '/' ? 420 : 140;
      setPastHero(window.scrollY > threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname, isContactPage]);

  useEffect(() => {
    if (isContactPage) return;

    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        setKeyboardOpen(true);
      }
    };

    const handleFocusOut = () => {
      setTimeout(() => {
        const active = document.activeElement?.tagName;
        if (active !== 'INPUT' && active !== 'TEXTAREA' && active !== 'SELECT') {
          setKeyboardOpen(false);
        }
      }, 120);
    };

    const vv = window.visualViewport;
    const handleViewportResize = () => {
      if (!vv) return;
      const heightDiff = window.innerHeight - vv.height;
      if (heightDiff > 140) {
        setKeyboardOpen(true);
      } else {
        const active = document.activeElement?.tagName;
        if (active !== 'INPUT' && active !== 'TEXTAREA' && active !== 'SELECT') {
          setKeyboardOpen(false);
        }
      }
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    vv?.addEventListener('resize', handleViewportResize);

    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
      vv?.removeEventListener('resize', handleViewportResize);
    };
  }, [isContactPage]);

  if (isContactPage || !pastHero || keyboardOpen) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label="Quick project actions"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border-sage)] bg-[rgba(251,252,248,0.96)] px-3 pt-2.5 shadow-[0_-10px_28px_rgba(16,59,43,0.14)] backdrop-blur-md md:hidden"
      style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto flex max-w-md items-center gap-2.5">
        <ButtonLink
          href={getWhatsAppUrl()}
          external
          variant="outline-light"
          className="flex-1 justify-center bg-[var(--mint)] px-3 py-2.5 text-sm font-medium"
        >
          <Image
            src="/icons/social/whatsapp.svg"
            alt=""
            width={16}
            height={16}
            className="h-4 w-4 shrink-0 rounded-[4px] object-contain"
          />
          <span>WhatsApp</span>
        </ButtonLink>
        <ButtonLink
          href="/contact"
          variant="emerald"
          className="flex-1 justify-center px-3 py-2.5 text-sm font-semibold"
        >
          <span>Start a Project</span>
          <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
        </ButtonLink>
      </div>
    </div>
  );
}
