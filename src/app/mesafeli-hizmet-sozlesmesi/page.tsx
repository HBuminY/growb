import { LegalDocument } from "@/components/legal-document";
import { legalPages } from "@/content/legal";
import { createMetadata } from "@/lib/metadata";

const page = legalPages[3];

export const metadata = createMetadata(page);

export default function ContractPage() {
  return <LegalDocument page={page} />;
}
