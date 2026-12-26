// Tells Bing, DuckDuckGo, Yahoo, and other IndexNow search engines about every
// page right away. Run it after a deploy is live:  node scripts/indexnow.mjs
// (Google doesn't use IndexNow. It reads the sitemap through Search Console.)
const site = 'https://sbrobotics.vercel.app';
const key = '511d08227a914acd8bd9abe22eec43c3'; // public on purpose: it matches public/511d08227a914acd8bd9abe22eec43c3.txt

const xml = await (await fetch(`${site}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('No pages in the live sitemap yet. Wait for the deploy to finish and try again.');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
});
console.log(res.ok ? `Sent ${urlList.length} pages.` : `IndexNow answered ${res.status}: ${await res.text()}`);
