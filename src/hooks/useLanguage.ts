"use client";

import { useSyncExternalStore } from "react";
import { getLanguage, setLanguage, subscribeToLanguage } from "@/lib/language";
import type { Language } from "@/lib/language";
import { dictionaries } from "@/locales";

// The server cannot read localStorage, so the first HTML of every page is English
const getServerLanguage = (): Language => "en";

// The chosen language, the text of that language (t) and a function to change the language.
// Every component that uses this hook is drawn again when the language changes.
//
//   const { t } = useLanguage();
//   <h1>{t.home.heroTitle}</h1>
export const useLanguage = () => {
  const language = useSyncExternalStore(subscribeToLanguage, getLanguage, getServerLanguage);

  return { language, t: dictionaries[language], setLanguage };
};
