export type ProjectKind = 'client' | 'product' | 'collab';
export type ProjectCategory = 'mobile' | 'web' | 'dashboard';
export type ProjectStatus = 'live' | 'in-development' | 'paused' | 'delivered';

export interface ProjectFeature {
  title: string;
  text: string;
  screenshot?: string;
  frame?: 'phone' | 'browser';
}

export interface ProjectLinks {
  playStore?: string;
  live?: string;
  github?: string;
  privateRepo?: boolean;
  apkComingSoon?: boolean;
}

export interface Project {
  slug: string;
  name: string;
  workingNameTag?: boolean;
  tier: 1 | 2 | 3;
  kind: ProjectKind;
  category: ProjectCategory[];
  status: ProjectStatus;
  featured?: boolean;
  tagline: string;
  summary: string;
  overview?: string;
  problem?: string;
  role: string;
  surfaces?: string[];
  stack: string[];
  features: ProjectFeature[];
  challenges?: { title: string; text: string }[];
  outcome?: string;
  accentColors?: {
    primary: string;
    accent: string;
    surface: string;
    muted: string;
  };
  links: ProjectLinks;
  screenshots: string[];
  masked: boolean;
  draft?: boolean;
  missingNotes?: string[];
}

// Single constant so the working product name can be updated in one place.
export const HAVLO_WORKING_NAME = 'Havlo';

export const projects: Project[] = [
  {
    slug: 'fueldost',
    name: 'FuelDost',
    tier: 1,
    kind: 'product',
    category: ['mobile', 'web'],
    status: 'live',
    featured: true,
    tagline: 'Know your fuel cost before you drive.',
    summary:
      'End-to-end Flutter Android app and public product website to estimate trip fuel cost, log trips and refuels, track a monthly fuel budget, and manage vehicle service, insurance and PUC reminders. Works offline in guest mode; a free account unlocks multi-vehicle sync, route maps, trip history and cloud backup.',
    overview:
      'FuelDost pairs a production Android Flutter app (live on Google Play Store) with a dedicated public product website. Drivers can calculate trip costs or log refuels immediately in offline guest mode, and sign in later to unlock Firebase cloud backup, multi-vehicle management, route distance estimation, and analytics.',
    problem:
      'Most drivers only notice fuel overspending at the end of the month, and renewal dates for PUC, insurance, and periodic servicing are easily forgotten across multiple family vehicles.',
    role: 'Product design, Flutter app, public product website, Google Maps integration, Firebase backend, Play Store launch',
    surfaces: [
      'FuelDost Mobile App (Android / Play Store)',
      'FuelDost Public Website (fueldostwebsite.vercel.app)',
    ],
    stack: ['Flutter', 'Dart', 'Google Maps API', 'Firebase'],
    features: [
      {
        title: 'Smart Fuel Calculator',
        text: 'Switch between Budget to Range and Distance to Cost modes across Petrol, Diesel, CNG, and Electric vehicles, including a universal mode.',
        screenshot: 'home',
        frame: 'phone',
      },
      {
        title: 'Drive tab with live route estimation',
        text: 'Calculates map distance and estimated travel time automatically, paired with Eco-Drive guidance and a nearby fuel stations toggle.',
        screenshot: 'drive',
        frame: 'phone',
      },
      {
        title: 'Nearby Fuel Stations',
        text: 'Discover stations within a 2, 5, or 10 km radius with brand recognition and one-tap Google Maps directions.',
        screenshot: 'nearby',
        frame: 'phone',
      },
      {
        title: 'Records and trip history',
        text: 'Keep structured logs of every trip and fuel fill-up in one searchable timeline.',
        screenshot: 'records',
        frame: 'phone',
      },
      {
        title: 'Insights and PDF exports',
        text: 'Review cost per km, refuel patterns, and export clean PDF summaries.',
        screenshot: 'insights',
        frame: 'phone',
      },
      {
        title: 'Travel and Fuel Reports',
        text: 'Filter reports by custom date ranges with automatic previous-period comparisons.',
        screenshot: 'report',
        frame: 'phone',
      },
      {
        title: 'Monthly Fuel Budget',
        text: 'Visual budget gauge with an editable monthly spending limit so costs stay predictable.',
        screenshot: 'budget',
        frame: 'phone',
      },
      {
        title: 'Vehicle Reminders',
        text: 'Scheduled alerts for PUC, insurance, and service milestones at 30, 7, and 1-day intervals.',
        screenshot: 'reminders',
        frame: 'phone',
      },
      {
        title: 'My Vehicles garage',
        text: 'Manage multiple two-wheelers and cars, each with its own fuel type, mileage baseline, and logs.',
        screenshot: 'vehicles',
        frame: 'phone',
      },
      {
        title: 'Eco-Drive Challenges & FuelPoints',
        text: 'Earn FuelPoints for smooth acceleration, cruising consistency, and weekly eco-driving goals.',
        screenshot: 'eco-drive',
        frame: 'phone',
      },
      {
        title: 'Rewards & Partner Vouchers',
        text: 'Redeem earned FuelPoints utility tokens for partner nitrogen air top-ups and vehicle wash vouchers with a full ledger history.',
        screenshot: 'eco-drive-rewards',
        frame: 'phone',
      },
      {
        title: 'Offline Guest Mode & Account Unlock',
        text: 'Start immediately without signing up; connect an account anytime to sync vehicles and trip history to Firebase.',
        screenshot: 'guest-mode',
        frame: 'phone',
      },
    ],
    links: {
      playStore: 'https://play.google.com/store/apps/details?id=com.fueldost.fuel_dost',
      live: 'https://fueldostwebsite.vercel.app/',
      github: 'https://github.com/mhd-dilshad-p/Fuel-Dost',
    },
    screenshots: [
      'home',
      'drive',
      'nearby',
      'records',
      'insights',
      'report',
      'budget',
      'reminders',
      'vehicles',
      'eco-drive',
      'eco-drive-rewards',
      'guest-mode',
      'guest-mode-2',
    ],
    masked: false,
    draft: true,
    missingNotes: [
      'Add masked FuelDost screenshots (demo vehicle number and location) under public/projects/fueldost/',
      'Add optional write-up for guest-to-account migration, offline sync, and eco-driving score challenges',
    ],
  },
  {
    slug: 'havlo',
    name: HAVLO_WORKING_NAME,
    workingNameTag: true,
    tier: 1,
    kind: 'product',
    category: ['mobile', 'web', 'dashboard'],
    status: 'in-development',
    featured: true,
    tagline: 'Everything local, in one app.',
    summary:
      'A five-surface hyperlocal multi-service platform from Kerala comprising three dedicated mobile apps (Havlo Customer App, Havlo Partner App, and Havlo Rider App), an Admin Web Dashboard, and a Public Website. Combines homely food, handmade crafts and gifts (stitched & crochet), daily-service gigs (electrician, plumber, cleaning, driver, painter, pet grooming), and local courier runs without warehouses.',
    overview:
      'Architected as a complete five-surface neighbourhood commerce ecosystem across Kerala: Havlo Customer App for buyers, Havlo Partner App for home kitchens, craft makers, and local workers, Havlo Rider App for point-to-point courier dispatch, plus a web Admin Dashboard and public landing website powered by Supabase.',
    problem:
      'Local home cooks, craft makers, and skilled workers often rely on scattered WhatsApp forwards without structured ordering, clear availability, rider coordination, or an admin control plane.',
    role: 'Product architecture, Flutter mobile apps (Customer, Partner, Rider), Admin Web & Public Website, Supabase backend',
    surfaces: [
      'Havlo App (Customer)',
      'Havlo Partner App',
      'Havlo Rider App',
      'Admin Web Dashboard',
      'Public Website',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'Realtime', 'Responsive Web'],
    features: [
      {
        title: 'Radius-first local discovery (Customer App)',
        text: 'Surfaces nearby food, craft sellers, and daily service gigs without warehouse middlemen.',
        screenshot: 'home',
        frame: 'phone',
      },
      {
        title: 'Homely food marketplace',
        text: 'Browse fresh home-cooked meals prepared locally within your neighbourhood radius.',
        screenshot: 'food',
        frame: 'phone',
      },
      {
        title: 'Meal detail & verified kitchen customization',
        text: 'Inspect portions, dietary badges, hygiene tags, and custom preparation quantities before ordering.',
        screenshot: 'food-detail',
        frame: 'phone',
      },
      {
        title: 'Handmade crafts & local makers',
        text: 'Curated storefront for stitched items, crochet gifts, and bespoke neighbourhood craft goods.',
        screenshot: 'handmade',
        frame: 'phone',
      },
      {
        title: 'Seller stories & short showcases',
        text: 'Local makers and kitchens post visual stories so neighbours can preview items and message instantly.',
        screenshot: 'story',
        frame: 'phone',
      },
      {
        title: 'Unified messages inbox & order alerts',
        text: 'Threaded conversations tagged across Handmade, Delivery, Services, and Official Support.',
        screenshot: 'chats',
        frame: 'phone',
      },
      {
        title: 'Direct negotiation & order chat',
        text: 'Real-time buyer-to-maker chat with delivery ETAs and order context synced via Supabase.',
        screenshot: 'chat',
        frame: 'phone',
      },
      {
        title: 'Havlo Partner, Rider, Admin & Public Web',
        text: 'Dedicated Partner Store app, Rider courier dispatch app, web Admin moderation dashboard, and public website.',
        frame: 'browser',
      },
    ],
    accentColors: {
      primary: '#0F5132',
      accent: '#FF8A00',
      surface: '#FFF8F0',
      muted: '#8FAF98',
    },
    links: {},
    screenshots: ['home', 'food', 'food-detail', 'handmade', 'story', 'chats', 'chat'],
    masked: false,
    draft: true,
    missingNotes: ['Confirm final Havlo product name and add Admin/Partner/Rider web screenshots when ready'],
  },
  {
    slug: 'alizo',
    name: 'Alizo',
    tier: 1,
    kind: 'product',
    category: ['mobile', 'web'],
    status: 'delivered',
    featured: true,
    tagline: 'A delivery marketplace for customers, stores, riders and admins.',
    summary:
      'Multi-service delivery and marketplace platform uniting Food Delivery, Fresh Grocery, Multi-brand E-Shop, and Pharmacy (with prescription uploads and online doctor consultation) across Customer App, Alizo Partner Store App, Alizo Delivery Rider App, and Hotels Web on a Supabase Realtime backend.',
    overview:
      'Alizo coordinates every stakeholder in a single ecosystem: shoppers switch seamlessly between Food, Medicine, Grocery, and E-Shop; store partners monitor live orders, tables, and store status in Alizo Partner; and verified couriers scan QR badges in Alizo Delivery—all synchronized over Supabase Realtime and OneSignal push alerts.',
    problem:
      'Local merchants across restaurants, groceries, retail boutiques, and pharmacies struggle to coordinate inventory, instant prescriptions, and courier handoffs across separate apps without realtime visibility.',
    role: 'End-to-end Flutter & Web engineering, Supabase database & auth, Realtime logistics sync, OneSignal push alerts, Vercel web deployment',
    surfaces: [
      'Alizo Customer App',
      'Alizo Partner Store App',
      'Alizo Delivery Rider App',
      'Hotels & Admin Web',
    ],
    stack: [
      'Flutter',
      'Dart',
      'Supabase',
      'Provider',
      'Realtime',
      'OneSignal',
      'Vercel',
    ],
    features: [
      {
        title: 'Unified Marketplace Home',
        text: 'Explore Food, Medicine, Grocery, and E-Shop categories with voice search, location detection, and promotional banners.',
        screenshot: 'home',
        frame: 'phone',
      },
      {
        title: 'Alizo Partner Live Store Dashboard',
        text: 'Real-time TODAY ORDERS, ACTIVE ORDERS, daily revenue summary, store open/closed toggle, menu management, and table reservations.',
        screenshot: 'partner-dashboard',
        frame: 'phone',
      },
      {
        title: 'Unified Brand Splash — Total Daily Solution',
        text: 'Cohesive cross-surface entry linking mobile commerce, merchant web consoles, grocery, fashion, food, and medicine.',
        screenshot: 'splash',
        frame: 'phone',
      },
      {
        title: 'Alizo Store Multi-Brand E-Commerce',
        text: 'Countdown Flash Sales, horizontal brand & category filters (Electronics, Fashion, Cosmetics, Toys), and sort controls.',
        screenshot: 'eshop',
        frame: 'phone',
      },
      {
        title: 'Curated E-Shop Catalog & Wishlists',
        text: 'Live stock counters, discount badges, and one-tap Add to Cart across multiple partner stores.',
        screenshot: 'eshop-catalog',
        frame: 'phone',
      },
      {
        title: 'Dedicated Brand Storefront (Orchid Store)',
        text: 'Store hero banners, operating hours status, store reviews, and featured collection merchandising.',
        screenshot: 'store',
        frame: 'phone',
      },
      {
        title: 'Food Delivery Quick-Add Popup',
        text: 'Rich meal bottom-sheet showing prep time, calorie counts, ratings, quantity steppers, and instant cart total calculation.',
        screenshot: 'food-popup',
        frame: 'phone',
      },
      {
        title: 'Fresh Grocery Storefront & Bundles',
        text: 'Shop curated value bundles, fresh produce cards, category chips, and item ratings.',
        screenshot: 'grocery',
        frame: 'phone',
      },
      {
        title: 'Grocery Weight Variants & Seller Details',
        text: 'Switch between 250g, 500g, and 1kg packs alongside nutritional summaries and live stock validation.',
        screenshot: 'grocery-detail',
        frame: 'phone',
      },
      {
        title: 'Pharmacy & Upload Prescription Flow',
        text: 'Prescription-ready medicine catalog with Rx badges, quick category filters, and camera/file prescription upload.',
        screenshot: 'pharmacy',
        frame: 'phone',
      },
      {
        title: 'Pharma Home & Brand Directory',
        text: 'Quick healthcare shortcuts (Consultation, Upload Rx, Reminders, Health Log) and trusted pharma brand tiles.',
        screenshot: 'medicines',
        frame: 'phone',
      },
      {
        title: 'Online Doctor Consultation Specialities',
        text: 'Browse specialist categories (General, Dentist, Skin, Heart, Eyes, Pediatrics) and request video/chat consult notifications.',
        screenshot: 'pharmacy-consult',
        frame: 'phone',
      },
      {
        title: 'Interactive Nearby Shop Map (1–50 km Radius)',
        text: 'Adjustable distance slider overlaying interactive map tiles filtered across All, Grocery, Pharmacy, and Retail.',
        screenshot: 'nearby',
        frame: 'phone',
      },
      {
        title: 'Activity History & Status Filters',
        text: 'Track Orders & Bookings across All, On The Way, Delivered, and Canceled states with one-tap Rating and Details.',
        screenshot: 'activity',
        frame: 'phone',
      },
      {
        title: 'Order Summary Sheet',
        text: 'Inspect item breakdown, order date, store reference, category, and total paid directly from Activity History.',
        screenshot: 'food',
        frame: 'phone',
      },
      {
        title: 'Restaurant & Partner Profile Controls',
        text: 'Verified store badge, cuisine settings, profile editor, and live refresh synced to the merchant backend.',
        screenshot: 'partner-profile',
        frame: 'phone',
      },
      {
        title: 'Alizo Delivery Partner App & QR Badge',
        text: 'Verified courier identity card with QR pickup scan, lifetime deliveries, ratings, and Supabase profile sync.',
        screenshot: 'delivery-profile',
        frame: 'phone',
      },
    ],
    links: {
      github: 'https://github.com/mhd-dilshad-p/AliZo',
    },
    screenshots: [
      'home',
      'partner-dashboard',
      'splash',
      'eshop',
      'eshop-catalog',
      'store',
      'food-popup',
      'grocery',
      'grocery-detail',
      'pharmacy',
      'medicines',
      'pharmacy-consult',
      'nearby',
      'activity',
      'food',
      'partner-profile',
      'delivery-profile',
    ],
    masked: true,
    draft: false,
    missingNotes: [],
  },
  {
    slug: 'vilavo',
    name: 'Vilavo',
    tier: 1,
    kind: 'client',
    category: ['web', 'dashboard'],
    status: 'delivered',
    featured: true,
    tagline: 'Fresh trade, clear accounts.',
    summary:
      'A mobile-first web accounting app for a vegetable import and export business. Tracks store owners’ vegetable orders, totals weight per vegetable and across all vegetables, and gives the accountant admin day, week, month and year breakdowns to report to the business owner.',
    overview:
      'Built for fast daily entry on the trading floor and clear reporting for the business owner, Vilavo turns handwritten weight sheets into organized day, week, month, and year totals.',
    problem:
      'Import/export vegetable wholesalers handle dozens of store orders and varying weights each morning, making manual ledger reconciliation slow and error-prone.',
    role: 'UI design, Flutter Web development, Firebase integration',
    surfaces: ['Mobile-first Web App (Home, New Entry, Reports, Vegetables, More)'],
    stack: ['Flutter (Web)', 'Firebase'],
    features: [
      {
        title: 'Period-by-period owner reports',
        text: 'Switch cleanly between day, week, month, and year breakdowns to review volumes and share PDF summaries with the business owner.',
        screenshot: 'reports',
        frame: 'phone',
      },
      {
        title: 'Store & market setup',
        text: 'Register and manage store owners with mobile-first forms and automatic per-vegetable and combined weight totals.',
        screenshot: 'entry',
        frame: 'phone',
      },
      {
        title: 'Vegetable inventory & totals',
        text: 'Track weights per vegetable across all stores in real time from a focused mobile-first ledger.',
        screenshot: 'vegetables',
        frame: 'phone',
      },
      {
        title: 'Per-vegetable store breakdown',
        text: 'Drill into individual produce items like Tomatoes to see store-by-store daily volumes and comparisons.',
        screenshot: 'tomato-analytics',
        frame: 'phone',
      },
      {
        title: 'Store owner order analytics',
        text: 'Switch between Day, Week, Month, and Year metrics for individual buyer stores with percentage trends.',
        screenshot: 'store-analytics',
        frame: 'phone',
      },
      {
        title: 'Master data & account settings',
        text: 'Manage active stores, vegetable catalog items, backup exports, and accountant access permissions.',
        screenshot: 'more',
        frame: 'phone',
      },
    ],
    links: {
      privateRepo: true,
    },
    screenshots: [
      'reports',
      'vegetables',
      'entry',
      'tomato-analytics',
      'store-analytics',
      'more',
    ],
    masked: true,
    draft: true,
    missingNotes: ['Add masked Vilavo screenshots and client logo (no real names, phones, or amounts)'],
  },
  {
    slug: 'nadodi',
    name: 'Nadodi Travels',
    tier: 1,
    kind: 'product',
    category: ['mobile', 'web', 'dashboard'],
    status: 'in-development',
    tagline: 'Taxi and hotel booking, all in one travel app.',
    summary:
      'Travel booking ecosystem connecting travelers with taxi drivers and hotel partners. Real-time navigation tracking with Google Maps, booking confirmation through secure QR tickets, and web control dashboards for hotel partners and operators.',
    overview:
      'Nadodi Travels brings ride dispatch, hotel stays, QR-verified check-ins, and partner operations together across four dedicated surfaces.',
    role: 'Full-stack Flutter & Firebase architecture, Google Maps integration, web dashboards',
    surfaces: ['User App', 'Driver App', 'Partner Dashboard', 'Admin Web'],
    stack: ['Flutter', 'Dart', 'Firebase (Firestore, Auth, Hosting)', 'Google Maps API'],
    features: [
      {
        title: 'Live Google Maps taxi tracking',
        text: 'Real-time driver navigation and trip status updates for riders and operators.',
        frame: 'phone',
      },
      {
        title: 'Secure QR ticket confirmation',
        text: 'Tamper-resistant QR passes streamline pickup and hotel check-in verification.',
        frame: 'phone',
      },
      {
        title: 'Partner and operator web dashboards',
        text: 'Web control panels hosted on Firebase for hotel inventory and ride coordination.',
        frame: 'browser',
      },
    ],
    links: {
      github: 'https://github.com/mhd-dilshad-p/NaDodiA',
      apkComingSoon: true,
    },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Add Nadodi Travels screenshots and APK link when ready'],
  },
  {
    slug: 'clenza',
    name: 'Clenza',
    tier: 1,
    kind: 'product',
    category: ['web'],
    status: 'live',
    tagline: 'Club management website.',
    summary: 'Club management website, live and publicly accessible.',
    role: 'Web design and development',
    surfaces: ['Web Application'],
    stack: ['Web', 'Vercel'],
    features: [
      {
        title: 'Live club management web presence',
        text: 'Published on Vercel for club operations and member workflows.',
        frame: 'browser',
      },
    ],
    links: {
      live: 'https://clenza-lemon.vercel.app/',
    },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Add Clenza detailed feature list, tech stack breakdown, audience, and screenshots'],
  },
  {
    slug: 'aquakair',
    name: 'Water Purifier Service Suite',
    tier: 2,
    kind: 'client',
    category: ['web', 'dashboard', 'mobile'],
    status: 'delivered',
    tagline: 'Customer warranties, filter schedules, technician dispatch, and billing in one suite.',
    summary:
      'Multi-surface service suite (Admin Web, Admin App, Technician App) for customer registration, filter warranty tracking, scheduled maintenance, technician dispatch and e-billing invoices. Responsive web and adaptive tablet dashboards.',
    role: 'Multi-surface app and dashboard development',
    surfaces: ['Admin Web', 'Admin App', 'Technician App'],
    stack: ['Flutter', 'Responsive Web', 'Tablet Dashboards'],
    features: [
      {
        title: 'Customer & filter warranty tracking',
        text: 'Track purifier installations, filter replacement cycles, and active warranty windows.',
        frame: 'browser',
      },
      {
        title: 'Technician dispatch & field app',
        text: 'Assign scheduled maintenance jobs and capture service completion on mobile.',
        frame: 'phone',
      },
      {
        title: 'E-billing invoices',
        text: 'Generate structured service bills cleanly from admin and tablet dashboards.',
        frame: 'browser',
      },
    ],
    links: {
      privateRepo: true,
    },
    screenshots: [],
    masked: true,
    draft: true,
    missingNotes: ['Add Aqua Kair brand logo and masked screenshots (no real customer data)'],
  },
  {
    slug: 'adamtravels',
    name: 'Travel Confirmation Generator',
    tier: 2,
    kind: 'client',
    category: ['mobile', 'web'],
    status: 'delivered',
    tagline: 'Structured passenger forms, boarding-pass style tickets, and client-side PDF itineraries.',
    summary:
      'Booking confirmation generator for travel agencies: structured passenger forms, boarding-pass style tickets, seat manifests, printable itineraries and client-side PDF generation on web, tablet and mobile.',
    role: 'Cross-platform UI, PDF generation workflow, responsive web & mobile',
    surfaces: ['Web', 'Tablet', 'Mobile'],
    stack: ['Flutter', 'Client-side PDF Generation'],
    features: [
      {
        title: 'Travel booking home hub',
        text: 'Quick-launch shortcuts for Flights, Hotels, Rooms, Tour Packages, Airport Transfers, and popular destinations.',
        screenshot: 'home',
        frame: 'phone',
      },
      {
        title: 'Boarding-pass style tickets & manifests',
        text: 'Render clean printable confirmation tickets and client-side PDF itineraries directly in the browser or app.',
        screenshot: 'confirmation',
        frame: 'phone',
      },
      {
        title: 'Multi-city flight search intake',
        text: 'One Way, Round Trip, and Multi City filters with route swapping, cabin class, and passenger pickers.',
        screenshot: 'search-flights',
        frame: 'phone',
      },
      {
        title: 'Live airline comparison results',
        text: 'Filter flight cards by price, stops, duration, and carrier before selecting itineraries.',
        screenshot: 'flights',
        frame: 'phone',
      },
      {
        title: 'Stay & hotel search with map discovery',
        text: 'Capture check-in dates, guest counts, room breakdowns, and interactive map exploration.',
        screenshot: 'find-hotels',
        frame: 'phone',
      },
      {
        title: 'Filtered hotel listing feed',
        text: 'Browse partner hotels with nightly pricing, distance filters, ratings, and direct room views.',
        screenshot: 'hotel-results',
        frame: 'phone',
      },
      {
        title: 'Property gallery, amenities & room selection',
        text: 'Detailed stay view covering room tiers, guest capacity, verified reviews, and direct booking.',
        screenshot: 'hotel-detail',
        frame: 'phone',
      },
      {
        title: 'Structured passenger checkout & payment',
        text: 'Capture passenger contact and passport metadata alongside booking summaries and payment modes.',
        screenshot: 'checkout',
        frame: 'phone',
      },
    ],
    links: {
      privateRepo: true,
    },
    screenshots: [
      'home',
      'confirmation',
      'search-flights',
      'flights',
      'find-hotels',
      'hotel-results',
      'hotel-detail',
      'checkout',
    ],
    masked: true,
    draft: true,
    missingNotes: ['Add Adam Travels brand logo and masked ticket/itinerary screenshots'],
  },
  // Tier 3: Frontend built by MDP for other teams
  {
    slug: 'mindora',
    name: 'Mindora',
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'AI agent for mental health support.',
    summary: 'AI agent for mental health support.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm showcase permission and add non-sensitive UI screenshot for Mindora'],
  },
  {
    slug: 'agritech-ai',
    name: 'Agri-tech AI',
    workingNameTag: true,
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'AI agent help for agriculture.',
    summary: 'AI agent help for agriculture.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm final name, permission, and screenshot for Agri-tech AI'],
  },
  {
    slug: 'tripmate',
    name: 'Tripmate',
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'Trip planning with AI help and expense tracking.',
    summary: 'Trip planning with AI help and expense tracking.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm permission and add screenshot for Tripmate'],
  },
  {
    slug: 'aeronest',
    name: 'Aeronest',
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'International and domestic trip booking plus enquiry app.',
    summary: 'International and domestic trip booking plus enquiry app.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm permission and add screenshot for Aeronest'],
  },
  {
    slug: 'cinego',
    name: 'Cinego',
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'Movie ticket booking.',
    summary: 'Movie ticket booking.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm permission and add screenshot for Cinego'],
  },
  {
    slug: 'jf-cloths',
    name: 'JF Cloths',
    tier: 3,
    kind: 'collab',
    category: ['mobile'],
    status: 'delivered',
    tagline: 'Branded dresses and accessories, booking only.',
    summary: 'Branded dresses and accessories, booking only.',
    role: 'Frontend (Flutter)',
    stack: ['Flutter', 'Dart'],
    features: [],
    links: { privateRepo: true },
    screenshots: [],
    masked: false,
    draft: true,
    missingNotes: ['Confirm permission and add screenshot for JF Cloths'],
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const primaryProjects = projects.filter((p) => p.tier === 1 || p.tier === 2);
export const collabProjects = projects.filter((p) => p.tier === 3);

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const caseStudies = primaryProjects;
  const idx = caseStudies.findIndex((p) => p.slug === currentSlug);
  if (idx === -1 || caseStudies.length === 0) {
    return caseStudies[0]!;
  }
  return caseStudies[(idx + 1) % caseStudies.length]!;
}

export const statusLabels: Record<ProjectStatus, string> = {
  live: 'Live',
  'in-development': 'In development',
  paused: 'Paused',
  delivered: 'Delivered',
};

export const kindLabels: Record<ProjectKind, string> = {
  client: 'Client project',
  product: 'Own product',
  collab: 'Frontend collaboration',
};
