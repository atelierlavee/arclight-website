// Every internal link, anchor and file in dist/ exists, and pages load nothing from other sites.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
const root = path.resolve("dist");
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html"));
const html = new Map(pages.map((p) => [p, readFileSync(path.join(root, p), "utf8")]));
const bad = [], outside = new Set();
for (const [page, text] of html) {
  const here = "/" + page.replace(/index\.html$/, "");
  for (const [, tag, attr, raw] of text.matchAll(/<(\w+)\b[^>]*?\s(href|src)="([^"]+)"/g)) {
    const url = raw.replaceAll("&amp;", "&");
    if (/^(data|mailto):/.test(url)) continue;
    if (/^https?:/.test(url)) { if (attr === "src") bad.push(`${page}: loads ${url}`); else if (tag === "a") outside.add(url.split("#")[0]); continue; }
    const to = new URL(url, "http://x" + here);
    let file = decodeURIComponent(to.pathname).slice(1);
    if (file === "" || file.endsWith("/")) file += "index.html";
    if (!existsSync(path.join(root, file))) bad.push(`${page}: ${url} is missing`);
    else if (to.hash && html.has(file) && !html.get(file).includes(`id="${decodeURIComponent(to.hash.slice(1))}"`)) bad.push(`${page}: ${url} has no such section`);
  }
  if ((text.match(/<h1\b/g) ?? []).length !== 1) bad.push(`${page}: needs exactly one h1`);
}
if (process.argv.includes("--outside")) await Promise.all([...outside].filter((u) => !u.startsWith("http://localhost")).map(async (url) => {
  const res = await fetch(url, { method: "HEAD", signal: AbortSignal.timeout(15000) }).catch((e) => ({ status: e.name }));
  if (res.status !== 200) bad.push(`outside: ${url} answered ${res.status}`);
}));
console.log(bad.length ? bad.join("\n") : `${pages.length} pages, no broken links`);
process.exit(bad.length ? 1 : 0);
