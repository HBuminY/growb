export type ServiceCategory = "web" | "reklam" | "buyume";

export type Service = {
  slug: string;
  title: string;
  category: ServiceCategory;
  description: string;
  delivers: readonly string[];
  steps: readonly string[];
};

export const serviceCategories = [
  {
    id: "web",
    title: "Web ve Yerel Görünürlük",
    description:
      "Müşterinin sizi Google’da bulması ve sitenizden tek dokunuşla aramaya veya WhatsApp’a geçmesi için temel altyapı.",
  },
  {
    id: "reklam",
    title: "Reklam ve İçerik Üretimi",
    description:
      "Doğrudan talep getiren Google ve Meta reklamları, marka kimliği, satış metni ve dikey video üretimi.",
  },
  {
    id: "buyume",
    title: "Takip ve Büyüme Yönetimi",
    description:
      "Gelen taleplerin kaybolmaması, rakiplerin izlenmesi ve her ayın verisiyle bir sonraki adımın planlanması.",
  },
] as const satisfies readonly {
  id: ServiceCategory;
  title: string;
  description: string;
}[];

export const services = [
  {
    slug: "web-tasarim-yazilim",
    title: "Web tasarım ve yazılım",
    category: "web",
    description:
      "Mobilde rahat kullanılan, arama ve WhatsApp’a bağlanan satış siteleri. Hazır tema satmıyoruz. Siteyi Next.js ile kuruyoruz.",
    delivers: [
      "Next.js ve React ile kurulan site",
      "Mobil yerleşim, tek dokunuşla arama ve WhatsApp bağlantısı",
      "Hız ve sayfa deneyimi için yapılan teknik düzenleme",
      "SSL ve içerik dağıtım ağı",
      "Sözleşmede yazılan süre boyunca teknik destek",
    ],
    steps: [
      "Kitlenizi ve rakiplerin açık bıraktığı yeri çıkarıyoruz.",
      "Arayüzü, gelen kişinin aramasına veya mesajına göre kuruyoruz.",
      "Yayına alıyor, ölçümü bağlıyor ve teslim ediyoruz.",
    ],
  },
  {
    slug: "google-harita-yerel-seo",
    title: "Google Harita ve yerel SEO",
    category: "web",
    description:
      "Google İşletme Profilinizi kurar, bölgenizdeki aramalarda sizi doğru kategori ve bilgilerle gösteririz. Haritada birinci sıra vaat etmeyiz.",
    delivers: [
      "Google İşletme Profilinin kurulumu ve eksik alanların doldurulması",
      "Kategori, hizmet, açıklama ve fotoğraf düzeni",
      "İsim, adres ve telefonun diğer kayıtlarda aynı yazılması",
      "Yorumlara nasıl cevap verileceğinin netleştirilmesi",
      "Arama, yol tarifi ve arama sayılarının düzenli raporu",
    ],
    steps: [
      "Bölgenizdeki aramaları ve rakiplerin profilini tararız.",
      "Profili tamamlarız ve yerel kayıtlardaki tutarsızlıkları gideririz.",
      "Ne değiştiğini raporda gösteririz. Sıra garantisi yoktur.",
    ],
  },
  {
    slug: "sosyal-medya-yonetimi",
    title: "Sosyal medya yönetimi",
    category: "reklam",
    description:
      "Profilinizi düzensiz paylaşımlardan çıkarıp, markanıza uyan ve talebe bağlanan bir içerik akışına çeviririz.",
    delivers: [
      "Aylık içerik planı ve takvim",
      "Renklerinize uyan gönderi ve hikâye tasarımları",
      "Gönderi metinleri ve etiket seçimi",
      "Gelen mesaj ve yorumların satışa nasıl bağlanacağı",
      "Aylık erişim ve etkileşim raporu",
    ],
    steps: [
      "Marka dilinizi ve sektöre uyan görsel çizgiyi belirleriz.",
      "Düzenli içerikle profili canlı tutar, gelen kişiyi iletişime yönlendiririz.",
      "Rapora bakıp bir sonraki ayın planını buna göre değiştiririz.",
    ],
  },
  {
    slug: "grafik-tasarim-kurumsal-kimlik",
    title: "Grafik tasarım ve kurumsal kimlik",
    category: "reklam",
    description:
      "Logonuzu, renk ve yazı kurallarınızı ve günlükte kullandığınız basılı işleri tek bir kimlikte toplarız.",
    delivers: [
      "Logo çalışması, kavram ve revizyon turu paket kapsamına göre",
      "Renk, yazı tipi ve kullanım notu",
      "Kartvizit ve antetli, pakete göre",
      "Sosyal medya şablonları, geniş pakette",
      "Teslim dosyaları: kullanacağınız formatlar",
    ],
    steps: [
      "İşin nasıl göründüğünü ve nerede kullanılacağını konuşuruz.",
      "Kavramları sunar, seçilen yönde revize ederiz.",
      "Onaylanan kimliği dosya olarak teslim ederiz.",
    ],
  },
  {
    slug: "meta-reklam-yonetimi",
    title: "Meta reklam yönetimi",
    category: "reklam",
    description:
      "Instagram ve Facebook reklamını, gönderiyi öne çıkarmak yerine WhatsApp ve aramaya göre kurarız. Getiri oranını baştan vaat etmeyiz.",
    delivers: [
      "Meta Business Manager ve dönüşüm ölçümünün kurulumu",
      "Görsel ve video reklamlar",
      "Kitlenin davranışa göre ayrılması",
      "Siteyi gezip ayrılan kişilere yeniden gösterim",
      "Harcama ve gelen talebin haftalık raporu",
    ],
    steps: [
      "Kimin göreceğini, yaş, ilgi ve davranış olarak çıkarırız.",
      "Reklam görseli ve metniyle kampanyayı açarız.",
      "Karşılaştırmalı denemeyle maliyeti ve gelen talebi izleriz.",
    ],
  },
  {
    slug: "google-ads-reklamlari",
    title: "Google Ads",
    category: "reklam",
    description:
      "Arama yapan kişiye, o aramanın karşılığında çıkacak Google arama ve harita reklamları. İlgisiz tıklamayı negatif kelimelerle eleriz.",
    delivers: [
      "Arama ağı ve harita reklamlarının kurulumu",
      "İlgisiz aramalar için negatif anahtar kelime listesi",
      "Reklam metni ve kalite için yapılan düzenleme",
      "Ara düğmesi ve dönüşüm izleme",
      "Harcama ve arama performansının haftalık raporu",
    ],
    steps: [
      "Satın alma niyeti yüksek kelimeleri seçeriz.",
      "Reklamı, o kelimeleri arayan kişiye göre yazarız.",
      "İlgisiz aramayı eleyip bütçenin nereye gittiğini raporlarız.",
    ],
  },
  {
    slug: "video-reels-ai-produksiyon",
    title: "Video, Reels ve yapay zekâ prodüksiyon",
    category: "reklam",
    description:
      "Dikey Reels, kısa tanıtım ve gerektiğinde yapay zekâ ile hızlanan kurgu. Video, anlattığı işin yanında durur.",
    delivers: [
      "Reels adedi, pakette yazıldığı kadar",
      "Kurumsal tanıtım, geniş pakette",
      "Çekim veya eldeki görüntüden kurgu",
      "Kapak, alt yazı ve yayın ölçüsü",
      "Reklamda kullanılacak kısa sürümler",
    ],
    steps: [
      "Videonun kime ve hangi kanalda gideceğini netleştiririz.",
      "Çeker veya mevcut görüntüyü kurarız.",
      "Yayın ölçüsünde teslim eder, reklamda kullanılacaksa hesaba bağlarız.",
    ],
  },
  {
    slug: "icerik-yazarligi-satis-metni",
    title: "İçerik yazarlığı ve satış metni",
    category: "reklam",
    description:
      "Sayfa metni ve reklam cümlesi. Okuyan işletme sahibi ne aldığını anlar. Ölçmediğimiz bir rakamı metne koymaz.",
    delivers: [
      "Sayfa metinleri, paket kapsamındaki sayfalar için",
      "Reklam metni varyantları, pakette varsa",
      "Ürün açıklamaları, e-ticaret paketinde yazılan adet kadar",
      "Başlık ve açılış cümlesinin sayfayla aynı olması",
      "Kaynak gerektiren iddianın metinde belirtilmesi",
    ],
    steps: [
      "Hizmeti, fiyatı ve kimin aradığını konuşuruz.",
      "Metni yazar, sizin dilinize göre düzeltiriz.",
      "Yayındaki sayfaya ve reklam hesabına işleriz.",
    ],
  },
  {
    slug: "seo-organik-gorunurluk",
    title: "SEO ve organik görünürlük",
    category: "web",
    description:
      "Reklam durunca da bulunabilmeniz için sitenin teknik hali, kelime haritası ve içerik. Birinci sayfa garantisi vermeyiz.",
    delivers: [
      "Teknik SEO ve hız düzenlemesi",
      "Aranan kelimelerin haritası ve buna göre içerik planı",
      "Bağlantı ve site otoritesi için yapılan çalışma",
      "Mobil uyum ve yapılandırılmış veri",
      "Aylık sıralama ve organik trafik raporu",
    ],
    steps: [
      "Sitedeki teknik hataları listeler ve gideririz.",
      "Sektörde aranan işler için sayfa ve bölüm planlarız. Aynı konuyu şehir şehir kopyalamayız.",
      "Raporu açar, neyin hareket ettiğini ve neyin etmediğini yazarız.",
    ],
  },
  {
    slug: "e-ticaret-satis-sistemleri",
    title: "E-ticaret satış sistemleri",
    category: "web",
    description:
      "Ürünü olan işletmeler için mağaza: ödeme, kargo ve kupon. Kapsam, paketteki ürün adedi ve özelliklerle sınırlıdır.",
    delivers: [
      "Ürün kataloğu, Altın Kovan paketinde 250 ürüne kadar",
      "Sanal POS bağlantısı",
      "Kargo ve kupon kurgusu",
      "Ürün sayfası ve açıklama, pakette yazılan adet kadar",
      "Sipariş ve dönüşüm ölçümü",
    ],
    steps: [
      "Ne sattığınızı, ödemeyi ve kargoyu netleştiririz.",
      "Mağazayı ve ürün sayfalarını kurarız.",
      "Deneme siparişiyle teslim ederiz.",
    ],
  },
  {
    slug: "crm-whatsapp-takip",
    title: "CRM ve WhatsApp takibi",
    category: "buyume",
    description:
      "Siteden veya reklamdan gelen kişiyi WhatsApp’ta karşılar, kaydeder ve ekibin hattına düşürürüz. Kaçan talebi azaltmak için kurarız.",
    delivers: [
      "WhatsApp düğmesi, her pakette",
      "Karşılama, menü ve mesai dışı mesaj, büyüyen paketlerde",
      "Müşteri kaydı, etiket ve randevu takibi, tam pakette",
      "Form veya arama düğmesi tetiklenince ekibe giden bildirim",
      "Gelen talep sayısının aylık dökümü",
    ],
    steps: [
      "Mesai saatini, karşılama cümlesini ve kimin bakacağını belirleriz.",
      "WhatsApp hattını ve kaydı kurarız.",
      "Bir deneme mesajı ve deneme formuyla teslim ederiz.",
    ],
  },
  {
    slug: "rakip-pazar-analizi",
    title: "Rakip ve pazar analizi",
    category: "buyume",
    description:
      "Sektörünüzde kim ne sunuyor, reklamı nerede, haritada nasıl duruyor. Buna göre nereden başlayacağınızı yazarız.",
    delivers: [
      "Üç rakip, Büyüme Kovanı kapsamında",
      "Altı rakip ve fırsat notu, Altın Kovan kapsamında",
      "Hizmet, fiyat dili ve görünür kanal karşılaştırması",
      "Sizin için açık kalan işin kısa listesi",
    ],
    steps: [
      "Rakip listesini birlikte daraltırız.",
      "Açık kaynaklardan tekliflerini ve görünürlüklerini okuruz.",
      "Nereden başlanacağını tek sayfada toplarız.",
    ],
  },
  {
    slug: "aylik-buyume-danismanligi",
    title: "Aylık büyüme danışmanlığı",
    category: "buyume",
    description:
      "Ay sonunda ne harcandı, kaç talep geldi, ne değişti. Patronla oturup bir sonraki ayın işini seçeriz.",
    delivers: [
      "Harcama ve gelen talebin aylık tablosu",
      "Görüntülü strateji görüşmesi",
      "Arama, WhatsApp ve form kayıtlarının kontrolü",
      "Bir sonraki ayın hedeflerinin yazılması",
      "Acil durumda kurucu hattı",
    ],
    steps: [
      "Reklam, site ve mesaj verisini tek tabloda toplarız.",
      "Ay sonunda harcamayı, talebi ve yapılan işi raporlarız.",
      "Bir sonraki ayın işini bu tabloya göre seçeriz.",
    ],
  },
] as const satisfies readonly Service[];

export function getService(slug: string) {
  return services.find((service) => service.slug === slug);
}

export function getServicesByCategory(category: ServiceCategory) {
  return services.filter((service) => service.category === category);
}
