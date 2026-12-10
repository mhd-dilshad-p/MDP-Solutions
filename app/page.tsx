import { BuildInPublicSection } from '@/components/sections/BuildInPublicSection';
import { FeaturedWorkSection } from '@/components/sections/FeaturedWorkSection';
import { HeroSection } from '@/components/sections/HeroSection';
import { HomeCtaSection } from '@/components/sections/HomeCtaSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { ServicesPreviewSection } from '@/components/sections/ServicesPreviewSection';
import { TechMarquee } from '@/components/sections/TechMarquee';
import { projects } from '@/content/projects';
import { siteConfig } from '@/content/site';
import { warnDraftProjects } from '@/lib/project-media';

export default function HomePage() {
  warnDraftProjects(projects);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://mdpsolutions.in';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      name: siteConfig.brandName,
      url: siteUrl,
      description: siteConfig.hero.subline,
      areaServed: {
        '@type': 'Country',
        name: 'India',
      },
      founder: {
        '@type': 'Person',
        name: siteConfig.ownerName,
      },
      email: siteConfig.contact.email,
      sameAs: [
        ...siteConfig.socials.map((s) => s.href),
        siteConfig.externalPortfolioUrl,
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: siteConfig.ownerName,
      jobTitle: 'Flutter App and Website Developer',
      url: siteConfig.externalPortfolioUrl,
      worksFor: {
        '@type': 'Organization',
        name: siteConfig.brandName,
      },
      address: {
        '@type': 'PostalAddress',
        addressRegion: 'Kerala',
        addressCountry: 'IN',
      },
      sameAs: siteConfig.socials.map((s) => s.href),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroSection />
      <TechMarquee />
      <FeaturedWorkSection />
      <ServicesPreviewSection />
      <ProcessSection />
      <BuildInPublicSection />
      <HomeCtaSection />
    </>
  );
}
