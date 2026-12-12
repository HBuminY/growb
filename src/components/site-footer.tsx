import Link from "next/link";

import { site } from "@/config/site";
import { navPages } from "@/content/pages";

const footerLinkClass =
  "hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-8 text-sm text-muted-foreground">
        <p>{site.publisherLine}</p>
        {site.email ? (
          <p>
            E-posta{" "}
            <a
              href={`mailto:${site.email}`}
              className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              {site.email}
            </a>
          </p>
        ) : null}
        <nav aria-label="Alt menü">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {navPages.map((page) => (
              <li key={page.path}>
                <Link href={page.path} className={footerLinkClass}>
                  {page.nav}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <p>
          © {site.copyrightYear} {site.name}
        </p>
      </div>
    </footer>
  );
}
