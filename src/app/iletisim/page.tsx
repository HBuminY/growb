import {
  AtSignIcon,
  ClockIcon,
  MailIcon,
  MessageSquareIcon,
  PhoneIcon,
} from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import { ContactForm } from "@/components/contact-form";
import { GrowBHoneycombWatermark, HexDot } from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { homeCrumb, pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const page = pages.contact;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

export const metadata = createMetadata(page);

export default function ContactPage() {
  const whatsappUrl = `https://wa.me/${site.phoneTel.replace("+", "")}`;

  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow="Aracı çağrı merkezi yok"
            heading={page.heading}
            lede={page.description}
          />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
            {/* Direct contact channels */}
            <div className="flex flex-col gap-5">
              <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-background p-6 sm:p-7">
                <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.1]" />
                <div className="relative flex flex-col gap-1">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <HexDot />
                    <span>Doğrudan hat</span>
                  </span>
                  <h2 className="font-heading text-lg font-semibold text-foreground">
                    Telefon ve WhatsApp
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Kurucu Mehmet Elma’nın doğrudan hattı.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <a
                    href={`tel:${site.phoneTel}`}
                    className="inline-flex w-fit items-center gap-2 font-heading text-2xl font-bold text-foreground transition-colors hover:text-leaf tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                  >
                    <PhoneIcon className="size-5 text-leaf" aria-hidden="true" />
                    <span>{site.phoneDisplay}</span>
                  </a>
                  <p className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                    <ClockIcon className="size-4 shrink-0" aria-hidden="true" />
                    <span>{site.hours}</span>
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <ButtonLink href={`tel:${site.phoneTel}`} size="default">
                    <PhoneIcon data-icon="inline-start" aria-hidden="true" />
                    <span>Hemen ara</span>
                  </ButtonLink>
                  <ButtonLink href={whatsappUrl} variant="outline" size="default">
                    <MessageSquareIcon data-icon="inline-start" aria-hidden="true" />
                    <span>WhatsApp’tan yaz</span>
                  </ButtonLink>
                </div>
              </div>

              <div className="flex flex-col gap-4 rounded-[6px] border border-border bg-background p-6 sm:p-7">
                <h2 className="font-heading text-base font-semibold text-foreground">
                  Diğer kanallar
                </h2>
                <dl className="divide-y divide-border text-sm">
                  <div className="flex items-center justify-between gap-4 py-3 first:pt-0">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <MailIcon className="size-4 text-leaf" aria-hidden="true" />
                      <span>E-posta</span>
                    </dt>
                    <dd>
                      <a
                        href={`mailto:${site.email}`}
                        className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        {site.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3 last:pb-0">
                    <dt className="inline-flex items-center gap-2 text-muted-foreground">
                      <AtSignIcon className="size-4 text-leaf" aria-hidden="true" />
                      <span>Instagram</span>
                    </dt>
                    <dd>
                      <a
                        href={site.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
                      >
                        {site.instagramHandle}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Call request form */}
            <div className="flex flex-col gap-6 rounded-[6px] border border-border bg-background p-6 sm:p-8">
              <div className="flex flex-col gap-1">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-leaf" aria-hidden="true" />
                  <span>15 dk ön görüşme</span>
                </span>
                <h2 className="font-heading text-xl font-semibold text-foreground">
                  Ön görüşme isteyin
                </h2>
                <p className="text-sm text-muted-foreground">
                  Hizmetinizi ve uygun olduğunuz saati bırakın, çalışma saatleri
                  içinde arayalım.
                </p>
              </div>
              <ContactForm />
            </div>
          </div>

          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
