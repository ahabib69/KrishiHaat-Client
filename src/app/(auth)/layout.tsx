"use client";

import { CircleCheck } from "lucide-react";
import { useLanguage } from "@/hooks/useLanguage";

// Shared layout of the login and register pages
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t } = useLanguage();

  return (
    <main className="grid flex-1 lg:grid-cols-2">
      <section className="hidden bg-primary p-12 text-primary-content lg:flex lg:flex-col lg:justify-center xl:p-16">
        <p className="text-sm font-bold uppercase tracking-widest text-primary-content/80">{t.auth.sideEyebrow}</p>
        <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight">{t.auth.sideTitle}</h2>
        <ul className="mt-8 space-y-4 text-primary-content/90">
          {t.auth.sidePoints.map((point) => (
            <li key={point} className="flex items-start gap-3">
              <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </section>

      <section className="flex flex-col justify-center px-4 py-10 sm:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-md">{children}</div>
      </section>
    </main>
  );
}
