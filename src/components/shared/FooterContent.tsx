"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/hooks/useLanguage";
import { CATEGORIES } from "@/lib/batch";
import { SITE } from "@/lib/site";
import Logo from "./Logo";
import { FacebookIcon, XIcon, YoutubeIcon } from "./SocialIcons";

const hasContact = Boolean(SITE.contactEmail || SITE.contactPhone || SITE.contactAddress);

const linkClassName = "rounded-field text-neutral-content/80 hover:text-neutral-content hover:underline";

// Everything the footer shows. It is a client component because its text follows the chosen language.
const FooterContent = ({ year }: { year: number }) => {
  const { t } = useLanguage();

  const exploreLinks = [
    { href: "/", label: t.footer.home },
    { href: "/batches", label: t.footer.browseBatches },
    { href: "/batches?sort=harvest-asc", label: t.footer.earliestHarvests },
    { href: "/about", label: t.footer.aboutKrishiHaat },
  ];

  const accountLinks = [
    { href: "/login", label: t.footer.login },
    { href: "/register", label: t.footer.createAccount },
    { href: "/dashboard", label: t.footer.myDashboard, isPrivate: true },
    { href: "/dashboard/assistant", label: t.footer.assistant, isPrivate: true },
  ];

  // Only the pages that have an address in lib/site.ts
  const socialLinks = [
    { href: SITE.facebookUrl, label: t.footer.onFacebook, icon: FacebookIcon },
    { href: SITE.xUrl, label: t.footer.onX, icon: XIcon },
    { href: SITE.youtubeUrl, label: t.footer.onYoutube, icon: YoutubeIcon },
  ].filter((link) => link.href);

  return (
    <footer className="mt-auto bg-neutral text-neutral-content">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-16">
        <div>
          <Link href="/" aria-label={t.nav.homeLabel} className="inline-block rounded-box bg-base-100 px-3 py-2 text-base-content">
            <Logo />
          </Link>
          <p className="mt-4 max-w-sm leading-relaxed text-neutral-content/80">{t.footer.about}</p>

          {socialLinks.length > 0 && (
            <ul className="mt-5 flex gap-3" aria-label={t.footer.socialLabel}>
              {socialLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-content/10 hover:bg-neutral-content/20"
                  >
                    <link.icon className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label={t.footer.explore}>
          <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-accent">{t.footer.explore}</h2>
          <ul className="mt-4 space-y-2.5">
            {exploreLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={linkClassName}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t.footer.categories}>
          <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-accent">{t.footer.categories}</h2>
          <ul className="mt-4 space-y-2.5">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link href={`/batches?category=${encodeURIComponent(category)}`} className={linkClassName}>
                  {t.common.categories[category] ?? category}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <nav aria-label={t.footer.account}>
            <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-accent">{t.footer.account}</h2>
            <ul className="mt-4 space-y-2.5">
              {accountLinks.map((link) => (
                <li key={link.href}>
                  {/* A guest only gets a redirect to the login page from a private link, so it is not loaded ahead */}
                  <Link href={link.href} prefetch={link.isPrivate ? false : undefined} className={linkClassName}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {hasContact && (
            <address className="mt-8 not-italic">
              <h2 className="font-sans text-sm font-bold uppercase tracking-widest text-accent">{t.footer.contact}</h2>
              <ul className="mt-4 space-y-2.5 text-neutral-content/80">
                {SITE.contactEmail && (
                  <li className="flex items-start gap-2">
                    <Mail className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={`mailto:${SITE.contactEmail}`} className={`break-all ${linkClassName}`}>
                      {SITE.contactEmail}
                    </a>
                  </li>
                )}
                {SITE.contactPhone && (
                  <li className="flex items-start gap-2">
                    <Phone className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    <a href={`tel:${SITE.contactPhone}`} className={linkClassName}>
                      {SITE.contactPhone}
                    </a>
                  </li>
                )}
                {SITE.contactAddress && (
                  <li className="flex items-start gap-2">
                    <MapPin className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                    {SITE.contactAddress}
                  </li>
                )}
              </ul>
            </address>
          )}
        </div>
      </div>

      <div className="border-t border-neutral-content/15">
        <div className="container-page flex flex-col gap-2 py-5 text-sm text-neutral-content/70 sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.copyright(year)}</p>
          <p>{t.footer.prices}</p>
        </div>
      </div>
    </footer>
  );
};

export default FooterContent;
