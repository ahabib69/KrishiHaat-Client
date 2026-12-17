"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLanguage } from "@/hooks/useLanguage";
import { axisTick, tooltipStyle } from "@/lib/chart";
import type { AdminStats } from "@/types/stats";

// How many batches are open, dispatched, delivered and cancelled, as counted by GET /api/admin/stats
const BatchStatusChart = ({ statuses }: { statuses: AdminStats["batchesByStatus"] }) => {
  const { t } = useLanguage();
  const bars = statuses.map((row) => ({ label: t.status.batch[row.status] ?? row.status, count: row.count }));

  return (
    <div className="h-72 w-full" role="img" aria-label={t.admin.overview.batchStatusChart}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={bars} margin={{ top: 8, right: 8, bottom: 4, left: -16 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-base-300)" />
          <XAxis dataKey="label" tick={axisTick} stroke="var(--color-base-300)" interval={0} />
          <YAxis allowDecimals={false} tick={axisTick} stroke="var(--color-base-300)" />
          <Tooltip
            formatter={(value) => [String(value), t.admin.batchStatusChart.batches]}
            cursor={{ fill: "var(--color-base-200)" }}
            contentStyle={tooltipStyle}
          />
          <Bar dataKey="count" name={t.admin.batchStatusChart.batches} fill="var(--color-secondary)" radius={[6, 6, 0, 0]} maxBarSize={56} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default BatchStatusChart;
