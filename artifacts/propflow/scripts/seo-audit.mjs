import fs from "node:fs";
import path from "node:path";

const appRoot = path.resolve(".next/server/app");
const routesManifestPath = path.resolve(".next/routes-manifest.json");

if (!fs.existsSync(appRoot)) {
  console.error("SEO audit requires a completed production build.");
  process.exit(1);
}

const routesManifest = fs.existsSync(routesManifestPath)
  ? JSON.parse(fs.readFileSync(routesManifestPath, "utf8"))
  : { headers: [] };

function hasNoIndexHeader(route) {
  return routesManifest.headers?.some(
    (rule) =>
      rule.source === route &&
      rule.headers?.some(
        (header) => header.key.toLowerCase() === "x-robots-tag" && header.value.toLowerCase().includes("noindex")
      )
  );
}

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(entryPath) : [entryPath];
  });
}

function decodeHtml(value = "") {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function routeFromFile(file) {
  const relative = path.relative(appRoot, file).replaceAll("\\", "/").replace(/\.html$/, "");
  return relative === "index" ? "/" : `/${relative.replace(/\/index$/, "")}`;
}

function matchContent(html, expression) {
  return decodeHtml(html.match(expression)?.[1]);
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const pages = walk(appRoot)
  .filter((file) => file.endsWith(".html"))
  .map((file) => {
    const html = fs.readFileSync(file, "utf8");
    return {
      html,
      route: routeFromFile(file),
      title: matchContent(html, /<title>(.*?)<\/title>/is),
      description: matchContent(html, /<meta name="description" content="([^"]*)"/i),
      canonical: matchContent(html, /<link rel="canonical" href="([^"]+)"/i),
      robots: matchContent(html, /<meta name="robots" content="([^"]*)"/i),
      hrefs: [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map((match) => decodeHtml(match[1]))
    };
  });

const origin = pages.find((page) => page.canonical)?.canonical?.match(/^https?:\/\/[^/]+/)?.[0];

if (!origin) {
  console.error("SEO audit could not determine the canonical site origin.");
  process.exit(1);
}

function canonicalForRoute(route) {
  return `${origin}${route === "/" ? "" : `${route.replace(/\/$/, "")}/`}`;
}

function normalizedRouteFromUrl(value) {
  const pathname = new URL(value, origin).pathname;
  return pathname.replace(/\/$/, "") || "/";
}

const indexablePages = pages.filter(
  (page) => page.canonical === canonicalForRoute(page.route) && !page.robots?.toLowerCase().includes("noindex")
);
const nonIndexablePages = pages.filter((page) => !indexablePages.includes(page));
const redirects = new Map(
  pages
    .filter((page) => page.canonical && normalizedRouteFromUrl(page.canonical) !== page.route)
    .map((page) => [page.route, normalizedRouteFromUrl(page.canonical)])
);
const generatedRoutes = new Set(pages.map((page) => page.route));

function duplicatesFor(field) {
  const values = new Map();

  for (const page of indexablePages) {
    const value = page[field];
    values.set(value, [...(values.get(value) || []), page.route]);
  }

  return [...values.entries()].filter(([, routes]) => routes.length > 1);
}

const issues = [];

for (const page of nonIndexablePages) {
  if (!page.robots?.toLowerCase().includes("noindex") && !hasNoIndexHeader(page.route)) {
    issues.push(`${page.route}: generated non-indexable page is missing a noindex directive`);
  }
}

for (const page of indexablePages) {
  if (!page.title || !page.description || !page.canonical) {
    issues.push(`${page.route}: missing title, description, or canonical`);
  }
  if (page.title && (page.title.length < 30 || page.title.length > 65)) {
    issues.push(`${page.route}: title length is ${page.title.length} characters`);
  }
  if (page.description && (page.description.length < 120 || page.description.length > 170)) {
    issues.push(`${page.route}: description length is ${page.description.length} characters`);
  }
}

for (const [title, routes] of duplicatesFor("title")) {
  issues.push(`Duplicate title "${title}" on ${routes.join(", ")}`);
}

for (const [description, routes] of duplicatesFor("description")) {
  issues.push(`Duplicate description "${description}" on ${routes.join(", ")}`);
}

const indexableRoutes = new Set(indexablePages.map((page) => page.route));
const inboundLinks = new Map([...indexableRoutes].map((route) => [route, 0]));

for (const page of indexablePages) {
  for (const href of new Set(page.hrefs)) {
    if (!href || href === "#" || href.toLowerCase().startsWith("javascript:")) {
      issues.push(`${page.route}: placeholder link has no real destination (${href || "empty href"})`);
      continue;
    }

    let parsedHref;
    try {
      parsedHref = new URL(href, `${origin}${page.route}`);
    } catch {
      issues.push(`${page.route}: malformed link ${href}`);
      continue;
    }

    if (parsedHref.origin !== origin) {
      continue;
    }

    const route = parsedHref.pathname.replace(/\/$/, "") || "/";

    if (!generatedRoutes.has(route)) {
      issues.push(`${page.route}: internal link points to missing route ${href}`);
      continue;
    }

    if (redirects.has(route)) {
      issues.push(`${page.route}: internal link uses redirect ${route} -> ${redirects.get(route)}`);
    }

    if (parsedHref.hash) {
      const targetPage = pages.find((candidate) => candidate.route === route);
      const targetId = decodeURIComponent(parsedHref.hash.slice(1));
      const hasTarget = new RegExp(`\\bid=["']${escapeRegExp(targetId)}["']`, "i").test(targetPage?.html || "");

      if (!hasTarget) {
        issues.push(`${page.route}: in-page link points to missing section ${href}`);
      }
    }

    if (route !== page.route && inboundLinks.has(route)) {
      inboundLinks.set(route, inboundLinks.get(route) + 1);
    }
  }
}

for (const [route, count] of inboundLinks) {
  if (route !== "/" && count === 0) {
    issues.push(`${route}: no inbound links from another indexable page`);
  }
}

if (issues.length) {
  console.error(`SEO audit failed with ${issues.length} issue${issues.length === 1 ? "" : "s"}:`);
  for (const issue of issues) {
    console.error(`- ${issue}`);
  }
  process.exit(1);
}

console.log(
  `SEO audit passed: ${indexablePages.length} indexable pages, ${nonIndexablePages.length} explicitly non-indexable pages, unique metadata, no placeholder or broken internal links, valid in-page anchors, direct internal links, and no orphan pages.`
);
