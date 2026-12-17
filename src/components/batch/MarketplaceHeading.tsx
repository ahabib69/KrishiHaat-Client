"use client";

import { useLanguage } from "@/hooks/useLanguage";

// The heading of the marketplace page
const MarketplaceHeading = () => {
  const { t } = useLanguage();

  return (
    <>
      <p className="eyebrow">{t.batches.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{t.batches.title}</h1>
      <p className="mt-3 max-w-2xl text-lg text-base-content/75">{t.batches.intro}</p>
    </>
  );
};

export default MarketplaceHeading;
