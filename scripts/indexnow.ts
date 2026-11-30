/**
 * Posts all URLs from the live sitemap to IndexNow (fail-soft: non-zero exit only on fatal errors).
 */
const HOST = "www.itshover.com";
const KEY = "9141b883d015c8adf61f9bad29c227e5";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_URL = `https://${HOST}/sitemap.xml`;
const INDEXNOW_URL = "https://api.indexnow.org/indexnow";

function extractLocs(xml: string): string[] {
  const locs: string[] = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(xml)) !== null) {
    locs.push(m[1].trim());
  }
  return locs;
}

async function main() {
  const sitemapRes = await fetch(SITEMAP_URL);
  if (!sitemapRes.ok) {
    console.error(`Failed to fetch sitemap: ${sitemapRes.status}`);
    process.exit(0);
  }
  const xml = await sitemapRes.text();
  const urlList = extractLocs(xml);
  if (urlList.length === 0) {
    console.error("No URLs found in sitemap");
    process.exit(0);
  }

  const body = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(INDEXNOW_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(body),
  });

  console.log(`IndexNow response: ${res.status} ${res.statusText}`);
  const text = await res.text();
  if (text) console.log(text);
}

main().catch((err) => {
  console.error(err);
  process.exit(0);
});
