import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { homeCrumb, pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const page = pages.editorial;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

export const metadata = createMetadata(page);

export default function EditorialPolicyPage() {
  return (
    <article className="flex flex-col gap-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumb items={crumbs} />
      <PageHeader heading={page.heading} lede={page.description} />
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Kimin için</h2>
        <p>
          Sayfalar, işini büyütmek için siteyi açan işletme sahibi içindir.
          Sadece arama gelsin diye yazılmış bir sayfanın burada yeri yoktur.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Ne yayınlarız</h2>
        <p>
          Kendi işimizi, kendi ölçümümüzü ve müşterinin anlayacağı açıklamayı
          yazarız. Başka sitelerin özetini, üstüne bir şey koymadan
          yayınlamayız. Bir konu bir sayfada durur. İlgili sorular o sayfanın
          bölümüdür, ayrı adres değildir.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Kaynak</h2>
        <p>
          Bir sayı, belge ya da alıntı kullanıyorsak kaynağını sayfada yazarız.
          Ölçmediğimiz bir sayıyı kendimiz bulmuş gibi göstermeyiz.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">İsimler</h2>
        <p>
          Yazar, özgeçmiş ve unvan uydurmayız. Sayfada bir isim varsa o kişi
          işten sorumludur ve isim, o kişiye dair sayfaya gider. İsim yoksa
          sorumluluk{" "}
          <TextLink href={pages.about.path}>Hakkımızda</TextLink> sayfasındaki
          GrowB’dedir.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Tarih ve düzeltme</h2>
        <p>
          Tarih, içeriğin son kez gerçekten değiştiği gündür. Taze görünsün diye
          oynatmayız. Bir yanlışı düzeltirsek sayfada neyin değiştiğini yazarız.
        </p>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Taslak</h2>
        <p>
          Yayınlanan metnin sorumlusu bir insandır. Araçlar taslağa yardım
          edebilir. Onlar bu sorumluluğun yerine geçmez ve bilmediğimiz
          konularda sayfa çoğaltmak için kullanılmaz.
        </p>
      </section>
      <Updated date={page.updated} />
    </article>
  );
}
