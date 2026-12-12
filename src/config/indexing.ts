/** True only for a public production deploy. Previews and local builds stay noindex. */
export function isIndexable() {
  return (
    process.env.SITE_ENV === "production" ||
    process.env.VERCEL_ENV === "production"
  );
}
