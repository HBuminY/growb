export type LegalSection = {
  heading: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
};

export type LegalPage = {
  path: string;
  title: string;
  description: string;
  updated: string;
  nav: string;
  sections: readonly LegalSection[];
};

export const legalPages = [
  {
    path: "/kvkk-aydinlatma-metni",
    title: "KVKK aydınlatma metni",
    description:
      "GrowB’nin teklif ve analiz formlarında hangi kişisel veriyi, hangi amaçla işlediği.",
    updated: "2026-09-01",
    nav: "KVKK",
    sections: [
      {
        heading: "Veri sorumlusunun kimliği",
        paragraphs: [
          "6698 sayılı Kişisel Verilerin Korunması Kanunu uyarınca kişisel verileriniz, veri sorumlusu GrowB Dijital (Kapadokya / Nevşehir) tarafından hukuka ve dürüstlük kurallarına uygun olarak işlenir.",
        ],
      },
      {
        heading: "İşlenen veri kategorileri",
        paragraphs: [
          "Teklif, analiz ve büyüme formları üzerinden şu veriler işlenir.",
        ],
        items: [
          "Kimlik: ad, soyad, yetkili kişinin unvanı.",
          "İletişim: telefon veya WhatsApp numarası, e-posta.",
          "Müşteri işlemi: sektör, web sitesi adresi, ihtiyaç notu.",
          "İşlem güvenliği: IP adresi, onay zamanı, formun geldiği alan.",
        ],
      },
      {
        heading: "İşleme amaçları",
        items: [
          "İstediğiniz görüşmenin planlanması.",
          "Dijital pazarlama, web ve reklam teklifinin hazırlanması.",
          "Telefon ve WhatsApp ile iletişim.",
          "Sistem güvenliği, bot ve sahte form girişimlerinin engellenmesi.",
        ],
      },
      {
        heading: "Hukuki sebep ve aktarım",
        paragraphs: [
          "Veriler, sözleşmenin kurulması veya ifası, veri sorumlusunun meşru menfaati ve formda verdiğiniz açık rıza sebeplerine dayanarak otomatik yollarla toplanır.",
          "Altyapı, ölçüm ve e-posta için kullanılan sağlayıcılar gizlilik politikasında sayılır. Sorularınız için info@growbdijital.com adresine yazabilirsiniz.",
        ],
      },
    ],
  },
  {
    path: "/gizlilik-politikasi",
    title: "Gizlilik politikası",
    description:
      "GrowB sitesinde verinin nasıl korunduğu, neyin toplandığı ve hangi sağlayıcılara gittiği.",
    updated: "2026-09-01",
    nav: "Gizlilik",
    sections: [
      {
        heading: "Güvenlik",
        paragraphs: [
          "Sitede iletilen veriler TLS ile korunur. Sunucu yanıtlarında Strict-Transport-Security, X-Content-Type-Options ve çerçeve kısıtı başlıkları kullanılır.",
        ],
      },
      {
        heading: "Toplanan bilgi",
        paragraphs: [
          "Ziyarette oturum çerezi, IP adresi ve tarayıcı bilgisi güvenlik ve bot engelleme için geçici işlenir. İletişim veya analiz formunu doldurmazsanız sizi doğrudan tanıyan bir kayıt tutulmaz.",
        ],
      },
      {
        heading: "Sağlayıcılar",
        paragraphs: [
          "Site, erişim için Vercel, sunucusuz veri katmanı için Upstash Redis ve e-posta için Resend kullanır. Politika hakkındaki sorular info@growbdijital.com adresine yazılır.",
        ],
      },
    ],
  },
  {
    path: "/cerez-politikasi",
    title: "Çerez politikası",
    description:
      "GrowB sitesindeki zorunlu, ölçüm ve reklam çerezleri, süreleri ve amaçları.",
    updated: "2026-09-01",
    nav: "Çerezler",
    sections: [
      {
        heading: "Çerez nedir",
        paragraphs: [
          "Çerez, siteyi ziyaret ettiğinizde tarayıcınıza kaydedilen küçük bir metin dosyasıdır. Sitenin çalışması, tercihin hatırlanması ve kullanımın anonim ölçülmesi için kullanılır.",
        ],
      },
      {
        heading: "Sitedeki çerezler",
        items: [
          "Google Analytics 4, Google Ireland Ltd. Maskelenmiş IP, cihaz ve tarayıcı türü, ziyaret edilen adresler. Amaç site performansını ölçmek. Çerez adları _ga ve _ga_*. Süre: çerez 2 yıl, etkinlik 14 ay.",
          "Meta Pixel, Meta Platforms Ireland. Ziyaret edilen adres, yönlendiren, form dönüşümü ve anonim tarayıcı tanımlayıcısı. Amaç reklam dönüşümünü doğrulamak. Çerez adları _fbp ve _fbc. Süre 90 gün.",
          "Zorunlu tercih çerezi, GrowB Dijital. Çerez rızanızın durumu. Adı growb_cookie_consent. Süre 1 yıl.",
        ],
      },
    ],
  },
  {
    path: "/mesafeli-hizmet-sozlesmesi",
    title: "Mesafeli hizmet sözleşmesi",
    description:
      "GrowB’nin dijital pazarlama, web ve danışmanlık işleri için çerçeve sözleşme.",
    updated: "2026-09-01",
    nav: "Mesafeli sözleşme",
    sections: [
      {
        heading: "Taraflar",
        paragraphs: [
          "Hizmet sağlayıcı: GrowB Dijital, Nevşehir Vergi Dairesi 381 049 2910. Adres: Kapadokya / Nevşehir. E-posta: info@growbdijital.com. Telefon: 0541 484 24 26.",
          "Alıcı: siteden teklif isteyen veya hizmet siparişi veren gerçek ya da tüzel kişi.",
        ],
      },
      {
        heading: "Konu",
        paragraphs: [
          "Alıcının elektronik ortamda sipariş verdiği dijital pazarlama, yazılım, web tasarım, SEO, reklam veya otomasyon hizmetinin satışı ve ifası. Tarafların hakları 6502 sayılı Kanun ve Mesafeli Sözleşmeler Yönetmeliği çerçevesindedir.",
        ],
      },
      {
        heading: "Bedel ve ifa",
        paragraphs: [
          "Bedel, üzerinde anlaşılan teklifte veya seçilen pakette yazan tutardır. İş planı başlangıçta kurulur. Aşamalı teslimde yazılı onay işler.",
        ],
      },
      {
        heading: "Cayma",
        paragraphs: [
          "Yönetmeliğin 15. maddesindeki istisnalar geçerlidir. Elektronik ortamda anında ifa edilen hizmetlerde ve kişinin ihtiyacına göre hazırlanan işlerde cayma hakkı kullanılamaz. Özel tasarım, kodlama ve yayına alınmış reklam yönetiminde ifa başladıktan sonra cayma hakkı yoktur.",
        ],
      },
      {
        heading: "Uyuşmazlık",
        paragraphs: [
          "Ticaret Bakanlığının ilan ettiği değere kadar Tüketici Hakem Heyetleri, bu değerin üstünde Nevşehir mahkemeleri ve icra daireleri yetkilidir.",
        ],
      },
    ],
  },
] as const satisfies readonly LegalPage[];

export function getLegalPage(path: string) {
  return legalPages.find((page) => page.path === path);
}
