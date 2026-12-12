const site = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
const key = process.env.INDEXNOW_KEY?.trim();

if (!site || !key) {
  console.error("Set NEXT_PUBLIC_SITE_URL and INDEXNOW_KEY before pinging IndexNow.");
  process.exit(1);
}

const origin = new URL(site).origin;
const sitemapUrl = `${origin}/sitemap.xml`;
const sitemapResponse = await fetch(sitemapUrl);
if (!sitemapResponse.ok) {
  console.error(`Could not read ${sitemapUrl} (${sitemapResponse.status}).`);
  process.exit(1);
}

const xml = await sitemapResponse.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (urls.length === 0) {
  console.error("The sitemap did not list any URLs.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "content-type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(origin).host,
    key,
    keyLocation: `${origin}/indexnow-key.txt`,
    urlList: urls,
  }),
});

if (!response.ok) {
  console.error(`IndexNow responded ${response.status}.`);
  process.exit(1);
}

console.log(`Pinged IndexNow for ${urls.length} URL${urls.length === 1 ? "" : "s"}.`);
