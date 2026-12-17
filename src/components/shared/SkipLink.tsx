"use client";

import { useLanguage } from "@/hooks/useLanguage";

// The first thing a keyboard user reaches: it jumps over the navbar to the page itself
const SkipLink = () => {
  const { t } = useLanguage();

  return (
    <a href="#main-content" className="btn btn-primary sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50">
      {t.common.skipToContent}
    </a>
  );
};

export default SkipLink;
