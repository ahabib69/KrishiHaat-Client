"use client";

import {
  Apple,
  ArrowRight,
  BadgeCheck,
  Banknote,
  CalendarDays,
  Carrot,
  CircleCheck,
  Eye,
  Fish,
  Flame,
  Milk,
  PackageCheck,
  Scale,
  ShieldCheck,
  ShoppingBasket,
  Sprout,
  Truck,
  Wheat,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import HarvestCalendar from "@/components/home/HarvestCalendar";
import LatestBatches from "@/components/home/LatestBatches";
import FadeIn from "@/components/shared/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";
import { useLanguage } from "@/hooks/useLanguage";
import { CATEGORIES } from "@/lib/batch";

// The icons of the home page, in the same order as the texts in the dictionary (locales/en/home.ts)
const categoryIcons: Record<string, LucideIcon> = {
  Fruit: Apple,
  Vegetable: Carrot,
  "Rice & Grain": Wheat,
  Fish: Fish,
  "Honey & Dairy": Milk,
  Spice: Flame,
};

const stepIcons = [Sprout, ShoppingBasket, ShieldCheck, Truck];

const trustIcons = [BadgeCheck, Banknote, PackageCheck, Eye];

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <main className="flex-1">
      <section className="border-b border-base-300 bg-base-200">
        <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <FadeIn>
            <p className="eyebrow">{t.home.heroEyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">{t.home.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-base-content/80">{t.home.heroText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/batches" className="btn btn-primary btn-lg">
                {t.home.browseHarvest}
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <a href="#latest-batches" className="btn btn-outline btn-lg">
                {t.home.exploreBatches}
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-base-content/80">
              {t.home.heroPoints.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 text-success" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.1} className="relative">
            <Image
              src="/images/hero-mangoes.jpg"
              alt={t.home.heroImageAlt}
              width={1200}
              height={800}
              priority
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="aspect-[4/3] w-full rounded-box object-cover shadow-xl"
            />
            <div className="absolute bottom-4 left-4 flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-box bg-base-100 p-3 pr-5 shadow-lg sm:bottom-6 sm:left-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-accent-content">
                <Scale className="h-5 w-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-snug">
                <span className="block font-semibold">{t.home.heroBadgeTitle}</span>
                <span className="text-base-content/75">{t.home.heroBadgeText}</span>
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section
        id="latest-batches"
        aria-labelledby="latest-batches-title"
        className="container-page scroll-mt-20 py-14 lg:py-20"
      >
        <FadeIn>
          <SectionHeading
            id="latest-batches-title"
            eyebrow={t.home.latestEyebrow}
            title={t.home.latestTitle}
            text={t.home.latestText}
          />
        </FadeIn>
        <div className="mt-10">
          <LatestBatches />
        </div>
      </section>

      <section aria-labelledby="categories-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading id="categories-title" eyebrow={t.home.categoriesEyebrow} title={t.home.categoriesTitle} />
          </FadeIn>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category, index) => {
              const Icon = categoryIcons[category] ?? Sprout;

              return (
                <li key={category}>
                  <Link
                    href={`/batches?category=${encodeURIComponent(category)}`}
                    className="flex h-full items-center gap-4 rounded-box border border-base-300 bg-base-100 p-5 transition-colors hover:border-primary"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-display text-xl font-semibold">
                        {t.common.categories[category] ?? category}
                      </span>
                      <span className="text-sm text-base-content/75">{t.home.categoryTexts[index]}</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="how-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading id="how-title" eyebrow={t.home.howEyebrow} title={t.home.howTitle} />
        </FadeIn>
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.steps.map((step, index) => {
            const Icon = stepIcons[index] ?? Sprout;

            return (
              <li key={step.title} className="h-full">
                <FadeIn delay={index * 0.08} className="h-full rounded-box border border-base-300 bg-base-100 p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-content">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span className="font-display text-4xl font-semibold text-base-300" aria-hidden="true">
                      {index + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/75">{step.text}</p>
                </FadeIn>
              </li>
            );
          })}
        </ol>
      </section>

      <section aria-labelledby="benefits-title" className="bg-primary text-primary-content">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary-content/80">
              {t.home.benefitsEyebrow}
            </p>
            <h2 id="benefits-title" className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">
              {t.home.benefitsTitle}
            </h2>
          </FadeIn>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <FadeIn className="rounded-box bg-base-100 p-6 text-base-content sm:p-8">
              <h3 className="text-2xl font-semibold">{t.home.forBuyers}</h3>
              <ul className="mt-5 space-y-3">
                {t.home.buyerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href="/batches" className="btn btn-primary mt-6">
                {t.common.browseBatches}
              </Link>
            </FadeIn>
            <FadeIn delay={0.1} className="rounded-box bg-base-100 p-6 text-base-content sm:p-8">
              <h3 className="text-2xl font-semibold">{t.home.forOperators}</h3>
              <ul className="mt-5 space-y-3">
                {t.home.operatorBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-3">
                    <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                    {benefit}
                  </li>
                ))}
              </ul>
              <Link href="/register" className="btn btn-outline btn-primary mt-6">
                {t.home.registerAsOperator}
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      <section aria-labelledby="trust-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading
            id="trust-title"
            eyebrow={t.home.trustEyebrow}
            title={t.home.trustTitle}
            text={t.home.trustText}
          />
        </FadeIn>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.home.trustPoints.map((point, index) => {
            const Icon = trustIcons[index] ?? BadgeCheck;

            return (
              <li key={point.title}>
                <FadeIn delay={index * 0.08}>
                  <Icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/75">{point.text}</p>
                </FadeIn>
              </li>
            );
          })}
        </ul>
      </section>

      <section aria-labelledby="calendar-title" className="border-t border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="calendar-title"
              eyebrow={t.home.calendarEyebrow}
              title={t.home.calendarTitle}
              text={t.home.calendarText}
            />
          </FadeIn>
          <div className="mt-10">
            <HarvestCalendar />
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-base-content/75">
            <CalendarDays className="h-4 w-4 shrink-0" aria-hidden="true" />
            {t.home.calendarHint}
          </p>
        </div>
      </section>
    </main>
  );
}
