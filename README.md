# Support Center – Front-End Developer Assessment

A responsive B2B Support Center dashboard built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **TanStack Query**, connected directly to the live Ababil B2B Support Center mock API (`https://ababilb2b.ir`).

## Tech Stack

- **Next.js 16** (App Router)
- **React 19 & TypeScript** (strict mode)
- **Tailwind CSS v4**
- **TanStack Query v5** (server-state caching, abortable requests, retry & `Retry-After` handling)
- **Lucide React** (icons)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```

### Lint & Type Check

```bash
npx tsc --noEmit
npm run lint
```

### Environment Variables (Optional)

By default, the app connects to `https://ababilb2b.ir`. You can override the base URL with:

```bash
NEXT_PUBLIC_API_BASE_URL=https://ababilb2b.ir
```

## Key Features Implemented

### Core Requirements
- **Pixel-faithful Desktop & Mobile UI**: Responsive layout matching the desktop table-row and mobile card reference designs.
- **Dynamic Metadata Integration**: Service categories, request types (cascading by category), priorities, statuses, date bounds, and max page size are loaded dynamically from `GET /api/mock/support/metadata`.
- **Server-Side Filtering, Sorting & Pagination**:
  - Category tabs (`Flight`, `Hotel`, `Rail`, `Other`) with toggle-off support.
  - Independent `Unread` toggle + status tabs (`Open`, `In Process`, `Need Reply`, `Closed`) with live `statusCounts`.
  - Collapsible Filters card with Creation Date range (`fromDate`/`toDate`), Reference/PO search, Priority, and Type.
  - Inactive filter parameters are strictly omitted from outgoing API requests.
  - Server-side sorting (`createdAt`, `updatedAt`, `priority`, `reference` × `asc`/`desc`) and pagination (`page`, `pageSize` up to 100).
- **Request Detail Drawer**: Fetches full details from `GET /api/mock/support/requests/{id}`, rendering booking info (Flight, Hotel, Rail, Other), requester/assignee, message thread, attachments, and status history timeline.
- **Race-Condition Prevention**: Passes TanStack Query's `AbortSignal` to every `fetch` call and keys queries by normalized active filters so rapid filter changes cancel stale requests and never display outdated results.
- **Loading, Empty & Error States**: Dedicated UI states across list, detail, and form views.

### Bonus Features
- **New Request Modal**: Connected to `POST /api/mock/support/requests` with cascading category/type options, validation, and explicit `201 Created` (`persisted: false`) feedback.
- **URL Filter Synchronization**: All filters, sorting, pagination, and test scenarios persist in URL query parameters (`useSearchParams` + `router.replace`).
- **Debounced Search**: 400ms debounce on Reference/PO inputs (with `Ctrl + K` shortcut on desktop and immediate Search submit).
- **Skeleton Loading**: Layout-matched desktop rows, mobile cards, and detail drawer skeletons.
- **Retry & HTTP 429 Handling**: Parses `Retry-After` headers, displays live countdown timers during auto-retry and manual cooldown, and supports retrying 503/network failures.
- **Accessibility**: Semantic landmarks, ARIA states (`aria-pressed`, `aria-expanded`, `aria-live`, `role="dialog"`), and keyboard navigation (`Escape`, `Ctrl + K`).

## Testing API Scenarios

Click the **Ali Navid** profile menu (top right) or the **Hamburger menu** (top left) to switch between API scenarios (`normal`, `slow`, `empty`, `error`, `rate_limit`), or pass `?scenario=slow|empty|error|rate_limit` directly in the URL.

## Project Structure

```text
support-center/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/support/
│   ├── Badges.tsx
│   ├── CategoryTabs.tsx
│   ├── FiltersPanel.tsx
│   ├── HeaderBar.tsx
│   ├── NewRequestModal.tsx
│   ├── PaginationBar.tsx
│   ├── RequestDetailDrawer.tsx
│   ├── RequestsList.tsx
│   ├── StatusTabs.tsx
│   └── SupportCenterClient.tsx
├── hooks/
│   ├── useCreateSupportRequest.ts
│   ├── useDebounce.ts
│   ├── useSupportMetadata.ts
│   ├── useSupportRequestDetail.ts
│   ├── useSupportRequests.ts
│   └── useUrlFilters.ts
├── lib/
│   ├── api.ts
│   ├── format.ts
│   └── url-filters.ts
├── types/
│   └── support.ts
└── providers.tsx
```
"# hotel-site" 
