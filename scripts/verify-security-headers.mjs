import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync} from "node:fs";

const vercel = JSON.parse(readFileSync(
  new URL("../vercel.json", import.meta.url),
  "utf8"
));
const index = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const headers = new Map(
  vercel.headers?.[0]?.headers?.map(({key, value}) => [key, value]) ?? []
);
const csp = headers.get("Content-Security-Policy") ?? "";

for (const directive of [
  "default-src 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "img-src",
  "font-src",
  "style-src",
  "script-src",
  "connect-src",
]) {
  assert.ok(csp.includes(directive), `Missing CSP directive: ${directive}`);
}

assert.ok(
  csp.includes("https://asia-south1-qrproducationapp-d91d7.cloudfunctions.net"),
  "Cloud Functions production origin is missing"
);
assert.ok(!csp.includes("unsafe-eval"), "unsafe-eval must not be allowed");
assert.ok(!/(^|[\s;])\*(?=($|[\s;]))/.test(csp), "Wildcard CSP source found");
assert.equal(
  headers.get("Strict-Transport-Security"),
  "max-age=63072000; includeSubDomains; preload"
);

const inlineScripts = Array.from(index.matchAll(
  /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/gi
));
for (const [, body] of inlineScripts) {
  const hash = createHash("sha256").update(body).digest("base64");
  assert.ok(
    csp.includes(`'sha256-${hash}'`),
    `Inline script is not covered by an exact CSP hash: ${hash}`
  );
}

console.log("Landing production security headers verified.");
