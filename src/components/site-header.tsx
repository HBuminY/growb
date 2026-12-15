import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { GrowBLogo } from "@/components/growb-logo";
import { MobileNav } from "@/components/mobile-nav";
import { SiteNav } from "@/components/site-nav";
import { ScrollProgressRail } from "@/components/wow/scroll-progress-rail";
import { pages } from "@/content/pages";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
      <div className="relative mx-auto flex min-h-20 w-full max-w-7xl items-center justify-between gap-4 px-6 py-3.5 sm:px-10 md:min-h-[6.75rem] md:py-5">
        <Link
          href="/"
          aria-label="GrowB Dijital Büyüme Ajansı"
          className="inline-flex shrink-0 items-center rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <GrowBLogo className="h-10 sm:h-12 md:h-14" />
        </Link>

        {/* Desktop navigation + CTA */}
        <div className="hidden items-center justify-end gap-6 md:flex">
          <SiteNav />
          <ButtonLink
            href={pages.contact.path}
            size="lg"
            className="h-11 px-5 text-[0.9375rem] font-semibold sm:h-12 sm:px-6 sm:text-base"
          >
            <span>Görüşme isteyin</span>
            <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
          </ButtonLink>
        </div>

        {/* Mobile collapsible menu */}
        <MobileNav />
      </div>
      <ScrollProgressRail />
    </header>
  );
}
