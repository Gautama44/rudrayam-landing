import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

const canonicalHost = "rudrayam.com";
const wwwHost = `www.${canonicalHost}`;
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const vercel = JSON.parse(read("vercel.json"));
const index = read("index.html");
const robots = read("public/robots.txt");
const sitemap = read("public/sitemap.xml");
const redirect = vercel.redirects?.find(({has = []}) => has.some(
  ({type, value}) => type === "host" && value === wwwHost
));

assert.ok(redirect, "Missing www canonical-host redirect");
assert.equal(redirect.source, "/(.*)");
assert.deepEqual(redirect.has, [{type: "host", value: wwwHost}]);
assert.equal(redirect.destination, `https://${canonicalHost}/$1`);
assert.equal(redirect.permanent, true);

const redirectUrl = (host, path, query = "") => host === wwwHost
  ? `https://${canonicalHost}${path}${query}`
  : null;
assert.equal(redirectUrl(wwwHost, "/"), `https://${canonicalHost}/`);
assert.equal(redirectUrl(wwwHost, "/about"), `https://${canonicalHost}/about`);
assert.equal(redirectUrl(wwwHost, "/about", "?utm_source=test"), `https://${canonicalHost}/about?utm_source=test`);
assert.equal(redirectUrl(canonicalHost, "/"), null);
assert.equal(redirectUrl("office.rudrayam.com", "/"), null);

assert.match(index, new RegExp(`<link rel="canonical" href="https://${canonicalHost}/">`));
assert.match(robots, new RegExp(`Sitemap: https://${canonicalHost}/sitemap\\.xml`));
assert.match(sitemap, new RegExp(`<loc>https://${canonicalHost}/`));
assert.doesNotMatch(sitemap, /https:\/\/www\.rudrayam\.com\//);

console.log("Canonical host, redirect, metadata, robots, and sitemap verified.");
