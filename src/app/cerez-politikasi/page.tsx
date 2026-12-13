import { LegalDocument } from "@/components/legal-document";
import { legalPages } from "@/content/legal";
import { createMetadata } from "@/lib/metadata";

const page = legalPages[2];

export const metadata = createMetadata(page);

export default function CookiesPage() {
  return <LegalDocument page={page} />;
}
