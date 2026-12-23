#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const site = (process.env.SITE_URL || "https://ossvault.xyz").replace(/\/$/, "");
const publicDir = path.resolve(process.cwd(), "public");
const keyFile = fs
  .readdirSync(publicDir)
  .find((file) => /^[a-f0-9]{32}\.txt$/.test(file));

if (!keyFile) {
  console.error("No 32-hex IndexNow key file found in public/.");
  process.exit(1);
}

const key = keyFile.replace(/\.txt$/, "");
const keyContents = fs.readFileSync(path.join(publicDir, keyFile), "utf8").trim();
if (keyContents !== key) {
  console.error(`IndexNow key file ${keyFile} does not contain the matching key.`);
  process.exit(1);
}

const sitemapUrl = `${site}/sitemap.xml`;
const sitemapResponse = await fetch(sitemapUrl);
if (!sitemapResponse.ok) {
  console.error(`Could not fetch ${sitemapUrl}: HTTP ${sitemapResponse.status}`);
  process.exit(1);
}
const sitemapXml = await sitemapResponse.text();
const urls = [...sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) =>
  match[1].trim()
);

if (urls.length === 0) {
  console.error("No URLs found in the sitemap.");
  process.exit(1);
}

const response = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site).host,
    key,
    keyLocation: `${site}/${keyFile}`,
    urlList: urls,
  }),
});

const body = await response.text();
console.log(
  `IndexNow ${response.status} ${response.statusText}: submitted ${urls.length} URLs from ${sitemapUrl}`
);
if (body) console.log(body);
if (response.status !== 200 && response.status !== 202) process.exit(1);
