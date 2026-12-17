"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useLanguage } from "@/hooks/useLanguage";
import { axisTick, formatShortTaka, shortenLabel, tooltipStyle } from "@/lib/chart";
import { formatTaka } from "@/lib/format";
import type { OperatorStats } from "@/types/stats";

// Revenue of the operator's best-selling batches, one bar per batch.
// The numbers come from the aggregation behind GET /api/operator/stats, nothing is added up here.
const SalesByBatchChart = ({ sales }: { sales: OperatorStats["salesByBatch"] }) => {
  const { t } = useLanguage();

  return (
    <div className="h-64 w-full" role="img" aria-label={t.operator.salesChart.chartLabel}>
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
            formatter={(value) => [formatTaka(Number(value)), t.operator.salesChart.revenue]}
            cursor={{ fill: "var(--color-base-200)" }}
            contentStyle={tooltipStyle}
          />
          <Bar dataKey="revenue" name={t.operator.salesChart.revenue} fill="var(--color-primary)" radius={[0, 6, 6, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default SalesByBatchChart;
