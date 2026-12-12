import { ButtonLink } from "@/components/button-link";
import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { TextLink } from "@/components/text-link";
import { Updated } from "@/components/updated";
import { site } from "@/config/site";
import { homeCrumb, pages } from "@/content/pages";
import { createMetadata } from "@/lib/metadata";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

const page = pages.contact;

const crumbs = [
  homeCrumb,
  { name: page.heading, path: page.path },
] as const satisfies readonly Crumb[];

export const metadata = createMetadata(page);

export default function ContactPage() {
  return (
    <article className="flex flex-col gap-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumb items={crumbs} />
      <PageHeader heading={page.heading} lede={page.description} />
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Telefon</h2>
        <p>
          <a
            href={`tel:${site.phoneTel}`}
            className="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            {site.phoneDisplay}
          </a>
        </p>
        <p>{site.hours}</p>
      </section>
      <section className="flex flex-col gap-4 border-t border-border pt-8">
        <h2 className="type-title">E-posta</h2>
        <p>Yazışma için bu adresi kullanın.</p>
        <ButtonLink href={`mailto:${site.email}`}>{site.email}</ButtonLink>
      </section>
      <section className="flex flex-col gap-3 border-t border-border pt-8">
        <h2 className="type-title">Instagram</h2>
        <p>
          <TextLink href={site.instagram}>{site.instagramHandle}</TextLink>
        </p>
      </section>
      <Updated date={page.updated} />
    </article>
  );
}
