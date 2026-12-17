"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axisTick, formatShortTaka, tooltipStyle } from "@/lib/chart";
import { formatTaka } from "@/lib/format";
import type { AdminStats } from "@/types/stats";

// Revenue of every crop category, one bar per category.
// The numbers come from the aggregation behind GET /api/admin/stats, nothing is added up here.
const RevenueByCategoryChart = ({ categories }: { categories: AdminStats["revenueByCategory"] }) => {
  return (
    <div className="h-72 w-full" role="img" aria-label="Bar chart of the revenue of each crop category">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={categories} layout="vertical" margin={{ top: 4, right: 20, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-base-300)" />
          <XAxis type="number" tickFormatter={formatShortTaka} tick={axisTick} stroke="var(--color-base-300)" />
          <YAxis type="category" dataKey="category" width={104} tick={axisTick} stroke="var(--color-base-300)" />
          <Tooltip
            formatter={(value) => [formatTaka(Number(value)), "Revenue"]}
            cursor={{ fill: "var(--color-base-200)" }}
            contentStyle={tooltipStyle}
          />
          <Bar dataKey="revenue" name="Revenue" fill="var(--color-primary)" radius={[0, 6, 6, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RevenueByCategoryChart;
