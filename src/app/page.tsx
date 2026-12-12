import { ButtonLink } from "@/components/button-link";
import { PageHeader } from "@/components/page-header";
import { Updated } from "@/components/updated";
import { pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";

const page = pages.home;

export const metadata = createMetadata(page, { absolute: true });

export default function HomePage() {
  return (
    <article className="flex flex-col gap-10">
      <PageHeader heading={page.heading} lede={page.description} />
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Ne iş yapıyoruz</h2>
        <p>
          Web sitenizi, Google ve Instagram reklamlarınızı, harita kaydınızı ve
          SEO çalışmanızı tek elden yürütürüz. Amaç, işletmenize gelen arama ve
          talebin artmasıdır. Sıralama garantisi vermeyiz.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Kime çalışırız</h2>
        <p>
          Nevşehir ve Kapadokya merkezliyiz. Türkiye’nin her yerindeki
          işletmelere bakarız. Nakliye, klinik, otel ve yerel hizmet işleri bize
          sık gelir.
        </p>
      </section>
      <section className="flex flex-col gap-4 border-t border-border pt-8">
        <h2 className="type-title">Nasıl yazarız</h2>
        <p>
          Bu sitede yazılan her şeyin bir sorumlusu vardır. Ölçmediğimiz bir
          rakamı kendi sonucumuz gibi yazmayız.
        </p>
        <ButtonLink href={pages.editorial.path}>Yayın ilkelerini okuyun</ButtonLink>
      </section>
      <Updated date={page.updated} />
    </article>
  );
}
