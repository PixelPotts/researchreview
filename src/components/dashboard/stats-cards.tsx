/**
 * StatsCards - dashboard metric cards.
 * Shows key numbers in a responsive grid.
 */

import type { DashboardStats } from '@/types';

interface StatsCardsProps {
  stats: DashboardStats;
}

/**
 * Renders a row of metric cards for the dashboard.
 * Each card shows a label and a large number.
 * TODO: Add trend indicators (up/down arrows with percentage change).
 */
export function StatsCards({ stats }: StatsCardsProps) {
  const cards = [
    { label: 'Total Submissions', value: stats.totalSubmissions },
    { label: 'Pending Reviews', value: stats.pendingReviews },
    { label: 'Approved This Month', value: stats.approvedThisMonth },
    { label: 'Avg Review Time', value: `${stats.avgReviewDays} days` },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.label} className="rounded-lg border p-4 bg-white dark:bg-gray-900">
          <p className="text-sm text-gray-500 dark:text-gray-400">{card.label}</p>
          <p className="text-2xl font-bold mt-1">{card.value}</p>
        </div>
      ))}
    </div>
  );
}
