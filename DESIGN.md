# Design Brief: Programmable Waqf Protocol

**Purpose:** Shariah-compliant waqf management platform enabling trust-based governance, automated yield distribution, and immutable audit trails for Islamic endowments.

**Tone:** Premium, editorial, faith-aligned governance. Refined luxury without excess.

## Visual Direction

| Aspect | Direction |
| --- | --- |
| Aesthetic | Islamic geometric precision, editorial typography, trust-first interface |
| Primary Color | Deep green (0.40 L, 0.11 C, 142 H) — represents waqf corpus |
| Secondary/Gold | Warm gold (0.60 L, 0.16 C, 46 H) — returns, yield, approvals |
| Accent Palette | Destructive red-orange (0.52 L, 0.22 C, 25 H) for rejections |
| Background | Clean off-white (0.99 L) — editorial space |
| Dark Mode | Deep slate (0.12 L) with bright green accents (0.68 L) |
| Sidebar | Dark theme (0.15 L, 0.02 C) with gold highlights for role identity |

## Typography

| Layer | Font | Usage | Notes |
| --- | --- | --- | --- |
| Display | Lora (serif) | Page titles, section headers, critical labels | Editorial, Arabic-inspired elegance |
| Body | General Sans (sans) | Paragraphs, descriptions, form labels | Clean, refined, professional readability |
| Mono | JetBrains Mono | Audit trails, transaction IDs, code blocks | Technical precision for immutable records |

## Elevation & Depth

| Zone | Treatment | Rationale |
| --- | --- | --- |
| Sidebar | bg-sidebar (0.15 L dark) with border-sidebar-border | Role identity, persistent hierarchy |
| Header | bg-card with border-b | Structural anchor, user context |
| Main Content | bg-background (0.99 L) | Editorial space, primary information |
| Card Sections | card-elevated utility — shadow-md, hover:shadow-lg | Layered information, interactive affordance |
| Muted Sections | bg-muted (0.92 L) | De-emphasized content, secondary information |
| Footer/Audit | bg-muted/60 with border-t | Timeline visibility, immutable record |

## Structural Zones

| Zone | Component | Mobile | Desktop |
| --- | --- | --- | --- |
| Header | Logo + user role + menu | Full width, 56px | Full width, 64px |
| Sidebar | Role-based nav, status summary | Drawer (slide-in) | Fixed 280px, full height |
| Main Canvas | Waqf wizard, dashboard, audit log | Full width, stacked | Multi-column (2–3 col grid) |
| Modals | Cause creation, approval, disputes | Full-height scroll, safe area | Center-positioned, max-width 600px |
| Status Bar | Approval workflow (Draft → Under Review → Approved) | Horizontal scroll | Horizontal flow |

## Component Patterns

- **Status Badges:** .status-approved (green), .status-under-review (gold), .status-draft (gray), .status-rejected (red) — inline-flex, rounded-full, semantic color
- **Cards:** .card-elevated — layered shadows, hover lift, border-border for subtle structure
- **Geometric Borders:** .geometric-border — 2px primary/20 opacity, Islamic accent on waqf/cause cards
- **Geometric Accents:** .geometric-accent-star — 8-point star SVG in card corners (top-left, 32px); .arabesque-border — left-aligned 3px line with repeating diagonal pattern for section dividers
- **Responsive Grid:** .grid-responsive — mobile 1-col, tablet 2-col, desktop 3-col layout; .grid-two-column — mobile 1-col, tablet 2-col; .grid-type-selector — mobile 1-col, desktop 3-col for waqf types; .grid-portfolio — mobile 1-col, desktop 3-col for investment portfolios
- **Disbursement Table:** .table-disbursements — thead muted bg, td hover, monospace transaction IDs
- **Geometric Divider:** .geometric-divider — gradient line with centered ornament for section breaks
- **Audit Timeline:** Vertical line with transaction nodes, timestamp labels in mono font, immutable visual encoding
- **Role Menu:** Sidebar .sidebar-primary for active state, .sidebar-accent for secondary items, gold accent for Shariah Board context
- **Yield Summary:** .yield-summary — primary/5 bg, primary/20 border for per-waqf accrual display
- **Investment Badge:** .investment-badge — accent/10 bg, accent/20 border, text-xs for Murabaha/Sukuk/Ijara labeling
- **Rebalance Action:** .rebalance-action — primary bg, hover opacity shift, responsive button for Admin portfolio rebalancing

## Motion & Interaction

| Trigger | Animation | Duration | Easing |
| --- | --- | --- | --- |
| Card Hover | shadow-md → shadow-lg, scale 1.02 | 0.3s | cubic-bezier(0.4, 0, 0.2, 1) |
| Modal Entry | fade-in + slide-in (8px from top) | 0.3s | ease-out |
| Status Badge Transition | opacity fade (0.2s) between states | 0.2s | ease-out |
| Sidebar Toggle | slide-in on mobile (left edge) | 0.3s | ease-out |
| Workflow Step Advance | cascade fade-in for each step | 0.4s stagger | ease-out |
| Loading State | pulse-soft (breath, 2s) | 2s | cubic-bezier(0.4, 0, 0.6, 1) |
| Geometric Element | rotate (ornaments, 360° over 6s) | 6s | linear |

## Spacing & Rhythm

- **Padding:** 1rem (cards), 1.5rem (sections), 2rem (page margins)
- **Gap:** 1rem (between cards), 1.5rem (between sections), 2rem (major zones)
- **Border Radius:** 12px (cards, modals), 8px (inputs), 4px (small elements), 24px (pills/badges)
- **Density:** 1.5rem vertical rhythm for text, 0.75rem for tight form fields

## Constraints & Guardrails

- **No color mixing:** All OKLCH values in OKLCH() functions, never wrapped in hsl() or rgb()
- **Typography:** 2-tier (display/body) maximum; use weight (400/600/700) and size for hierarchy
- **Icons:** Semantic (check → approval, X → rejection, clock → pending), no decorative icons
- **Gradients:** None; depth via layers and shadows only
- **Animations:** Single-purpose (fade-in, slide-in, shadow lift); no bouncy or playful choreography
- **Status Workflows:** Always visible (Draft → Under Review → Approved); no hidden approval states

## Signature Detail

**Immutable Audit Timeline + Islamic Geometry + Multi-Role Extension:** Vertical transaction log with timestamp nodes, styled in JetBrains Mono (technical authority). Left-aligned 3px primary/30 line with repeating diagonal arabesque pattern. Each transaction shows: geometric star accent (8-point, 16px, top-left corner), action, actor role, timestamp, state-change arrow. Unbreakable visual chain representing immutable on-chain records. Geometric dividers (gradient line + centered ornament) separate waqf lifecycle phases (creation → approval → active → closure). Star accents rotate subtly (6s) on loading states. New Beneficiary portal inherits card-elevated + grid-two-column for disbursement history; Family/Joint waqf selector uses grid-type-selector with type cards; Admin investment dashboard layers grid-portfolio with investment badges (Murabaha/Sukuk/Ijara) and rebalance CTAs; Donor yield tracking uses grid-responsive with yield-summary cards per waqf.

## Yield Forecasting Component Pattern

**Scenario Tabs:** Three tabs (Conservative, Moderate, Aggressive) with underline indicator in chart-2 (gold) on active state. Tabs use font-display weight 700 for bold, editorial presence. Tab container has subtle border-bottom (border color) for visual anchor.

**Summary Cards:** Three card-elevated sections, one per scenario, displaying: scenario label (Amiri display), average annual yield % (mono, 24px bold), 10-year total projected yield (supporting text), visual indicator (chart color swatch, 4px left border in scenario color).

**Multi-Year Chart:** Recharts LineChart with three lines (Conservative: chart-1, Moderate: chart-2, Aggressive: chart-3), X-axis showing years 1–10+, Y-axis showing cumulative yield in % or currency. Tooltip shows: year, cumulative yield per scenario, and instrument breakdown (Murabaha, Sukuk, Ijara, Musharakah, Commodity). Legend positioned below with scenario color squares and labels.

**Instrument Breakdown Chart:** Stacked bar chart per scenario showing: Murabaha (primary green), Sukuk (secondary), Ijara (accent gold), Musharakah (chart-4 teal), Commodity (chart-5 cyan). Bars labeled with absolute yield amount and % of total.

**Admin Configuration Panel:** Table with rows for each Shariah-compliant instrument, columns for scenario assumptions (% per scenario). Edit mode inline with input fields, Save button (primary), Cancel button (muted). Audit trail below showing: last updated by [actor], timestamp (mono), version number. All following existing form patterns (Input component, button hierarchy).

## Advanced Forecast Analysis Tabs

**Tab Navigation:** Six analysis tabs below main forecast display. Tab bar uses font-display font-700 for headers. Active tab: underline border-bottom 2px in accent (gold), text in foreground. Inactive tabs: border-border, text in muted-foreground. Smooth transition 0.3s. Mobile: tabs scroll horizontally with snap.

**Tab Specifications:**

| Tab | Component | Chart Type | Key Data |
| --- | --- | --- | --- |
| Sensitivity Analysis | Heatmap grid, 3×5 matrix (3 scenarios × 5 instruments) | Color-coded squares (±1% impact) | Red: +2%+ upside, Blue: -2%+ downside, Gray: neutral |
| What-If Scenario | Form inputs (instrument yield % fields), comparison cards | Dual-line overlay + summary cards | Custom scenario vs Conservative/Moderate/Aggressive |
| Corpus Preservation | Risk confidence cards, 3-column layout | Gauge/progress indicators | % chance corpus survives 25yr in each scenario |
| Instrument Breakdown | Stacked bar chart (recharts), 1–25yr scale | BarChart (stacked) | Murabaha/Sukuk/Ijara/Musharakah/Commodity by year |
| Historical vs Projected | Overlay line chart, actual vs forecast lines | LineChart with dual series | Historical actuals (dashed), projections (solid) |
| Breakeven Analysis | Form (annual costs, beneficiary distributions), gap display | Summary + gap indicator | Min yield required, current projected, gap color |

**Design Details:**
- **Heatmap:** Each cell is a small square with impact % label (bold, 12px). Colors: red (0.52 0.22 25) for +impact, blue (0.62 0.16 185) for -impact, gray for neutral. Grid uses gap-1, cards use gap-2 for horizontal/vertical grouping.
- **What-If Form:** Input fields use existing Input component, labels in font-body 600, placeholder text muted-foreground. Buttons: primary (Save), secondary (Clear). Form state persists on tab toggle.
- **Corpus Preservation Cards:** Three card-elevated sections (one per scenario), each with: scenario title (display font 700), % confidence (mono 24px bold), confidence gauge (simple filled bar 0–100%), visual color indicator left border (primary for scenario color). Badge showing "Safe" / "At Risk" / "Critical" based on % threshold.
- **Instrument Breakdown:** Stacked bars per year, tooltip on hover showing absolute yield per instrument. Legend below chart with color squares + labels (font-body 500). X-axis: years 1, 5, 10, 15, 20, 25 (sparse labels for mobile).
- **Historical Comparison:** Overlay two LineChart series: historical (dashed line, muted-foreground/60), projection (solid line, primary). Reference lines at year 10/20 (border/30). Tooltip shows both actual and projected values side-by-side. Mobile: stacked series for clarity.
- **Breakeven Analysis:** Summary card showing: annual operational cost (form input, currency field), annual beneficiary distribution (editable input), projected moderate-scenario annual yield (read-only, mono font). Gap card below: if yield < (cost + distribution), show "Gap: ₦X required per year" in destructive color; else show "Surplus: ₦X available" in primary color.

**Animations:**
- Tab entry: fade-in 0.3s ease-out
- Heatmap cells: hover shadow-md, scale 1.05, transition-smooth
- Chart tooltips: fade-in 0.2s ease-out
- Gap indicator: pulse-soft if critical gap (destructive), else steady

**Responsive Behavior:**
- Desktop (1024+): tabs side-by-side, charts full width, card grids 3-col
- Tablet (768–1023): tab bar scrolls, charts responsive width, card grids 2-col
- Mobile (< 768): tab bar scrolls with snap, full-width charts, single-column card grids, form fields stack

**Accessibility:** Tab roles with aria-selected, keyboard navigation (Arrow Left/Right), unique IDs for each tab panel. Form labels associated with inputs via htmlFor. Charts have accessible data labels and alt text descriptions.

## Frontend Implementation Guide — Advanced Forecast Tabs

**Component Structure:** Six React components in `src/frontend/src/components/forecast-analysis/`:
1. `SensitivityAnalysisTab.tsx` — Heatmap of yield assumption sensitivity (±1% impact)
2. `WhatIfScenarioTab.tsx` — Custom scenario builder with form inputs + comparison
3. `CorpusPreservationTab.tsx` — Risk confidence cards (% corpus survival 25yr)
4. `InstrumentBreakdownTab.tsx` — Stacked bar chart (Sukuk/Murabaha/Ijara/Musharakah/Commodity)
5. `HistoricalComparisonTab.tsx` — Overlay line chart (actual vs projected)
6. `BreakevenAnalysisTab.tsx` — Cost form + gap display

**Integration Points:**
- **Donor Dashboard:** `src/frontend/src/pages/donor/ForecastPage.tsx` — Add tabbed section below main scenario cards. Pass `forecast: WaqfYieldForecast` prop to each tab.
- **Admin Dashboard:** `src/frontend/src/pages/admin/ForecastAdminPage.tsx` — Same tab structure, with admin-specific read-only views of corporate preservation and breakeven (no custom scenario editing).

**Data Flow:** Each tab receives `WaqfYieldForecast` object (from `useWaqfForecast` hook) or `AggregateForecast` object. Tabs compute derived metrics (sensitivity, corpus survival %, gaps) locally; no backend mutations except for What-If (optional: persist custom scenarios to backend via `useSetCustomScenario` mutation or store in browser state).

**Tab Container Component:** Radix `Tabs` root with `TabsList` (horizontal scroll on mobile) + six `TabsContent` panels. Active tab indicator uses `.forecast-tab-button[aria-selected="true"]` (gold underline). State: `const [activeTab, setActiveTab] = useState("sensitivity")`.

**Color Tokens:** Use existing OKLCH CSS variables: `--chart-1` (green), `--chart-2` (gold), `--chart-3` (teal), `--chart-4` (blue), `--chart-5` (cyan), `--destructive`, `--primary`. Heatmap: red (0.52 0.22 25), blue (0.62 0.16 185).

**Recharts Integration:** All charts use ResponsiveContainer + Tooltip with custom formatter. Legends use font-body 500. Reference lines (year 10/20) use `StrokeWidth: 1, Stroke: oklch(var(--border))`. Mobile: <768px reduces font sizes 10%–15%, stacks series.

**Sample Data:** Extend `SAMPLE_WAQF_FORECASTS` with historical actual yields for Historical Comparison tab (currently mock; should pull from audit trail). Custom scenario state managed in component (What-If tab) or via React Query mutation.

**Error Handling:** Each tab gracefully handles null/empty `forecast.dataPoints`. Show empty state card ("No forecast data available") with icon + helper text.

**Testing:** Snapshot tests for each tab with mock `WaqfYieldForecast`. E2E: tab navigation, form submission (What-If), sensitivity matrix interactivity.
