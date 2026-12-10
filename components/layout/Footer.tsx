import Link from 'next/link';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { BrandWordmark } from '@/components/BrandMark';
import { Container } from '@/components/ui/Section';
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from '@/content/site';

export function Footer() {
  return (
    <footer
      data-band="deep-green"
      className="border-t border-[var(--border-dark)] bg-[var(--deep-green)] pb-24 pt-14 text-[var(--ivory)] sm:pb-16 sm:pt-20 md:pb-14"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block rounded-xl" aria-label="MDP Solutions home">
              <BrandWordmark theme="dark" size="lg" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--soft-sage)] sm:text-base">
              {siteConfig.footer.blurb}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--soft-sage)]">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link
                    href="/"
                    className="link-wipe inline-flex min-h-[36px] items-center text-sm text-[var(--ivory)]"
                  >
                    Home
                  </Link>
                </li>
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="link-wipe inline-flex min-h-[36px] items-center text-sm text-[var(--ivory)]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--soft-sage)]">
                Direct
              </h2>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <a
                    href={getMailtoUrl('Project enquiry')}
                    className="link-wipe inline-flex min-h-[36px] items-center gap-2 break-words text-sm text-[var(--ivory)]"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{siteConfig.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe inline-flex min-h-[36px] items-center gap-2 text-sm text-[var(--ivory)]"
                  >
                    <MessageCircle
                      className="h-3.5 w-3.5 shrink-0"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--soft-sage)]">
                Profiles
              </h2>
              <ul className="mt-4 space-y-2.5">
                {siteConfig.socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-wipe inline-flex min-h-[36px] items-center gap-1.5 text-sm text-[var(--ivory)]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href={siteConfig.externalPortfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-wipe inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-[var(--mint)]"
                  >
                    <span>{siteConfig.externalPortfolioLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[var(--border-dark)] pt-6 text-xs text-[var(--soft-sage)] sm:flex-row sm:items-center sm:justify-between">
          <p>{siteConfig.copyright}</p>
          <p>
            {siteConfig.ownerName} · {siteConfig.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
