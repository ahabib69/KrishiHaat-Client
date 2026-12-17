"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { axisTick, formatShortTaka, shortenLabel, tooltipStyle } from "@/lib/chart";
import { formatTaka } from "@/lib/format";
import type { OperatorStats } from "@/types/stats";

// Revenue of the operator's best-selling batches, one bar per batch.
// The numbers come from the aggregation behind GET /api/operator/stats, nothing is added up here.
const SalesByBatchChart = ({ sales }: { sales: OperatorStats["salesByBatch"] }) => {
  return (
    <div className="h-64 w-full" role="img" aria-label="Bar chart of the revenue of your best-selling batches">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={sales} layout="vertical" margin={{ top: 4, right: 20, bottom: 4, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="var(--color-base-300)" />
          <XAxis type="number" tickFormatter={formatShortTaka} tick={axisTick} stroke="var(--color-base-300)" />
          <YAxis
            type="category"
            dataKey="title"
            width={132}
            tickFormatter={(title: string) => shortenLabel(title)}
            tick={axisTick}
            stroke="var(--color-base-300)"
          />
          <Tooltip
            formatter={(value) => [formatTaka(Number(value)), "Revenue"]}
            cursor={{ fill: "var(--color-base-200)" }}
            contentStyle={tooltipStyle}
          />
          <Bar dataKey="revenue" name="Revenue" fill="var(--color-primary)" radius={[0, 6, 6, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesByBatchChart;
