/** UTC calendar day for a stored timestamp. Sitemap lastmod uses this string. */
export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** Formats a YYYY-MM-DD content date for readers. The sitemap uses the same string. */
export function formatUpdated(isoDate: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    throw new Error(`Page dates must be YYYY-MM-DD. Received: ${isoDate}`);
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, day)));
}
