import { ArrowRightIcon, CheckIcon, InfoIcon } from "lucide-react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ButtonLink } from "@/components/button-link";
import {
  GrowBHoneycombWatermark,
  HexDot,
  HexStepProgress,
} from "@/components/growb-logo";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Updated } from "@/components/updated";
import { homeCrumb, pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";
import { cn } from "@/lib/utils";

const page = pages.prices;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

const offers = [
  {
    name: "Tek sayfa",
    tag: "Hızlı başlangıç",
    price: "₺15.000",
    vat: "+ KDV",
    featured: false,
    note: "Tek seferlik kurulum. Üç ay içinde tam siteye geçerseniz bu bedel fiyattan düşülür.",
    items: [
      "Tek sayfa: hizmetler, referanslar, iletişim",
      "Google Harita profili kurulumu",
      "WhatsApp düğmesi ve iletişim formu",
      "Google Analytics kurulumu",
      "Beş iş günü",
    ],
  },
  {
    name: "İlk kurulum",
    tag: "3 aylık temel yönetimle",
    price: "₺24.900",
    vat: "+ KDV",
    featured: true,
    note: "Üç aylık temel paketle birlikte geçerlidir. Aylık bedel ₺14.900.",
    items: [
      "5–6 sayfa, mobil uyumlu site",
      "Logo",
      "Google Harita profili",
      "WhatsApp ve iletişim formu",
      "Google Analytics ve Meta Pixel",
      "Sayfa metinleri",
      "Üç ay site bakımı",
    ],
  },
  {
    name: "Geniş kurulum",
    tag: "6 aylık büyüme paketiyle",
    price: "Aylık ₺32.900",
    vat: "şartıyla",
    featured: false,
    note: "Altı aylık büyüme paketiyle birlikte geçerlidir.",
    items: [
      "8–12 sayfa ve blog altyapısı",
      "Kurumsal kimlik: logo, renk, yazı, kartvizit",
      "Google Harita kurulumu ve düzeni",
      "WhatsApp otomatik yanıt",
      "Üç Reels",
      "Meta veya Google reklam hesabı kurulumu",
    ],
  },
] as const;

const setupPackages = [
  {
    name: "Temel Petek",
    cells: 1 as const,
    price: "₺39.900 + KDV",
    duration: "12 gün teslim",
    summary: "Kurumsal başlangıç ve harita görünürlüğü",
  },
  {
    name: "Büyüme Kovanı",
    cells: 2 as const,
    price: "₺89.900 + KDV",
    duration: "25 gün teslim",
    summary: "Özel tasarım, içerik, video ve reklam altyapısı",
  },
  {
    name: "Altın Kovan",
    cells: 4 as const,
    price: "₺169.900 + KDV",
    duration: "45 gün teslim",
    summary: "E-ticaret, tam kimlik ve çift kanal reklam",
  },
] as const;

const rows = [
  ["Web sitesi", "5–6 sayfa, mobil", "8–12 sayfa, özel tasarım, blog", "Mağaza, 250 ürün, sanal POS, kargo ve kupon"],
  ["Kimlik", "Logo, 2 kavram, 2 revizyon", "Logo, renk ve yazı kılavuzu, kartvizit, antetli", "Tam kimlik, sosyal şablon, tabela notu"],
  ["Google Harita", "Profil, kategori, 20 fotoğraf", "Kurulum ve rakip notu, açıklama, yorum düzeni", "Kurulum ve konumlandırma"],
  ["WhatsApp", "İletişim düğmesi", "Karşılama, menü, mesai dışı mesaj", "Kayıt, etiket, randevu"],
  ["Metin", "Sayfa metinleri", "Sayfa metinleri ve 10 reklam varyantı", "Tüm sayfalar, 10 reklam, 40 ürün açıklaması"],
  ["Video", "—", "3 Reels", "Tanıtım filmi ve 6 Reels"],
  ["Rakip", "—", "3 rakip", "6 rakip ve fırsat notu"],
  ["Reklam hesabı", "—", "Tek kanal, piksel dahil", "Meta ve Google"],
  ["Ölçüm", "GA4", "GA4, GTM, piksel", "GA4, GTM, e-ticaret dönüşümü"],
  ["Görüşme", "1 saat teslim", "3 saat", "12 aylık plan ve 6 saat"],
  ["Süre", "12 gün", "25 gün", "45 gün"],
  ["Revizyon", "2 tur", "4 tur", "6 tur"],
  ["Bakım hediyesi", "1 ay", "3 ay", "6 ay"],
] as const;

export const metadata = createMetadata(page);

export default function PricesPage() {
  return (
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      {/* Header band */}
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow="Açık fiyat ve kapsam"
            heading={page.heading}
            lede={page.description}
          />
          <Alert className="rounded-[6px] border-border bg-paper px-4 py-3.5">
            <InfoIcon className="text-leaf" aria-hidden="true" />
            <AlertTitle className="font-heading font-semibold text-foreground">
              Ödeme modeli: %50 başlangıç, %50 teslim
            </AlertTitle>
            <AlertDescription>
              Kalan yarı, sistem yayına alınıp deneme araması kendi telefonunuza
              düştüğünde tahsil edilir. Tüm tutarlara KDV eklenir.
            </AlertDescription>
          </Alert>
        </div>
      </section>

      {/* Intro Offers (Warm Paper Band with Crisp White Cards) */}
      <section className="border-y border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="flex flex-col gap-2">
            <h2 className="type-title text-foreground">
              Başlangıç ve{" "}
              <span className="type-serif-accent font-normal">
                aylık modeller.
              </span>
            </h2>
            <p className="text-muted-foreground">
              Tek seferlik başlangıç veya aylık yönetimle indirimli kurulum
              seçenekleri.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {offers.map((offer) => (
              <div
                key={offer.name}
                className={cn(
                  "relative flex flex-col justify-between gap-6 overflow-hidden rounded-[6px] border border-t-2 bg-background p-6 sm:p-7",
                  offer.featured
                    ? "border-onyx border-t-leaf"
                    : "border-border border-t-clay/70",
                )}
              >
                {offer.featured ? (
                  <GrowBHoneycombWatermark className="absolute -top-6 -right-8 h-32 w-auto opacity-[0.09]" />
                ) : null}
                <div className="relative flex flex-col gap-5">
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                      <HexDot
                        className={offer.featured ? "text-leaf" : "text-onyx/35"}
                      />
                      <span>{offer.tag}</span>
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-foreground">
                      {offer.name}
                    </h3>
                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="font-heading text-3xl font-bold tracking-tight text-foreground tabular-nums">
                        {offer.price}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {offer.vat}
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {offer.note}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2.5 border-t border-border pt-5">
                    {offer.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-foreground"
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

                <ButtonLink
                  href={pages.contact.path}
                  variant={offer.featured ? "default" : "outline"}
                  size="default"
                  className="w-full"
                >
                  <span>Görüşme isteyin</span>
                  <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
                </ButtonLink>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Setup Packages & Comparison Table (Crisp White Band) */}
      <section className="bg-background py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="flex flex-col gap-2">
            <h2 className="type-title text-foreground">
              Kuruluş{" "}
              <span className="type-serif-accent font-normal">paketleri.</span>
            </h2>
            <p className="text-muted-foreground">
              Tek seferlik kapsamlı kurulum paketlerinin karşılaştırma tablosu.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {setupPackages.map((pkg, index) => (
              <div
                key={pkg.name}
                className={cn(
                  "flex flex-col gap-2 rounded-[6px] border border-t-2 bg-paper p-5 sm:p-6",
                  index === 1
                    ? "border-onyx border-t-leaf"
                    : "border-border border-t-clay",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <HexStepProgress filled={pkg.cells} className="h-5" />
                    <h3 className="font-heading text-base font-semibold text-foreground">
                      {pkg.name}
                    </h3>
                  </div>
                  <Badge variant="outline" className="tabular-nums">
                    {pkg.duration}
                  </Badge>
                </div>
                <p className="pt-1 font-heading text-2xl font-bold text-foreground tabular-nums">
                  {pkg.price}
                </p>
                <p className="text-sm text-muted-foreground">{pkg.summary}</p>
              </div>
            ))}
          </div>

          <p className="text-xs font-medium text-muted-foreground md:hidden">
            Tüm paket sütunlarını görmek için tabloyu yana kaydırın →
          </p>

          <div className="overflow-hidden rounded-[6px] border border-border bg-background">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] table-fixed text-left text-sm md:table-auto">
                <caption className="sr-only">
                  Temel Petek, Büyüme Kovanı ve Altın Kovan kapsamı
                </caption>
                <thead className="border-b border-border bg-paper">
                  <tr>
                    <th
                      scope="col"
                      className="sticky left-0 z-10 w-[108px] border-r border-border bg-paper px-3 py-4 font-heading text-xs font-semibold tracking-wider text-muted-foreground uppercase md:w-auto md:border-r-0 md:px-5"
                    >
                      İş kalemi
                    </th>
                    <th
                      scope="col"
                      className="w-[196px] px-4 py-4 font-heading font-semibold text-foreground md:w-auto md:px-5"
                    >
                      Temel Petek
                    </th>
                    <th
                      scope="col"
                      className="w-[196px] px-4 py-4 font-heading font-semibold text-foreground md:w-auto md:px-5"
                    >
                      Büyüme Kovanı
                    </th>
                    <th
                      scope="col"
                      className="w-[196px] px-4 py-4 font-heading font-semibold text-foreground md:w-auto md:px-5"
                    >
                      Altın Kovan
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {rows.map((row) => (
                    <tr
                      key={row[0]}
                      className="transition-colors hover:bg-paper/60"
                    >
                      {row.map((cell, index) =>
                        index === 0 ? (
                          <th
                            key={`${row[0]}-label`}
                            scope="row"
                            className="sticky left-0 z-10 w-[108px] border-r border-border bg-background px-3 py-3.5 font-heading font-semibold text-foreground md:w-auto md:border-r-0 md:px-5"
                          >
                            {cell}
                          </th>
                        ) : (
                          <td
                            key={`${row[0]}-${index}`}
                            className={cn(
                              "w-[196px] px-4 py-3.5 leading-relaxed md:w-auto md:px-5",
                              cell === "—"
                                ? "text-muted-foreground/50"
                                : "text-foreground",
                            )}
                          >
                            {cell}
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.1]" />
            <div className="relative flex flex-col gap-1">
              <h2 className="font-heading text-lg font-semibold text-foreground">
                Hangi paketin uygun olduğunu netleştirelim
              </h2>
              <p className="text-sm text-muted-foreground">
                İşletmenizin ihtiyacına göre fazla kalem eklemeden net kapsam
                çıkaralım.
              </p>
            </div>
            <ButtonLink href={pages.contact.path} className="relative">
              <span>Paketi konuşun</span>
              <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
            </ButtonLink>
          </div>

          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
