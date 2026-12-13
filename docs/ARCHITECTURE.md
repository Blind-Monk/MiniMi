# Minimi — System Architecture & Design

## 1. Executive Summary
**Minimi** is a 100% client-side, zero-backend Web Application built with **Angular 21**, **Tailwind CSS**, and **Angular Signals**. The application delivers a unified catalog of 100+ developer, media, PDF, security, design, network, and productivity tools that execute entirely inside the user's web browser. All previously server-side API functions (health check, premium/trial access, PDF processing, and QR generation) run locally via `FrontendApiService`.

---

## 2. Technical Stack

* **Framework:** Angular 21 (Standalone Components).
* **Runtime & Package Managers:** Node.js (`npm` / `npx`) and Bun (`bun` / `bunx`).
* **State Management:** Angular Signals (`signal()`, `computed()`) for reactive UI and search filtering.
* **Client-Side Services:** `FrontendApiService` (`src/app/core/services/frontend-api.service.ts`) for local health checks, license/trial management (`localStorage` + in-memory fallback), `pdf-lib` PDF processing, and `qrcode` SVG generation.
* **Monetization & Analytics:** Google Tag Manager (`GTM-WL747X5V`), Google AdSense (`ca-pub-7129718359200150`, `public/ads.txt`), and reusable ad components (`AdsenseUnitComponent`, `BlindmonkPromoComponent`, `HiringServicesAdComponent`) rendered across catalog and tool views.
* **Styling & Layout:** Tailwind CSS + Custom Dark Theme.
* **Registry Architecture:** Decoupled item metadata registry (`CatalogItem[]`) powering global search, synonym matching, and dynamic component rendering.
* **Testing Engine:** Vitest + `jsdom` (`src/**/*.spec.ts` and `test/**/*.spec.ts`).

---

## 3. Directory Structure Architecture

```
MiniMi/
├── .vscode/
│   └── launch.json            # VS Code run/debug configurations
├── docs/                      # Documentation folder
│   ├── README.md              # Documentation index
│   ├── ARCHITECTURE.md        # Architecture specifications
│   ├── DEVELOPMENT.md         # Dev mode setup and instructions
│   ├── DEPLOYMENT_GITHUB_PAGES.md # Deploying to 'online' repo on GitHub Pages
│   └── DEPLOYMENT_AZURE.md    # Deploying to Azure Static Web Apps
├── public/
│   ├── ads.txt                # AdSense authorized seller declaration
│   ├── docs/                  # Static API Documentation PDF
│   └── images/                # App logo and static assets
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── models/
│   │   │   │   └── catalog.model.ts       # Tool Registry & Model Types
│   │   │   └── services/
│   │   │       └── frontend-api.service.ts # Client-side API replacement
│   │   ├── features/
│   │   │   └── tools/         # 100+ client-side tools (PDF, Image, Audio/Video, Code, Text, Security, Math, Design, Network)
│   │   ├── shared/
│   │   │   └── ads/           # AdsenseUnitComponent, BlindmonkPromoComponent, HiringServicesAdComponent
│   │   ├── app.ts             # Main Shell Component
│   │   ├── app.html           # Layout Template (Header, Grid, Tool View, Ads, Premium Modal)
│   │   ├── app.css            # Component Styling
│   │   └── app.spec.ts        # App Unit Tests
│   ├── styles.css             # Tailwind theme imports & global CSS variables
│   ├── index.html             # Entry HTML with GTM & AdSense scripts
│   └── main.ts                # Application Bootstrap Entry
├── test/                      # Comprehensive Vitest test suites
│   ├── ads.spec.ts            # AdSense, GTM, ads.txt, and custom ad tests
│   ├── app-functions.spec.ts  # App component & catalog integrity tests
│   ├── frontend-api.spec.ts   # FrontendApiService tests
│   └── tools-functions.spec.ts # Tool component logic tests
├── .github/workflows/         # CI/CD workflows
├── scripts/deploy.sh          # Bash script to build and push static pages
├── vitest.config.ts           # Vitest configuration
└── angular.json               # Angular CLI Workspace Configuration
```

---

## 4. Metadata Registry Pattern

Every tool module in Minimi exports metadata adhering to `CatalogItem`:

```typescript
export type ItemCategory = 'tools';

export interface CatalogItem {
  id: string;
  name: string;
  category: ItemCategory;
  subcategory: string;
  description: string;
  icon: string;
  tags: string[];
  isPopular?: boolean;
  componentRoute?: string;
}
```

When a user clicks on a tool card, `App` sets the `selectedItem` signal, which mounts the standalone tool component dynamically inside the detail view without page reloads.
