import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  PhoneIcon,
} from "lucide-react";

import heroPoster from "@/assets/hero-poster.png";
import { ButtonLink } from "@/components/button-link";
import { GrowBHoneycombWatermark } from "@/components/growb-logo";
import { HeroVideoTrigger } from "@/components/hero-video";
import { MobileReferencesMarquee } from "@/components/references-marquee";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Updated } from "@/components/updated";
import { HeroStudioStage } from "@/components/wow/hero-studio-stage";
import { InkUnderline } from "@/components/wow/ink-underline";
import { KineticActionRows } from "@/components/wow/kinetic-action-rows";
import { KineticManifesto } from "@/components/wow/kinetic-manifesto";
import { MagneticCta } from "@/components/wow/magnetic-cta";
import { MetricCounter } from "@/components/wow/metric-counter";
import { VelocityMarquee } from "@/components/wow/velocity-marquee";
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
] as const;

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.03 2C6.51 2 2.02 6.48 2.02 12c0 1.77.46 3.49 1.34 5.01L2 22l5.12-1.34A9.97 9.97 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2Zm5.82 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.17.11-1.89-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.36-5.15-4.56-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.58c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.79 1.3 1.7 2.11 1.17 1.04 2.15 1.36 2.45 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.19.2-.3.41-.25.68-.15.28.1 1.76.83 2.06.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z" />
    </svg>
  );
}

const clientReferences = [
  {
    name: "Kırşehir Aybar Nakliyat",
    city: "Kırşehir",
    url: "https://www.kirsehiraybarnakliyat.com.tr/",
    logo: "/clients/kirsehir-aybar.webp",
  },
  {
    name: "Konya Lider Nakliyat",
    city: "Konya",
    url: "https://www.konyaliderevdeneve.com/",
    logo: "/clients/konya-lider.png",
  },
  {
    name: "Esen 26 Nakliyat",
    city: "Eskişehir",
    url: "https://www.esen26nakliyat.com/",
    logo: "/clients/esen-26.png",
  },
  {
    name: "Adana Eşya Depolama",
    city: "Adana",
    url: "https://www.adanaesyadepolamaa.com.tr/",
    logo: "/clients/adana-depolama.png",
  },
  {
    name: "Adana Evden Eve Asansörlü",
    city: "Adana",
    url: "https://www.adanaevdeneveasansorlunakliyat.com.tr/",
    logo: "/clients/adana-asansorlu.png",
  },
  {
    name: "Mersin Uzman Eller",
    city: "Mersin",
    url: "https://www.mersinuzmaneller.com/",
    logo: "/clients/mersin-uzman-eller.png",
  },
  {
    name: "Öz Aksaray Ekspres",
    city: "Aksaray",
    url: "https://www.ozaksarayexpress.com/",
    logo: "/clients/oz-aksaray.png",
  },
] as const;

const metrics = [
  {
    value: "< 1.2 sn",
    counter: { prefix: "< ", value: 1.2, decimals: 1, suffix: " sn" },
    title: "Açılış Hızı (Mobil & Core Web Vitals)",
    description:
      "GrowB saf Next.js mimarisinde 95+ Core Web Vitals hedefiyle müşteriyi bekletmeden doğrudan aksiyona geçiren satış motoru.",
  },
  {
    value: "10 sn",
    counter: { prefix: "", value: 10, decimals: 0, suffix: " sn" },
    title: "Telegram & WhatsApp Anlık Bildirim",
    description:
      "Web sitenizden form veya çağrı geldiğinde kurucunun ve ekibin cebine anında düşen lead iletimi.",
  },
  {
    value: "%84",
    counter: { prefix: "%", value: 84, decimals: 0, suffix: "" },
    title: "İlk Ay Çağrı ve Talep Artışı",
    description:
      "Ölçülen vaka ortalamalarında önceki hazır şablon sitelere kıyasla gelen müşteri çağrılarındaki artış oranı.",
  },
  {
    value: "1 Yıl",
    counter: { prefix: "", value: 1, decimals: 0, suffix: " Yıl" },
    title: "Kesintisiz Kod & Destek Güvencesi",
    description:
      "GrowB Güvencesi resmi sözleşmemizle yazılım ve barındırma desteği veriyoruz.",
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
      {/* Band 1: Full-screen Hero with multi-plane studio depth & vertical portrait */}
      <HeroStudioStage>
        {/* Desktop full-height portrait centered between left copy and right video trigger */}
        <div
          className="pointer-events-none absolute bottom-0 left-[54.5%] z-0 hidden h-[107%] -translate-x-1/2 items-end justify-center lg:flex"
          aria-hidden="true"
        >
          <div
            className="flex h-full items-end will-change-transform"
            style={{
              transform:
                "translate3d(calc(var(--hero-px, 0) * 10px), calc(var(--hero-sy, 0) * 24px), 0)",
            }}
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
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-[92rem] gap-[clamp(1.75rem,3vw,2.5rem)] px-[clamp(1rem,4vw,3.5rem)] pt-[clamp(2.5rem,5vw,4rem)] pb-0 lg:grid-cols-[minmax(0,38%)_1fr_auto] lg:items-center lg:gap-8 lg:py-[clamp(3rem,4.5vw,4.5rem)]">
          {/* Left of the subject: heading, description, CTAs, phone */}
          <div className="flex flex-col items-start gap-[clamp(1.25rem,2.4vw,1.75rem)] text-left">
            <h1 className="max-w-[32rem] font-heading text-[clamp(2.05rem,8.5vw,2.65rem)] leading-[1.06] font-bold tracking-[-0.03em] text-balance text-foreground sm:text-[clamp(2.55rem,calc(3.45rem-0.9vw),3.2rem)] sm:leading-[1.04]">
              Yılların tecrübesiyle dijital dünyada{" "}
              <span className="type-serif-accent mt-[clamp(0.45rem,0.9vw,0.75rem)] block font-normal">
                İşinizi Büyütüyoruz
              </span>
            </h1>
            <p className="max-w-[28rem] text-left text-[clamp(1.0625rem,calc(1.38rem-0.38vw),1.28rem)] leading-[1.58] font-medium text-foreground">
              Web sitenizin, Google ve Instagram reklamlarınızın ve harita
              kaydınızın en üst sıralarda rekabet etmesini istiyorsanız hemen
              görüşelim. Şeffaf ve ölçülebilir süreçlerle{" "}
              <InkUnderline tone="clay">her zaman</InkUnderline> yanınızdayız.
            </p>
            <div className="flex flex-wrap items-center gap-[clamp(0.75rem,1.5vw,1rem)] pt-1">
              <MagneticCta>
                <ButtonLink
                  href={pages.contact.path}
                  size="xl"
                  className="h-[clamp(3.75rem,calc(4.65rem-0.75vw),4.45rem)] gap-3 px-[clamp(1.5rem,3vw,2.5rem)] text-[clamp(1.0625rem,calc(1.34rem-0.3vw),1.25rem)] font-bold"
                >
                  <span>Görüşme isteyin</span>
                  <ArrowRightIcon
                    data-icon="inline-end"
                    className="size-[clamp(1.2rem,1.6vw,1.5rem)]"
                    aria-hidden="true"
                  />
                </ButtonLink>
              </MagneticCta>
              <ButtonLink
                href={pages.prices.path}
                variant="outline"
                size="lg"
                className="h-[clamp(2.75rem,calc(3.35rem-0.5vw),3.2rem)] bg-background/95 px-[clamp(1.1rem,2vw,1.5rem)] text-[clamp(0.95rem,calc(1.14rem-0.2vw),1.08rem)]"
              >
                Paket ve fiyatlar
              </ButtonLink>
            </div>
            <a
              href={`tel:${site.phoneTel}`}
              className="group inline-flex w-fit items-center gap-3 pt-1 font-heading text-[clamp(1.5rem,calc(2.08rem-0.55vw),1.92rem)] font-bold tracking-[-0.02em] text-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <PhoneIcon
                className="size-[clamp(1.35rem,calc(1.85rem-0.4vw),1.7rem)] shrink-0 text-leaf transition-transform group-hover:scale-105"
                aria-hidden="true"
              />
              <span className="tabular-nums underline decoration-onyx/25 underline-offset-6 transition-colors group-hover:decoration-leaf">
                {site.phoneDisplay}
              </span>
            </a>
          </div>

          {/* Center spacer on desktop */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Right of the subject on desktop: tactile 3D video trigger */}
          <div className="hidden flex-col items-end justify-self-end lg:flex">
            <HeroVideoTrigger
              mp4Src="/media/hero-showreel.mp4"
              posterSrc="/media/hero-poster.webp"
              label="GrowB tanıtım videosu: İşiniz için arı gibi çalışırız"
              buttonLabel="Tıkla ve Etkimizi Gör"
            />
          </div>

          {/* Mobile portrait with near edge-to-edge video trigger slightly overlapping its bottom edge */}
          <div className="flex w-full flex-col items-center pb-[clamp(2rem,6vw,3rem)] lg:hidden">
            <div className="mx-auto w-[82vw] max-w-[26rem]">
              <Image
                src={heroPoster}
                alt=""
                aria-hidden="true"
                quality={90}
                sizes="85vw"
                className="pointer-events-none h-auto w-full object-contain object-bottom select-none [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
              />
            </div>
            <div className="relative z-10 -mt-[clamp(1.5rem,6vw,3rem)] w-[90vw] max-w-[34rem] pr-1.5">
              <HeroVideoTrigger
                mp4Src="/media/hero-showreel.mp4"
                posterSrc="/media/hero-poster.webp"
                label="GrowB tanıtım videosu: İşiniz için arı gibi çalışırız"
                buttonLabel="Tıkla ve Etkimizi Gör"
                fullWidth
              />
            </div>
          </div>
        </div>
      </HeroStudioStage>

      {/* Band 2: Live Client References Marquee (Warm Paper) */}
      <section className="border-y border-border bg-paper py-16 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 sm:px-10">
          <h2 className="type-title text-foreground">
            İşlerini büyüttüğümüz{" "}
            <span className="type-serif-accent font-normal">
              referanslarımız.
            </span>
          </h2>
          <p className="max-w-xl text-muted-foreground">
            Türkiye genelinde kurulumunu tamamlayıp yayına aldığımız işletme
            siteleri. Her karta tıklayarak canlı siteyi inceleyebilirsiniz.
          </p>
        </div>

        {/* Mobile: single draggable & slowly auto-scrolling square card row */}
        <MobileReferencesMarquee items={clientReferences} />

        {/* Desktop/Tablet: scroll-velocity-reactive 2-row marquee */}
        <VelocityMarquee items={clientReferences} />
      </section>

      {/* Highlights strip (Crisp White) */}
      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto w-full max-w-6xl px-6 sm:px-10">
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-[6px] border border-border border-t-2 border-t-clay bg-paper p-7 sm:p-9">
            <GrowBHoneycombWatermark className="absolute -right-24 -bottom-28 h-[27rem] w-auto opacity-[0.11] sm:-right-20 sm:-bottom-32" />
            <div className="relative">
              <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                Her şey şeffaf, her şey hızlı
              </h2>
            </div>
            <dl className="relative grid gap-6 border-t border-border pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-start">
              {highlights.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <dt className="text-sm font-medium text-muted-foreground">
                    {item.label}
                  </dt>
                  <dd className="font-heading text-base font-semibold text-foreground tabular-nums sm:text-lg">
                    {item.value}
                  </dd>
                </div>
              ))}
              <div className="flex flex-col gap-2">
                <dt className="text-sm font-medium text-muted-foreground">
                  Arayın veya yazın
                </dt>
                <dd>
                  <MagneticCta>
                    <ButtonLink
                      href={whatsappUrl}
                      size="default"
                      className="h-11 gap-2 px-4 text-base font-semibold"
                    >
                      <WhatsAppIcon className="size-5 text-onyx" />
                      <span className="tabular-nums">{site.phoneDisplay}</span>
                    </ButtonLink>
                  </MagneticCta>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Band 3: Services (Crisp White) */}
      <section className="bg-background py-16 sm:py-24">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:px-10">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="type-title text-foreground">
              Bütün dijital ihtiyaçlarınız,{" "}
              <span className="type-serif-accent font-normal">tek çatıda.</span>
            </h2>
            <Link
              href={pages.services.path}
              className="inline-flex w-fit items-center gap-2 border-b border-foreground pb-1 text-sm font-medium text-foreground transition-colors hover:border-leaf hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
            >
              <span>Tüm hizmetler</span>
              <ArrowRightIcon className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid gap-8 border-t border-border pt-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-12">
            <p className="font-heading text-2xl leading-[1.16] font-bold tracking-[-0.025em] text-balance text-foreground sm:text-3xl lg:text-[2.125rem]">
              Biz dijitaldeki tüm işlerinizi yöneten,{" "}
              <span className="text-leaf underline decoration-clay decoration-[3px] underline-offset-[6px]">
                işletmenizin kasasına her gün ciro akıtan
              </span>{" "}
              tam kapsamlı dijital pazarlama ajansıyız.
            </p>
            <div className="flex flex-col gap-5 text-base leading-relaxed text-foreground/80 sm:text-lg">
              <p>
                Tek bir parçayla dijitalde büyüme olmaz. Biz işletmelerin{" "}
                <strong className="font-semibold text-foreground">
                  A’dan Z’ye tüm dijital pazarlama operasyonunu
                </strong>{" "}
                üstlenen, sonuca ve net ciroya odaklı tam kapsamlı bir dijital
                pazarlama ajansıyız.
              </p>
              <p>
                Google Arama Ağı ve Meta (Instagram/Facebook) reklamlarından
                yerel harita dominasyonuna, 4K dikey video ve Reels
                prodüksiyonundan WhatsApp satış otomasyonuna kadar her kanalı
                birbiriyle konuşturan kapalı devre bir{" "}
                <strong className="font-semibold text-foreground">
                  <InkUnderline tone="clay">büyüme sistemi</InkUnderline>
                </strong>{" "}
                kuruyoruz.
              </p>
            </div>
          </div>

          <div className="wow-service-grid grid gap-6 lg:grid-cols-3">
            {serviceCategories.map((category, categoryIndex) => {
              const items = getServicesByCategory(category.id);
              return (
                <div
                  key={category.id}
                  className="wow-service-card relative flex flex-col gap-6 rounded-[6px] border-2 border-clay/85 bg-paper p-7 transition-[transform,box-shadow,border-color,opacity] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:-translate-y-1 hover:border-leaf hover:shadow-[5px_5px_0_0_var(--autumn-leaf)] sm:p-8"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-col gap-2.5">
                      <h3 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                        {category.title}
                      </h3>
                      <p className="text-base leading-relaxed text-foreground/80">
                        {category.description}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="inline-flex shrink-0 items-center justify-center rounded-[4px] border border-onyx/15 bg-background px-2 py-1 font-heading text-xs font-bold tracking-wider text-onyx tabular-nums"
                    >
                      0{categoryIndex + 1}
                    </span>
                  </div>
                  <ul className="divide-y divide-border border-t border-border">
                    {items.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/hizmetler/${service.slug}`}
                          className="group relative flex items-center justify-between gap-3 py-3.5 text-base font-medium text-foreground transition-colors hover:text-leaf focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <span className="transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
                            {service.title}
                          </span>
                          <ArrowUpRightIcon
                            className="size-4.5 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-leaf"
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

      {/* Manifesto & Metrics band (Deep Onyx) */}
      <section className="relative overflow-hidden bg-onyx py-16 text-paper sm:py-24">
        <GrowBHoneycombWatermark className="absolute -right-14 -bottom-16 h-64 w-auto opacity-[0.09] sm:h-80" />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 sm:gap-16 sm:px-10">
          <KineticManifesto
            lead="CİRONUZU ARTIRAN SATIŞ SİSTEMLERİ TESADÜFEN OLMAZ."
            accent="BİZ İŞİMİZİ ASLA ŞANSA BIRAKMIYORUZ."
          />

          <div className="flex flex-col gap-10 border-t border-white/12 pt-12 sm:gap-12 sm:pt-14">
            <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-12">
              <h2 className="type-title text-paper">
                Rakamlarla İspatlanmış{" "}
                <span className="type-serif-accent font-normal text-clay">
                  Gerçek Etki.
                </span>
              </h2>
              <p className="text-base leading-relaxed text-[#a8a79f] sm:text-lg">
                Hizmet verdiğimiz işletmelerde laf üretmiyoruz; Google
                ölçümlerinde ve banka hesaplarında görülen somut sonuçlar
                kaydediyoruz.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {metrics.map((metric) => (
                <div
                  key={metric.title}
                  className="flex flex-col gap-4 rounded-[6px] border border-white/12 border-t-2 border-t-clay/85 bg-ink-soft p-6 transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:border-clay hover:shadow-[4px_4px_0_0_var(--sunlit-clay)] sm:p-7"
                >
                  <MetricCounter
                    prefix={metric.counter.prefix}
                    value={metric.counter.value}
                    decimals={metric.counter.decimals}
                    suffix={metric.counter.suffix}
                    fallbackText={metric.value}
                    className="font-heading text-3xl font-bold tracking-tight text-clay sm:text-4xl"
                  />
                  <div className="flex flex-col gap-2">
                    <h3 className="font-heading text-base font-semibold text-paper sm:text-lg">
                      {metric.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#a8a79f]">
                      {metric.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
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
            <Accordion multiple={false} defaultValue={["q-0"]}>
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

          <KineticActionRows
            items={[
              {
                label: "Ön görüşme isteyin",
                marqueeLabel: "ÖN GÖRÜŞME İSTEYİN — HEMEN PLANLAYALIM",
                href: pages.contact.path,
              },
              {
                label: "Paket ve fiyatları inceleyin",
                marqueeLabel: "PAKET VE FİYATLAR — ŞEFFAF MODELLER",
                href: pages.prices.path,
              },
              {
                label: "WhatsApp’tan doğrudan yazın",
                marqueeLabel: `WHATSAPP — ${site.phoneDisplay}`,
                href: whatsappUrl,
                external: true,
              },
            ]}
          />

          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
