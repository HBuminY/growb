import Link from "next/link";

import { site } from "@/config/site";
import { navPages } from "@/content/pages";

const navLinkClass =
  "text-sm text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function SiteHeader() {
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 px-6 py-6 sm:flex-row sm:items-baseline sm:justify-between">
        <Link
          href="/"
          className="font-heading text-xl font-semibold tracking-tight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          {site.name}
        </Link>
        <nav aria-label="Ana menü">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navPages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className={navLinkClass}>
                  {page.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
