import Link from "next/link";
import { ArrowRightIcon, MessageSquareIcon } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { MagneticCta } from "@/components/wow/magnetic-cta";
import {
  GrowBHoneycombWatermark,
  GrowBLogo,
} from "@/components/growb-logo";
import { site } from "@/config/site";
import { blogIndexPage } from "@/content/blog";
import { legalPages } from "@/content/legal";
import { headerNav, pages } from "@/content/pages";
import { services } from "@/content/services";

const footerLinkClass =
  "text-sm text-[#a8a79f] transition-colors hover:text-[#f4f3eb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function SiteFooter() {
  const whatsappUrl = `https://wa.me/${site.phoneTel.replace("+", "")}`;

  return (
    <footer className="relative mt-auto overflow-hidden bg-onyx text-paper">
      <GrowBHoneycombWatermark className="absolute -top-10 -right-12 h-64 w-auto opacity-[0.07] sm:h-80" />
      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-14 px-6 py-16 sm:px-10 sm:py-20">
        {/* Top statement + CTAs */}
        <div className="flex flex-col gap-8 border-b border-white/12 pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex max-w-xl flex-col gap-3">
            <p className="font-heading text-3xl leading-[1.08] font-semibold tracking-tight text-paper sm:text-4xl">
              İşinizi büyütecek{" "}
              <span className="type-serif-accent block text-[#efc07b] sm:inline">
                gerçek çözüm sunan ajansınız.
              </span>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <MagneticCta>
              <ButtonLink href={pages.contact.path}>
                <span>Görüşme isteyin</span>
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
            </MagneticCta>
            <MagneticCta>
              <ButtonLink href={whatsappUrl} variant="inverse">
                <MessageSquareIcon
                  data-icon="inline-start"
                  className="text-clay"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </ButtonLink>
            </MagneticCta>
          </div>
        </div>

        {/* Directory columns */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <nav aria-label="Öne çıkan hizmetler" className="flex flex-col gap-3">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-paper uppercase">
              Hizmetler
            </h2>
            <ul className="flex flex-col gap-2.5">
              {services.slice(0, 5).map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/hizmetler/${service.slug}`}
                    className={footerLinkClass}
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={pages.services.path}
                  className="inline-flex items-center gap-1 text-sm font-medium text-clay hover:underline hover:underline-offset-4"
                >
                  <span>Tüm hizmetler (13)</span>
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Sayfalar" className="flex flex-col gap-3">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-paper uppercase">
              Ajans
            </h2>
            <ul className="flex flex-col gap-2.5">
              {headerNav.map((page) => (
                <li key={page.path}>
                  <Link href={page.path} className={footerLinkClass}>
                    {page.nav}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={pages.editorial.path} className={footerLinkClass}>
                  {pages.editorial.nav}
                </Link>
              </li>
              <li>
                <Link href={blogIndexPage.path} className={footerLinkClass}>
                  {blogIndexPage.heading}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Yasal metinler" className="flex flex-col gap-3">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-paper uppercase">
              Yasal
            </h2>
            <ul className="flex flex-col gap-2.5">
              {legalPages.map((page) => (
                <li key={page.path}>
                  <Link href={page.path} className={footerLinkClass}>
                    {page.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-3">
            <h2 className="font-heading text-xs font-semibold tracking-wider text-paper uppercase">
              İletişim
            </h2>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <a
                  href={`tel:${site.phoneTel}`}
                  className="font-medium text-paper tabular-nums transition-colors hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {site.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper transition-colors hover:text-clay focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                >
                  {site.email}
                </a>
              </li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={footerLinkClass}
                >
                  {site.instagramHandle}
                </a>
              </li>
              <li className="pt-1 text-xs text-[#8a8980]">{site.hours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-8 text-xs text-[#8a8980]">
          <Link
            href="/"
            aria-label="GrowB Dijital Büyüme Ajansı"
            className="inline-flex items-center rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <GrowBLogo tone="light" className="h-9 sm:h-10" />
          </Link>
          <p>
            © {site.copyrightYear} {site.name}. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
