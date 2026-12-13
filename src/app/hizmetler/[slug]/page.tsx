import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "lucide-react";
import { notFound } from "next/navigation";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import { GrowBHoneycombWatermark, HexDot } from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Updated } from "@/components/updated";
import { pages } from "@/content/pages";
import { getService, serviceCategories, services } from "@/content/services";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

type RouteParams = { slug: string };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return createMetadata({
    title: service.title,
    description: service.description,
    path: `/hizmetler/${service.slug}`,
  });
}

export default async function ServicePage({
  params,
}: {
  params: Promise<RouteParams>;
}) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const category = serviceCategories.find((c) => c.id === service.category);

  const crumbs = [
    { name: "Ana sayfa", path: pages.home.path },
    { name: pages.services.heading, path: pages.services.path },
    { name: service.title, path: `/hizmetler/${service.slug}` },
  ] as const satisfies readonly Crumb[];

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow={category?.title}
            heading={service.title}
            lede={service.description}
            actions={
              <>
                <ButtonLink href={pages.contact.path}>
                  <span>Görüşme isteyin</span>
                  <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={pages.prices.path} variant="outline">
                  Fiyatları inceleyin
                </ButtonLink>
              </>
            }
          />
        </div>
      </section>

      <section className="border-y border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-6 px-6 sm:px-10 md:grid-cols-2">
          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-background p-6 sm:p-8">
            <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.1]" />
            <div className="relative flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <HexDot />
                <span>Kapsam</span>
              </span>
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Ne teslim edilir
              </h2>
              <p className="text-sm text-muted-foreground">
                Sözleşmede yazılı kapsamın açık dökümü.
              </p>
            </div>
            <ul className="divide-y divide-border border-t border-border">
              {service.delivers.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 py-3 text-sm leading-relaxed text-foreground"
                >
                  <CheckIcon
                    className="mt-0.5 size-4 shrink-0 text-leaf"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-5 rounded-[6px] border border-border border-t-2 border-t-clay/70 bg-background p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <HexDot className="text-onyx" />
                <span>Süreç</span>
              </span>
              <h2 className="font-heading text-xl font-semibold text-foreground">
                Nasıl ilerler
              </h2>
              <p className="text-sm text-muted-foreground">
                Başlangıçtan teslimata izlenen adımlar.
              </p>
            </div>
            <ol className="divide-y divide-border border-t border-border">
              {service.steps.map((step, index) => (
                <li
                  key={step}
                  className="flex items-start gap-4 py-4 text-sm leading-relaxed text-foreground"
                >
                  <span className="font-serif text-xl leading-none text-muted-foreground tabular-nums">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-10">
          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.1]" />
            <div className="relative flex flex-col gap-1">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Paketi ve süreyi netleştirelim
              </h2>
              <p className="text-sm text-muted-foreground">
                Bu hizmetin kuruluş paketlerindeki yerini görmek veya teklif
                konuşmak için geçebilirsiniz.
              </p>
            </div>
            <div className="relative flex flex-wrap items-center gap-3">
              <ButtonLink
                href={pages.services.path}
                variant="ghost"
                size="default"
              >
                <ArrowLeftIcon data-icon="inline-start" aria-hidden="true" />
                <span>Tüm hizmetler</span>
              </ButtonLink>
              <ButtonLink
                href={pages.prices.path}
                variant="outline"
                size="default"
              >
                Fiyatlar
              </ButtonLink>
              <ButtonLink href={pages.contact.path} size="default">
                Görüşme isteyin
              </ButtonLink>
            </div>
          </div>

          <Updated date="2026-12-13" />
        </div>
      </section>
    </article>
  );
}
