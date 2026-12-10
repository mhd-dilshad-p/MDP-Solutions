import type { Metadata } from 'next';
import {
  Inter,
  Noto_Sans_Malayalam,
  Space_Grotesk,
} from 'next/font/google';
import { Footer } from '@/components/layout/Footer';
import { Header } from '@/components/layout/Header';
import { StickyMobileBar } from '@/components/layout/StickyMobileBar';
import { MotionProvider } from '@/components/motion/Primitives';
import { siteConfig } from '@/content/site';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const notoMalayalam = Noto_Sans_Malayalam({
  subsets: ['malayalam'],
  weight: ['400', '600'],
  display: 'swap',
  variable: '--font-malayalam',
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mdpsolutions.in';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'MDP Solutions | Flutter App and Website Developer, Kerala',
    template: '%s | MDP Solutions',
  },
  description:
    'Flutter mobile apps (Android and iOS), responsive websites, and admin dashboards built end to end by Mohammed Dilshad P in Kerala, India.',
  authors: [{ name: siteConfig.ownerName, url: siteConfig.externalPortfolioUrl }],
  creator: siteConfig.ownerName,
  publisher: siteConfig.brandName,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: [
      { url: '/brand/favicon.ico', sizes: 'any' },
      { url: '/brand/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/brand/icon-192.png', type: 'image/png', sizes: '192x192' },
    ],
    apple: [
      { url: '/brand/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: siteConfig.brandName,
    title: 'MDP Solutions | Flutter App and Website Developer, Kerala',
    description:
      'Flutter mobile apps (Android and iOS), websites, and admin dashboards built end to end by Mohammed Dilshad P.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MDP Solutions | Flutter App and Website Developer, Kerala',
    description:
      'Flutter mobile apps (Android and iOS), websites, and admin dashboards built end to end by Mohammed Dilshad P.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${notoMalayalam.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-[var(--ivory)] text-[var(--charcoal)]">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <StickyMobileBar />
        </MotionProvider>
      </body>
    </html>
  );
}
