import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  CheckIcon,
  PhoneIcon,
} from "lucide-react";

import heroPoster from "@/assets/hero-poster.png";
import { ButtonLink } from "@/components/button-link";
import {
  GrowBHoneycombWatermark,
  HexDot,
  HexStepProgress,
} from "@/components/growb-logo";
import { HeroVideoTrigger } from "@/components/hero-video";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { pages } from "@/content/pages";
import { getServicesByCategory, serviceCategories } from "@/content/services";
import { createMetadata } from "@/lib/metadata";

const page = pages.home;

const highlights = [
  {
    label: "Ortalama kurulum",
    value: "10–14 iş günü",
  },
  {
    label: "Ödeme modeli",
    value: "%50 başlangıç, %50 teslim",
  },
  {
    label: "Mülkiyet",
    value: "Site tamamen sizin",
  },
  {
    label: "Doğrudan hat",
    value: site.phoneDisplay,
  },
] as const;

const work = [
  {
    step: "01",
    title: "Plan",
    text: "İşletmenizi, hedeflediğiniz ciroyu ve kitlenizi konuşuruz. Reklam, harita ve sitenin hangi sırayla açılacağını yazarız.",
  },
  {
    step: "02",
    title: "Tasarım",
    text: "Arayüz, gelen kişiyi aramaya veya WhatsApp’a bağlar. Kurumsal durur, dikkat dağıtmaz.",
  },
  {
    step: "03",
    title: "Kurulum",
    text: "Site Next.js ile kurulur. Form veya arama düğmesi, ekibin telefonuna bildirim düşecek şekilde bağlanır.",
  },
  {
    step: "04",
    title: "Yönetim",
    text: "Yayından sonra Google ve Meta reklamı, harita kaydı ve aylık rapor aynı ekiple, isteğe bağlı sürer.",
  },
] as const;

const sectors = [
  "Nakliyat ve lojistik firmaları",
  "Sağlık klinikleri ve uzman merkezler",
  "Kapadokya butik otelleri ve turizm işletmeleri",
  "Bölgesinde düzenli talep toplamak isteyen yerel işletmeler",
] as const;

const liveProjects = [
  {
    name: "Adana Eşya Depolama",
    scope: "Web sitesi ve yerel görünürlük",
  },
  {
    name: "Adana Evden Eve Asansörlü",
    scope: "Web sitesi ve arama dönüşümü",
  },
  {
    name: "Mersin Uzman Eller",
    scope: "Web sitesi ve WhatsApp bağlantısı",
  },
  {
    name: "Öz Aksaray Ekspres",
    scope: "Web sitesi ve iletişim akışı",
  },
] as const;

const questions = [
  {
    q: "Site ne zaman yayına girer?",
    a: "Sözleşme onayından sonra web ve reklam kurulumu, işin kapsamına göre ortalama 10–14 iş günü sürer. Yayın günü reklam hesabı açılır.",
  },
  {
    q: "Hazır temadan farkınız nedir?",
    a: "Hazır tema satıp çekilmiyoruz. Siteyi Next.js ile kurarız. İsterseniz harita kaydı, reklam ve WhatsApp bildirimini de aynı ekip yürütür.",
  },
  {
    q: "Ödeme nasıl işler?",
    a: "Yayınladığımız model yüzde elli başlangıç, yüzde elli teslimdir. Kalan yarı, sistem yayına alınıp deneme araması kendi telefonunuza düştüğünde tahsil edilir.",
  },
  {
    q: "Site kime ait olur?",
    a: "Kurulum bitince sitenin mülkiyeti sizindir. Aylık yönetim isteğe bağlıdır: reklamın haftalık düzeni, harita kaydının bakımı ve sunucu güvenliği.",
  },
  {
    q: "Kiminle konuşurum?",
    a: "Kurucu Mehmet Elma’nın hattı 0541 484 24 26 açıktır. Aracı bir çağrı merkezi yoktur.",
  },
] as const;

export const metadata = createMetadata(page, { absolute: true });

export default function HomePage() {
  const whatsappUrl = `https://wa.me/${site.phoneTel.replace("+", "")}`;

  return (
    <article className="flex flex-col">
      {/* Band 1: Full-screen Hero with vertical portrait */}
      <section className="relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden bg-[#ebe9df]">
        {/* Desktop full-height portrait centered between left copy and right video trigger */}
        <div
          className="pointer-events-none absolute bottom-0 left-[54.5%] z-0 hidden h-[107%] -translate-x-1/2 items-end justify-center lg:flex"
          aria-hidden="true"
        >
          <Image
            src={heroPoster}
            alt=""
            aria-hidden="true"
            preload
            fetchPriority="high"
            quality={90}
            sizes="(min-width: 1280px) 720px, 600px"
            className="h-full w-auto max-w-none object-contain object-bottom select-none [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]"
          />
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[92rem] gap-10 px-6 pt-14 pb-0 sm:px-10 lg:grid-cols-[minmax(0,30rem)_1fr_auto] lg:items-center lg:gap-8 lg:px-14 lg:py-16">
          {/* Left of the subject: heading, description, CTAs, phone */}
          <div className="flex flex-col items-start gap-6 text-left sm:gap-7">
            <h1 className="max-w-[30rem] font-heading text-4xl leading-[1.04] font-bold tracking-[-0.03em] text-balance text-foreground sm:text-5xl xl:text-[3.5rem]">
              İşinizi büyütecek{" "}
              <span className="type-serif-accent block font-normal">
                gerçek çözüm sunan dijital ajansınız.
              </span>
            </h1>
            <p className="max-w-[22rem] text-left text-lg leading-relaxed font-medium text-foreground sm:max-w-[23rem] sm:text-xl sm:leading-[1.6]">
              {page.description}
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <ButtonLink
                href={pages.contact.path}
                size="lg"
                className="sm:h-12 sm:px-6 sm:text-base"
              >
                <span>Görüşme isteyin</span>
                <ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={pages.prices.path}
                variant="outline"
                size="lg"
                className="bg-background/90 backdrop-blur-xs sm:h-12 sm:px-6 sm:text-base"
              >
                Paket ve fiyatlar
              </ButtonLink>
            </div>
            <a
              href={`tel:${site.phoneTel}`}
              className="group inline-flex w-fit items-center gap-3 pt-1 font-heading text-2xl font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring sm:text-3xl"
            >
              <PhoneIcon
                className="size-6 shrink-0 text-leaf transition-transform group-hover:scale-105 sm:size-7"
                aria-hidden="true"
              />
              <span className="tabular-nums underline decoration-onyx/25 underline-offset-6 transition-colors group-hover:decoration-leaf">
                {site.phoneDisplay}
              </span>
            </a>
          </div>

          {/* Center spacer on desktop */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Right of the subject: "Tanıtım filmimiz" full-screen unmuted video trigger */}
          <div className="flex flex-col items-start lg:items-end lg:justify-self-end">
            <HeroVideoTrigger
              mp4Src="/media/hero-showreel.mp4"
              posterSrc="/media/hero-poster.webp"
              label="GrowB tanıtım videosu: İşiniz için arı gibi çalışırız"
              buttonLabel="Tanıtım filmimiz"
            />
          </div>

          {/* Mobile portrait grounded to the bottom edge */}
          <div className="flex items-end justify-center lg:hidden" aria-hidden="true">
            <Image
              src={heroPoster}
              alt=""
              aria-hidden="true"
              quality={90}
              sizes="85vw"
              className="pointer-events-none h-auto w-full max-w-[24rem] object-contain object-bottom select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
            />
          </div>
        </div>
      </section>

      {/* Highlights strip (Crisp White) */}
      <section className="border-t border-border bg-background py-10 sm:py-12">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="relative flex flex-col gap-5 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-6 sm:p-7">
            <GrowBHoneycombWatermark className="absolute -right-8 -bottom-10 h-36 w-auto opacity-[0.11]" />
            <div className="relative flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-heading text-base font-semibold text-foreground">
                Kapsam ve çalışma düzeni
              </h2>
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <HexDot />
                <span>Açık kapsam</span>
              </span>
            </div>
            <dl className="relative grid gap-5 border-t border-border pt-5 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item) => (
                <div key={item.label} className="flex flex-col gap-1">
                  <dt className="text-xs text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="font-heading text-sm font-semibold text-foreground tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Band 2: Process (Warm Paper) */}
      <section className="border-y border-border bg-paper py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10">
          <div className="flex flex-col gap-3">
            <h2 className="type-title text-foreground">
              Sürecimiz{" "}
              <span className="type-serif-accent font-normal">
                dört adımda işler.
              </span>
            </h2>
            <p className="max-w-xl text-muted-foreground">
              İlk görüşmeden yayına kadar tek ekiple ilerlersiniz; her adımın
              sırası ve teslimi baştan bellidir.
            </p>
          </div>

          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {work.map((item, index) => (
              <li
                key={item.title}
                className="flex flex-col justify-between gap-6 rounded-[6px] border border-border border-t-2 border-t-clay/70 bg-background p-6"
              >
                <div className="flex items-center justify-between border-b border-border pb-4">
                  <span className="font-serif text-4xl leading-none text-foreground tabular-nums">
                    {item.step}
                  </span>
                  <HexStepProgress
                    filled={(index + 1) as 1 | 2 | 3 | 4}
                    className="h-6"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <h3 className="font-heading text-lg font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Band 3: Services (Crisp White) */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-3">
              <h2 className="type-title text-foreground">
                On üç iş,{" "}
                <span className="type-serif-accent font-normal">tek ekip.</span>
              </h2>
              <p className="max-w-xl text-muted-foreground">
                Web sitesi, reklam, harita, SEO, içerik ve WhatsApp takibini
                ayrı ajanslara bölmeden tek çatı altında topluyoruz.
              </p>
            </div>
            <Link
              href={pages.services.path}
              className="inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-colors hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span>Tüm hizmetler</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {serviceCategories.map((category, idx) => {
              const items = getServicesByCategory(category.id);
              return (
                <div
                  key={category.id}
                  className="flex flex-col gap-6 rounded-[6px] border border-border border-t-2 border-t-clay/70 bg-paper p-6 transition-colors hover:border-t-leaf sm:p-7"
                >
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-2 font-serif text-sm italic text-muted-foreground tabular-nums">
                      <HexDot />
                      <span>0{idx + 1}</span>
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-foreground">
                      {category.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {category.description}
                    </p>
                  </div>
                  <ul className="divide-y divide-border border-t border-border">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/hizmetler/${service.slug}`}
                          className="group flex items-center justify-between gap-2 py-3 text-sm font-medium text-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span>{service.title}</span>
                          <ArrowUpRightIcon
                            className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                            aria-hidden="true"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Band 4: Sectors & Live Projects (Warm Paper) */}
      <section className="border-y border-border bg-paper py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:items-start">
          <div className="flex flex-col gap-5">
            <h2 className="type-title text-foreground">
              Kimler için{" "}
              <span className="type-serif-accent font-normal">
                çalışıyoruz?
              </span>
            </h2>
            <p className="max-w-lg text-muted-foreground">
              İşini büyüten yerel işletmeler ve hizmet markaları için yalnızca
              ziyaretçi getiren değil, telefon ve mesaj dönüşümü sağlayan
              sistemler kuruyoruz.
            </p>
            <ul className="flex flex-col divide-y divide-border border-y border-border">
              {sectors.map((sector) => (
                <li
                  key={sector}
                  className="flex items-center gap-3 py-3.5 text-sm font-medium text-foreground"
                >
                  <CheckIcon
                    className="size-4 shrink-0 text-leaf"
                    aria-hidden="true"
                  />
                  <span>{sector}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="relative flex flex-col gap-6 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-background p-6 sm:p-8">
            <GrowBHoneycombWatermark className="absolute -top-6 -right-8 h-32 w-auto opacity-[0.1]" />
            <div className="relative flex flex-col gap-1.5">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                <HexDot />
                <span>Referans kurulumlar</span>
              </span>
              <h3 className="font-heading text-xl font-semibold text-foreground">
                Yayındaki işlerden
              </h3>
              <p className="text-sm text-muted-foreground">
                Kurulumu tamamlanıp yayına alınan mevcut işletme siteleri.
              </p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {liveProjects.map((project) => (
                <li
                  key={project.name}
                  className="flex flex-col gap-1 rounded-[4px] border border-border bg-paper p-4"
                >
                  <span className="font-heading text-sm font-semibold text-foreground">
                    {project.name}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {project.scope}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Band 5: FAQ (Crisp White) */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
          <div className="flex flex-col gap-4">
            <h2 className="type-title text-foreground">
              Sık{" "}
              <span className="type-serif-accent font-normal">sorulanlar.</span>
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Süreç, ödeme ve mülkiyet hakkında en sık gelen sorular. Başka bir
              sorunuz varsa doğrudan kurucu hattından ulaşabilirsiniz.
            </p>
            <ButtonLink href={pages.contact.path} variant="outline" size="default">
              İletişime geçin
            </ButtonLink>
          </div>

          <div className="rounded-[6px] border border-border border-t-2 border-t-clay bg-paper px-6 py-2">
            <Accordion defaultValue={["q-0"]}>
              {questions.map((item, index) => (
                <AccordionItem key={item.q} value={`q-${index}`}>
                  <AccordionTrigger>{item.q}</AccordionTrigger>
                  <AccordionContent keepMounted>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Band 6: Next Steps (Warm Paper, ad.boutique-inspired action rows) */}
      <section className="relative overflow-hidden border-t border-border bg-paper py-16 sm:py-24">
        <GrowBHoneycombWatermark className="absolute -top-10 -right-12 h-56 w-auto opacity-[0.07] sm:h-72" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="flex flex-col gap-2">
            <h2 className="type-title text-foreground">
              Nasıl{" "}
              <span className="type-serif-accent font-normal">
                ilerleyelim?
              </span>
            </h2>
            <p className="text-muted-foreground">
              İşletmeniz için en uygun yolu doğrudan seçebilirsiniz.
            </p>
          </div>

          <div className="flex flex-col divide-y divide-border border-y border-border">
            <Link
              href={pages.contact.path}
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-3xl">
                Ön görüşme isteyin
              </span>
              <ArrowRightIcon
                className="size-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-leaf"
                aria-hidden="true"
              />
            </Link>
            <Link
              href={pages.prices.path}
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-3xl">
                Paket ve fiyatları inceleyin
              </span>
              <ArrowRightIcon
                className="size-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-leaf"
                aria-hidden="true"
              />
            </Link>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-6 transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span className="font-heading text-xl font-medium text-foreground transition-colors group-hover:text-leaf sm:text-3xl">
                WhatsApp’tan doğrudan yazın
              </span>
              <ArrowUpRightIcon
                className="size-6 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
                aria-hidden="true"
              />
            </a>
          </div>

          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
