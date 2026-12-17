"use client";

import { BadgeCheck, CircleCheck, Eye, Receipt, Scale, Sprout, Target, Telescope } from "lucide-react";
import Link from "next/link";
import FadeIn from "@/components/shared/FadeIn";
import SectionHeading from "@/components/shared/SectionHeading";
import { useLanguage } from "@/hooks/useLanguage";

// One icon for each transparency point of the dictionary (locales/en/about.ts), in the same order
const transparencyIcons = [BadgeCheck, Receipt, Scale, Eye];

// Everything the About page shows. The page file itself only holds the title of the browser tab.
const AboutContent = () => {
  const { t } = useLanguage();

  return (
    <main className="flex-1">
      <section className="border-b border-base-300 bg-base-200">
        <div className="container-page py-12 lg:py-20">
          <FadeIn className="max-w-3xl">
            <p className="eyebrow">{t.about.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">{t.about.title}</h1>
            <p className="mt-6 text-lg leading-relaxed text-base-content/80">{t.about.intro}</p>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="problem-title" className="container-page py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
          <FadeIn>
            <SectionHeading id="problem-title" eyebrow={t.about.problemEyebrow} title={t.about.problemTitle} />
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-base-content/80">
              {t.about.problemText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <SectionHeading eyebrow={t.about.answerEyebrow} title={t.about.answerTitle} />
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-base-content/80">
              {t.about.answerText.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="model-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="model-title"
              eyebrow={t.about.modelEyebrow}
              title={t.about.modelTitle}
              text={t.about.modelText}
            />
          </FadeIn>
          <ol className="mt-10 grid gap-6 sm:grid-cols-2">
            {t.about.modelSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4 rounded-box border border-base-300 bg-base-100 p-6">
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary font-display text-lg font-semibold text-primary-content"
                  aria-hidden="true"
                >
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/75">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="benefits-title" className="container-page py-14 lg:py-20">
        <FadeIn>
          <SectionHeading id="benefits-title" eyebrow={t.about.benefitsEyebrow} title={t.about.benefitsTitle} />
        </FadeIn>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <FadeIn className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{t.about.buyers}</h3>
            <ul className="mt-5 space-y-3">
              {t.about.buyerBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </FadeIn>
          <FadeIn delay={0.1} className="rounded-box border border-base-300 bg-base-100 p-6 sm:p-8">
            <h3 className="text-2xl font-semibold">{t.about.operators}</h3>
            <ul className="mt-5 space-y-3">
              {t.about.operatorBenefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-success" aria-hidden="true" />
                  {benefit}
                </li>
              ))}
            </ul>
          </FadeIn>
        </div>
      </section>

      <section aria-labelledby="transparency-title" className="border-y border-base-300 bg-base-200">
        <div className="container-page py-14 lg:py-20">
          <FadeIn>
            <SectionHeading
              id="transparency-title"
              eyebrow={t.about.transparencyEyebrow}
              title={t.about.transparencyTitle}
            />
          </FadeIn>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {t.about.transparencyPoints.map((point, index) => {
              const Icon = transparencyIcons[index] ?? BadgeCheck;

              return (
                <li key={point.title}>
                  <Icon className="h-8 w-8 text-secondary" aria-hidden="true" />
                  <h3 className="mt-4 text-xl font-semibold">{point.title}</h3>
                  <p className="mt-2 leading-relaxed text-base-content/75">{point.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-label={t.about.missionLabel} className="container-page py-14 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          <FadeIn className="rounded-box bg-primary p-6 text-primary-content sm:p-8">
            <Target className="h-9 w-9 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">{t.about.missionTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-primary-content/90">{t.about.missionText}</p>
          </FadeIn>
          <FadeIn delay={0.1} className="rounded-box bg-neutral p-6 text-neutral-content sm:p-8">
            <Telescope className="h-9 w-9 text-accent" aria-hidden="true" />
            <h2 className="mt-4 text-2xl font-semibold sm:text-3xl">{t.about.visionTitle}</h2>
            <p className="mt-3 text-lg leading-relaxed text-neutral-content/90">{t.about.visionText}</p>
          </FadeIn>
        </div>

        <FadeIn className="mt-12 flex flex-col items-center gap-4 text-center">
          <Sprout className="h-10 w-10 text-primary" aria-hidden="true" />
          <h2 className="text-2xl font-semibold sm:text-3xl">{t.about.ctaTitle}</h2>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/batches" className="btn btn-primary">
              {t.common.browseBatches}
            </Link>
            <Link href="/register" className="btn btn-outline">
              {t.about.createAccount}
            </Link>
          </div>
        </FadeIn>
      </section>
    </main>
  );
};

export default AboutContent;
