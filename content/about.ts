export interface JourneyEntry {
  readonly id: string;
  readonly period: string;
  readonly label: string;
  readonly title: string;
  readonly description: string;
  readonly highlights: readonly string[];
}

export interface CapabilityIcon {
  readonly src: string;
  readonly alt: string;
}

export interface CapabilitySlide {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly description: string;
  readonly icons: readonly CapabilityIcon[];
}

export interface RuntimeTool {
  readonly name: string;
  readonly logo: string;
  readonly invertOnDark?: boolean;
  readonly wide?: boolean;
  readonly role: string;
}

export interface RuntimeGroup {
  readonly id: string;
  readonly code: string;
  readonly category: string;
  readonly subtitle: string;
  readonly tools: readonly RuntimeTool[];
}

export type WorkflowStage = 'Plan & Design' | 'Develop' | 'Test' | 'Deliver';

export interface WorkflowTool {
  readonly id: string;
  readonly step: string;
  readonly stage: WorkflowStage;
  readonly name: string;
  readonly logo: string;
  readonly role: string;
  readonly description: string;
}

export interface PhilosophyPrinciple {
  readonly number: string;
  readonly title: string;
  readonly summary: string;
  readonly description: string;
  readonly iconName: 'compass' | 'code' | 'users' | 'trending';
}

export interface Testimonial {
  readonly id: string;
  readonly quote: string;
  readonly name: string;
  readonly role: string;
  readonly project: string;
  readonly category: string;
  readonly verifiedUrl?: string;
}

export interface ExpectationItem {
  readonly title: string;
  readonly description: string;
  readonly iconName: 'message' | 'eye' | 'lightbulb' | 'shield';
}

export const aboutJourney: readonly JourneyEntry[] = [
  {
    id: 'zoople',
    period: '2025 – 2026',
    label: 'Training & Internship',
    title: 'Zoople Technologies, Kerala',
    description:
      'Completed the Flutter Development Program and internship in Kerala, focusing on Dart, clean UI architecture, state management, and real-world mobile app delivery.',
    highlights: ['Flutter & Dart', 'State Management', 'Clean Architecture'],
  },
  {
    id: 'products',
    period: 'Independent Products',
    label: 'MDP Solutions',
    title: 'Designing & shipping own products',
    description:
      'Built and operated original products end to end—including FuelDost (live on Google Play), Havlo, Alizo, Nadodi Travels, and Clenza—covering UX, code, cloud backend, and publishing.',
    highlights: ['FuelDost (Live)', 'Havlo', 'Alizo', 'Nadodi Travels', 'Clenza'],
  },
  {
    id: 'client-systems',
    period: 'Client Work',
    label: 'Business Systems',
    title: 'Tailored apps & accounting tools',
    description:
      'Delivered masked client platforms across trade accounting, service dispatch, and travel operations—including Vilavo, Aqua Kair Service Suite, and Adam Travels booking generator.',
    highlights: ['Vilavo', 'Aqua Kair', 'Adam Travels'],
  },
  {
    id: 'collaborations',
    period: 'Team Collaborations',
    label: 'Frontend Delivery',
    title: 'Flutter UI built for other teams',
    description:
      'Partnered with external product teams to implement responsive Flutter frontends across AI assistants, travel booking, cinema ticketing, and retail experiences.',
    highlights: ['Mindora', 'Agri-tech AI', 'Tripmate', 'Aeronest', 'Cinego', 'JF Cloths'],
  },
];

export const capabilitySlides: readonly CapabilitySlide[] = [
  {
    id: 'flutter-dev',
    tag: 'Core Craft',
    title: 'Flutter Development',
    description:
      'Single-codebase applications crafted with clean widget structure, predictable state management, and smooth frame rates.',
    icons: [{ src: '/icons/tech/flutter.png', alt: 'Flutter' }],
  },
  {
    id: 'mobile-app',
    tag: 'Android & iOS',
    title: 'Mobile App Development',
    description:
      'End-to-end consumer, delivery, booking, and utility apps designed for thumb-friendly navigation and store readiness.',
    icons: [
      { src: '/icons/tech/apple-dark.svg', alt: 'Apple iOS' },
      { src: '/icons/tech/android.png', alt: 'Android' },
    ],
  },
  {
    id: 'website-dev',
    tag: 'Responsive Web',
    title: 'Website Development',
    description:
      'Fast, accessible marketing sites and web apps built with Next.js, TypeScript, and Flutter Web for phones and desktops.',
    icons: [
      { src: '/icons/tech/nextjs.svg', alt: 'Next.js' },
      { src: '/icons/tech/chrome.svg', alt: 'Web Browser' },
    ],
  },
  {
    id: 'admin-dashboards',
    tag: 'Operations',
    title: 'Admin Dashboard Development',
    description:
      'Clear control panels for orders, technicians, reporting, PDF exports, and role-based workflows across web and tablet.',
    icons: [
      { src: '/icons/tech/react.svg', alt: 'React' },
      { src: '/icons/tech/database.png', alt: 'Structured Data' },
    ],
  },
  {
    id: 'backend-integration',
    tag: 'Cloud & Auth',
    title: 'Backend Integration',
    description:
      'Reliable Firebase and Supabase setups with authentication, structured data models, security rules, and cloud sync.',
    icons: [
      { src: '/icons/tech/firebase.png', alt: 'Firebase' },
      { src: '/icons/tech/supabase.png', alt: 'Supabase' },
    ],
  },
  {
    id: 'api-integration',
    tag: 'Connectivity',
    title: 'API Integration',
    description:
      'Clean REST, Realtime, Maps, and notification integrations engineered with graceful loading, offline, and error handling.',
    icons: [
      { src: '/icons/tech/google-maps.png', alt: 'Google Maps API' },
      { src: '/icons/tech/database.png', alt: 'REST & Realtime APIs' },
    ],
  },
  {
    id: 'product-dev',
    tag: 'End to End',
    title: 'Product Development',
    description:
      'Taking raw ideas from scope and screen flows through iterative builds, launch publishing, and post-launch care.',
    icons: [
      { src: '/icons/tech/flutter.png', alt: 'Flutter' },
      { src: '/icons/tech/playstore.png', alt: 'Google Play Launch' },
    ],
  },
];

export const runtimeGroups: readonly RuntimeGroup[] = [
  {
    id: 'flutter-ecosystem',
    code: 'LAYER 01',
    category: 'Flutter Ecosystem',
    subtitle: 'Cross-platform UI, state, and architecture foundation.',
    tools: [
      {
        name: 'Flutter',
        logo: '/icons/tech/flutter.png',
        role: 'Unified UI framework for Android, iOS, and web surfaces.',
      },
      {
        name: 'Dart',
        logo: '/icons/tech/dart.png',
        role: 'Strongly typed language keeping app logic fast and predictable.',
      },
      {
        name: 'Provider / Riverpod / BLoC',
        logo: '/icons/tech/flutter.png',
        role: 'Structured state management for maintainable feature flows.',
      },
    ],
  },
  {
    id: 'backend-cloud',
    code: 'LAYER 02',
    category: 'Backend & Cloud',
    subtitle: 'Data, authentication, realtime updates, and APIs.',
    tools: [
      {
        name: 'Firebase',
        logo: '/icons/tech/firebase.png',
        role: 'Auth, Firestore sync, hosting, and cloud backup for live apps.',
      },
      {
        name: 'Supabase',
        logo: '/icons/tech/supabase.png',
        role: 'Relational Postgres backend powering multi-surface platforms.',
      },
      {
        name: 'REST & Realtime APIs',
        logo: '/icons/tech/database.png',
        role: 'Live order tracking, third-party services, and structured data.',
      },
    ],
  },
  {
    id: 'platforms',
    code: 'LAYER 03',
    category: 'Platforms',
    subtitle: 'Target devices shipped and tested carefully.',
    tools: [
      {
        name: 'Android',
        logo: '/icons/tech/android-light.svg',
        role: 'Production builds published to Google Play and direct devices.',
      },
      {
        name: 'iOS',
        logo: '/icons/tech/apple-light.png',
        role: 'Adaptive layouts and native feel ready for Apple devices.',
      },
      {
        name: 'Web',
        logo: '/icons/tech/chrome.svg',
        role: 'Responsive browser experiences across mobile, tablet, and desktop.',
      },
    ],
  },
  {
    id: 'web-infra',
    code: 'LAYER 04',
    category: 'Web Infrastructure',
    subtitle: 'Modern frontend stack for fast public sites and dashboards.',
    tools: [
      {
        name: 'Next.js',
        logo: '/icons/tech/nextjs.svg',
        invertOnDark: true,
        role: 'App Router architecture for SEO-ready marketing and web apps.',
      },
      {
        name: 'TypeScript',
        logo: '/icons/tech/react.svg',
        role: 'Strict typing and clean React component engineering.',
      },
      {
        name: 'Vercel',
        logo: '/icons/tech/vercel-light-text.png',
        wide: true,
        role: 'Zero-friction production deployments and global edge delivery.',
      },
    ],
  },
];

export const workflowStages: readonly WorkflowStage[] = [
  'Plan & Design',
  'Develop',
  'Test',
  'Deliver',
];

export const workflowTools: readonly WorkflowTool[] = [
  {
    id: 'figma',
    step: '01',
    stage: 'Plan & Design',
    name: 'Figma',
    logo: '/icons/tech/figma.svg',
    role: 'UI/UX Design',
    description:
      'Wireframing screen flows, component systems, and clean visual hierarchies before writing code.',
  },
  {
    id: 'canva',
    step: '02',
    stage: 'Plan & Design',
    name: 'Canva',
    logo: '/icons/tech/canva.svg',
    role: 'Visual Content',
    description:
      'Preparing crisp graphics, store banners, and clean visual assets for launches and social updates.',
  },
  {
    id: 'vscode',
    step: '03',
    stage: 'Develop',
    name: 'VS Code',
    logo: '/icons/tech/vscode.png',
    role: 'Development',
    description:
      'Primary IDE for Dart, Flutter, TypeScript, and Next.js engineering with fast debugging workflows.',
  },
  {
    id: 'antigravity',
    step: '04',
    stage: 'Develop',
    name: 'Antigravity',
    logo: '/icons/tech/antigravity.png',
    role: 'AI-Assisted Development',
    description:
      'Accelerating research, refactoring, and structured UI reviews while keeping architecture clean.',
  },
  {
    id: 'chrome-devtools',
    step: '05',
    stage: 'Test',
    name: 'Chrome DevTools',
    logo: '/icons/tech/chrome.svg',
    role: 'Testing & Debugging',
    description:
      'Inspecting responsive breakpoints, layout shifts, accessibility contrast, and runtime performance.',
  },
  {
    id: 'nodejs',
    step: '06',
    stage: 'Deliver',
    name: 'Node.js',
    logo: '/icons/tech/nodejs.svg',
    role: 'Development Tooling',
    description:
      'Running build pipelines, asset optimization scripts, and server-side Next.js API routes.',
  },
  {
    id: 'python',
    step: '07',
    stage: 'Deliver',
    name: 'Python',
    logo: '/icons/tech/python.svg',
    role: 'Scripting & Utilities',
    description:
      'Automating repetitive project tasks, data formatting, and lightweight utility tooling.',
  },
];

export const philosophyPrinciples: readonly PhilosophyPrinciple[] = [
  {
    number: '01',
    title: 'Product-first Thinking',
    summary: 'Real business problems before extra features.',
    description:
      'Focus on solving real business problems rather than simply adding features. Every screen, flow, and interaction earns its place by making the product clearer and more useful.',
    iconName: 'compass',
  },
  {
    number: '02',
    title: 'Clean Engineering',
    summary: 'Structured code built to last.',
    description:
      'Build maintainable, scalable and reliable software with thoughtful architecture—so adding a new feature six months later feels effortless instead of fragile.',
    iconName: 'code',
  },
  {
    number: '03',
    title: 'User-focused Design',
    summary: 'Practical, calm, and accessible UX.',
    description:
      'Create intuitive, accessible and practical digital experiences with clear typography, forgiving touch targets, and responsive layouts that feel right on every screen.',
    iconName: 'users',
  },
  {
    number: '04',
    title: 'Long-term Thinking',
    summary: 'Built for life after launch day.',
    description:
      'Consider performance, maintainability and future growth beyond the initial launch—keeping dependencies lean, data models clean, and updates predictable.',
    iconName: 'trending',
  },
];

/**
 * Add genuine, verified client testimonials here when available.
 * Keep empty rather than inventing reviews, ratings, or quotes.
 */
export const verifiedTestimonials: readonly Testimonial[] = [];

export const whatYouCanExpect: readonly ExpectationItem[] = [
  {
    title: 'Clear Communication',
    description:
      'Plain-English updates and honest answers—no confusing jargon or disappearing mid-project.',
    iconName: 'message',
  },
  {
    title: 'Transparent Progress',
    description:
      'Regular working builds you can open on your own phone or browser to review real progress.',
    iconName: 'eye',
  },
  {
    title: 'Thoughtful Solutions',
    description:
      'Practical scope decisions built around your users and goals without unnecessary complexity.',
    iconName: 'lightbulb',
  },
  {
    title: 'Reliable Delivery',
    description:
      'Clean code handover, tested responsive layouts, and dependable support after launch.',
    iconName: 'shield',
  },
];
