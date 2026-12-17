"use client";

import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";

// Our own drawing: an empty field at sunrise with a signpost
const FieldIllustration = () => {
  return (
    <svg viewBox="0 0 320 200" fill="none" aria-hidden="true" className="mx-auto w-full max-w-sm rounded-b-box">
      <circle cx="232" cy="70" r="34" className="fill-accent" />
      <path d="M0 132c50-34 108-34 160-8s112 22 160-14v90H0v-68Z" className="fill-success/40" />
      <path d="M0 150c60-26 118-22 170-4s104 14 150-8v62H0v-50Z" className="fill-primary" />
      <path
        d="M18 176c40-12 84-12 128-2M150 190c44-14 96-16 152-6M40 196c30-6 62-6 92-2"
        className="stroke-primary-content/35"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect x="92" y="62" width="8" height="100" rx="3" className="fill-secondary" />
      <path d="M58 70h70l14 15-14 15H58V70Z" className="fill-base-100 stroke-secondary" strokeWidth="4" strokeLinejoin="round" />
      <text x="96" y="92" textAnchor="middle" className="fill-secondary font-display text-[20px] font-semibold">
        404
      </text>
      <path d="M252 150c0-14 6-22 16-24-2 12-6 20-16 24Zm0 0c0-12-5-19-13-21 1 10 5 17 13 21Zm0 0v14" className="stroke-base-100" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
};

// What the 404 page shows. The page file itself only holds the title of the browser tab.
const NotFoundContent = () => {
  const { t } = useLanguage();

  return (
    <main className="container-page flex flex-1 flex-col items-center justify-center py-16 text-center">
      <FieldIllustration />
      <h1 className="mt-8 text-3xl font-semibold sm:text-4xl">{t.notFound.title}</h1>
      <p className="mt-3 max-w-md text-lg text-base-content/75">{t.notFound.text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/batches" className="btn btn-primary">
          {t.common.browseBatches}
        </Link>
        <Link href="/" className="btn btn-outline">
          {t.common.goToHomePage}
        </Link>
      </div>
    </main>
  );
};

export default NotFoundContent;
