import mysql from "mysql2/promise";
import nextEnv from "@next/env";

const { loadEnvConfig } = nextEnv;
loadEnvConfig(process.cwd());

const posts = [
  {
    slug: "google-harita-kaydi",
    header: "Google Harita kaydınız neden görünmez",
    title: "Harita kaydı nasıl düzelir",
    writer: "Mehmet Elma",
    createdAt: "2026-12-01 09:00:00",
    content: [
      "Haritada işletmeniz çıkmıyorsa önce kaydın sahibini ve adresini kontrol edin. Aynı iş için iki kayıt varsa Google birini öne almaz, ikisini de zayıflatır.",
      "Telefon, çalışma saati ve kategori, kapıdaki tabela ile aynı olmalıdır. Fotoğraf, içeri giren kişinin göreceği yeri göstermelidir.",
      "Düzeltmeyi siz yapın. Başka bir hesabın gönderdiği değişiklik, kaydı beklemeye alabilir.",
    ].join("\n\n"),
    sources: [
      {
        name: "Google İşletme Profili yardımı",
        link: "https://support.google.com/business/",
      },
    ],
  },
  {
    slug: "web-sitesi-ne-zaman-yeter",
    header: "Web sitesi ne zaman yeter",
    title: "Web sitesi ne zaman yeter",
    writer: "Mehmet Elma",
    createdAt: "2026-12-05 09:00:00",
    content: [
      "Site, arayan kişinin ne iş yaptığınızı, nerede olduğunuzu ve nasıl ulaşacağını bir bakışta görmelidir.",
      "Her hizmet için ayrı bir şehir sayfası açmak siteyi büyütmez. Aynı metni ilçe ilçe kopyalamak da güven vermez.",
      "Yeterli site, telefona ve WhatsApp’a giden yolu açık tutar. Geri kalanını reklam ve harita kaydı taşır.",
    ].join("\n\n"),
    sources: [
      {
        name: "Google Arama başlangıç kılavuzu",
        link: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
    ],
  },
  {
    slug: "reklam-butcesi",
    header: "Reklam parasını nereye ayırırsınız",
    title: "Aylık reklam bütçesi",
    writer: "Mehmet Elma",
    createdAt: "2026-12-08 09:00:00",
    content: [
      "Bütçeyi ikiye bölün: sizi arayan kişiye Google’da çıkan reklam, ve Instagram’da işi gösteren reklam.",
      "İkisini aynı günde açmak şart değildir. Önce arayan kişiye cevap veren tarafı çalıştırın, sonra gösterimi ekleyin.",
      "Her hafta hangi reklamın arama getirdiğine bakın. Getirmeyeni kapatın, getireni aynı bırakın.",
    ].join("\n\n"),
    sources: [
      {
        name: "Google Ads yardımı",
        link: "https://support.google.com/google-ads/",
      },
    ],
  },
  {
    slug: "yerel-aramada-ilk-bakis",
    header: "Yerel aramada ilk bakılacak yer",
    title: "Kapadokya işletmesi için yerel arama",
    writer: "Mehmet Elma",
    createdAt: "2026-12-12 09:00:00",
    content: [
      "Bir kişi otel, klinik veya nakliye aradığında önce haritaya ve siteye bakar. İkisi birbirini tutmuyorsa aramayı başkasına verir.",
      "Adres, telefon ve işin adı her yerde aynı yazılmalıdır. Küçük bir fark, kaydın başka bir işletmeyle karışmasına yeter.",
    ].join("\n\n"),
    sources: [
      {
        name: "Google İşletme Profili yardımı",
        link: "https://support.google.com/business/",
      },
      {
        name: "Google Arama başlangıç kılavuzu",
        link: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
    ],
  },
];

const connection = await mysql.createConnection({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  charset: "utf8mb4",
});

try {
  for (const post of posts) {
    const [existing] = await connection.query(
      "SELECT id FROM blog_posts WHERE slug = ? LIMIT 1",
      [post.slug],
    );
    if (existing.length > 0) {
      console.log(`Already stored: ${post.slug}`);
      continue;
    }

    const [inserted] = await connection.query(
      "INSERT INTO blog_posts (slug, header, title, writer, content, created_at) VALUES (?, ?, ?, ?, ?, ?)",
      [
        post.slug,
        post.header,
        post.title,
        post.writer,
        post.content,
        post.createdAt,
      ],
    );

    if (post.sources.length > 0) {
      await connection.query(
        "INSERT INTO blog_post_sources (blog_post_id, name, link, sort_order) VALUES ?",
        [
          post.sources.map((source, index) => [
            inserted.insertId,
            source.name,
            source.link,
            index,
          ]),
        ],
      );
    }

    console.log(`Stored: /blog/${post.slug}`);
  }
} finally {
  await connection.end();
}
