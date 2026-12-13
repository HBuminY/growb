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
    <article className="flex flex-col">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />

      <section className="bg-background py-12 sm:py-16">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:px-10">
          <Breadcrumb items={crumbs} />
          <PageHeader
            eyebrow="Şeffaflık kuralı"
            heading={page.heading}
            lede={page.description}
          />
        </div>
      </section>

      <section className="border-t border-border bg-paper py-14 sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 sm:px-10">
          <div className="grid gap-5 md:grid-cols-2">
            {[
              {
                title: "Kimin için",
                body: "Sayfalar, işini büyütmek için siteyi açan işletme sahibi içindir. Sadece arama gelsin diye yazılmış bir sayfanın burada yeri yoktur.",
              },
              {
                title: "Ne yayınlarız",
                body: "Kendi işimizi, kendi ölçümümüzü ve müşterinin anlayacağı açıklamayı yazarız. Başka sitelerin özetini, üstüne bir şey koymadan yayınlamayız. Bir konu bir sayfada durur. İlgili sorular o sayfanın bölümüdür, ayrı adres değildir.",
              },
              {
                title: "Kaynak",
                body: "Bir sayı, belge ya da alıntı kullanıyorsak kaynağını sayfada yazarız. Ölçmediğimiz bir sayıyı kendimiz bulmuş gibi göstermeyiz.",
              },
              {
                title: "Tarih ve düzeltme",
                body: "Tarih, içeriğin son kez gerçekten değiştiği gündür. Taze görünsün diye oynatmayız. Bir yanlışı düzeltirsek sayfada neyin değiştiğini yazarız.",
              },
              {
                title: "Taslak",
                body: "Yayınlanan metnin sorumlusu bir insandır. Araçlar taslağa yardım edebilir. Onlar bu sorumluluğun yerine geçmez ve bilmediğimiz konularda sayfa çoğaltmak için kullanılmaz.",
              },
            ].map((item, idx) => (
              <div
                key={item.title}
                className="flex flex-col gap-2.5 rounded-[6px] border border-border bg-background p-6"
              >
                <span className="font-serif text-sm italic text-muted-foreground tabular-nums">
                  0{idx + 1}
                </span>
                <h2 className="font-heading text-lg font-semibold text-foreground">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.body}
                </p>
              </div>
            ))}

            <div className="flex flex-col gap-2.5 rounded-[6px] border border-border bg-background p-6">
              <span className="font-serif text-sm italic text-muted-foreground tabular-nums">
                06
              </span>
              <h2 className="font-heading text-lg font-semibold text-foreground">
                İsimler
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Yazar, özgeçmiş ve unvan uydurmayız. Sayfada bir isim varsa o
                kişi işten sorumludur ve isim, o kişiye dair sayfaya gider. İsim
                yoksa sorumluluk{" "}
                <TextLink href={pages.about.path}>Hakkımızda</TextLink>{" "}
                sayfasındaki GrowB’dedir.
              </p>
            </div>
          </div>

          <Updated date={page.updated} />
        </div>
      </section>
    </article>
  );
}
