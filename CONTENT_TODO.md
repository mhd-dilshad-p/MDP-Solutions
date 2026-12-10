# Content & Assets TODO

Everything below is currently represented with clean, non-sensitive placeholders or draft markers (`draft: true` in `content/projects.ts`). Replace each item when ready, then set `draft: false` on the corresponding project.

## 1. Brand, Profile & Contact Assets

- [ ] **Owner portrait photo**: Add `/public/brand/portrait.webp` (or `.jpg` / `.png`) so `/about` replaces the monogram frame with your photo.
- [ ] **Resume PDF**: Place your resume at `/public/Mohammed_Dilshad_P.pdf` so the About page button links directly to the PDF download.
- [ ] **Instagram handle**: Update the Instagram URL in `content/site.ts` (`socials`) and add real build-in-public images/links in `siteConfig.buildInPublic.posts` if desired.
- [ ] **Web3Forms key**: Set `WEB3FORMS_ACCESS_KEY` in `.env.local` and in Vercel Project Settings -> Environment Variables to enable enquiry email forwarding.

## 2. FuelDost (`/public/projects/fueldost/`)

> **PRIVACY CHECK:**
> `home.webp`, `insights.webp`, `report.webp`, `budget.webp`, `reminders.webp`, and `vehicles.webp` have been exported with personal name, location, and registration plate regions blurred. Replace them with dedicated demo-account screenshots whenever available.

- [x] Exported masked `.webp` screenshots (`home`, `drive`, `nearby`, `records`, `insights`, `report`, `budget`, `reminders`, `vehicles`, `eco-drive`, `eco-drive-rewards`) and brand logo under `/public/projects/fueldost/`.
- [ ] Add `guest-mode` and `guest-mode-2` screenshots under `/public/projects/fueldost/`.
- [ ] Optional write-up in `content/projects.ts` (`challenges` field on `fueldost`): guest-to-account data migration, offline sync, and eco-driving score decisions.

## 3. Tier 1 Products & Client Systems

- [ ] **Havlo** (`havlo` in `content/projects.ts`):
  - Confirm final product name (`HAVLO_WORKING_NAME` constant in `content/projects.ts`) and remove `workingNameTag` once final.
  - Confirm status (`in-development` vs `paused`).
  - [x] Documented all 5 surfaces (`Havlo App`, `Havlo Partner App`, `Havlo Rider App`, `Admin Web Dashboard`, `Public Website`) and exported all 7 customer UI screens (`home`, `food`, `food-detail`, `handmade`, `story`, `chats`, `chat`) + logo under `/public/projects/havlo/`.
- [x] **Vilavo** (`vilavo` in `content/projects.ts`):
  - [x] Exported client logo and all 6 clean UI-cropped screenshots (`reports`, `vegetables`, `entry`, `tomato-analytics`, `store-analytics`, `more`) under `/public/projects/vilavo/`.
- [ ] **Clenza** (`clenza` in `content/projects.ts`):
  - [x] Exported app logo under `/public/projects/clenza/logo.png`; supply public feature list, audience summary, tech stack, and screenshots under `/public/projects/clenza/`.
  - Keep earlier working name private (only "Clenza" is public).
- [x] **Alizo** (`alizo` in `content/projects.ts`):
  - [x] Exported logo + all 17 arranged screenshots across Customer, Partner Store, and Delivery Rider flows (with privacy masks applied) under `/public/projects/alizo/`.
- [ ] **Nadodi Travels** (`nadodi` in `content/projects.ts`):
  - [x] Exported logo (`logo.png`) plus `cabs.webp` and `hotels.webp` service visuals under `/public/projects/nadodi/`; add full UI screenshots and APK link when ready (`apkComingSoon: false`).

## 4. Tier 2 Client Work (Mask All Sensitive Data)

- [ ] **Water Purifier Service Suite (Aqua Kair)** (`aquakair`):
  - [x] Exported client brand logo under `/public/projects/aquakair/logo.png`; add masked screenshots (Admin Web, Admin App, Technician App) under `/public/projects/aquakair/`.
- [x] **Travel Confirmation Generator (Adam Travels)** (`adamtravels`):
  - [x] Exported client logo (`logo.png`) and all 8 app screenshots (`home`, `confirmation`, `search-flights`, `flights`, `find-hotels`, `hotel-results`, `hotel-detail`, `checkout`) under `/public/projects/adamtravels/`.

## 5. Tier 3 Collaborations (`collab` in `content/projects.ts`)

Confirm showcase permission with the respective teams and add non-sensitive screenshots for any items you choose to keep public:
- [ ] Mindora (`/public/projects/mindora/`)
- [ ] Agri-tech AI (`/public/projects/agritech-ai/`) — confirm final title
- [ ] Tripmate (`/public/projects/tripmate/`)
- [ ] Aeronest (`/public/projects/aeronest/`)
- [ ] Cinego (`/public/projects/cinego/`)
- [ ] JF Cloths (`/public/projects/jf-cloths/`)
