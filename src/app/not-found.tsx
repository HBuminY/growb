import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <article className="flex flex-col gap-6">
      <h1 className="type-display">Sayfa bulunamadı</h1>
      <p>Bu adres sitede yok.</p>
      <ButtonLink href="/">Ana sayfaya dönün</ButtonLink>
    </article>
  );
}
