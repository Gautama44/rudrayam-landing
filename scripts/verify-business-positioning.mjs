import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {COMPANY_COMMUNICATIONS} from "../src/lib/companyCommunications.js";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const sources = [
  "index.html",
  "src/components/Navbar.jsx",
  "src/components/Hero.jsx",
  "src/components/About.jsx",
  "src/components/Products.jsx",
  "src/components/Industries.jsx",
  "src/components/Contact.jsx",
  "src/components/Footer.jsx",
  "src/PrivacyPolicy.jsx",
  "src/TermsPolicy.jsx",
  "src/lib/companyCommunications.js",
].map(read).join("\n");

assert.match(sources, /RUDRAYAMX PRIVATE LIMITED/);
assert.match(sources, /One operating system for manufacturing and company operations/);
assert.match(sources, /Packaging manufacturing is\s+our current primary market focus/);
assert.deepEqual(Object.values(COMPANY_COMMUNICATIONS).map(({email}) => email), ["info@rudrayam.com", "sales@rudrayam.com", "support@rudrayam.com", "billing@rudrayam.com", "security@rudrayam.com", "privacy@rudrayam.com", "legal@rudrayam.com", "careers@rudrayam.com", "partners@rudrayam.com", "admin@rudrayam.com"]);
assert.match(sources, /INTERNAL_ADMIN: Object\.freeze\(\{ email: address\('admin'\), purpose: 'Internal administration', publicVisibility: false \}\)/);
assert.doesNotMatch(sources, /contactrudrayamx@rudrayam\.com/);

for (const prohibited of [
  /Rudrayam Technologies/,
  /contact@rudrayam\.com/,
  /100% Enterprise Uptime/,
  /unlimited scale/i,
  /trusted by leading enterprises/i,
  /Message sent successfully/i,
  /compliance certifications/i,
  /AI-powered insights/i,
]) {
  assert.doesNotMatch(sources, prohibited);
}

console.log("Landing business positioning verified.");
