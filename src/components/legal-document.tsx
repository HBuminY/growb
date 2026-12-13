import { Breadcrumb } from "@/components/breadcrumb";
import { JsonLd } from "@/components/json-ld";
import { PageHeader } from "@/components/page-header";
import { Updated } from "@/components/updated";
import type { LegalPage } from "@/content/legal";
import { homeCrumb } from "@/content/pages";
import { breadcrumbJsonLd, type Crumb } from "@/lib/structured-data";

export function LegalDocument({ page }: { page: LegalPage }) {
  const crumbs = [
    homeCrumb,
    { name: page.title, path: page.path },
  ] as const satisfies readonly Crumb[];

  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-12 sm:px-10 sm:py-16">
      <article className="flex flex-col gap-10">
      <JsonLd data={breadcrumbJsonLd(crumbs)} />
      <Breadcrumb items={crumbs} />
      <PageHeader heading={page.title} lede={page.description} />
      {page.sections.map((section) => (
        <section
          key={section.heading}
          className="flex flex-col gap-3 border-t border-border pt-8"
        >
          <h2 className="type-title">{section.heading}</h2>
          {section.paragraphs?.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.items ? (
            <ul className="flex list-disc flex-col gap-2 pl-5">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <Updated date={page.updated} />
      </article>
    </div>
  );
}
