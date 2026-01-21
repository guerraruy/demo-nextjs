# Next.js Demonstration App - Implementation Plan

## Overview

A comprehensive educational application showcasing Next.js capabilities with clear, isolated examples. Each feature will be demonstrated in its own section with explanatory UI and visible behavior.

**Tech Stack:**
- Next.js 15+ (App Router)
- TypeScript
- Tailwind CSS
- Mock data (self-contained)

---

## Project Structure

```
demo/
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout with navigation
│   │   ├── page.tsx                      # Home page with feature overview
│   │   ├── globals.css                   # Tailwind imports
│   │   │
│   │   ├── (examples)/                   # Route group for examples
│   │   │   ├── layout.tsx                # Shared layout for examples
│   │   │   │
│   │   │   ├── rendering/                # Rendering strategies
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── ssr/page.tsx          # Server-Side Rendering
│   │   │   │   ├── ssg/page.tsx          # Static Site Generation
│   │   │   │   ├── isr/page.tsx          # Incremental Static Regeneration
│   │   │   │   └── csr/page.tsx          # Client-Side Rendering
│   │   │   │
│   │   │   ├── caching/                  # Caching strategies
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── data-cache/page.tsx   # fetch() caching
│   │   │   │   ├── revalidate/page.tsx   # Time-based & on-demand
│   │   │   │   └── no-store/page.tsx     # Opting out of cache
│   │   │   │
│   │   │   ├── routing/                  # Routing features
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── dynamic/[slug]/page.tsx      # Dynamic routes
│   │   │   │   ├── catch-all/[...path]/page.tsx # Catch-all segments
│   │   │   │   ├── groups/               # Route groups demo
│   │   │   │   └── parallel/             # Parallel routes (@slots)
│   │   │   │
│   │   │   ├── data-fetching/            # Data fetching patterns
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── server-component/page.tsx   # Server Component fetching
│   │   │   │   ├── server-actions/page.tsx     # Server Actions
│   │   │   │   └── streaming/page.tsx          # Streaming with Suspense
│   │   │   │
│   │   │   ├── ui-patterns/              # UI patterns
│   │   │   │   ├── page.tsx              # Overview
│   │   │   │   ├── loading/page.tsx      # loading.tsx demo
│   │   │   │   ├── error/page.tsx        # error.tsx demo
│   │   │   │   └── not-found/page.tsx    # not-found.tsx demo
│   │   │   │
│   │   │   └── optimizations/            # Built-in optimizations
│   │   │       ├── page.tsx              # Overview
│   │   │       ├── images/page.tsx       # next/image
│   │   │       ├── fonts/page.tsx        # next/font
│   │   │       └── metadata/page.tsx     # Metadata API
│   │   │
│   │   └── api/                          # Route Handlers
│   │       ├── data/route.ts             # Basic GET/POST
│   │       ├── revalidate/route.ts       # On-demand revalidation
│   │       └── stream/route.ts           # Streaming response
│   │
│   ├── components/
│   │   ├── ui/                           # Reusable UI components
│   │   │   ├── code-block.tsx            # Syntax-highlighted code display
│   │   │   ├── explanation-card.tsx      # Feature explanation wrapper
│   │   │   ├── timestamp.tsx             # Shows render/fetch time
│   │   │   └── nav.tsx                   # Navigation component
│   │   │
│   │   └── examples/                     # Example-specific components
│   │       ├── counter.tsx               # Client component example
│   │       ├── data-display.tsx          # Data fetching display
│   │       └── form-example.tsx          # Server Actions form
│   │
│   ├── lib/
│   │   ├── mock-data.ts                  # Mock data generators
│   │   ├── utils.ts                      # Utility functions
│   │   └── actions.ts                    # Server Actions
│   │
│   └── types/
│       └── index.ts                      # TypeScript types
│
├── public/
│   └── images/                           # Sample images for optimization demo
│
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Feature Demonstrations

### 1. Rendering Strategies (`/rendering`)

| Route | Strategy | Key Concept |
|-------|----------|-------------|
| `/rendering/ssr` | Server-Side Rendering | `dynamic = 'force-dynamic'` - fresh data on every request |
| `/rendering/ssg` | Static Site Generation | Default behavior - built at build time |
| `/rendering/isr` | Incremental Static Regeneration | `revalidate = 60` - static with background updates |
| `/rendering/csr` | Client-Side Rendering | `'use client'` + `useEffect` for client-only data |

**Visual indicator:** Each page shows a timestamp that demonstrates when the page/data was generated.

### 2. Caching (`/caching`)

| Route | Caching Type | Key Concept |
|-------|--------------|-------------|
| `/caching/data-cache` | Data Cache | `fetch()` with default caching |
| `/caching/revalidate` | Revalidation | `revalidatePath()` and `revalidateTag()` |
| `/caching/no-store` | No Cache | `cache: 'no-store'` option |

**Visual indicator:** Displays cache status, timestamps, and buttons to trigger revalidation.

### 3. Routing (`/routing`)

| Route | Feature | Key Concept |
|-------|---------|-------------|
| `/routing/dynamic/[slug]` | Dynamic Routes | URL parameters in page props |
| `/routing/catch-all/[...path]` | Catch-all Segments | Variable path depth |
| `/routing/groups` | Route Groups | `(folder)` syntax for organization |
| `/routing/parallel` | Parallel Routes | `@slot` folders for simultaneous renders |

**Visual indicator:** URL display, parameter extraction, and path visualization.

### 4. Data Fetching (`/data-fetching`)

| Route | Pattern | Key Concept |
|-------|---------|-------------|
| `/data-fetching/server-component` | Server Component | Direct async/await in components |
| `/data-fetching/server-actions` | Server Actions | `'use server'` for form mutations |
| `/data-fetching/streaming` | Streaming | `<Suspense>` with loading fallbacks |

**Visual indicator:** Network activity simulation, loading states, form submissions.

### 5. UI Patterns (`/ui-patterns`)

| Route | Pattern | Key Concept |
|-------|---------|-------------|
| `/ui-patterns/loading` | Loading States | `loading.tsx` special file |
| `/ui-patterns/error` | Error Handling | `error.tsx` error boundary |
| `/ui-patterns/not-found` | 404 Pages | `not-found.tsx` and `notFound()` |

**Visual indicator:** Buttons to trigger loading/error states artificially.

### 6. Optimizations (`/optimizations`)

| Route | Feature | Key Concept |
|-------|---------|-------------|
| `/optimizations/images` | Image Optimization | `next/image` with lazy loading, sizing |
| `/optimizations/fonts` | Font Optimization | `next/font` with zero layout shift |
| `/optimizations/metadata` | Metadata API | `generateMetadata()` and static metadata |

**Visual indicator:** Network tab hints, CLS metrics, head tag inspection.

---

## Implementation Approach

### Phase 1: Project Setup
1. Initialize Next.js project with TypeScript and Tailwind
2. Set up base layout with navigation
3. Create reusable UI components (CodeBlock, ExplanationCard, Timestamp)

### Phase 2: Core Examples
4. Implement rendering strategy examples (SSR, SSG, ISR, CSR)
5. Implement caching examples
6. Implement routing examples

### Phase 3: Advanced Examples
7. Implement data fetching patterns
8. Implement UI patterns (loading, error, not-found)
9. Implement optimization examples

### Phase 4: Polish
10. Add home page with feature overview and navigation
11. Ensure consistent styling and explanations
12. Add code snippets showing the actual implementation

---

## Key Files to Create

### Critical files (in order):
1. `package.json` - Dependencies
2. `next.config.ts` - Next.js configuration
3. `tailwind.config.ts` - Tailwind configuration
4. `src/app/layout.tsx` - Root layout
5. `src/app/globals.css` - Global styles
6. `src/components/ui/*` - Reusable components
7. `src/lib/mock-data.ts` - Mock data
8. Individual example pages

---

## Verification

### To test the application:
1. Run `npm install` to install dependencies
2. Run `npm run dev` to start development server
3. Visit `http://localhost:3000` to see home page
4. Navigate through each example section
5. Verify:
   - Timestamps update appropriately for each rendering strategy
   - Caching examples show correct behavior when refreshed
   - Dynamic routes extract parameters correctly
   - Server Actions process form submissions
   - Loading/error states trigger as expected
   - Images load with optimization (check Network tab)

### Build verification:
1. Run `npm run build` to create production build
2. Run `npm run start` to test production mode
3. Verify SSG pages are pre-rendered (check `.next/server/app`)
