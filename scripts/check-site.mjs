/**
 * Pre-deploy checks on the exported site in /out.
 * Exits with code 1, which stops the deployment, if something would break the live site.
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = join(fileURLToPath(new URL("..", import.meta.url)), "out");

const EXPECTED_PHONE = "8905013579";
const OLD_PHONES = ["9785588531", "97855 88531", "9805013579", "98050 13579"];
const EXPECTED_EMAIL = "crownifyhairwig@gmail.com";
const REQUIRED = [
  "index.html",
  "404.html",
  "about/index.html",
  "team/index.html",
  "services/index.html",
  "products/index.html",
  "process/index.html",
  "gallery/index.html",
  "studio/index.html",
  "faqs/index.html",
  "reviews/index.html",
  "contact/index.html",
  "book-appointment/index.html",
  "privacy-policy/index.html",
  "terms-and-conditions/index.html",
  "cookie-policy/index.html",
  "disclaimer/index.html",
  "sitemap.xml",
  "robots.txt",
  "images/crownify-logo.webp",
];

const errors = [];
const isFile = (path) => existsSync(path) && statSync(path).isFile();

for (const file of REQUIRED) {
  if (!isFile(join(OUT, file))) errors.push(`missing file: ${file}`);
}

const pages = existsSync(OUT)
  ? readdirSync(OUT, { recursive: true })
      .map((file) => String(file).replaceAll("\\", "/"))
      .filter((file) => file.endsWith(".html"))
  : [];

for (const page of pages) {
  const html = readFileSync(join(OUT, page), "utf8");
  const report = (message) => errors.push(`${page}: ${message}`);

  if (/^(<{7}( |$)|>{7}( |$))/m.test(html)) report("merge-conflict markers found");
  if (!html.includes(EXPECTED_PHONE)) report(`phone ${EXPECTED_PHONE} not found`);
  if (!html.includes(EXPECTED_EMAIL)) report(`email ${EXPECTED_EMAIL} not found`);
  for (const old of OLD_PHONES) if (html.includes(old)) report(`old phone number still in page: ${old}`);

  const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
  if (headings !== 1) report(`expected one <h1>, found ${headings}`);

  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]));
  const targets = new Set([...html.matchAll(/(?:src|href)="(\/(?!\/)[^"]*|#[^"]+)"/g)].map((match) => match[1]));
  for (const target of targets) {
    const [path, hash] = target.split("#");
    const file = path.split("?")[0];
    const resolved = join(OUT, file.endsWith("/") ? `${file}index.html` : file);
    if (file && !isFile(resolved)) report(`broken link or missing file: ${target}`);
    else if (hash) {
      const known = file ? readFileSync(resolved, "utf8").includes(` id="${hash}"`) : ids.has(hash);
      if (!known) report(`link to a section that does not exist: ${target}`);
    }
  }
}

if (errors.length) {
  console.error(`FAILED: ${errors.length} problem(s). Nothing should be deployed.`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}
console.log(`All checks passed for ${pages.length} pages.`);
