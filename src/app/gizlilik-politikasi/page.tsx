import { LegalDocument } from "@/components/legal-document";
import { legalPages } from "@/content/legal";
import { createMetadata } from "@/lib/metadata";

const page = legalPages[1];

export const metadata = createMetadata(page);

export default function PrivacyPage() {
  return <LegalDocument page={page} />;
}
