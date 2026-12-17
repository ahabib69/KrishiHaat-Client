// Small things the three Recharts charts of the dashboards share, so they look the same

// Axis labels take the text colour of the page
export const axisTick = { fill: "currentColor", fontSize: 12 };

// The box that appears when the mouse or the keyboard is on a bar
export const tooltipStyle = {
  backgroundColor: "var(--color-base-100)",
  border: "1px solid var(--color-base-300)",
  borderRadius: "0.75rem",
  color: "var(--color-base-content)",
};

// 23020 -> "৳23k", 800 -> "৳800". Only for the axis: tables and tooltips show the full amount.
export const formatShortTaka = (amount: number) => {
  if (amount < 1000) {
    return `৳${amount}`;
  }

  return `৳${(amount / 1000).toLocaleString("en-US", { maximumFractionDigits: 1 })}k`;
};

// "Himsagar Mango - First Week of June" -> "Himsagar Mango -…", so a long name fits next to its bar
export const shortenLabel = (label: string, maxLength = 18) => {
  return label.length > maxLength ? `${label.slice(0, maxLength - 1).trimEnd()}…` : label;
};
