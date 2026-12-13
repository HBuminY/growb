import Link from "next/link";
import { PhoneIcon } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { GrowBLogo } from "@/components/growb-logo";
import { SiteNav } from "@/components/site-nav";
import { site } from "@/config/site";
import { pages } from "@/content/pages";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            aria-label="GrowB Dijital Büyüme Ajansı"
            className="inline-flex shrink-0 items-center rounded-[4px] py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            <GrowBLogo className="h-9 sm:h-11" />
          </Link>
          <a
            href={`tel:${site.phoneTel}`}
            className="inline-flex items-center gap-1.5 rounded-[4px] border border-border bg-paper px-2.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-accent sm:hidden"
          >
            <PhoneIcon className="size-3.5 text-leaf" aria-hidden="true" />
            <span>Ara</span>
          </a>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end sm:gap-5">
          <SiteNav />
          <div className="hidden md:block">
            <ButtonLink href={pages.contact.path} size="sm">
              Görüşme isteyin
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
