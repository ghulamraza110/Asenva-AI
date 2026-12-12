/**
 * Turns the built app into one HTML file per page, so search engines and link
 * previews get real content, titles and descriptions without running JavaScript.
 */
import { readFile, rm, writeFile } from "node:fs/promises";
import { loadEnv } from "vite";
import { notFoundMeta, pages, render, site } from "../.ssr/entry-server.js";

const env = loadEnv("production", process.cwd(), "");
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const origin = (env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/+$/, "");
if (!origin) console.warn("VITE_SITE_URL is not set: link previews and the sitemap will lack absolute addresses.");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const template = await readFile("dist/index.html", "utf8");

function head({ path, title, description }, index = true) {
  const url = origin + (path === "/" ? "/" : path);
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:image" content="${origin}/og.png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="PurezaWala. ${esc(site.tagline)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ];
  if (!index) tags.push(`<meta name="robots" content="noindex" />`);
  else if (origin) tags.push(`<link rel="canonical" href="${url}" />`, `<meta property="og:url" content="${url}" />`);
  return tags.join("\n    ");
}

const page = (meta, index) =>
  template.replace("<!--head-->", () => head(meta, index)).replace("<!--app-->", () => render(meta.path));

for (const meta of pages) {
  await writeFile(`dist/${meta.path === "/" ? "index" : meta.path.slice(1)}.html`, page(meta, true));
}
await writeFile("dist/404.html", page(notFoundMeta, false));

if (origin) {
  const urls = pages.map((p) => `  <url><loc>${origin}${p.path}</loc></url>`).join("\n");
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
}
await writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n${origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""}`);
await rm(".ssr", { recursive: true, force: true });
console.log(`Pre-rendered ${pages.length} pages and 404.html${origin ? ` for ${origin}` : ""}`);
