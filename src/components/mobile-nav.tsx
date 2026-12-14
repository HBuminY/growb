"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  MenuIcon,
  PhoneIcon,
  XIcon,
} from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import { site } from "@/config/site";
import { blogIndexPage } from "@/content/blog";
import { headerNav, pages } from "@/content/pages";
import { getServicesByCategory, serviceCategories } from "@/content/services";
import { cn } from "@/lib/utils";

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const servicesActive =
    pathname === pages.services.path ||
    pathname.startsWith(`${pages.services.path}/`);

  useEffect(() => {
    setOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="flex items-center gap-2 md:hidden">
      <a
        href={`tel:${site.phoneTel}`}
        className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-border bg-paper px-3 text-sm font-semibold text-foreground transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <PhoneIcon className="size-4 text-leaf" aria-hidden="true" />
        <span>Ara</span>
      </a>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        className="inline-flex size-10 items-center justify-center rounded-[4px] border border-border bg-background text-foreground transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        {open ? (
          <XIcon className="size-5" aria-hidden="true" />
        ) : (
          <MenuIcon className="size-5" aria-hidden="true" />
        )}
      </button>

      {open ? (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobil menü"
          className="absolute inset-x-0 top-full z-40 max-h-[calc(100dvh-5rem)] overflow-y-auto border-b border-border bg-background shadow-lg"
        >
          <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-6 py-5 sm:px-10">
            {/* Collapsible Services submenu */}
            <div className="flex flex-col">
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={cn(
                  "flex min-h-12 w-full items-center justify-between rounded-[4px] px-3 py-2.5 text-left text-base font-semibold transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  servicesActive
                    ? "bg-paper text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                    : "text-foreground",
                )}
              >
                <span>{pages.services.nav}</span>
                <ChevronDownIcon
                  className={cn(
                    "size-4.5 text-muted-foreground transition-transform duration-200",
                    servicesOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {servicesOpen ? (
                <div className="mt-1 flex flex-col gap-4 rounded-[6px] border border-border bg-paper/70 p-4">
                  <Link
                    href={pages.services.path}
                    onClick={() => setOpen(false)}
                    className="inline-flex items-center justify-between text-sm font-semibold text-foreground hover:text-leaf"
                  >
                    <span>Tüm hizmetleri gör</span>
                    <ArrowRightIcon className="size-4 text-leaf" aria-hidden="true" />
                  </Link>
                  <div className="flex flex-col gap-4 border-t border-border pt-3">
                    {serviceCategories.map((category) => {
                      const items = getServicesByCategory(category.id);
                      return (
                        <div key={category.id} className="flex flex-col gap-1.5">
                          <p className="font-heading text-xs font-semibold tracking-wide text-muted-foreground">
                            {category.title}
                          </p>
                          <ul className="flex flex-col gap-1">
                            {items.map((service) => {
                              const href = `/hizmetler/${service.slug}`;
                              const active = pathname === href;
                              return (
                                <li key={service.slug}>
                                  <Link
                                    href={href}
                                    onClick={() => setOpen(false)}
                                    className={cn(
                                      "block rounded-[4px] px-2 py-1.5 text-sm transition-colors hover:bg-background",
                                      active
                                        ? "font-semibold text-foreground underline decoration-leaf decoration-2 underline-offset-4"
                                        : "text-foreground/85",
                                    )}
                                  >
                                    {service.title}
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
            </div>

            {headerNav
              .filter((page) => page.path !== pages.services.path)
              .map((page) => {
                const active =
                  pathname === page.path ||
                  pathname.startsWith(`${page.path}/`);
                return (
                  <Link
                    key={page.path}
                    href={page.path}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex min-h-12 items-center rounded-[4px] px-3 py-2.5 text-base font-semibold transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      active
                        ? "bg-paper text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                        : "text-foreground/90",
                    )}
                  >
                    {page.nav}
                  </Link>
                );
              })}

            <Link
              href={blogIndexPage.path}
              onClick={() => setOpen(false)}
              aria-current={
                pathname === blogIndexPage.path ||
                pathname.startsWith(`${blogIndexPage.path}/`)
                  ? "page"
                  : undefined
              }
              className={cn(
                "flex min-h-12 items-center rounded-[4px] px-3 py-2.5 text-base font-semibold transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                pathname === blogIndexPage.path ||
                  pathname.startsWith(`${blogIndexPage.path}/`)
                  ? "bg-paper text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                  : "text-foreground/90",
              )}
            >
              {blogIndexPage.heading}
            </Link>

            <div className="mt-3 flex flex-col gap-3 border-t border-border pt-4">
              <ButtonLink
                href={pages.contact.path}
                size="lg"
                className="h-12 w-full justify-center text-base font-semibold"
              >
                <span>Görüşme isteyin</span>
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[4px] border border-border bg-paper px-4 text-base font-semibold text-foreground tabular-nums transition-colors hover:bg-accent"
              >
                <PhoneIcon className="size-4 text-leaf" aria-hidden="true" />
                <span>{site.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
