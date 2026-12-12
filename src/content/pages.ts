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
    title: "GrowB",
    heading: "GrowB",
    description:
      "İşinizi büyütecek gerçek çözüm sunan ajansınız. Web sitenizi, reklamınızı ve harita kaydınızı tek elden yürütürüz.",
    updated: "2026-12-13",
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
} as const satisfies Record<string, SitePage>;

export const pageList = [
  pages.home,
  pages.about,
  pages.editorial,
  pages.contact,
] as const;

export const navPages = [pages.about, pages.editorial, pages.contact] as const;

export const homeCrumb = { name: "Ana sayfa", path: pages.home.path } as const;
