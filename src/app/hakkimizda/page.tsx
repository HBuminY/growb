import { ArrowRightIcon, MapPinIcon, PhoneIcon, ShieldCheckIcon } from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import { GrowBHoneycombWatermark, HexDot } from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { homeCrumb, pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const page = pages.about;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

export const metadata = createMetadata(page);

export default function AboutPage() {
  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow="Nevşehir & Kapadokya · Türkiye geneli"
            heading={page.heading}
            lede={page.description}
          />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-8 px-6 sm:px-10 lg:grid-cols-[1.35fr_0.9fr] lg:items-start">
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2.5 rounded-[6px] border border-border bg-background p-6 sm:p-7">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Yayıncı
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Üstteki GrowB adı ajansın adıdır. Arkasında başka bir marka
                yoktur. Ne yazacağımızın kuralı{" "}
                <TextLink href={pages.editorial.path}>yayın ilkelerinde</TextLink>{" "}
                durur.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 rounded-[6px] border border-border bg-background p-6 sm:p-7">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                İsim ve sorumluluk
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Bir sayfada isim varsa, o işten sorumlu gerçek bir kişidir.
                İsmin arkasında uydurma bir özgeçmiş olmaz. İsim yoksa sorumluluk
                GrowB’dedir.
              </p>
            </div>

            <div className="flex flex-col gap-4 rounded-[6px] border border-border bg-background p-6 sm:p-7">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Ulaşın
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Telefon, e-posta ve çalışma saati{" "}
                <TextLink href={pages.contact.path}>iletişim sayfasında</TextLink>{" "}
                yazar.
              </p>
              <ButtonLink href={pages.contact.path} size="default">
                <span>Görüşme isteyin</span>
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-background p-6 sm:p-7">
            <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.1]" />
            <div className="relative flex flex-col gap-1">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <HexDot />
                <span>Kimlik</span>
              </span>
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Ajans bilgileri
              </h2>
              <p className="text-sm text-muted-foreground">
                Kamuya açık kimlik ve doğrudan iletişim bilgileri.
              </p>
            </div>
            <dl className="divide-y divide-border border-t border-border text-sm">
              <div className="flex items-start gap-3 py-3.5">
                <MapPinIcon className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">Merkez</dt>
                  <dd className="font-medium text-foreground">
                    Nevşehir / Kapadokya
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5">
                <ShieldCheckIcon className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">Kurucu</dt>
                  <dd className="font-medium text-foreground">Mehmet Elma</dd>
                </div>
              </div>
              <div className="flex items-start gap-3 py-3.5 last:pb-0">
                <PhoneIcon className="mt-0.5 size-4 shrink-0 text-leaf" aria-hidden="true" />
                <div className="flex flex-col gap-0.5">
                  <dt className="text-muted-foreground">Doğrudan hat</dt>
                  <dd className="font-medium text-foreground">
                    <a
                      href={`tel:${site.phoneTel}`}
                      className="underline decoration-border underline-offset-4 hover:decoration-leaf tabular-nums"
                    >
                      {site.phoneDisplay}
                    </a>
                  </dd>
                  <dd className="text-xs text-muted-foreground">{site.hours}</dd>
                </div>
              </div>
            </dl>
          </div>
        </div>

        <div className="mx-auto mt-10 w-full max-w-6xl px-6 sm:px-10">
          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
