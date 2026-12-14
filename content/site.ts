export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: 'linkedin' | 'github' | 'instagram' | 'portfolio';
  isTodo?: boolean;
}

export interface BuildInPublicPost {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image?: string;
  href: string;
}

export const siteConfig = {
  brandName: 'MDP Solutions',
  ownerName: 'Mohammed Dilshad P',
  location: 'Kerala, India',
  tagline: 'Flutter apps and websites, built end to end.',
  availability: 'Open to new projects',
  responseTimeNote: 'I usually reply within 24 hours.',
  resumePath: '/Mohammed_Dilshad_P.pdf',
  externalPortfolioUrl: 'https://mohammeddilshad-p.vercel.app/',
  externalPortfolioLabel: 'Resume / Portfolio',
  copyright: '(c) 2026 MDP Solutions',

  contact: {
    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
      'mohammeddilshadputhukkudi@gmail.com',
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919778353618',
    whatsappPrefill:
      'Hi Dilshad, I found your contact on the MDP Solutions website and would like to enquire about a project.',
  },

  nav: [
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavItem[],

  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/mhd-dilshad-p',
      platform: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/mhd-dilshad-p',
      platform: 'github',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/',
      platform: 'instagram',
      isTodo: true,
    },
  ] satisfies SocialLink[],

  hero: {
    studioBadge: 'Digital Product Studio',
    headline: 'Ideas into digital reality.',
    subline:
      "From concept to launch, I design and build thoughtful mobile apps, websites and admin platforms for businesses and startups. Have a project in mind? Let's turn your idea into a product ready for the real world.",
    primaryCta: 'Start a project',
    secondaryCta: 'Explore my work',
    techEcosystem: [
      {
        id: 'flutter',
        name: 'Flutter',
        category: 'Framework',
        iconSrc: '/icons/tech/flutter.png',
        zone: 'upper',
      },
      {
        id: 'dart',
        name: 'Dart',
        category: 'Language',
        iconSrc: '/icons/tech/dart.png',
        zone: 'upper',
      },
      {
        id: 'firebase',
        name: 'Firebase',
        category: 'Backend',
        iconSrc: '/icons/tech/firebase.png',
        zone: 'upper',
      },
      {
        id: 'supabase',
        name: 'Supabase',
        category: 'Database',
        iconSrc: '/icons/tech/supabase.png',
        zone: 'upper',
      },
      {
        id: 'nextjs',
        name: 'Next.js',
        category: 'Web Stack',
        iconSrc: '/icons/tech/nextjs.svg',
        zone: 'left',
      },
      {
        id: 'react',
        name: 'React',
        category: 'Web UI',
        iconSrc: '/icons/tech/react.svg',
        zone: 'left',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        category: 'Runtime',
        iconSrc: '/icons/tech/nodejs.svg',
        zone: 'left',
      },
      {
        id: 'python',
        name: 'Python',
        category: 'Language',
        iconSrc: '/icons/tech/python.svg',
        zone: 'left',
      },
      {
        id: 'web',
        name: 'Web',
        category: 'Web Apps',
        iconSrc: '/icons/tech/chrome.svg',
        zone: 'left',
      },
      {
        id: 'android',
        name: 'Android',
        category: 'Platform',
        iconSrc: '/icons/tech/android.png',
        zone: 'right',
      },
      {
        id: 'ios',
        name: 'iOS',
        category: 'Platform',
        iconSrc: '/icons/tech/apple-dark.svg',
        zone: 'right',
      },
      {
        id: 'google-maps',
        name: 'Google Maps',
        category: 'APIs',
        iconSrc: '/icons/tech/google-maps.png',
        zone: 'right',
      },
      {
        id: 'google',
        name: 'Google',
        category: 'Cloud & Auth',
        iconSrc: '/icons/tech/google.png',
        zone: 'right',
      },
      {
        id: 'figma',
        name: 'Figma',
        category: 'Design',
        iconSrc: '/icons/tech/figma.svg',
        zone: 'left',
      },
      {
        id: 'vscode',
        name: 'VS Code',
        category: 'Editor',
        iconSrc: '/icons/tech/vscode.png',
        zone: 'left',
      },
      {
        id: 'vercel',
        name: 'Vercel',
        category: 'Hosting',
        iconSrc: '/icons/tech/vercel-dark.svg',
        zone: 'left',
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'Version Control',
        iconSrc: '/icons/tech/github.png',
        zone: 'left',
      },
      {
        id: 'canva',
        name: 'Canva',
        category: 'Design',
        iconSrc: '/icons/tech/canva.svg',
        zone: 'left',
      },
      {
        id: 'databases',
        name: 'Databases',
        category: 'Data',
        iconSrc: '/icons/tech/database.png',
        zone: 'right',
      },
    ] as const,
  },

  about: {
    headline: 'Building software that ships and holds up.',
    intro:
      "I'm Mohammed Dilshad P, a Flutter developer from Kerala. I build apps and websites from first idea to launch, and I run my own products too, so I know what it takes to ship and keep something alive. Trained at Zoople Technologies, I work with Flutter, Firebase and Supabase. If you have an idea or a problem to solve, tell me about it.",
    training:
      'Flutter Development Program and internship at Zoople Technologies, Kerala, 2025 to 2026',
    skills: [
      'Flutter',
      'Dart',
      'Firebase',
      'Supabase',
      'Google Maps API',
      'State management (Provider, BLoC, Riverpod)',
      'Clean architecture',
      'REST and Realtime APIs',
      'Next.js & TypeScript',
    ],
  },

  techMarquee: [
    'Flutter',
    'Dart',
    'Firebase',
    'Supabase',
    'Android',
    'iOS',
    'Next.js',
    'React',
    'Node.js',
    'Python',
    'Google Maps API',
    'Google',
    'Provider',
    'BLoC',
    'Riverpod',
    'Figma',
    'VS Code',
    'Chrome',
    'Canva',
    'Vercel',
    'GitHub',
    'Backend APIs',
  ],

  buildInPublic: {
    heading: 'Follow the builds.',
    description:
      'Progress clips, architecture notes, and product milestones shared as I build.',
    ctaLabel: 'Follow on Instagram',
    posts: [
      {
        id: 'bip-1',
        title: 'FuelDost v1 offline-first sync & guest mode',
        caption: 'How guest users try the app without login, then sync to cloud later.',
        tag: 'Flutter + Firebase',
        href: '/work/fueldost',
      },
      {
        id: 'bip-2',
        title: 'Multi-surface order routing in Alizo',
        caption: 'Keeping customer, store, and rider states aligned in real time.',
        tag: 'Supabase Realtime',
        href: '/work/alizo',
      },
      {
        id: 'bip-3',
        title: 'Designing Havlo for local Kerala providers',
        caption: 'Zero-warehouse hyperlocal discovery across food, crafts, and daily gigs.',
        tag: 'Product Design',
        href: '/work/havlo',
      },
      {
        id: 'bip-4',
        title: 'Building mobile-first accounting for fresh trade',
        caption: 'Fast daily vegetable weight entries and owner breakdowns in Vilavo.',
        tag: 'Flutter Web',
        href: '/work/vilavo',
      },
    ] satisfies BuildInPublicPost[],
  },

  footer: {
    blurb:
      'Mobile apps, websites, and admin dashboards designed and shipped by Mohammed Dilshad P in Kerala.',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const number = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const text = encodeURIComponent(
    customMessage ?? siteConfig.contact.whatsappPrefill
  );
  return `https://wa.me/${number}?text=${text}`;
}

export function getMailtoUrl(subject?: string): string {
  const base = `mailto:${siteConfig.contact.email}`;
  if (!subject) return base;
  return `${base}?subject=${encodeURIComponent(subject)}`;
}
