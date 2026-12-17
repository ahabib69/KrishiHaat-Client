import type { Language } from "@/lib/language";
import { dictionaries } from "@/locales";

// 2350 -> "৳2,350"
export const formatTaka = (amount: number) => {
  return `৳${amount.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
};

// "2027-01-10T06:00:00.000Z" -> "10 Jan 2027", as the day it is in Bangladesh.
// In Bangla the month is written out: "10 জানুয়ারি, 2027".
export const formatDate = (date: string, language: Language = "en") => {
  // A missing date must not turn into 1 Jan 1970, which is what new Date(null) gives
  const parsed = new Date(date || "");

  if (Number.isNaN(parsed.getTime())) {
    return dictionaries[language].common.dateNotAvailable;
  }

  if (language === "bn") {
    // "nu-latn" keeps the digits the prices and quantities use (0-9)
    return parsed.toLocaleDateString("bn-BD-u-nu-latn", {
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "Asia/Dhaka",
    });
  }

  return parsed.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Dhaka",
  });
};

// 1500 -> "1,500 kg" (or "1,500 কেজি")
export const formatKg = (kg: number, language: Language = "en") => {
  return `${kg.toLocaleString("en-US")} ${dictionaries[language].common.kg}`;
};

// A date as an <input type="date"> wants it ("2027-01-10"), as the day it is in Bangladesh
export const toDateInputValue = (date: string | Date) => {
  const parsed = new Date(date);

  if (Number.isNaN(parsed.getTime())) {
    return "";
  }

  // The Canadian format is year-month-day
  return parsed.toLocaleDateString("en-CA", { timeZone: "Asia/Dhaka" });
};
