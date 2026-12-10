"use strict";

const fs = require("fs");
const path = require("path");
const data = require("./challenge-data.js");

const outputDirectory = __dirname;
const publishedEntries = data.entries.filter((entry) => entry.solvedProblems > 0);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeJson(value) {
  return JSON.stringify(String(value)).slice(1, -1);
}

function padDay(day) {
  return String(day).padStart(2, "0");
}

function problemHtml(problem) {
  const published = problem.solutionPublished && problem.sourceCode;
  const title = problem.title || `Problem ${problem.number}`;
  const statement = problem.statement
    ? `<p>${escapeHtml(problem.statement)}</p>`
    : `<p>Problem statement has not been published.</p>`;
  const source = published
    ? `<div class="code-label">Java source code</div><pre><code>${escapeHtml(problem.sourceCode)}</code></pre>`
    : `<p class="unpublished">Java solution not published.</p>`;

  return `
      <article class="problem-card">
        <h2>${escapeHtml(title)}</h2>
        ${statement}
        <p class="publication-state">${published ? "Solution published" : "Completed problem — solution unpublished"}</p>
        ${source}
      </article>`;
}

function pageHtml(entry) {
  const day = padDay(entry.day);
  const canonical = `${data.siteUrl}day-${day}.html`;
  const description = `Day ${entry.day} of Shubh Gupta's JavaWithAmit 100 Days of Java challenge. Completed; verified solution details are published only when available.`;
  const previous = entry.day > 1 ? `<a href="day-${padDay(entry.day - 1)}.html" rel="prev">← Day ${entry.day - 1}</a>` : `<a href="index.html">← Challenge home</a>`;
  const nextEntry = publishedEntries.find((item) => item.day === entry.day + 1);
  const next = nextEntry
    ? `<a href="day-${padDay(nextEntry.day)}.html" rel="next">Day ${nextEntry.day} →</a>`
    : `<a href="index.html">Challenge home →</a>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#07111f">
  <meta name="description" content="${escapeHtml(description)}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:title" content="JavaWithAmit Day ${entry.day} — 100 Days of Java">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${data.siteUrl}assets/java-with-amit-og.png">
  <meta property="og:image:alt" content="JavaWithAmit 100 Days of Java challenge">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="JavaWithAmit Day ${entry.day} — 100 Days of Java">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${data.siteUrl}assets/java-with-amit-og.png">
  <title>JavaWithAmit Day ${entry.day} — 100 Days of Java | Shubh Gupta</title>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "${canonical}#webpage",
    "url": "${canonical}",
    "name": "JavaWithAmit Day ${entry.day}",
    "description": "${escapeJson(description)}",
    "inLanguage": "en",
    "isPartOf": { "@id": "${data.siteUrl}#website" },
    "author": { "@id": "${data.siteUrl}#shubh-gupta" }
  }
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header scrolled">
    <nav class="navbar container" aria-label="Primary navigation">
      <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span><span>Java With Amit</span></a>
      <div class="nav-menu static-menu"><a href="index.html#progress">Progress</a><a href="index.html#journal">Journal</a><a href="index.html#connect">Connect</a></div>
    </nav>
  </header>
  <main id="main-content" class="static-day-page">
    <div class="container" id="day-${entry.day}">
      <p class="eyebrow">Completed challenge · Day ${entry.day}</p>
      <h1>JavaWithAmit Day ${entry.day}</h1>
      <p class="static-day-summary">Two Java problem slots for this completed day. Verified solution details appear only when they are published.</p>
      <div class="problem-card-grid">
${entry.problems.map(problemHtml).join("\n")}
      </div>
      <nav class="day-pagination" aria-label="Published challenge navigation">${previous}${next}</nav>
    </div>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><span>© ${new Date().getFullYear()} JavaWithAmit · Shubh Gupta</span><span>#JavaWithAmit</span></div></footer>
</body>
</html>
`;
}

publishedEntries.forEach((entry) => {
  const filename = `day-${padDay(entry.day)}.html`;
  fs.writeFileSync(path.join(outputDirectory, filename), pageHtml(entry), "utf8");
});

const sitemapUrls = [
  `  <url><loc>${data.siteUrl}</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  ...publishedEntries.map((entry) =>
    `  <url><loc>${data.siteUrl}day-${padDay(entry.day)}.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`
  )
];

fs.writeFileSync(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`,
  "utf8"
);

console.log(`Generated ${publishedEntries.length} static challenge pages and sitemap.xml.`);
