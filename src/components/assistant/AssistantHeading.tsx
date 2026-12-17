"use client";

import { useLanguage } from "@/hooks/useLanguage";

// The page keeps its metadata on the server; only the visible heading changes with the language.
const AssistantHeading = () => {
  const { t } = useLanguage();

  return (
    <>
      <p className="eyebrow">{t.assistant.heading.eyebrow}</p>
      <h1 className="mt-2 text-3xl font-semibold">{t.assistant.heading.title}</h1>
      {/* Hidden on a phone, so the chat and its input fit on one screen */}
      <p className="mt-2 hidden text-base-content/70 sm:block">{t.assistant.heading.text}</p>
    </>
  );
};

export default AssistantHeading;
