"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRightIcon } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Separator } from "@/components/ui/separator";
import { blogIndexPage } from "@/content/blog";
import { headerNav, pages } from "@/content/pages";
import { getServicesByCategory, serviceCategories } from "@/content/services";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const pathname = usePathname();
  const [menuValue, setMenuValue] = useState<string | null>(null);
  const servicesActive =
    pathname === pages.services.path ||
    pathname.startsWith(`${pages.services.path}/`);

  return (
    <NavigationMenu
      align="end"
      value={menuValue}
      onValueChange={setMenuValue}
      aria-label="Ana menü"
    >
      <NavigationMenuList className="flex-wrap justify-start gap-1 sm:gap-2">
        <NavigationMenuItem value="services">
          <NavigationMenuTrigger
            className={cn(
              servicesActive
                ? "bg-card text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                : "text-foreground/85 hover:text-foreground",
            )}
          >
            {pages.services.nav}
          </NavigationMenuTrigger>
          <NavigationMenuContent className="w-[min(calc(100vw-2rem),42rem)] max-h-[75dvh] overflow-y-auto p-4 sm:p-5">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="font-heading text-sm font-semibold text-foreground">
                    Hizmetler
                  </span>
                  <span className="text-xs text-muted-foreground">
                    On üç uzmanlık alanı, tek ekip
                  </span>
                </div>
                <NavigationMenuLink
                  render={<Link href={pages.services.path} />}
                  onClick={() => setMenuValue(null)}
                  className={buttonVariants({ variant: "default", size: "sm" })}
                >
                  <span>Tüm hizmetleri gör</span>
                  <ArrowRightIcon className="size-3.5" aria-hidden="true" />
                </NavigationMenuLink>
              </div>

              <Separator />

              <div className="grid gap-5 sm:grid-cols-3">
                {serviceCategories.map((category) => {
                  const items = getServicesByCategory(category.id);
                  return (
                    <div key={category.id} className="flex flex-col gap-1.5">
                      <p className="px-2 font-heading text-xs font-semibold tracking-wide text-foreground">
                        {category.title}
                      </p>
                      <ul className="flex flex-col gap-0.5">
                        {items.map((service) => {
                          const href = `/hizmetler/${service.slug}`;
                          const active = pathname === href;
                          return (
                            <li key={service.slug}>
                              <NavigationMenuLink
                                render={<Link href={href} />}
                                onClick={() => setMenuValue(null)}
                                data-active={active || undefined}
                                className={cn(
                                  "justify-start px-2 py-1.5 text-xs leading-snug",
                                  active
                                    ? "font-semibold text-foreground underline decoration-leaf decoration-2 underline-offset-4"
                                    : "text-foreground/85 hover:text-foreground",
                                )}
                              >
                                {service.title}
                              </NavigationMenuLink>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {headerNav
          .filter((page) => page.path !== pages.services.path)
          .map((page) => {
            const active =
              pathname === page.path || pathname.startsWith(`${page.path}/`);
            return (
              <NavigationMenuItem key={page.path}>
                <NavigationMenuLink
                  render={<Link href={page.path} />}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex h-11 items-center rounded-[4px] px-3 py-2 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors sm:h-12 sm:px-4 sm:text-base",
                    active
                      ? "bg-paper text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                      : "text-foreground/85 hover:bg-paper hover:text-foreground",
                  )}
                >
                  {page.nav}
                </NavigationMenuLink>
              </NavigationMenuItem>
            );
          })}

        <NavigationMenuItem value="blog">
          <NavigationMenuLink
            render={<Link href={blogIndexPage.path} />}
            aria-current={
              pathname === blogIndexPage.path ||
              pathname.startsWith(`${blogIndexPage.path}/`)
                ? "page"
                : undefined
            }
            className={cn(
              "inline-flex h-11 items-center rounded-[4px] px-3 py-2 text-[0.9375rem] font-semibold tracking-[-0.01em] transition-colors sm:h-12 sm:px-4 sm:text-base",
              pathname === blogIndexPage.path ||
                pathname.startsWith(`${blogIndexPage.path}/`)
                ? "bg-paper text-foreground underline decoration-leaf decoration-2 underline-offset-[6px]"
                : "text-foreground/85 hover:bg-paper hover:text-foreground",
            )}
          >
            {blogIndexPage.heading}
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}
