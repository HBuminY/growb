import { legalPages } from "@/content/legal";
import { services } from "@/content/services";

export type SitePage = {
  path: string;
  /** Title element. The root template adds " | GrowB" except on the home page. */
  title: string;
  heading: string;
  /** Meta description. Also the visible lede, so the snippet input is on the page. */
  description: string;
  /** YYYY-MM-DD. The date of the last substantial change. Also the sitemap lastmod. */
  updated: string;
  nav?: string;
};

export const pages = {
  home: {
    path: "/",
    title: "GrowB | Dijital Büyüme Ajansı",
    heading: "Yılların tecrübesiyle dijital dünyada İşinizi Büyütüyoruz",
    description:
      "Web sitenizin, Google ve Instagram reklamlarınızın ve harita kaydınızın en üst sıralarda rekabet etmesini istiyorsanız hemen görüşelim. Şeffaf ve ölçülebilir süreçlerle her zaman yanınızdayız.",
    updated: "2026-12-14",
  },
  about: {
    path: "/hakkimizda",
    title: "Hakkımızda",
    heading: "Hakkımızda",
    description:
      "GrowB, Nevşehir ve Kapadokya merkezli bir dijital büyüme ajansıdır. Bu siteyi biz yayınlarız.",
    updated: "2026-12-13",
    nav: "Hakkımızda",
  },
  editorial: {
    path: "/yayin-ilkeleri",
    title: "Yayın ilkeleri",
    heading: "Yayın ilkeleri",
    description:
      "Bu sitede neyin yayınlanacağını, kaynağın nasıl gösterileceğini ve bir yanlışın nasıl düzeltileceğini buradan okursunuz.",
    updated: "2026-12-13",
    nav: "Yayın ilkeleri",
  },
  contact: {
    path: "/iletisim",
    title: "İletişim",
    heading: "İletişim",
    description: "GrowB’ye telefon, e-posta ve Instagram üzerinden ulaşırsınız.",
    updated: "2026-12-13",
    nav: "İletişim",
  },
  services: {
    path: "/hizmetler",
    title: "Hizmetler",
    heading: "Hizmetler",
    description:
      "Web sitesi, reklam, harita, SEO, içerik, video ve WhatsApp. On üç iş, tek ekip.",
    updated: "2026-12-13",
    nav: "Hizmetler",
  },
  prices: {
    path: "/fiyatlar",
    title: "Fiyatlar",
    heading: "Fiyatlar",
    description:
      "Kuruluş paketleri, aylık yönetim ve tek sayfalık başlangıç. Bedel, KDV ve şartı sayfada yazar.",
    updated: "2026-12-13",
    nav: "Fiyatlar",
  },
} as const satisfies Record<string, SitePage>;

const publishedOn = "2026-12-13";

export const pageList = [
  pages.home,
  pages.services,
  pages.prices,
  pages.about,
  pages.editorial,
  pages.contact,
  ...services.map((service) => ({
    path: `/hizmetler/${service.slug}`,
    title: service.title,
    heading: service.title,
    description: service.description,
    updated: publishedOn,
  })),
  ...legalPages.map((page) => ({
    path: page.path,
    title: page.title,
    heading: page.title,
    description: page.description,
    updated: page.updated,
    nav: page.nav,
  })),
];

export const headerNav = [
  pages.services,
  pages.prices,
  pages.about,
  pages.contact,
] as const;

export const navPages = headerNav;

export const footerNav = [
  ...headerNav,
  pages.editorial,
  ...legalPages,
] as const;

export const homeCrumb = { name: "Ana sayfa", path: pages.home.path } as const;
