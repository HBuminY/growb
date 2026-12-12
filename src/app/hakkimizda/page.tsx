import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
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
    <article className="flex flex-col gap-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumb items={crumbs} />
      <PageHeader heading={page.heading} lede={page.description} />
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Yayıncı</h2>
        <p>
          Üstteki GrowB adı ajansın adıdır. Arkasında başka bir marka yoktur. Ne
          yazacağımızın kuralı{" "}
          <TextLink href={pages.editorial.path}>yayın ilkelerinde</TextLink>{" "}
          durur.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">İsim</h2>
        <p>
          Bir sayfada isim varsa, o işten sorumlu gerçek bir kişidir. İsmin
          arkasında uydurma bir özgeçmiş olmaz. İsim yoksa sorumluluk GrowB’dedir.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Ulaşın</h2>
        <p>
          Telefon, e-posta ve çalışma saati{" "}
          <TextLink href={pages.contact.path}>iletişim sayfasında</TextLink>{" "}
          yazar.
        </p>
      </section>
      <Updated date={page.updated} />
    </article>
  );
}
