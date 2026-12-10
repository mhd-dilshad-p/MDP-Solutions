export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  includes: string[];
  idealFor: string;
}

export const services: ServiceItem[] = [
  {
    id: 'mobile-apps',
    number: '01',
    title: 'Mobile apps (Flutter)',
    summary: 'One codebase, Android and iOS, built to feel native.',
    includes: [
      'UI built from your design or from scratch',
      'State management (Provider, BLoC, or Riverpod)',
      'API and backend integration',
      'Play Store and App Store publishing support',
    ],
    idealFor: 'Consumer apps, delivery platforms, booking tools, and internal field apps.',
  },
  {
    id: 'websites-web-apps',
    number: '02',
    title: 'Websites and web apps',
    summary:
      'Fast, responsive sites and web apps that look right on every screen.',
    includes: [
      'Responsive design across phone, tablet, and desktop',
      'SEO basics and fast initial load',
      'Hosting setup on Vercel or Firebase',
      'Contact and enquiry flows built cleanly',
    ],
    idealFor: 'Company sites, product landing pages, and web-based tools.',
  },
  {
    id: 'admin-dashboards',
    number: '03',
    title: 'Admin dashboards',
    summary: 'See and control your whole business from one screen.',
    includes: [
      'Role-based access for owners, staff, and partners',
      'Reports and PDF export',
      'Live data updates without manual refresh',
      'Mobile-friendly layouts for checking numbers on the go',
    ],
    idealFor: 'Operations teams, store owners, dispatchers, and accountants.',
  },
  {
    id: 'backend-maintenance',
    number: '04',
    title: 'Backend and maintenance',
    summary: 'Firebase or Supabase set up properly, then kept healthy.',
    includes: [
      'Authentication and secure access rules',
      'Database design and structured queries',
      'Realtime sync and push notifications',
      'Bug fixes and updates after launch',
    ],
    idealFor: 'Products that need a dependable backend without hiring a separate team.',
  },
];
