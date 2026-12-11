# MDP Solutions — Project & Asset Audit Inventory

Visually inspected inventory of brand logos, project screenshots, illustrations, and Lottie animations across `public/` and `assets/`.

## 1. MDP Solutions Brand Identity Assets

| Exact File Path | Asset Type | Brand / Project | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- | --- |
| `public/brand/mdp-monogram-icon.svg` | Vector SVG monogram (`#FDF1DE` on `#012F22`) | MDP Solutions | Favicon source, inline path extraction for Lottie & SVG marks | Square dark badge or extract inline `M...Z` paths for theme-adaptive rendering |
| `public/brand/mdp-monogram-icon.png` | Raster PNG (1024x1024) | MDP Solutions | App icons, social avatars | Dark `#012F22` background baked in |
| `public/brand/mdp-solutions-logo-dark.svg` | Full lockup SVG with tail | MDP Solutions | Dark green surfaces / archival brand lockup | Has `#012F22` rect; use inline `MonogramMark` + `BrandWordmark` on `#103B2B` Deep Green to match exact theme |
| `public/brand/mdp-solutions-logo-dark-clean.svg` | Clean lockup SVG (no tail) | MDP Solutions | Dark surfaces needing compact lockup | Same as above; clean horizontal proportions |
| `public/brand/mdp-solutions-logo-light.svg` | Full lockup SVG (`#012F22` on `#FDF1DE`) | MDP Solutions | Light cream surfaces | Has `#FDF1DE` rect; use `BrandWordmark` (`theme="light"`) on `#FBFCF8` Warm Ivory & `#EAF8EF` Mint |
| `public/brand/favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Generated icon set | MDP Solutions | Browser tabs, iOS home screen, `manifest.ts` | Generated directly from `mdp-monogram-icon.svg` |
| `public/animations/mdp-monogram-reveal.json` | Custom Lottie JSON (3.3 KB) | MDP Solutions | Hero studio seal | Built verbatim from `mdp-monogram-icon.svg` Bezier paths (Emerald `#159B55` draw stroke -> Deep Green `#103B2B` fill) |
| `public/animations/mdp-monogram-reveal-light.json` | Custom Lottie JSON (3.3 KB) | MDP Solutions | About founder card & 404 page | Built verbatim from `mdp-monogram-icon.svg` (Emerald `#159B55` stroke -> Mint `#EAF8EF` fill) |
| `public/animations/mdp-apple-logo-loop.json` | Custom Lottie JSON (3.8 KB) | MDP Solutions | MacBook Pro & iPhone hero device displays | Looping `app/apple-icon.png` animation (`#FDF1DE` warm ivory monogram draw-and-settle on `#012F22` deep green stage) |

## 2. Project Assets (Screenshots, Logos & Mockups)

### FuelDost (`fueldost`) — Mobile App + Public Website
| Exact File Path | Asset Type | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- |
| `assets/apps/Fuel Dost/logo/fueldost.png` -> `public/projects/fueldost/logo.png` | Mascot PNG logo (transparent) | Project card header & FuelDost case study hero | Light rounded square pill (`bg-white`) with soft border so mascot green pops |
| `assets/apps/Fuel Dost/screenshots/drive screen.png` -> `public/projects/fueldost/drive.webp` | App UI screenshot (clean) | Card secondary device & Screen Tour step 02 | Inside CSS smartphone bezel (`DeviceFrame frame="phone"`) |
| `assets/apps/Fuel Dost/screenshots/nearby stations finding screen.png` -> `public/projects/fueldost/nearby.webp` | App UI screenshot (clean) | Screen Tour step 03 | Inside CSS smartphone bezel |
| `assets/apps/Fuel Dost/screenshots/record screen.png` -> `public/projects/fueldost/records.webp` | App UI screenshot (clean) | Screen Tour step 04 | Inside CSS smartphone bezel |
| `assets/apps/Fuel Dost/screenshots/eco-drive challenge screen.png`, `eco-drive reward screen.png` -> `public/projects/fueldost/{eco-drive,eco-drive-rewards}.webp` | App UI screenshots (clean) | Eco-Drive Challenges & FuelPoints Rewards steps | Inside CSS smartphone bezel |
| `assets/apps/Fuel Dost/screenshots/home screen -with smart calculator.png` -> `public/projects/fueldost/home.webp` | App UI screenshot (masked copy) | Featured card primary phone & Hero of `/work/fueldost` | Blurred personal name, location, and registration plate before export |
| `assets/apps/Fuel Dost/screenshots/insight screen.png`, `travel & Fuel...png`, `monthly budget screen.png`, `vehicle reminder screen.png`, `our registred vihicles list screen.png` -> `public/projects/fueldost/{insights,report,budget,reminders,vehicles}.webp` | App UI screenshots (masked copies) | Screen Tour steps 05–09 | Registration plate regions blurred before export |

### Havlo (`havlo`) — 3 Mobile Apps + Admin Web + Public Website
| Exact File Path | Asset Type | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- |
| `assets/apps/Havlo/logo/Havlo customer_logo.png` -> `public/projects/havlo/logo.png` | Brand H monogram PNG | Havlo card badge & case study header | Clean white/ivory pill backing (`#FFF8F0`) |
| `assets/apps/Havlo/screenshots/{customer home screen,food screen,food detailed screen,handmade,story screen,list of chats-screen,chat screen}.png` -> `public/projects/havlo/{home,food,food-detail,handmade,story,chats,chat}.webp` | 7 App UI screenshots (clean) | Featured card dual angled iPhones & `/work/havlo` 7-screen Screen Tour | Full-bleed inside CSS smartphone bezels on warm `#F5EFE4` stage |

### Vilavo (`vilavo`)
| Exact File Path | Asset Type | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- |
| `assets/apps/vilavo/logo /vilavo_BackroundRemoved-logo.png` -> `public/projects/vilavo/logo.png` | Transparent illustrated wordmark PNG | Vilavo card & `/work/vilavo` header | Crisp white pill badge |
| `assets/apps/vilavo/screenshots/{Fresh Trade Owner Report Dashboard,Fresh Vegetable Inventory App,Add Store Grocery App Interface,Tomato Analytics Store Breakdown,Green Fresh Mart Analytics Dashboard,Fresh More Settings App Mockup}.png` -> `public/projects/vilavo/{reports,vegetables,entry,tomato-analytics,store-analytics,more}.webp` | Pre-framed mockups -> cropped inner UI screens | Vilavo dual-phone card & `/work/vilavo` 6-screen Screen Tour | Cropped to inner mobile viewport; tagged "Client project, details masked for privacy" |

### Alizo (`alizo`) — User App + Partner Store App + Delivery Rider App + Hotels Web
| Exact File Path | Asset Type | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- |
| `assets/apps/Alizo/logo /ALIZO-removebg.png` -> `public/projects/alizo/logo.png` | Transparent Alizo A-icon wordmark PNG | Alizo card badge & `/work/alizo` header | Clean white pill badge |
| `assets/apps/Alizo/screenshots/*` (17 arranged JPGs) -> `public/projects/alizo/{home,partner-dashboard,splash,eshop,eshop-catalog,store,food-popup,grocery,grocery-detail,pharmacy,medicines,pharmacy-consult,nearby,activity,food,partner-profile,delivery-profile}.webp` | 17 App UI screenshots across Customer, Partner & Rider surfaces (privacy-masked where needed) | Alizo dual-phone card & full 17-screen `/work/alizo` Screen Tour | Personal user greeting, location chips, courier email, and partner store code blurred cleanly prior to export |

### Tier 1 & Tier 2 Additional Assets (`nadodi`, `clenza`, `aquakair`, `adamtravels`)
| Exact File Path | Asset Type | Brand / Project | Best Usage Location | Background & Display Treatment |
| --- | --- | --- | --- | --- |
| `assets/apps/Nadodi/{logo,nadodi_cabs,nadodi_hotels}.png` -> `public/projects/nadodi/{logo.png,cabs.webp,hotels.webp}` | Logos & module marks | Nadodi Travels | Work card, `/work/nadodi` header & module tour | Crisp `object-contain` presentation |
| `assets/apps/clubshere-clenza/logo/app_icon_backgroundremoved.png` -> `public/projects/clenza/logo.png` | Transparent icon PNG | Clenza | Work card & `/work/clenza` header | Clean white pill badge |
| `assets/apps/Aqua Kair/logo/Aqua_Kair-BR.png` -> `public/projects/aquakair/logo.png` | Transparent logo PNG | Aqua Kair | Work card & `/work/aquakair` header | Clean white pill badge |
| `assets/apps/Adam/logo /Adam_logo.png` -> `public/projects/adamtravels/logo.png` | Wordmark PNG | Adam Travels | Work card & `/work/adamtravels` header | Clean white pill badge |
| `assets/apps/Adam/screenshots/*` (8 JPEGs) -> `public/projects/adamtravels/{home,confirmation,search-flights,flights,find-hotels,hotel-results,hotel-detail,checkout}.webp` | 8 App UI screenshots (mock travel data, mobile viewport cropped) | Adam Travels dual-phone card & 8-screen `/work/adamtravels` tour | Cropped cleanly to mobile screen aspect ratios inside CSS phone frames |

## 3. Existing Lottie Animations Audited & Selected

| Source File Path | Target Path (`public/animations/`) | Usage & Reduced-Motion Behaviour |
| --- | --- | --- |
| `assets/development icon/flutter_developer.json` | `public/animations/flutter-developer.json` | Work page header highlight (lazy-loaded on viewport entry; static fallback if reduced motion) |
| `assets/development icon/lottie json /android_logo.json` | `public/animations/android-logo.json` | Services Mobile Apps card animation |
| `assets/development icon/lottie json /firebase.json` | `public/animations/firebase.json` | Services Backend & Maintenance card animation |
| `assets/development icon/lottie json /ui_specialist.json` | `public/animations/ui-specialist.json` | Services Admin Dashboards card animation |
| `assets/development icon/lottie json /our help to you.json` | `public/animations/our-help.json` | Process Step 05 (Support) & Services bottom CTA |
| `assets/development icon/lottie json /communicating_group.json` | `public/animations/communicating-group.json` | Process Step 01 (Talk) |
| `assets/development icon/lottie json /developer_skill_animation.json` | `public/animations/developer-skill.json` | Process Step 03 (Build) & About workflow card |
| `assets/development icon/lottie json /educational.json` | `public/animations/educational.json` | About Training (`Zoople Technologies`) highlight |
| `assets/development icon/lottie json /groupofpeople.json` | `public/animations/group-of-people.json` | About CTA banner |
| `assets/development icon/lottie json /indian flag.json` | `public/animations/indian-flag.json` | Footer & About `Kerala, India` location marker |
| `assets/development icon/lottie json /call.json` | `public/animations/call.json` | Home CTA & Contact WhatsApp direct action |
| `assets/development icon/lottie json /sending_loading.json` | `public/animations/sending-loading.json` | Enquiry form submitting spinner animation |
| `assets/development icon/lottie json /email_animation.json` | `public/animations/email-enquiry.json` | Enquiry form success confirmation |
| `assets/development icon/lottie json /Error 404.json` | `public/animations/error-404.json` | Custom 404 page visual |
| `assets/development icon/lottie json /GitHub_logo.json` | `public/animations/github-logo.json` | Light-surface GitHub links (`/contact`) |
| `assets/development icon/linkedin.json` | `public/animations/linkedin-black.json` | Light-surface LinkedIn profile link (`/contact`) |
| `assets/development icon/lottie json /linkedin.json` | `public/animations/linkedin-full.json` | Footer LinkedIn profile link |
| `assets/development icon/lottie json /calculate.json` | `public/animations/calculate.json` | FuelDost mileage & budget engine card |
| `assets/development icon/lottie json /map distance.json` | `public/animations/map-distance.json` | FuelDost, Alizo, & Nadodi route tracking card |
| `assets/development icon/lottie json /map history.json` | `public/animations/map-history.json` | FuelDost, Alizo, & Nadodi trip/audit history card |
| _(Custom generated from `mdp-monogram-icon.svg`)_ | `public/animations/mdp-monogram-reveal.json` | Hero studio seal, About portrait card, and 404 page |

## 4. Tech Icons, Wordmarks, Social Icons & SVG Illustrations

- **Hero Perimeter Background (`HeroSection.tsx` ONLY):** Ambient subtle border-framed stack marks (`flutter.png`, `dart.png`, `react.svg`, `nextjs.svg`, `firebase.png`, `supabase.png`, `figma.svg`, `android.png`, `apple-dark.svg`, `nodejs.svg`, `python.svg`, `vscode.png`, `chrome.svg`, `canva.svg`, `vercel-dark.svg`, `antigravity.png`) positioned strictly along outer edges behind `z-10` content.
- **Database / Backend Icon (`public/icons/tech/database.png`):** Used across every backend-mentioned surface (`HeroSection` capabilities, `ServicesPreviewSection`, `/services#backend-maintenance`, `About` backend skill row, and `TechBadge` backend pills).
- **Light vs Dark Asset Pairing (`TechBadge.tsx`, `Footer.tsx`, `About`):**
  - Dark ink SVGs/PNGs (`apple-dark.svg`, `vercel-dark.svg`, `github.png`, `github-logo.json`, `linkedin-black.json`) on light Ivory/Mint/White cards.
  - White/light-ink assets (`apple-light.png`, `android-light.svg`, `github-light.png`, `dart-wordmark-dark.png`, `firebase-wordmark-dark.png`, `vercel-light-text.png`) reserved exclusively for Deep Green (`#103B2B`) / dark surfaces.
- **Social Icons (`public/icons/social/`):** Optimized `gmail.png`, `instagram.png`, and `facebook.png` used in Footer Direct, Build in Public, Services OAuth badges, and Contact page.
- **13 SVG Illustrations (`public/illustrations/`):**
  - `welcome.svg` (`/contact`, Process Step 01 fallback), `planning.svg` (Process Step 02), `instant-connectivity.svg` (Process Step 04 & Services Mobile fallback), `filling-man.svg` (Process Step 05 fallback & Home CTA hint card), `web-design.svg` (Services Preview & `/services` Websites), `visual-data.svg` (Services Preview, `/services` Dashboards fallback, Build in Public Vilavo card), `connect-members.svg` (Services Backend & Build in Public Alizo card), `people-select.svg` (Build in Public FuelDost card), `members.svg` (Build in Public Havlo card), `leadership.svg` (`/about` Founder card), `educational.svg` (`/about` Training fallback), `empty.svg` (`/work` empty filter state), `active-sports.svg` (`/work/clenza` club workflows card).
