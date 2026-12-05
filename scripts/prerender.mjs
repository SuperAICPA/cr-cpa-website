// Builds a static HTML file for every page after `react-scripts build`.
//
// Why: the site is a React app, so the raw HTML used to contain only
// "You need to enable JavaScript to run this app". Google runs JavaScript,
// but most AI search crawlers (ChatGPT, Perplexity …) do not, so they saw no text.
// This script renders each page once at build time and writes
//   build/index.html            (home)
//   build/<page>/index.html     (services, about, industries/construction, svc_1 …)
//   build/sitemap.xml           (every page except those marked noindex)
// with the page text, title, description and canonical address filled in.
// In the browser the app then renders itself as before (see src/index.js).
//
// Every page is built twice: English at /<page> and Korean at /ko/<page>. Each version names the
// other with hreflang links, so Google can index the Korean pages too. (?lang=ko links still work
// in the browser and are moved to the /ko address.)

import { build } from "esbuild";
import { createRequire } from "module";
import { fileURLToPath } from "url";
import fs from "fs";
import path from "path";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, "build");
const TMP = path.join(OUT, ".prerender");
const require = createRequire(import.meta.url);

// 1. Bundle the site code so Node can run it (JSX → JS, CSS imports ignored).
const bundle = path.join(TMP, "site.cjs");
await build({
  entryPoints: [path.join(ROOT, "src/cpa-website.jsx")],
  outfile: bundle,
  bundle: true,
  platform: "node",
  format: "cjs",
  target: "node18",
  jsx: "automatic",
  packages: "external",
  loader: { ".js": "jsx", ".css": "empty", ".svg": "empty", ".png": "empty", ".jpg": "empty" },
  define: { "process.env.NODE_ENV": '"production"' },
  logLevel: "warning",
});

const React = require("react");
const { renderToString } = require("react-dom/server");
const site = require(bundle);
const App = site.default;

// 2. Fill one page into the HTML template that react-scripts produced.
const template = fs.readFileSync(path.join(OUT, "index.html"), "utf8");
if (!template.includes('<div id="root"></div>')) throw new Error("prerender: <div id=\"root\"></div> not found in build/index.html");

const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const setTag = (html, re, value) => {
  if (!re.test(html)) return html;
  return html.replace(re, (m) => m.replace(/(content|href)="[^"]*"/, `$1="${esc(value)}"`));
};

function pageHtml(route, lang) {
  global.__PRERENDER_PATH__ = site.urlFor(route, lang);
  const body = renderToString(React.createElement(App));
  const head = site.pageHead(route, lang);
  let html = template.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (lang === "ko") {
    html = html.replace(/<html lang="[^"]*"/, '<html lang="ko"');
    html = setTag(html, /<meta property="og:locale" content="[^"]*"\s*\/?>/, "ko_KR");
    html = setTag(html, /<meta property="og:locale:alternate" content="[^"]*"\s*\/?>/, "en_US");
  }
  if (head.title) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`);
    html = setTag(html, /<meta property="og:title" content="[^"]*"\s*\/?>/, head.title);
    html = setTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/?>/, head.title);
  }
  if (head.desc) {
    html = setTag(html, /<meta name="description" content="[^"]*"\s*\/?>/, head.desc);
    html = setTag(html, /<meta property="og:description" content="[^"]*"\s*\/?>/, head.ogDesc || head.desc);
    html = setTag(html, /<meta name="twitter:description" content="[^"]*"\s*\/?>/, head.ogDesc || head.desc);
  }
  html = setTag(html, /<link rel="canonical" href="[^"]*"\s*\/?>/, head.url);
  html = setTag(html, /<meta property="og:url" content="[^"]*"\s*\/?>/, head.url);
  if (head.noindex) html = html.replace("</head>", '<meta name="robots" content="noindex" />\n  </head>');
  else {
    const alt = head.alternates;
    html = html.replace("</head>",
      `<link rel="alternate" hreflang="en" href="${esc(alt.en)}" />\n    ` +
      `<link rel="alternate" hreflang="ko" href="${esc(alt.ko)}" />\n    ` +
      `<link rel="alternate" hreflang="x-default" href="${esc(alt.en)}" />\n  </head>`);
  }
  return html;
}

// 3. Write every page, in English and in Korean. The English home page goes last because
//    build/index.html is also the template the steps above read from.
const routes = site.PRERENDER_ROUTES();
for (const lang of ["en", "ko"]) {
  for (const route of lang === "ko" ? ["home", ...routes] : routes) {
    const dir = path.join(OUT, lang === "ko" ? "ko" : "", route === "home" ? "" : route);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), pageHtml(route, lang));
  }
}
fs.writeFileSync(path.join(OUT, "index.html"), pageHtml("home", "en"));

// 4. sitemap.xml from the same page list, so a new page is listed automatically.
//    Both language versions are listed, each with its hreflang pair.
//    Pages marked noindex (case-studies until a case is published) are left out.
const slash = (u) => (u === "https://dkcpala.com" ? "https://dkcpala.com/" : u);
const entries = [];
for (const r of ["home", ...routes]) {
  const h = site.pageHead(r, "en");
  if (h.noindex) continue;
  const alt = { en: slash(h.alternates.en), ko: h.alternates.ko };
  const links =
    `\n    <xhtml:link rel="alternate" hreflang="en" href="${alt.en}"/>` +
    `\n    <xhtml:link rel="alternate" hreflang="ko" href="${alt.ko}"/>` +
    `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${alt.en}"/>`;
  entries.push(`  <url>\n    <loc>${alt.en}</loc>${links}\n  </url>`);
  entries.push(`  <url>\n    <loc>${alt.ko}</loc>${links}\n  </url>`);
}
entries.push("  <url>\n    <loc>https://dkcpala.com/privacy.html</loc>\n  </url>");
fs.writeFileSync(
  path.join(OUT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    entries.join("\n") +
    "\n</urlset>\n"
);
fs.rmSync(TMP, { recursive: true, force: true });
console.log(`prerender: wrote ${(routes.length + 1) * 2} pages (English and Korean: home + ${routes.join(", ")}) and sitemap.xml (${entries.length} URLs)`);

// 5. Each page needs a matching rewrite in vercel.json, or a refresh on that page would show the home HTML first.
try {
  const vercel = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
  const patterns = (vercel.rewrites || [])
    .filter((r) => r.destination !== "/index.html")
    .map((r) => new RegExp("^" + r.source.replace(/:\w+\(([^)]*)\)/g, "($1)") + "$"));
  const missing = [...routes.map((r) => `/${r}`), "/ko", ...routes.map((r) => `/ko/${r}`)]
    .filter((u) => !patterns.some((re) => re.test(u)));
  if (missing.length) console.warn(`prerender: WARNING – add a rewrite in vercel.json for: ${missing.join(", ")}`);
} catch (e) {
  console.warn("prerender: could not check vercel.json:", e.message);
}
