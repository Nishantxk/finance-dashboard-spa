# Finance Dashboard SPA

## Project Overview
A responsive single-page finance dashboard built with React, Tailwind CSS, and Recharts using only mock/static data. The app includes role-based UI simulation (viewer/admin), transaction management, visual analytics, and auto-generated spending insights.

## Tech Stack Used
- React 19 + Vite 8
- TypeScript 5
- Tailwind CSS 4
- Recharts 3 (all charts)
- React Context API (global state)
- localStorage (persistence for transactions, role, and theme)
- Framer Motion (page transitions)
- React Icons (UI icons)

## Setup Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Build for production:
   ```bash
   npm run build
   ```

## Feature List
- Dashboard with 4 summary cards:
  - Total Balance
  - Total Income
  - Total Expenses
  - Savings Rate (%)
- Charts:
  - Balance trend (last 6 months)
  - Spending by category (donut)
  - Monthly income vs expenses (bar)
- Transactions table:
  - Search by description
  - Filters by category, type, month
  - Sorting by date and amount
  - Pagination (10 rows per page)
  - Empty state message
- Insights page:
  - Highest spending category
  - Month with highest expenses
  - Month-over-month expense change
  - Average monthly spending
  - Top 3 categories with horizontal progress bars
  - Auto-generated insight summary text
- Role-based frontend access:
  - Viewer: read-only
  - Admin: add/edit/delete and export CSV
- UI/UX:
  - Dark mode toggle with persistence
  - Responsive sidebar (desktop) + bottom nav and mobile menu
  - Loading skeleton with simulated delay
  - Toast notifications for CRUD actions
  - Smooth page transitions
  - Animated counters for summary cards
  - Subtle celebration animation for high savings rate
  - Active filter chip tags with quick remove

## Role-Based UI Explanation
- Role switcher is available in the top navbar.
- Selected role is persisted in localStorage.
- `viewer` role hides all transaction mutation controls.
- `admin` role enables add/edit/delete and CSV export.

## State Management Approach
A single App Context (`src/context/AppContext.tsx`) stores and manages:
- `transactions`
- `role`
- `filters`
- `activePage`
- `darkMode`
- `toast`

All transaction CRUD operations update React state and sync to localStorage immediately.

## Folder Structure
```text
src/
  context/
    AppContext.tsx
  data/
    mockTransactions.ts
  components/
    Navbar.tsx
    Sidebar.tsx
    SummaryCard.tsx
    TransactionTable.tsx
    TransactionModal.tsx
    InsightCard.tsx
    Toast.tsx
    Charts/
      BalanceTrendChart.tsx
      SpendingPieChart.tsx
      MonthlyBarChart.tsx
  pages/
    Dashboard.tsx
    Transactions.tsx
    Insights.tsx
  utils/
    format.ts
  App.tsx
  main.tsx
  style.css
```

## Screenshots
- Placeholder: Dashboard screenshot
- Placeholder: Transactions screenshot
- Placeholder: Insights screenshot
