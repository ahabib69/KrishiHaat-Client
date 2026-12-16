// 2350 -> "৳2,350"
export const formatTaka = (amount: number) => {
  return `৳${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
};

// "2027-01-10T06:00:00.000Z" -> "10 Jan 2027", as the day it is in Bangladesh
export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};
