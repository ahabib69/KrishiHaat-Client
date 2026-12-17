"use client";

import { useLanguage } from "@/hooks/useLanguage";

// Switches the whole site between English and Bangla. The choice is remembered on this device.
// The button shows the name of the other language, written in that language.
const LanguageToggle = () => {
  const { language, t, setLanguage } = useLanguage();
  const otherLanguage = language === "en" ? "bn" : "en";

  return (
    <button
      type="button"
      lang={otherLanguage}
      className="btn btn-ghost btn-sm px-1"
      onClick={() => setLanguage(otherLanguage)}
      data-testid="language-toggle"
    >
      {t.nav.otherLanguage}
    </button>
  );
};

export default LanguageToggle;
