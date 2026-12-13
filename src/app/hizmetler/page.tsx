import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Updated } from "@/components/updated";
import { homeCrumb, pages } from "@/content/pages";
import {
  getServicesByCategory,
  serviceCategories,
} from "@/content/services";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

const page = pages.services;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

export const metadata = createMetadata(page);

export default function ServicesPage() {
  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow="13 uzmanlık · Tek ekip"
            heading={page.heading}
            lede={page.description}
            actions={
              <>
                <ButtonLink href={pages.contact.path} size="default">
                  <span>Görüşme isteyin</span>
                  <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink
                  href={pages.prices.path}
                  variant="outline"
                  size="default"
                >
                  Paket ve fiyatlar
                </ButtonLink>
              </>
            }
          />
        </div>
      </section>

      {serviceCategories.map((category, categoryIndex) => {
        const categoryServices = getServicesByCategory(category.id);
        const isPaper = categoryIndex % 2 === 0;
        return (
          <section
            key={category.id}
            className={cn(
              "border-t border-border py-14 sm:py-20",
              isPaper ? "bg-paper" : "bg-background",
            )}
          >
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-10">
              <div className="flex flex-col gap-2">
                <span className="font-serif text-sm italic text-muted-foreground tabular-nums">
                  0{categoryIndex + 1}
                </span>
                <h2 className="type-title text-foreground">{category.title}</h2>
                <p className="max-w-2xl text-muted-foreground">
                  {category.description}
                </p>
              </div>
              <ol className="grid gap-5 sm:grid-cols-2">
                {categoryServices.map((service, index) => (
                  <li key={service.slug} className="flex">
                    <div
                      className={cn(
                        "flex w-full flex-col justify-between gap-6 rounded-[6px] border border-border p-6 transition-colors hover:border-onyx/30",
                        isPaper ? "bg-background" : "bg-paper",
                      )}
                    >
                      <div className="flex flex-col gap-2.5">
                        <span className="font-serif text-lg text-muted-foreground tabular-nums">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-foreground">
                          <Link
                            href={`/hizmetler/${service.slug}`}
                            className="transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                          >
                            {service.title}
                          </Link>
                        </h3>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          {service.description}
                        </p>
                      </div>
                      <div className="border-t border-border pt-4">
                        <Link
                          href={`/hizmetler/${service.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                        >
                          <span>Kapsamı incele</span>
                          <ArrowRightIcon className="size-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        );
      })}

      <div className="border-t border-border bg-background py-8">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <Updated date={page.updated} />
        </div>
      </div>
    </article>
  );
}
