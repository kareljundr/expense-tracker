# LedgerFlow — Personal Expense & Cashflow Tracker

A modern, responsive personal finance and expense management web application built with **React**, **TypeScript**, **Tailwind CSS**, and **Recharts**. Designed around a clean Swiss-fintech aesthetic with **CHF** as the default currency, automatic browser persistence via `localStorage`, interactive visual analytics, and CSV export.

🔗 **Live Demo:** [https://kareljundr.github.io/expense-tracker/](https://kareljundr.github.io/expense-tracker/)

---

## Features

- **Executive Cashflow Dashboard** — Real-time KPI cards displaying **Net Balance**, **Total Income**, **Total Expenses**, **Savings Rate**, and **Income Utilization** in CHF (`Intl.NumberFormat('en-CH')`).
- **Full Transaction Management (CRUD)** — Add, edit, and delete income or expense entries through an accessible modal form with strict client-side validation and confirmation prompts.
- **Categorized Spending & Income** — Pre-configured categories including **Food**, **Shopping**, **Transport**, **Entertainment**, **Housing**, **Utilities**, **Health**, **Salary**, **Freelance**, **Investments**, and **Other**, each paired with semantic icons and color tokens.
- **Expenses by Category (Donut Chart)** — Interactive Recharts donut chart with custom hover tooltips and ranked category progress bars.
- **Monthly Income vs. Expenses (Bar Chart)** — Multi-month cashflow comparison over the latest 6 months showing monthly inflows, outflows, and net balance.
- **Search, Filtering & Sorting** — Instant keyword search across descriptions, notes, and categories, combined with type (`All`, `Income`, `Expense`), category, and sort (`Newest`, `Oldest`, `Highest`, `Lowest`) controls.
- **Month Selector** — Navigate seamlessly between individual months or inspect `All Months` at once.
- **CSV Export** — Download the active filtered transaction list as an Excel-compatible UTF-8 CSV file with spreadsheet formula-injection sanitization.
- **Light & Dark Mode** — Smooth theme switching persisted in `localStorage` with initial `prefers-color-scheme` detection.
- **Zero-Backend Persistence & Demo Data** — Automatically persists all changes in `localStorage` with graceful error recovery and seeds realistic 6-month Swiss CHF sample data on first visit (plus a one-click reset to demo data).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18, TypeScript (strict mode) |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Icons | Lucide React |
| Persistence | Browser `localStorage` |
| Testing | Vitest, React Testing Library, jsdom |
| Linting | ESLint 9, TypeScript-ESLint |
| CI/CD | GitHub Actions & GitHub Pages |

---

## Screenshots

### Desktop — Light Mode
![LedgerFlow Desktop Light Mode](docs/screenshots/dashboard-light.png)

### Desktop — Dark Mode
![LedgerFlow Desktop Dark Mode](docs/screenshots/dashboard-dark.png)

### Mobile Responsive View
<img src="docs/screenshots/mobile-view.png" alt="LedgerFlow Mobile View" width="380" />

---

## Getting Started

### Prerequisites

- **Node.js** 20+ (tested on Node 24)
- **npm** 10+

### Installation & Local Development

```bash
# 1. Clone the repository
git clone https://github.com/kareljundr/expense-tracker.git
cd expense-tracker

# 2. Install dependencies
npm install

# 3. Start the local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server with HMR |
| `npm run lint` | Run ESLint across all TypeScript/TSX files |
| `npm test` | Run automated unit & integration tests with Vitest |
| `npm run build` | Type-check (`tsc -b`) and create production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
expense-tracker/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # Automated lint, tests, and build on push/PR
│       └── deploy.yml             # GitHub Pages build & deployment pipeline
├── public/
│   └── favicon.svg                # App icon
├── src/
│   ├── components/
│   │   ├── charts/
│   │   │   ├── CategoryPieChart.tsx       # Donut chart + category breakdown bars
│   │   │   └── MonthlyCashflowChart.tsx   # Monthly income vs. expenses bar chart
│   │   ├── dashboard/
│   │   │   ├── MonthSelector.tsx          # Month dropdown & prev/next controls
│   │   │   └── SummaryCards.tsx           # Net balance, income, and expense KPIs
│   │   ├── layout/
│   │   │   └── Header.tsx                 # Brand bar, theme toggle, CSV export, CTA
│   │   ├── transactions/
│   │   │   ├── ConfirmModal.tsx           # Accessible delete / reset confirmation
│   │   │   ├── TransactionFilters.tsx     # Search, type, category, and sort bar
│   │   │   ├── TransactionFormModal.tsx   # Add/edit form with inline validation
│   │   │   └── TransactionList.tsx        # Desktop table + mobile card layout
│   │   └── ui/
│   │       ├── CategoryBadge.tsx          # Category pill with Lucide icon
│   │       └── Toast.tsx                  # Live status feedback toast
│   ├── constants/
│   │   └── categories.ts          # Category metadata, colors, and icon mapping
│   ├── data/
│   │   └── seedTransactions.ts    # Realistic 6-month Swiss CHF sample dataset
│   ├── hooks/
│   │   ├── useLocalStorage.ts     # Generic SSR/error-safe localStorage hook
│   │   ├── useTheme.ts            # Light/dark theme persistence & DOM class sync
│   │   └── useTransactions.ts     # Transaction state CRUD & schema validation
│   ├── test/
│   │   ├── setup.ts               # Testing Library & jsdom polyfills
│   │   ├── analytics.test.ts      # Summary, breakdown & filter unit tests
│   │   ├── csv.test.ts            # CSV formatting & escaping tests
│   │   ├── useTransactions.test.ts# Hook CRUD & localStorage recovery tests
│   │   ├── validation.test.ts     # Form validation tests
│   │   └── App.test.tsx           # End-to-end UI integration tests
│   ├── types/
│   │   └── transaction.ts         # Core domain interfaces and union types
│   ├── utils/
│   │   ├── analytics.ts           # Pure aggregation & filtering functions
│   │   ├── csv.ts                 # RFC 4180 CSV builder and download trigger
│   │   ├── format.ts              # CHF currency and date formatting helpers
│   │   └── validation.ts          # Form validation and input normalization
│   ├── App.tsx                    # Top-level state orchestration & layout
│   ├── index.css                  # Tailwind CSS v4 setup & animations
│   ├── main.tsx                   # React root mount
│   └── vite-env.d.ts              # Vite client type declarations
├── eslint.config.js
├── index.html
├── LICENSE
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Architecture Overview

- **Unidirectional State & Persistence:** `useTransactions` wraps `useLocalStorage` to provide typed CRUD operations (`addTransaction`, `updateTransaction`, `deleteTransaction`, `resetToDemoData`) and validates stored records on load so corrupted browser storage falls back cleanly.
- **Pure Derived Analytics:** All KPIs, category aggregations, monthly comparisons, and filtered views are computed via pure, side-effect-free helper functions in `src/utils/analytics.ts` and memoized in `App.tsx`, making business logic fast and straightforward to unit-test.
- **Accessible & Responsive UI:** Modals support `Escape` dismissal, backdrop clicks, `aria-modal`, and automatic focus placement; transactions render as a structured table on desktop (`md:table`) and compact cards on mobile viewports.

---

## Testing & CI/CD

Every push and pull request to `main` runs the GitHub Actions **CI** workflow (`.github/workflows/ci.yml`):

1. `npm run lint` — ESLint checks
2. `npm test` — 16 automated Vitest unit & integration tests across 5 test files
3. `npm run build` — Strict TypeScript compilation and Vite production bundling

Merges to `main` also trigger `.github/workflows/deploy.yml` to build and publish the static bundle to **GitHub Pages**.

---

## License

This project is licensed under the [MIT License](LICENSE).
