import type { Metadata } from "next";

import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = {
  title: "Sayfa bulunamadı",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-4xl px-6 py-16 sm:px-10 sm:py-24">
      <article className="flex flex-col gap-6">
        <h1 className="type-display">Sayfa bulunamadı</h1>
        <p className="type-lede">Bu adres sitede yok.</p>
        <ButtonLink href="/">Ana sayfaya dönün</ButtonLink>
      </article>
    </div>
  );
}
