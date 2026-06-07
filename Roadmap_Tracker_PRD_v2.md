# Roadmap Tracker — Product Requirements Document
> Version 2.0 · Phase-Structured for Multi-Tool Development  
> Author: SDE-1 @ Startup · Last Updated: June 2026

---

## How to Use This Document

This PRD is split into **three self-contained phases**, each targeting a specific tool in the development workflow:

| Phase | Tool | Scope |
|---|---|---|
| **Phase 1** | **v0** | All UI screens, layouts, components, design system |
| **Phase 2** | **Cursor / Claude Code** | Database, auth, APIs, business logic, backend |
| **Phase 3** | **Lovable / Emergent** | AI features, UX polish, new capabilities |

**How to invoke each phase:**  
When starting a new tool session, paste this entire PRD and say:  
> *"Build Phase 1 only"* — for v0  
> *"Build Phase 2 only"* — for Cursor/Claude Code  
> *"Build Phase 3 only"* — for Lovable/Emergent  

Each phase section is written to be **fully self-sufficient** — the tool only needs to read its own phase section plus the shared foundations (Sections 0–2) to build correctly.

---

## Section 0 — Project Overview (Read by All Phases)

**Roadmap Tracker** is a productivity and learning management platform that helps users plan, track, and achieve long-term structured goals through roadmaps broken into Months → Weeks → Days → Topics → Tasks.

The **primary, pre-seeded use case** is a **6-month SDE upskill plan** covering three concurrent learning tracks:
- **DSA** (Data Structures & Algorithms) — beginner to advanced
- **System Design** (HLD) — networking to real-world case studies  
- **LLD** (Low-Level Design) — OOP, design patterns, class-level design

This roadmap is the default content baked into the app. Users interact with, track progress on, and attach resources to every element of this plan.

---

## Section 1 — Technology Stack (Read by All Phases)

| Layer | Technology | Notes |
|---|---|---|
| Frontend | Next.js 14 (App Router) | All routing via App Router |
| Language | TypeScript (strict) | Strict mode enabled |
| UI Components | shadcn/ui | Exclusively used, no custom component libraries |
| Styling | Tailwind CSS | Utility-first, no custom CSS unless needed |
| Database | PostgreSQL via Supabase | Hosted on Supabase |
| ORM | Prisma | Schema-first, type-safe |
| Auth | Supabase Auth | Email/password, SSR helpers |
| API Layer | Next.js Route Handlers + Server Actions | No separate backend server |
| File Storage | Supabase Storage | For file resources |
| State | Zustand (global) + React Context (local) | Zustand for cross-page state |
| Charts | Recharts | Progress rings and analytics |
| Forms | React Hook Form + Zod | Shared Zod schemas between client and server |
| Deployment | Vercel | Zero-config deployment |

---

## Section 2 — Design System (Read by All Phases)

### Theme
- **Default**: Dark mode
- **Toggle**: Light mode, persisted in `localStorage` and `UserPreference`

### Color Palette
```css
/* Backgrounds */
--bg:           #0a0c10;   /* Page background */
--surface:      #111318;   /* Cards, panels */
--surface-2:    #181c24;   /* Elevated surfaces, headers */
--border:       #1e2430;   /* All borders */

/* Track Colors */
--dsa:          #7c6aff;   /* DSA track — violet/purple */
--dsa-dim:      #3a3070;   /* DSA muted backgrounds */
--sd:           #00d9a6;   /* System Design track — teal/green */
--sd-dim:       #004d3a;   /* SD muted backgrounds */
--lld:          #ff7c52;   /* LLD track — orange */
--lld-dim:      #6b2d18;   /* LLD muted backgrounds */

/* Semantic */
--milestone:    #f5d06a;   /* Milestones, achievements — gold */
--status-new:   #3a4050;   /* Not Started */
--status-wip:   #3b6aff;   /* In Progress */
--status-rev:   #f5d06a;   /* Needs Revision (pulsing) */

/* Text */
--text:         #e8eaf0;   /* Primary text */
--text-mid:     #b0b8cc;   /* Secondary text */
--text-muted:   #7a8099;   /* Muted/placeholder text */
```

### Track Badge Colors (used everywhere consistently)
```
DSA          →  bg: #3a3070   text: #b0aafe   border: rgba(124,106,255,0.25)
System Design→  bg: #004d3a   text: #80f0d5   border: rgba(0,217,166,0.2)
LLD          →  bg: #6b2d18   text: #ffb49a   border: rgba(255,124,82,0.2)
```

### Topic Status Badge Colors
```
Not Started  →  bg: #1e2228   text: #7a8099   (gray, muted)
In Progress  →  bg: #1e2438   text: #9aaeff   (blue)
Completed    →  uses track color of the topic's track
Needs Revision → bg: rgba(245,208,106,0.1)  text: #f5d06a  (gold, pulse animation)
```

### Typography
- Font: `Inter` or `Geist` (Next.js default)
- Display/headings: `font-weight: 700–800`
- Body: `font-weight: 400–500`
- Monospace (day chips, codes): system mono stack

### Layout Rules
- Sidebar width: `240px` (collapsible to `60px`)
- Max content width: `1180px` centered
- Card border-radius: `12px`
- Inner element border-radius: `8px`
- Standard card padding: `20px–24px`
- Grid gaps: `14px` standard, `24px` section gaps

### Component Conventions
- Use `shadcn/ui` for: Button, Card, Badge, Progress, Tabs, Dialog, Sheet, Calendar, Select, Checkbox, Separator, Avatar, Tooltip, ScrollArea
- Hover state: `translateY(-2px)` + `box-shadow` on interactive cards
- Loading state: shadcn `Skeleton` component
- Toasts: shadcn `Sonner` for all user feedback

---

# ═══════════════════════════════════════════
# PHASE 1 — UI & SCREENS
# Tool: v0 (vercel.com/v0)
# ═══════════════════════════════════════════

> **Phase 1 Goal:** Generate all screens, layouts, and components with static/mock data. No real API calls, no database. Every interactive element should work with hardcoded data so the UI is fully explorable and reviewable before any backend work begins.

> **v0 Instruction:** Use Next.js App Router file structure, shadcn/ui components throughout, Tailwind CSS for all styling. Dark mode by default using the color palette in Section 2. Use the mock data shapes provided in each screen spec. Do NOT implement any real API calls, database queries, or authentication logic — use mock data constants instead. Export each screen/component as a separate file.

---

## Phase 1.0 — Mock Data Constants

Create `constants/mock-data.ts` with this structure. All screens reference this file.

```typescript
// Track type
export type Track = 'DSA' | 'SYSTEM_DESIGN' | 'LLD'

// Topic status
export type TopicStatus = 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED' | 'NEEDS_REVISION'

// Resource type
export type ResourceType = 'YOUTUBE' | 'ARTICLE' | 'DOCUMENTATION' | 'NOTE' | 'FILE'

// Mock current state — used across all screens
export const MOCK_STATE = {
  currentDay: 15,
  currentWeek: 3,
  currentMonth: 1,
  currentStreak: 12,
  longestStreak: 18,
  startDate: '2026-06-01',
  overallProgress: 8, // percent
  dsaProgress: 12,
  sdProgress: 5,
  lldProgress: 6,
}

export const MOCK_ROADMAP = {
  id: 'roadmap-1',
  title: '6-Month SDE Upskill Roadmap',
  description: 'A structured day-by-day plan integrating DSA, System Design, and LLD.',
  totalDays: 180,
  totalWeeks: 24,
  isDefault: true,
  tags: ['DSA', 'System Design', 'LLD'],
}

export const MOCK_MONTHS = [
  { id: 'm1', monthNumber: 1, title: 'Pure Foundation Phase', phase: 'beginner', weekCount: 4, topicCount: 28, progress: 12 },
  { id: 'm2', monthNumber: 2, title: 'Core DSA Phase', phase: 'building', weekCount: 4, topicCount: 32, progress: 0 },
  { id: 'm3', monthNumber: 3, title: 'Advanced Problem Solving', phase: 'building', weekCount: 4, topicCount: 30, progress: 0 },
  { id: 'm4', monthNumber: 4, title: 'Consolidation + Real Designs', phase: 'advanced', weekCount: 4, topicCount: 28, progress: 0 },
  { id: 'm5', monthNumber: 5, title: 'Interview Readiness Phase', phase: 'advanced', weekCount: 4, topicCount: 24, progress: 0 },
  { id: 'm6', monthNumber: 6, title: 'Final Prep + Real Application', phase: 'advanced', weekCount: 4, topicCount: 20, progress: 0 },
]

export const MOCK_WEEKS = [
  { id: 'w1', weekNumber: 1, title: 'Arrays, Complexity & Two Pointers', startDay: 1, endDay: 7, monthId: 'm1', topicCount: 7, completedTopics: 4, milestone: null },
  { id: 'w2', weekNumber: 2, title: 'Strings, HashMaps & Hashing', startDay: 8, endDay: 14, monthId: 'm1', topicCount: 8, completedTopics: 0, milestone: null },
  { id: 'w3', weekNumber: 3, title: 'Linked List, Stack & Queue', startDay: 15, endDay: 21, monthId: 'm1', topicCount: 8, completedTopics: 0, milestone: null },
  { id: 'w4', weekNumber: 4, title: 'Binary Search & Basic Recursion', startDay: 22, endDay: 30, monthId: 'm1', topicCount: 8, completedTopics: 0,
    milestone: { title: 'Month 1 Milestone', description: 'Solve 5 timed problems covering Arrays, Strings, Linked Lists, and Binary Search in 90 minutes.', isCompleted: false } },
]

export const MOCK_TOPICS = [
  { id: 't1', weekId: 'w1', track: 'DSA' as Track, title: 'Big-O Notation & Complexity', status: 'COMPLETED' as TopicStatus, resourceCount: 3, tags: ['complexity', 'fundamentals'] },
  { id: 't2', weekId: 'w1', track: 'DSA' as Track, title: 'Array Fundamentals', status: 'COMPLETED' as TopicStatus, resourceCount: 2, tags: ['arrays', 'prefix-sum'] },
  { id: 't3', weekId: 'w1', track: 'DSA' as Track, title: 'Two-Pointer Technique', status: 'IN_PROGRESS' as TopicStatus, resourceCount: 1, tags: ['arrays', 'two-pointer'] },
  { id: 't4', weekId: 'w1', track: 'DSA' as Track, title: 'Sliding Window Basics', status: 'NOT_STARTED' as TopicStatus, resourceCount: 0, tags: ['arrays', 'sliding-window'] },
  { id: 't5', weekId: 'w1', track: 'SYSTEM_DESIGN' as Track, title: 'What is System Design?', status: 'COMPLETED' as TopicStatus, resourceCount: 2, tags: ['fundamentals'] },
  { id: 't6', weekId: 'w1', track: 'LLD' as Track, title: 'OOP Refresher', status: 'NEEDS_REVISION' as TopicStatus, resourceCount: 1, tags: ['oop', 'fundamentals'] },
  { id: 't7', weekId: 'w1', track: 'LLD' as Track, title: 'SOLID Principles (S & O)', status: 'NOT_STARTED' as TopicStatus, resourceCount: 0, tags: ['solid', 'oop'] },
]

export const MOCK_RESOURCES = [
  { id: 'r1', topicId: 't1', type: 'YOUTUBE' as ResourceType, title: 'Big O Notation — NeetCode', url: 'https://youtube.com/watch?v=BgLTDT03QtU', addedAt: '2026-06-01' },
  { id: 'r2', topicId: 't1', type: 'ARTICLE' as ResourceType, title: 'LeetCode Explore — Time Complexity', url: 'https://leetcode.com/explore/learn/card/recursion-i/256/complexity-analysis/', addedAt: '2026-06-01' },
  { id: 'r3', topicId: 't1', type: 'NOTE' as ResourceType, title: 'My Notes on Big-O', url: null, notes: 'O(1) constant, O(log n) binary search, O(n) linear scan, O(n log n) merge sort...', addedAt: '2026-06-02' },
  { id: 'r4', topicId: 't5', type: 'YOUTUBE' as ResourceType, title: 'System Design in a Hurry — ByteByteGo', url: 'https://youtube.com/watch?v=i53Gi_K3o7I', addedAt: '2026-06-03' },
]

export const MOCK_TODAY_TASKS = [
  { id: 'task1', title: 'Linked List — Reverse & Merge (LeetCode #206, #21)', track: 'DSA' as Track, isCompleted: true },
  { id: 'task2', title: 'Fast & Slow Pointer — Floyd\'s Cycle Detection', track: 'DSA' as Track, isCompleted: false },
  { id: 'task3', title: 'Read: REST APIs & HTTP Status Codes', track: 'SYSTEM_DESIGN' as Track, isCompleted: false },
  { id: 'task4', title: 'LLD: Design Parking Lot — Draw class diagram', track: 'LLD' as Track, isCompleted: false },
]

export const MOCK_CALENDAR_DATA = Array.from({ length: 30 }, (_, i) => ({
  date: new Date(2026, 5, i + 1).toISOString().split('T')[0],
  isActive: i < 12 && i !== 6 && i !== 7,  // active for past 12 days, skip Sundays
  tasksCompleted: i < 12 && i !== 6 && i !== 7 ? Math.floor(Math.random() * 4) + 1 : 0,
  tasksTotal: 4,
  isMissed: i < 12 && (i === 4),  // one missed day
}))

export const MOCK_PROBLEMS = [
  { id: 'p1', name: 'Two Sum', difficulty: 'Easy', status: 'Solved', leetcodeUrl: 'https://leetcode.com/problems/two-sum', notes: 'Used HashMap, O(n)' },
  { id: 'p2', name: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', status: 'Solved', leetcodeUrl: '', notes: 'Sliding window / two pointer' },
  { id: 'p3', name: 'Container With Most Water', difficulty: 'Medium', status: 'Solved', leetcodeUrl: '', notes: 'Two pointer, shrink from larger side' },
  { id: 'p4', name: 'Longest Substring Without Repeating', difficulty: 'Medium', status: 'Revisit', leetcodeUrl: '', notes: 'Need to re-check edge cases' },
  { id: 'p5', name: 'Minimum Window Substring', difficulty: 'Hard', status: 'Attempted', leetcodeUrl: '', notes: '' },
]
```

---

## Phase 1.1 — App Shell & Layout

**File:** `app/(dashboard)/layout.tsx`

Build the main app shell with:

### Left Sidebar (240px, collapsible to 60px)
- **Logo area**: "Roadmap Tracker" wordmark + icon (top left)
- **Navigation links** with icons (lucide-react):
  - 🏠 Dashboard (`/`)
  - 🗺️ Roadmaps (`/roadmaps`)
  - 📊 Progress (`/progress`)
  - 📅 Calendar (`/calendar`)
  - 📚 Resources (`/resources`)
  - ⚙️ Settings (`/settings`)
- **Active state**: sidebar link gets track-colored left border + slightly brighter bg
- **Collapse toggle**: chevron button at bottom of sidebar
- **User avatar + name**: at very bottom of sidebar (mock: "Arjun S." + initials avatar)
- **Theme toggle**: sun/moon icon above user section

### Right Panel (300px, collapsible)
Shows "Today's Plan" widget at all times:
- Day number badge: `Day 15 · Week 3`
- Week title: `Linked List, Stack & Queue`
- Task list from `MOCK_TODAY_TASKS`: checkbox per task, track color-coded badge
- Progress micro bar: `1/4 tasks done`
- Streak chip below: 🔥 `12-day streak`

### Main Content Area
- `children` slot, max-width 1180px, centered
- Top bar: page title (dynamic) + breadcrumb + optional action buttons

---

## Phase 1.2 — Dashboard Page

**File:** `app/(dashboard)/page.tsx`

Layout: 3-column grid on desktop, stacked on mobile.

### Row 1 — Welcome + Stats Strip
- Greeting: `Good morning, Arjun 👋`
- Subtext: `Day 15 of 180 · Week 3 · Month 1`
- 4 stat cards inline: `8% Complete` · `12 DSA done` · `🔥 12 streak` · `4 Pending revision`

### Row 2 — Main Grid (2 wide + 1 narrow)

**Card 1: Active Roadmap Progress** (wide)
- Roadmap title: `6-Month SDE Upskill Roadmap`
- Large overall progress bar (8%), days remaining label
- Three track mini-progress bars:
  - 🟣 DSA: 12%
  - 🟢 System Design: 5%
  - 🟠 LLD: 6%
- "View Roadmap" button

**Card 2: Track Progress Rings** (narrow)
- Three circular progress rings (use Recharts `RadialBarChart`)
- Each ring: track color, percentage label, track name below
- DSA (violet), SD (teal), LLD (orange)

**Card 3: Current Week** (wide)
- Week badge: `Week 3`
- Week title: `Linked List, Stack & Queue`
- Day chips strip: Mon · Tue · Wed · Thu · Fri · Sat · Sun (current day highlighted)
- Practice target: `Target: 10–12 problems this week`
- 3 most important topics listed with status badges
- "View Week" button

**Card 4: Streak Calendar Strip** (narrow)
- Last 30 days as small squares (like GitHub contribution graph)
- Active days: filled with `--sd` color
- Missed days: red indicator dot
- Current streak: `🔥 12` large
- Longest streak: `Best: 18`

### Row 3 — Secondary Cards

**Revision Reminders**
- Count: `4 topics need revision`
- List (first 3): topic name + track badge + "Revise" button
- "View All" link

**Upcoming Milestone**
- Gold border card
- Milestone title, description excerpt (2 lines), tags row
- Days until milestone label
- "Mark Complete" button (disabled if not at that point)

**Recent Resources**
- Last 3 added resources: icon + title + type badge + topic name
- "View All Resources" link

---

## Phase 1.3 — Roadmap Page

**File:** `app/(dashboard)/roadmaps/page.tsx`

### Roadmap List
- Page title: `My Roadmaps`
- "Create Roadmap" button (opens dialog — Phase 2 functional)
- Single roadmap card (the seeded one) with:
  - Title + `DEFAULT` badge
  - Description (1 line)
  - Track tags: DSA · System Design · LLD
  - Overall progress bar
  - Stats row: `180 days · 24 weeks · 3 tracks`
  - Action buttons: `View` · `Edit` · `⋮ menu`

**File:** `app/(dashboard)/roadmaps/[id]/page.tsx`

### Roadmap Detail Page

**Header section:**
- Roadmap title, description, stats strip
- Start date / end date / days remaining
- 3 track progress bars (DSA / SD / LLD)

**Month Accordion** (shadcn `Accordion`, each month = one item):
- Accordion trigger: `Month 1 · Pure Foundation Phase · BEGINNER` badge + `4 weeks · 28 topics · 12% complete`
- Accordion content: grid of week cards

**Week Card** (inside accordion):
- Header: `WEEK 1 · Days 1–7` chip + week title
- Body: track sections (DSA / SD / LLD) each with a bullet list of topic titles
- Footer: day chips strip (Mon, Tue, etc. with track color coding)
- Progress: `4/7 topics done` bar
- "View Week" button

**Milestone Card** (appears after Week 4, 8, 12, 16, 20, 24):
- Gold border, trophy icon
- Title, description (collapsed, expandable), tags row
- Status: Completed ✓ or Pending

**File:** `app/(dashboard)/roadmaps/[id]/week/[weekId]/page.tsx`

### Week Detail Page

**Breadcrumb:** `Roadmaps > 6-Month SDE > Month 1 > Week 3`

**Week header:** week number + title + day range badge + practice target chip

**Three-tab layout** (shadcn `Tabs`):

**Tab 1: Overview**
- Day-by-day plan table: Day Name | Focus Area | Track | Status
- Practice target box: "Target: 10–12 problems (Easy + Medium)"
- Week stats: topics completed / total, track breakdown

**Tab 2: Topics**
- Filterable by track (All / DSA / System Design / LLD)
- Topic cards in a list:
  - Track badge (colored) + topic title
  - Status badge (Not Started / In Progress / Completed / Needs Revision)
  - Resource count chip: `3 resources`
  - Tags row
  - Action buttons: `Change Status` dropdown + `Add Resource` + `View Resources`
- Clicking `View Resources` opens a Sheet/drawer (Phase 1.5)

**Tab 3: Problem Log** (DSA only)
- Table: Problem Name | Difficulty | Status | Notes | Link
- Difficulty badge: Easy (green) / Medium (yellow) / Hard (red)
- Status badge: Solved / Attempted / Revisit
- "Add Problem" button → inline form row
- Weekly problem count progress: `5/10–12 target`

---

## Phase 1.4 — Progress Page

**File:** `app/(dashboard)/progress/page.tsx`

### Header
- Title: `Progress Analytics`
- Roadmap selector dropdown (Phase 2 dynamic; use mock for now)

### Section 1: Overview Cards (4 across)
- Total Topics: `142` · Completed: `17 (12%)` · In Progress: `3` · Needs Revision: `4`

### Section 2: Track Deep Dive (3 columns)
Each column: track name header, circular progress ring, status breakdown bar, list of completed topic names (last 5)

### Section 3: Topic Status Breakdown Chart
- Recharts `BarChart` — stacked horizontal bar per track
- Colors: Not Started (gray) / In Progress (blue) / Completed (track color) / Needs Revision (gold)
- X axis: count, Y axis: track name

### Section 4: Revision Queue
- Title: `Topics Needing Revision (4)`
- List grouped by track
- Each item: topic title, track badge, week label, `Start Revision` button (changes status back to In Progress)
- Sort by: `Oldest Updated First` dropdown

### Section 5: LeetCode Problem Stats
- Total Solved: `17` · Easy: `8` · Medium: `7` · Hard: `2`
- Mini bar chart: Easy/Medium/Hard distribution (Recharts)
- Completion rate by week: sparkline or area chart

---

## Phase 1.5 — Resource Page & Drawer

**File:** `app/(dashboard)/resources/page.tsx`

### Resource Hub (standalone page)
- All resources across all topics in one view
- Filter bar: by Type (YouTube / Article / Documentation / Note / File) + by Track
- Search input: searches title and notes
- Resource cards in masonry or list layout:
  - Type icon + type badge
  - Title (linked)
  - Topic name + track badge
  - Week label
  - Added date
  - `Notes` expandable if type is NOTE
  - Action: `Open` · `Copy URL` · `Delete`

### Resource Drawer (Sheet component — appears from right)
Used from the Topic tab in Week Detail page. Contains:

**Header:** Topic title + track badge + status badge

**Resources list:**
Each resource card:
- YouTube: embed thumbnail (via `https://img.youtube.com/vi/{videoId}/0.jpg`) + title + `Open` button
- Article/Docs: favicon + title + URL + `Open` button
- Note: yellow bg card with full note text, expandable
- File: file icon + filename + `Download` button

**Add Resource Form** (inline, not a modal):
- Type selector: icon buttons (YouTube / Article / Doc / Note / File)
- Conditional fields:
  - YouTube/Article/Doc: Title input + URL input
  - Note: Title + Textarea
  - File: File upload dropzone
- `Add` button

---

## Phase 1.6 — Calendar Page

**File:** `app/(dashboard)/calendar/page.tsx`

### Streak Hero Section
- Large streak number: `🔥 12` with animated flame emoji
- Sub-label: `Current Streak · Best: 18 days`
- Streak milestone badges: 🔥 7 (achieved) · ⚡ 30 · 💎 60 · 👑 90

### Calendar Grid (Month View)
- Full month calendar built with shadcn `Calendar` or custom grid
- Day cell states (color-coded):
  - **Active day**: filled with track gradient (green-teal)
  - **Partial day**: lighter fill, small checkmark
  - **Missed day**: subtle red border or dot
  - **Rest day (Sunday)**: light gray with ☕ icon
  - **Milestone day**: gold star overlay
  - **Future**: empty, faded
- Hover/click a day: `Popover` shows date, tasks completed / total, streak status, any notes
- Month navigation: prev/next arrows + month/year label

### Weekly Activity Chart
- Recharts `BarChart` — last 8 weeks on X axis, tasks completed on Y axis
- Color coded by track contribution (stacked bars: DSA / SD / LLD)
- Average line overlay

### Achievement Timeline
- Vertical timeline of: milestones completed (🏁), streak milestones (🔥⚡💎👑), first completion events
- Each entry: icon + description + date

---

## Phase 1.7 — Settings Page

**File:** `app/(dashboard)/settings/page.tsx`

Sections via vertical tab list (left) + content panel (right):

**Profile**
- Name input, email (readonly), avatar upload placeholder
- Save button

**Roadmap Preferences**
- Start Date picker: "When did you start your roadmap?" → drives all day calculations
- Rest Day selector: checkbox group (default: Sunday checked)
- Save button

**Appearance**
- Theme toggle: Dark / Light (shadcn `Switch`)
- Primary accent selector: track color preference

**Notifications** (UI only, Phase 2 functional)
- Toggle: Daily reminder
- Time picker: preferred reminder time
- Toggle: Streak break warning
- Toggle: Milestone reached notification

**Data**
- Export progress (button, Phase 2 functional)
- Reset all progress (destructive, with confirmation dialog)

---

## Phase 1.8 — Auth Screens

**File:** `app/(auth)/login/page.tsx`  
**File:** `app/(auth)/signup/page.tsx`  
**File:** `app/(auth)/onboarding/page.tsx`

### Login Page
- Centered card on dark bg with subtle grid pattern
- Logo + app name at top
- Email + Password inputs (shadcn `Input`)
- "Sign In" button
- "Don't have an account? Sign up" link
- Forgot password link

### Sign Up Page
- Same layout as login
- Name + Email + Password + Confirm Password inputs
- "Create Account" button
- "Already have an account? Sign in" link

### Onboarding Wizard (3 steps)
- Step indicator at top (1 · 2 · 3)
- **Step 1:** Welcome message + "When do you want to start?" date picker → sets roadmap start date
- **Step 2:** Theme selector — Dark card / Light card (click to select)
- **Step 3:** Preview of the 6-Month roadmap (mini version of month list) → "Start My Journey" button → redirect to Dashboard

---

## Phase 1.9 — Shared Components

Create these reusable components. Each should be a standalone file in `components/`:

### `components/roadmap/TrackBadge.tsx`
- Props: `track: 'DSA' | 'SYSTEM_DESIGN' | 'LLD'`
- Renders colored badge with abbreviated label: `DSA` · `SD` · `LLD`

### `components/roadmap/StatusBadge.tsx`
- Props: `status: TopicStatus`
- Renders status with correct color. `NEEDS_REVISION` has a pulsing dot.

### `components/roadmap/WeekCard.tsx`
- Props: week data from mock
- Renders the week summary card used in roadmap detail

### `components/roadmap/MilestoneCard.tsx`
- Props: milestone data
- Gold-bordered card with trophy icon, description, tags, completion status

### `components/roadmap/MonthAccordion.tsx`
- Props: month data + weeks array
- Renders the accordion section for one month

### `components/topic/TopicCard.tsx`
- Props: topic data
- Renders topic with track badge, status badge, resource count, action buttons

### `components/topic/ResourcePanel.tsx`
- Props: topicId, resources array
- The Sheet/drawer component for viewing and adding resources

### `components/dashboard/ProgressRings.tsx`
- Renders three Recharts radial bars for DSA / SD / LLD
- Props: `{ dsa: number, sd: number, lld: number }`

### `components/dashboard/StreakWidget.tsx`
- Renders streak number, 30-day strip, milestone badges

### `components/dashboard/TodayTasks.tsx`
- Renders task list for today from mock data, with checkboxes
- Props: `tasks[]`

### `components/calendar/DayCell.tsx`
- Renders one calendar day with appropriate color state

### `components/calendar/HeatStrip.tsx`
- Renders 30-day activity strip (used in Dashboard streak widget)

### `components/ui/TrackProgressBar.tsx`
- A labeled progress bar with track color
- Props: `track`, `value`, `label`

---

## Phase 1 Deliverables Checklist

When Phase 1 is complete, the following must be fully visible and navigable with mock data:

- [ ] App shell: sidebar + right panel + main area
- [ ] Dashboard: all 8 cards populated with mock data
- [ ] Roadmap list page: 1 roadmap card
- [ ] Roadmap detail page: month accordion with week cards + milestone cards
- [ ] Week detail page: 3 tabs (Overview, Topics, Problem Log)
- [ ] Topic status change: dropdown works (mock, no API)
- [ ] Resource drawer: opens from topic, shows resources, add form visible
- [ ] Resources page: list with filter/search (mock)
- [ ] Progress page: all charts and revision queue
- [ ] Calendar page: full month grid + streak section + achievement timeline
- [ ] Settings page: all sections visible
- [ ] Login / Signup / Onboarding pages
- [ ] Dark mode by default throughout
- [ ] Mobile responsive (375px breakpoint)
- [ ] All shadcn/ui components used consistently

---

# ═══════════════════════════════════════════
# PHASE 2 — BACKEND & BUSINESS LOGIC
# Tool: Cursor / Claude Code
# ═══════════════════════════════════════════

> **Phase 2 Goal:** Wire the Phase 1 UI to real data. Implement database schema, Supabase auth, all API routes, business logic (streak calculation, task completion, progress tracking), and the seed script with the full 6-month roadmap content. Replace all mock data with live API calls.

> **Cursor/Claude Code Instruction:** The UI components from Phase 1 already exist. Your job is to implement the backend and connect it. Do NOT redesign the UI. Replace mock data imports with real API/server action calls. Implement every route, model, and piece of business logic described below.

---

## Phase 2.1 — Prisma Schema

Create `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  directUrl = env("DIRECT_URL")
}

// ─── USER ────────────────────────────────────────────────────────────
model User {
  id          String          @id @default(cuid())
  email       String          @unique
  name        String?
  avatarUrl   String?
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt
  roadmaps    Roadmap[]
  streak      Streak?
  dailyLogs   DailyLog[]
  preferences UserPreference?
}

// ─── ROADMAP ─────────────────────────────────────────────────────────
model Roadmap {
  id          String    @id @default(cuid())
  userId      String
  user        User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  title       String
  description String?
  totalDays   Int       @default(180)
  startDate   DateTime?
  endDate     DateTime?
  isDefault   Boolean   @default(false)
  tags        String[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  months      Month[]
}

// ─── MONTH ───────────────────────────────────────────────────────────
model Month {
  id          String   @id @default(cuid())
  roadmapId   String
  roadmap     Roadmap  @relation(fields: [roadmapId], references: [id], onDelete: Cascade)
  monthNumber Int
  title       String
  phase       String   // "beginner" | "building" | "advanced"
  description String?
  weeks       Week[]
}

// ─── WEEK ────────────────────────────────────────────────────────────
model Week {
  id          String      @id @default(cuid())
  monthId     String
  month       Month       @relation(fields: [monthId], references: [id], onDelete: Cascade)
  weekNumber  Int         // 1–24 (global)
  title       String
  startDay    Int
  endDay      Int
  practiceTarget String?  // e.g. "10–12 problems (Medium + Hard)"
  milestone   Milestone?
  topics      Topic[]
  dailyPlans  DailyPlan[]
}

// ─── TOPIC ───────────────────────────────────────────────────────────
model Topic {
  id          String      @id @default(cuid())
  weekId      String
  week        Week        @relation(fields: [weekId], references: [id], onDelete: Cascade)
  track       Track
  title       String
  description String?
  status      TopicStatus @default(NOT_STARTED)
  order       Int         @default(0)
  tags        String[]
  resources   Resource[]
  createdAt   DateTime    @default(now())
  updatedAt   DateTime    @updatedAt
}

enum Track {
  DSA
  SYSTEM_DESIGN
  LLD
}

enum TopicStatus {
  NOT_STARTED
  IN_PROGRESS
  COMPLETED
  NEEDS_REVISION
}

// ─── DAILY PLAN ──────────────────────────────────────────────────────
model DailyPlan {
  id        String  @id @default(cuid())
  weekId    String
  week      Week    @relation(fields: [weekId], references: [id], onDelete: Cascade)
  dayName   String  // "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun"
  dayNumber Int     // absolute day 1–180
  label     String  // e.g. "Arrays — Prefix/Suffix Sum"
  track     Track
  isRestDay Boolean @default(false)
  tasks     Task[]
}

// ─── TASK ────────────────────────────────────────────────────────────
model Task {
  id          String    @id @default(cuid())
  dailyPlanId String
  dailyPlan   DailyPlan @relation(fields: [dailyPlanId], references: [id], onDelete: Cascade)
  userId      String    // denormalized for direct queries
  title       String
  isCompleted Boolean   @default(false)
  completedAt DateTime?
  track       Track
  order       Int       @default(0)
}

// ─── MILESTONE ───────────────────────────────────────────────────────
model Milestone {
  id          String    @id @default(cuid())
  weekId      String    @unique
  week        Week      @relation(fields: [weekId], references: [id], onDelete: Cascade)
  title       String
  description String    @db.Text
  tags        String[]
  isCompleted Boolean   @default(false)
  completedAt DateTime?
}

// ─── RESOURCE ────────────────────────────────────────────────────────
model Resource {
  id        String       @id @default(cuid())
  topicId   String
  topic     Topic        @relation(fields: [topicId], references: [id], onDelete: Cascade)
  userId    String       // denormalized for RLS
  type      ResourceType
  title     String
  url       String?
  fileKey   String?      // Supabase Storage object key
  notes     String?      @db.Text
  addedAt   DateTime     @default(now())
}

enum ResourceType {
  YOUTUBE
  ARTICLE
  DOCUMENTATION
  NOTE
  FILE
}

// ─── PROBLEM LOG ─────────────────────────────────────────────────────
model ProblemLog {
  id          String          @id @default(cuid())
  userId      String
  weekId      String
  name        String
  difficulty  ProblemDifficulty
  status      ProblemStatus
  leetcodeUrl String?
  notes       String?
  loggedAt    DateTime        @default(now())
  updatedAt   DateTime        @updatedAt
}

enum ProblemDifficulty {
  EASY
  MEDIUM
  HARD
}

enum ProblemStatus {
  SOLVED
  ATTEMPTED
  REVISIT
}

// ─── DAILY LOG ───────────────────────────────────────────────────────
model DailyLog {
  id             String   @id @default(cuid())
  userId         String
  user           User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  date           DateTime @db.Date
  tasksCompleted Int      @default(0)
  tasksTotal     Int      @default(0)
  isActive       Boolean  @default(false)
  notes          String?
  @@unique([userId, date])
}

// ─── STREAK ──────────────────────────────────────────────────────────
model Streak {
  id             String    @id @default(cuid())
  userId         String    @unique
  user           User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  currentStreak  Int       @default(0)
  longestStreak  Int       @default(0)
  lastActiveDate DateTime?
  updatedAt      DateTime  @updatedAt
}

// ─── USER PREFERENCES ────────────────────────────────────────────────
model UserPreference {
  id        String    @id @default(cuid())
  userId    String    @unique
  user      User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  theme     String    @default("dark")
  startDate DateTime? // roadmap start date — drives all day calculations
  restDays  String[]  @default(["Sun"]) // days exempt from streak breaking
}
```

---

## Phase 2.2 — Supabase Setup

### Database Configuration
1. Create a new Supabase project
2. Run `prisma migrate dev --name init` to push schema
3. Set environment variables:
```env
DATABASE_URL=postgresql://postgres:[password]@[host]:5432/postgres?pgbouncer=true
DIRECT_URL=postgresql://postgres:[password]@[host]:5432/postgres
NEXT_PUBLIC_SUPABASE_URL=https://[project].supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=[anon-key]
SUPABASE_SERVICE_ROLE_KEY=[service-role-key]
```

### Row Level Security (RLS) Policies
Execute these SQL statements in Supabase SQL Editor:

```sql
-- Enable RLS on all user-data tables
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Roadmap" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Month" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Week" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Topic" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DailyPlan" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Task" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Milestone" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Resource" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ProblemLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "DailyLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Streak" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "UserPreference" ENABLE ROW LEVEL SECURITY;

-- User: can only read/write own record
CREATE POLICY "Users can view own profile"
  ON "User" FOR SELECT USING (auth.uid()::text = id);
CREATE POLICY "Users can update own profile"
  ON "User" FOR UPDATE USING (auth.uid()::text = id);

-- Roadmap: user owns their roadmaps
CREATE POLICY "Users can CRUD own roadmaps"
  ON "Roadmap" FOR ALL USING (auth.uid()::text = "userId");

-- Month/Week/Topic: accessible if user owns the parent roadmap
CREATE POLICY "Users can access months of own roadmaps"
  ON "Month" FOR ALL USING (
    EXISTS (SELECT 1 FROM "Roadmap" WHERE "Roadmap".id = "Month"."roadmapId" AND "Roadmap"."userId" = auth.uid()::text)
  );

CREATE POLICY "Users can access weeks of own roadmaps"
  ON "Week" FOR ALL USING (
    EXISTS (
      SELECT 1 FROM "Month"
      JOIN "Roadmap" ON "Roadmap".id = "Month"."roadmapId"
      WHERE "Month".id = "Week"."monthId" AND "Roadmap"."userId" = auth.uid()::text
    )
  );

CREATE POLICY "Users can access own topics"
  ON "Topic" FOR ALL USING (
    EXISTS (
      SELECT 1 FROM "Week"
      JOIN "Month" ON "Month".id = "Week"."monthId"
      JOIN "Roadmap" ON "Roadmap".id = "Month"."roadmapId"
      WHERE "Week".id = "Topic"."weekId" AND "Roadmap"."userId" = auth.uid()::text
    )
  );

-- Resources: user owns via userId column
CREATE POLICY "Users can CRUD own resources"
  ON "Resource" FOR ALL USING (auth.uid()::text = "userId");

-- Tasks: user owns via userId column
CREATE POLICY "Users can CRUD own tasks"
  ON "Task" FOR ALL USING (auth.uid()::text = "userId");

-- ProblemLog, DailyLog, Streak, UserPreference: simple userId match
CREATE POLICY "Users own their problem logs"
  ON "ProblemLog" FOR ALL USING (auth.uid()::text = "userId");
CREATE POLICY "Users own their daily logs"
  ON "DailyLog" FOR ALL USING (auth.uid()::text = "userId");
CREATE POLICY "Users own their streak"
  ON "Streak" FOR ALL USING (auth.uid()::text = "userId");
CREATE POLICY "Users own their preferences"
  ON "UserPreference" FOR ALL USING (auth.uid()::text = "userId");
```

### Supabase Storage Bucket
```sql
-- Create bucket for resource file uploads
INSERT INTO storage.buckets (id, name, public) VALUES ('resources', 'resources', false);

-- RLS for storage: users can only access their own folder
CREATE POLICY "Users can upload to own folder"
  ON storage.objects FOR INSERT
  WITH CHECK (auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can read own files"
  ON storage.objects FOR SELECT
  USING (auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete own files"
  ON storage.objects FOR DELETE
  USING (auth.uid()::text = (storage.foldername(name))[1]);
```

---

## Phase 2.3 — Authentication Implementation

**Files to create:**
- `lib/supabase/client.ts` — browser client
- `lib/supabase/server.ts` — server component client
- `lib/supabase/middleware.ts` — session refresh
- `middleware.ts` — protect dashboard routes

```typescript
// middleware.ts — protect all dashboard routes
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export async function middleware(req: NextRequest) {
  const res = NextResponse.next()
  const supabase = createMiddlewareClient({ req, res })
  const { data: { session } } = await supabase.auth.getSession()

  const isAuthRoute = req.nextUrl.pathname.startsWith('/login') || 
                      req.nextUrl.pathname.startsWith('/signup')
  
  if (!session && !isAuthRoute) {
    return NextResponse.redirect(new URL('/login', req.url))
  }
  if (session && isAuthRoute) {
    return NextResponse.redirect(new URL('/', req.url))
  }
  return res
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
}
```

**Server Actions for Auth** (`app/actions/auth.ts`):
- `signUp(email, password, name)` → creates Supabase user → creates `User` record in DB → creates default `UserPreference` → seeds roadmap for user → redirects to `/onboarding`
- `signIn(email, password)` → Supabase auth → redirect to `/`
- `signOut()` → clear session → redirect to `/login`
- `updateOnboarding(startDate, theme)` → updates `UserPreference`

---

## Phase 2.4 — Seed Script

**File:** `prisma/seed.ts`

This script creates the full 6-month roadmap. It must be **idempotent** (safe to run multiple times). Use `upsert` everywhere. Wrap entire operation in a Prisma transaction.

The seed creates a **template roadmap** (no `userId`) stored in a separate `RoadmapTemplate` concept, then a function `cloneRoadmapForUser(userId)` copies it for each new user.

Alternatively: seed as a fixed `userId = 'system'` and clone on signup.

**Full content to seed — all 6 months, 24 weeks:**

```typescript
// constants/roadmap-data.ts
// This is the source-of-truth data file. seed.ts imports from here.

export const ROADMAP_SEED = {
  title: "6-Month SDE Upskill Roadmap",
  description: "A structured day-by-day plan integrating DSA, System Design, and Low-Level Design.",
  totalDays: 180,
  tags: ["DSA", "System Design", "LLD"],
  months: [
    {
      monthNumber: 1,
      title: "Pure Foundation Phase",
      phase: "beginner",
      weeks: [
        {
          weekNumber: 1, title: "Arrays, Complexity & Two Pointers",
          startDay: 1, endDay: 7,
          practiceTarget: "6–8 Easy problems on LeetCode (Arrays category)",
          topics: [
            { track: "DSA", title: "Big-O Notation & Complexity", tags: ["complexity", "fundamentals"], description: "Time & Space complexity (deep), amortized analysis" },
            { track: "DSA", title: "Array Fundamentals", tags: ["arrays", "prefix-sum"], description: "Prefix sum, suffix sum, difference array" },
            { track: "DSA", title: "Two-Pointer Technique", tags: ["arrays", "two-pointer"], description: "Pair sum, container with most water, three-sum" },
            { track: "DSA", title: "Sliding Window Basics", tags: ["arrays", "sliding-window"], description: "Fixed window patterns" },
            { track: "SYSTEM_DESIGN", title: "What is System Design?", tags: ["fundamentals"], description: "HLD vs LLD distinction, HashMaps, Stacks, Queues from SD perspective" },
            { track: "LLD", title: "OOP Refresher", tags: ["oop", "fundamentals"], description: "Classes, Objects, Encapsulation, Abstraction" },
            { track: "LLD", title: "SOLID Principles (S & O)", tags: ["solid", "oop"], description: "Single Responsibility, Open/Closed principles with examples" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 1, label: "Arrays — Prefix/Suffix Sum", track: "DSA" },
            { dayName: "Tue", dayNumber: 2, label: "Two Pointers", track: "DSA" },
            { dayName: "Wed", dayNumber: 3, label: "SD Intro + LLD OOP Basics", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 4, label: "Sliding Window", track: "DSA" },
            { dayName: "Fri", dayNumber: 5, label: "Arrays Practice (6–8 Easy)", track: "DSA" },
            { dayName: "Sat", dayNumber: 6, label: "Revision — Week 1", track: "DSA", isRestDay: false },
            { dayName: "Sun", dayNumber: 7, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 2, title: "Strings, HashMaps & Hashing",
          startDay: 8, endDay: 14,
          practiceTarget: "10–12 problems (Easy + Medium mix)",
          topics: [
            { track: "DSA", title: "HashMap & HashSet", tags: ["hashing"], description: "Internals, collision handling, usage patterns" },
            { track: "DSA", title: "Frequency Count Patterns", tags: ["hashing", "strings"], description: "Anagram problems, character counting" },
            { track: "DSA", title: "Sliding Window Advanced", tags: ["strings", "sliding-window"], description: "Variable window — longest substring without repeat" },
            { track: "DSA", title: "Substring Problems", tags: ["strings"], description: "Longest without repeat char, minimum window substring" },
            { track: "SYSTEM_DESIGN", title: "Networking Basics", tags: ["networking"], description: "HTTP/HTTPS, TCP/IP, UDP, TCP 3-way handshake" },
            { track: "SYSTEM_DESIGN", title: "DNS Resolution", tags: ["networking", "dns"], description: "Full DNS resolution flow" },
            { track: "LLD", title: "SOLID Principles (L & I)", tags: ["solid", "oop"], description: "Liskov Substitution, Interface Segregation with code examples" },
            { track: "LLD", title: "UML Class Diagrams", tags: ["uml", "design"], description: "Introduction to class diagrams, relationships" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 8, label: "HashMaps & HashSets", track: "DSA" },
            { dayName: "Tue", dayNumber: 9, label: "Anagram Patterns", track: "DSA" },
            { dayName: "Wed", dayNumber: 10, label: "Networking (HTTP/TCP) + LLD SOLID", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 11, label: "Variable Sliding Window", track: "DSA" },
            { dayName: "Fri", dayNumber: 12, label: "Practice Mix (Easy+Medium)", track: "DSA" },
            { dayName: "Sat", dayNumber: 13, label: "Revision — Week 2", track: "DSA" },
            { dayName: "Sun", dayNumber: 14, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 3, title: "Linked List, Stack & Queue",
          startDay: 15, endDay: 21,
          practiceTarget: "10–12 problems (Easy + Medium)",
          topics: [
            { track: "DSA", title: "Linked List Fundamentals", tags: ["linked-list"], description: "Reverse, merge sorted lists, find middle" },
            { track: "DSA", title: "Fast & Slow Pointer", tags: ["linked-list", "two-pointer"], description: "Floyd's Cycle Detection, cycle in linked list" },
            { track: "DSA", title: "Stack Patterns", tags: ["stack"], description: "Valid parentheses, min-stack, daily temperatures" },
            { track: "DSA", title: "Monotonic Stack", tags: ["stack"], description: "Next greater element, histogram area" },
            { track: "DSA", title: "Queue Design", tags: ["queue"], description: "Circular queue, deque, implement queue using stacks" },
            { track: "SYSTEM_DESIGN", title: "REST APIs", tags: ["api", "networking"], description: "HTTP status codes, request-response lifecycle, REST principles" },
            { track: "SYSTEM_DESIGN", title: "Latency & Throughput", tags: ["performance"], description: "Latency vs throughput vs bandwidth, p99 latency" },
            { track: "LLD", title: "Dependency Inversion Principle", tags: ["solid", "oop"], description: "DIP with interface-based design" },
            { track: "LLD", title: "Parking Lot Design", tags: ["case-study", "oop"], description: "Classic LLD case study — full class diagram" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 15, label: "Linked List — Reverse & Merge", track: "DSA" },
            { dayName: "Tue", dayNumber: 16, label: "Fast & Slow Pointer — Cycle Detection", track: "DSA" },
            { dayName: "Wed", dayNumber: 17, label: "REST APIs + LLD Parking Lot", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 18, label: "Stack — Monotonic Patterns", track: "DSA" },
            { dayName: "Fri", dayNumber: 19, label: "Practice (Linked List + Stack)", track: "DSA" },
            { dayName: "Sat", dayNumber: 20, label: "Revision + LeetCode grinding", track: "DSA" },
            { dayName: "Sun", dayNumber: 21, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 4, title: "Binary Search & Basic Recursion",
          startDay: 22, endDay: 30,
          practiceTarget: "10–12 problems (Easy + Medium, 1–2 Hard optional)",
          topics: [
            { track: "DSA", title: "Classic Binary Search", tags: ["binary-search"], description: "Template 1, 2, 3 patterns" },
            { track: "DSA", title: "First/Last Occurrence", tags: ["binary-search"], description: "Binary search variants" },
            { track: "DSA", title: "Search in Rotated Array", tags: ["binary-search"], description: "Find pivot, search after rotation" },
            { track: "DSA", title: "Binary Search on Answers", tags: ["binary-search"], description: "Min days to complete work, minimum max distance" },
            { track: "DSA", title: "Recursion Fundamentals", tags: ["recursion"], description: "Call stack visualization, base case design" },
            { track: "DSA", title: "Backtracking Intro", tags: ["backtracking", "recursion"], description: "Subsets, permutations, combination sum" },
            { track: "SYSTEM_DESIGN", title: "OS Concepts", tags: ["os"], description: "Threads vs Processes, CPU Scheduling, Context Switching" },
            { track: "SYSTEM_DESIGN", title: "I/O Concepts", tags: ["os", "async"], description: "Blocking vs Non-blocking, Async I/O, event loop" },
            { track: "LLD", title: "Singleton Pattern", tags: ["creational", "design-patterns"], description: "Singleton with thread safety, use cases" },
            { track: "LLD", title: "Factory Method Pattern", tags: ["creational", "design-patterns"], description: "Factory Method with real examples" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 22, label: "Classic Binary Search", track: "DSA" },
            { dayName: "Tue", dayNumber: 23, label: "Binary Search Variants & Rotated Array", track: "DSA" },
            { dayName: "Wed", dayNumber: 24, label: "OS Concepts + LLD Singleton/Factory", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 25, label: "Recursion Fundamentals", track: "DSA" },
            { dayName: "Fri", dayNumber: 26, label: "Backtracking — Subsets & Permutations", track: "DSA" },
            { dayName: "Sat", dayNumber: 27, label: "Full Week Revision", track: "DSA" },
            { dayName: "Sun", dayNumber: 28, label: "Rest", track: "DSA", isRestDay: true },
          ],
          milestone: {
            title: "Month 1 Milestone — Foundation Complete",
            description: "Solve a timed set of 5 LeetCode problems (Easy+Medium) covering Arrays, Strings, Linked Lists, and Binary Search in 90 minutes. Review solutions, identify weak spots, and document 3 patterns you found hardest. Write down your understanding of Singleton + Factory design patterns.",
            tags: ["~38–45 DSA problems solved", "SD Weeks 1–4 done", "Singleton + Factory (LLD)", "Timed Mock: 90 mins"],
          },
        },
      ],
    },
    {
      monthNumber: 2,
      title: "Core DSA Phase",
      phase: "building",
      weeks: [
        {
          weekNumber: 5, title: "Trees & Hierarchical Traversal",
          startDay: 31, endDay: 37,
          practiceTarget: "12–14 Medium problems",
          topics: [
            { track: "DSA", title: "Binary Tree Traversals", tags: ["trees"], description: "Inorder, preorder, postorder — recursive & iterative" },
            { track: "DSA", title: "Level Order Traversal", tags: ["trees", "bfs"], description: "BFS on trees, zigzag traversal, right side view" },
            { track: "DSA", title: "Tree Height & Diameter", tags: ["trees"], description: "Maximum depth, diameter of binary tree" },
            { track: "DSA", title: "Lowest Common Ancestor", tags: ["trees"], description: "LCA algorithm for binary tree and BST" },
            { track: "DSA", title: "Path Sum Problems", tags: ["trees"], description: "Root-to-leaf paths, path sum II, sum of all paths" },
            { track: "SYSTEM_DESIGN", title: "Vertical vs Horizontal Scaling", tags: ["scaling"], description: "Trade-offs, when to use each" },
            { track: "SYSTEM_DESIGN", title: "Load Balancers", tags: ["scaling", "load-balancing"], description: "L4 vs L7, Round Robin, Least Connections, IP Hash" },
            { track: "LLD", title: "Observer Pattern", tags: ["behavioral", "design-patterns"], description: "Event-driven design, publisher-subscriber" },
            { track: "LLD", title: "Strategy Pattern", tags: ["behavioral", "design-patterns"], description: "Interchangeable algorithms, real use cases" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 31, label: "Tree Traversals (all three)", track: "DSA" },
            { dayName: "Tue", dayNumber: 32, label: "LCA + Height + Diameter", track: "DSA" },
            { dayName: "Wed", dayNumber: 33, label: "Load Balancing + LLD Observer/Strategy", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 34, label: "Level Order + Path Sum", track: "DSA" },
            { dayName: "Fri", dayNumber: 35, label: "Practice (Medium Trees)", track: "DSA" },
            { dayName: "Sat", dayNumber: 36, label: "Revision", track: "DSA" },
            { dayName: "Sun", dayNumber: 37, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 6, title: "Ordered Structures and Priority Processing",
          startDay: 38, endDay: 44,
          practiceTarget: "10–12 problems (Medium + Hard mix)",
          topics: [
            { track: "DSA", title: "BST Operations", tags: ["bst", "trees"], description: "Insert, delete, search, validate BST" },
            { track: "DSA", title: "Kth Smallest/Largest", tags: ["bst", "heap"], description: "In BST and in array using heap" },
            { track: "DSA", title: "Min-Heap & Max-Heap", tags: ["heap"], description: "Heap insertion, extraction, heapify" },
            { track: "DSA", title: "Top K Frequent Elements", tags: ["heap"], description: "Using heap, bucket sort approach" },
            { track: "DSA", title: "Merge K Sorted Lists", tags: ["heap"], description: "Priority queue approach" },
            { track: "DSA", title: "Median from Data Stream", tags: ["heap"], description: "Two-heap approach" },
            { track: "SYSTEM_DESIGN", title: "Caching Fundamentals", tags: ["caching"], description: "Why cache, cache hit/miss, cache-aside pattern" },
            { track: "SYSTEM_DESIGN", title: "Redis & Memcached", tags: ["caching", "redis"], description: "Differences, use cases, Redis data structures" },
            { track: "SYSTEM_DESIGN", title: "Eviction Policies", tags: ["caching"], description: "LRU, LFU, FIFO — implementation and trade-offs" },
            { track: "SYSTEM_DESIGN", title: "Write Strategies", tags: ["caching"], description: "Write-through, Write-back, Write-around" },
            { track: "LLD", title: "Decorator Pattern", tags: ["structural", "design-patterns"], description: "Extending behavior without inheritance" },
            { track: "LLD", title: "Adapter Pattern", tags: ["structural", "design-patterns"], description: "Bridging incompatible interfaces" },
            { track: "LLD", title: "Library Management System", tags: ["case-study"], description: "Full LLD case study with class diagram" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 38, label: "BST Operations", track: "DSA" },
            { dayName: "Tue", dayNumber: 39, label: "Heaps — Min/Max, Priority Queue", track: "DSA" },
            { dayName: "Wed", dayNumber: 40, label: "Caching (Redis/LRU) + LLD Library", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 41, label: "Top-K / Merge K Sorted", track: "DSA" },
            { dayName: "Fri", dayNumber: 42, label: "Practice (Hard — Median Stream)", track: "DSA" },
            { dayName: "Sat", dayNumber: 43, label: "Revision", track: "DSA" },
            { dayName: "Sun", dayNumber: 44, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 7, title: "Graph Traversal",
          startDay: 45, endDay: 51,
          practiceTarget: "13–15 problems (Medium + Hard mix)",
          topics: [
            { track: "DSA", title: "Graph Representation", tags: ["graphs"], description: "Adjacency list vs matrix, weighted vs unweighted" },
            { track: "DSA", title: "BFS on Graphs", tags: ["graphs", "bfs"], description: "Shortest path (unweighted), word ladder, rotten oranges" },
            { track: "DSA", title: "DFS on Graphs", tags: ["graphs", "dfs"], description: "Connected components, number of islands, flood fill" },
            { track: "DSA", title: "Cycle Detection", tags: ["graphs"], description: "Directed graph (DFS color), undirected graph (DSU/DFS)" },
            { track: "DSA", title: "Topological Sort", tags: ["graphs", "topo-sort"], description: "Kahn's algorithm (BFS), DFS-based sort" },
            { track: "DSA", title: "Disjoint Set Union", tags: ["graphs", "dsu"], description: "Union-Find, path compression, union by rank" },
            { track: "SYSTEM_DESIGN", title: "Database Sharding", tags: ["databases"], description: "Horizontal vs vertical sharding, partition keys" },
            { track: "SYSTEM_DESIGN", title: "Replication Models", tags: ["databases"], description: "Primary-replica, multi-primary, synchronous vs async" },
            { track: "SYSTEM_DESIGN", title: "CAP Theorem", tags: ["databases", "distributed"], description: "CP vs AP systems, partition tolerance trade-offs" },
            { track: "SYSTEM_DESIGN", title: "Consistency Models", tags: ["databases", "distributed"], description: "Eventual consistency, strong consistency explained" },
            { track: "LLD", title: "Elevator System", tags: ["case-study"], description: "Full LLD case study with state machine" },
            { track: "LLD", title: "State Machine Pattern", tags: ["behavioral", "design-patterns"], description: "State transitions, events, context" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 45, label: "BFS — Shortest Path & Islands", track: "DSA" },
            { dayName: "Tue", dayNumber: 46, label: "DFS + Cycle Detection", track: "DSA" },
            { dayName: "Wed", dayNumber: 47, label: "Databases (Sharding + CAP) + LLD Elevator", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 48, label: "Topological Sort (Kahn's + DFS)", track: "DSA" },
            { dayName: "Fri", dayNumber: 49, label: "DSU + Practice", track: "DSA" },
            { dayName: "Sat", dayNumber: 50, label: "Revision", track: "DSA" },
            { dayName: "Sun", dayNumber: 51, label: "Rest", track: "DSA", isRestDay: true },
          ],
        },
        {
          weekNumber: 8, title: "Greedy & Interval Problems",
          startDay: 52, endDay: 60,
          practiceTarget: "10–12 problems (Medium + Hard)",
          topics: [
            { track: "DSA", title: "Greedy Fundamentals", tags: ["greedy"], description: "Activity selection, greedy choice property" },
            { track: "DSA", title: "Interval Problems", tags: ["greedy", "intervals"], description: "Merge intervals, insert interval, non-overlapping intervals" },
            { track: "DSA", title: "Meeting Rooms", tags: ["greedy", "intervals"], description: "Meeting rooms I & II" },
            { track: "DSA", title: "Jump Game", tags: ["greedy", "dp"], description: "Jump game I & II (greedy + DP comparison)" },
            { track: "DSA", title: "Lower & Upper Bound", tags: ["binary-search"], description: "Binary search on sorted array for bounds" },
            { track: "DSA", title: "Task Scheduler", tags: ["greedy"], description: "Greedy with frequency counting" },
            { track: "SYSTEM_DESIGN", title: "Message Brokers", tags: ["messaging"], description: "Kafka architecture, RabbitMQ, AMQP" },
            { track: "SYSTEM_DESIGN", title: "Pub/Sub Model", tags: ["messaging"], description: "Topics, partitions, consumer groups" },
            { track: "SYSTEM_DESIGN", title: "Delivery Guarantees", tags: ["messaging"], description: "At-most-once, at-least-once, exactly-once" },
            { track: "SYSTEM_DESIGN", title: "Dead Letter Queues", tags: ["messaging"], description: "DLQ patterns, retry logic, poison messages" },
            { track: "LLD", title: "Notification System", tags: ["case-study"], description: "Full LLD case study — multi-channel notifications" },
            { track: "LLD", title: "Builder Pattern", tags: ["creational", "design-patterns"], description: "Fluent builder for complex objects" },
            { track: "LLD", title: "Command Pattern", tags: ["behavioral", "design-patterns"], description: "Encapsulating requests as objects, undo/redo" },
          ],
          dailyPlans: [
            { dayName: "Mon", dayNumber: 52, label: "Greedy — Activity Selection & Jump Game", track: "DSA" },
            { dayName: "Tue", dayNumber: 53, label: "Interval Problems — Merge & Insert", track: "DSA" },
            { dayName: "Wed", dayNumber: 54, label: "Messaging (Kafka + Pub/Sub) + LLD Notify", track: "SYSTEM_DESIGN" },
            { dayName: "Thu", dayNumber: 55, label: "Meeting Rooms + Task Scheduler", track: "DSA" },
            { dayName: "Fri", dayNumber: 56, label: "Hard Problems", track: "DSA" },
            { dayName: "Sat", dayNumber: 57, label: "Full Month 2 Revision", track: "DSA" },
            { dayName: "Sun", dayNumber: 58, label: "Rest", track: "DSA", isRestDay: true },
          ],
          milestone: {
            title: "Month 2 Milestone — First Full Mock Interview",
            description: "Conduct a 45-minute mock interview: solve 2 LeetCode problems (1 Medium tree/graph + 1 Medium greedy/intervals) while explaining reasoning aloud. Separately, design an Elevator System on paper with UML class diagram. Then explain Caching layers and when to use Redis vs Memcached.",
            tags: ["~85–100 DSA problems total", "SD Months 1+2 complete", "3+ LLD case studies", "1st Full Mock Interview"],
          },
        },
      ],
    },
    // Months 3–6 follow the same structure.
    // See the full seeded data reference in the HTML roadmap file for all remaining weeks.
    // Implement Month 3 (Weeks 9–12: DP 1D, 2D DP + Backtracking, Graph Advanced, Mock Month),
    // Month 4 (Weeks 13–16: Tries/SegTree, Mixed Practice, Hard Week, Consolidation),
    // Month 5 (Weeks 17–20: Verbal Practice, SD Revision, Top-30 Re-solve, Simulation Week),
    // Month 6 (Weeks 21–24: Apply at Work, Company Prep, Peak Mock, Final Week)
    // using the same schema pattern shown for Months 1–2 above.
  ]
}
```

---

## Phase 2.5 — Business Logic

### `lib/streak.ts` — Streak Calculation
```typescript
// Rules:
// 1. A day is "active" if DailyLog.isActive = true
// 2. Streak increments when: today is active AND yesterday was active (or streak starts)
// 3. Sunday (rest day) does NOT break streak — skip it in consecutive check
// 4. Streak resets on first missed non-rest day

export async function recalculateStreak(userId: string): Promise<void>
export async function updateDailyLogOnTaskComplete(userId: string, taskId: string): Promise<void>
export async function getStreakData(userId: string): Promise<StreakData>
```

### `lib/progress.ts` — Progress Calculations
```typescript
// Calculates completion percentages per track, per week, per month, overall
export async function getRoadmapProgress(roadmapId: string, userId: string): Promise<ProgressData>
export async function getRevisionQueue(userId: string): Promise<Topic[]>
export async function getCurrentDayAndWeek(userId: string): Promise<{ day: number, weekId: string }>
```

### `lib/day-calculator.ts` — Day Offset Logic
```typescript
// Given UserPreference.startDate, calculate what "today" is in the roadmap
// Day 1 = startDate, Day 2 = startDate + 1, etc.
// Returns: currentDayNumber, currentWeekId, weekTitle, todaysDailyPlanId
export function calculateCurrentDay(startDate: Date): number
export async function getTodaysPlan(userId: string): Promise<DailyPlan & { tasks: Task[] }>
```

---

## Phase 2.6 — API Routes

All routes return `{ success: boolean, data?: T, error?: string }`.

```
app/api/
├── roadmaps/
│   ├── route.ts              GET (list), POST (create)
│   └── [id]/
│       ├── route.ts          GET (detail with months), PUT, DELETE
│       └── months/route.ts   GET all months with weeks for roadmap
├── weeks/
│   └── [weekId]/
│       ├── topics/route.ts   GET, POST
│       └── daily-plan/route.ts  GET
├── topics/
│   └── [id]/
│       ├── route.ts          GET, PUT, DELETE
│       ├── status/route.ts   PATCH (update status only)
│       └── resources/route.ts  GET, POST
├── resources/
│   ├── route.ts              GET all (with filters)
│   └── [id]/route.ts        DELETE
├── tasks/
│   ├── today/route.ts        GET today's tasks (uses day calculator)
│   └── [id]/complete/route.ts  PATCH (toggle + triggers streak update)
├── problems/
│   ├── route.ts              GET (with weekId filter), POST
│   └── [id]/route.ts        PUT, DELETE
├── logs/
│   └── route.ts              GET (date range for calendar), POST (upsert today)
├── streak/
│   └── route.ts              GET user streak
├── progress/
│   ├── route.ts              GET overall progress
│   └── revision/route.ts    GET revision queue
├── milestones/
│   ├── route.ts              GET all
│   └── [id]/complete/route.ts  PATCH
└── upload/
    └── route.ts              POST (get signed upload URL from Supabase Storage)
```

---

## Phase 2.7 — Connect UI to API

Replace all `MOCK_*` imports in Phase 1 components:

| Component | Replace with |
|---|---|
| Dashboard cards | Server Components fetching from `/api/progress`, `/api/streak`, `/api/tasks/today` |
| Roadmap list | `/api/roadmaps` |
| Roadmap detail | `/api/roadmaps/[id]` (months + weeks) |
| Week detail topics | `/api/weeks/[weekId]/topics` |
| Resource drawer | `/api/topics/[id]/resources` |
| Calendar | `/api/logs?from=X&to=Y` |
| Problem log | `/api/problems?weekId=X` |
| Task checkboxes | `PATCH /api/tasks/[id]/complete` Server Action |
| Topic status | `PATCH /api/topics/[id]/status` Server Action |

Use React `Suspense` + `loading.tsx` for all async data. Use shadcn `Skeleton` as fallback.

---

## Phase 2 Deliverables Checklist

- [ ] Prisma schema applied to Supabase via migration
- [ ] All RLS policies active and tested
- [ ] Supabase Storage bucket + policies configured
- [ ] Supabase Auth: sign up / sign in / sign out working
- [ ] Middleware protecting dashboard routes
- [ ] Onboarding: startDate saved to UserPreference
- [ ] Seed script: full 6-month roadmap seeded and cloned on signup
- [ ] All API routes implemented and returning correct shapes
- [ ] Task completion → DailyLog update → Streak recalculation working end-to-end
- [ ] Today's plan computed correctly from startDate + day offset
- [ ] Topic status change persisted and reflected in progress %
- [ ] Resource add/delete working (URL types + file upload to Supabase Storage)
- [ ] Problem log: add/edit/delete working
- [ ] Calendar populated with real DailyLog data
- [ ] Milestone mark-complete working
- [ ] All mock data replaced with real API data
- [ ] Error states and loading states shown throughout

---

# ═══════════════════════════════════════════
# PHASE 3 — REFINEMENTS & AI FEATURES
# Tool: Lovable / Emergent
# ═══════════════════════════════════════════

> **Phase 3 Goal:** Polish the existing app, improve UX, and add intelligent/AI-powered features. The full UI (Phase 1) and backend (Phase 2) are already working. This phase adds smarts, delight, and new capabilities on top.

> **Lovable/Emergent Instruction:** The codebase already has a working UI and backend. Do NOT rebuild existing screens. Enhance them. Add new features listed below while keeping the existing design system and shadcn/ui components intact.

---

## Phase 3.1 — AI-Powered Roadmap Generation

### New Screen: `app/(dashboard)/generate/page.tsx`

**Goal:** User fills a form → AI generates a custom roadmap → user can preview + import it.

**Form fields:**
- Goal (text): "What do you want to achieve?" (e.g. "Crack SDE-2 interview in 4 months")
- Skill Level: Beginner / Intermediate / Advanced (for each of DSA, SD, LLD independently)
- Available Hours Per Day: slider (1–4 hours)
- Timeframe: 1 month / 3 months / 6 months / custom
- Focus Areas: checkboxes (Arrays, DP, Graphs, System Design basics, LLD, Full stack)
- Target Company Tier: Product / Service / FAANG / Startup

**AI Generation Flow:**
1. User submits form → POST `/api/ai/generate-roadmap`
2. API calls Anthropic Claude API with structured prompt
3. Claude returns JSON roadmap in the same schema as `ROADMAP_SEED` in `constants/roadmap-data.ts`
4. Preview screen shows the generated roadmap (same UI as roadmap detail, but read-only + highlighted "AI Generated" banner)
5. "Import to My Roadmaps" button → saves to DB as a new roadmap (same flow as seed clone)

**Prompt strategy for API:**
```
System: You are an expert learning path generator for software engineers.
Generate a structured learning roadmap as JSON matching this exact schema: [schema]
Rules: topics must be sequenced by prerequisite order, practice targets must be realistic,
every week must have a daily plan Mon–Sun.
User: [form data serialized as structured text]
Return ONLY valid JSON, no explanation.
```

---

## Phase 3.2 — Smart Revision Recommendations

### New Widget: `components/dashboard/SmartRevisionWidget.tsx`

**Logic (serverless function or API route):**
- Topics with `status = COMPLETED` and `updatedAt` > 7 days ago → flag as "Review due"
- Topics with `status = NEEDS_REVISION` → sort by days since flagged (oldest first)
- DSA problems with `status = REVISIT` → pull into revision queue

**UI additions:**
- New dashboard card: "🧠 Smart Revision Due" — 3 topics listed, "Review" button per topic
- Optional: spaced repetition style — after completing revision, next due date auto-calculated

---

## Phase 3.3 — Learning Pattern Analysis

### Enhanced Progress Page

New section: "Your Learning Patterns"
- Best day of week (Recharts `BarChart` by day)
- Best time of day (if timestamps available)
- Track consistency score (how evenly split is time across DSA / SD / LLD)
- Longest productive streak visualization
- Week-over-week improvement in problems solved

### Monthly Wrap-Up Modal
- Appears on first visit of a new month
- Shows: problems solved last month, topics completed, streak days, comparison to target
- Encourages: "You're on track! Week 5 starts today."

---

## Phase 3.4 — UX Polish & Micro-Interactions

### Enhancements to existing screens:

- **Task completion animation**: checkmark with a brief `✓` pop + track-color confetti burst (CSS only)
- **Streak milestone celebration**: when streak hits 7/30/60/90 → full-screen modal with animated badge
- **Topic status drag-and-drop**: reorder topics within a week using `@dnd-kit/core`
- **Quick-add problem from anywhere**: floating `+` button → sheet to log a problem without navigating to week
- **Keyboard shortcuts**: `T` → Today's tasks, `R` → Revision queue, `P` → Progress, `Ctrl+K` → Command palette
- **Command palette** (`cmdk` library): search topics, navigate to any week, mark task complete
- **Progress celebration**: when a month is 100% complete → animated milestone unlock screen

### Mobile improvements:
- Bottom navigation bar (Dashboard · Roadmap · Calendar · Progress) on mobile
- Swipe gestures on Week cards to change status
- PWA manifest + service worker for offline access to today's tasks

---

## Phase 3.5 — Collaboration (Optional Future Feature)

**Architecture prep only — do not fully implement:**
- Add `RoadmapShare` model: `{ roadmapId, sharedByUserId, sharedToEmail, permission: 'VIEW' | 'COMMENT' }`
- Add `isPublic` flag to `Roadmap` — generates a shareable read-only link
- Show "Shared with me" section in Roadmap list page

---

## Phase 3 Deliverables Checklist

- [ ] AI generate roadmap page: form + API + preview + import
- [ ] Smart revision widget on dashboard with due-date logic
- [ ] Learning patterns charts on progress page
- [ ] Monthly wrap-up modal
- [ ] Task completion animation
- [ ] Streak milestone celebration modal
- [ ] Command palette with topic search
- [ ] Keyboard shortcuts
- [ ] Mobile bottom navigation
- [ ] PWA manifest
- [ ] Drag-and-drop topic reordering

---

# ═══════════════════════════════════════════
# APPENDIX A — Full Week Data Reference
# ═══════════════════════════════════════════

Months 3–6 follow the exact same seed data pattern as Months 1–2 shown in Phase 2.4.
The complete week/topic/daily plan breakdown for all 24 weeks is documented in the
companion HTML file `6Month_Learning_Plan.html`. The seed script must implement all
24 weeks in `constants/roadmap-data.ts` using the schema established in Phase 2.4.

**Weeks summary for Months 3–6:**

| Month | Weeks | Key Topics |
|---|---|---|
| 3 | 9–12 | DP 1D, 2D DP + Backtracking, Shortest Path Algorithms, SD Design Thinking + Rate Limiting + CQRS, Chess/ATM/Food Delivery LLD |
| 4 | 13–16 | Trie + Segment Tree, Mixed Contest Practice, Hard Problem Week, SD YouTube/Twitter/Uber/E-Commerce, Movie Booking/Shopping Cart LLD |
| 5 | 17–20 | Verbal Explanation Drills, SD Full Revision + Bottlenecks, Top-30 Re-solve, Full Simulation Week, SD Consistent Hashing + DNS LB, Pub/Sub LLD |
| 6 | 21–24 | Apply at Work (real SD + LLD), Company-Specific LC, Peak Mock Week (#9 & #10), Final Consolidation + Celebration |

**Milestones summary:**
| After Week | Title | Key Achievement |
|---|---|---|
| 4 | Month 1 Milestone | 90-min timed mock, ~38–45 problems |
| 8 | Month 2 Milestone | First full 45-min mock interview |
| 12 | Month 3 Mid-Point | 3-round simulation + 140–160 problems |
| 16 | Month 4 Milestone | Back-to-back 3-round simulation |
| 20 | Month 5 Milestone | 6+ mocks, 260+ problems |
| 24 | Final Milestone | 300+ problems, 8–10 mocks, pattern handbook |

---

# ═══════════════════════════════════════════
# APPENDIX B — Non-Functional Requirements
# ═══════════════════════════════════════════

These apply across all phases:

- **Performance**: Dashboard < 2s LCP. Use `loading.tsx` + Suspense. Virtualize lists > 100 items.
- **Type Safety**: Zod schemas shared between client and server. No `any` in TypeScript.
- **Error Handling**: All APIs return `{ success, data, error }`. Show shadcn Sonner toasts on errors.
- **Offline**: Today's tasks readable offline. Task completions queued and synced on reconnect.
- **Mobile**: 375px+ usable. Bottom nav on mobile (Phase 3).
- **Accessibility**: All interactive elements have `aria-label`. Tab-navigable. Skip-to-content link.
- **Security**: RLS on all tables. No client-side secrets. Service role key only on server.
- **Idempotency**: Seed script safe to re-run. Task completion toggle safe to retry.

---

*End of PRD v2.0 — Reference this document by phase when working with each tool. Phase 1 → v0. Phase 2 → Cursor/Claude Code. Phase 3 → Lovable/Emergent.*
