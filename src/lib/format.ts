// 2350 -> "৳2,350"
export const formatTaka = (amount: number) => {
  return `৳${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
};
