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

function problemFilename(day, index) {
  return `day-${padDay(day)}-problem-${padDay(index + 1)}.html`;
}
function problemHtml(problem, index, entry) {
  const published = problem.solutionPublished && problem.sourceCode;
  const title = problem.title || `Problem ${problem.number}`;
  const statement = problem.statement
    ? `<p>${escapeHtml(problem.statement)}</p>`
    : `<p>Problem statement has not been published.</p>`;
  const source = published
    ? `<div class="code-label">Java source code</div><button class="copy-button" type="button" onclick="navigator.clipboard.writeText(this.nextElementSibling.innerText).then(()=>this.textContent='Copied').catch(()=>this.textContent='Select code to copy')">Copy code</button><pre><code>${escapeHtml(problem.sourceCode)}</code></pre>`
    : `<p class="unpublished">Java solution not published.</p>`;

  return `
      <article class="problem-card">
        <h2>${escapeHtml(title)}</h2>
        <div class="problem-meta">${[["Problem ID",problem.problemId],["Day",problem.day ? String(problem.day).padStart(2,"0") : ""],["Topic",problem.topic],["Difficulty",problem.difficulty],["Role",problem.role]].filter(([,v])=>v).map(([k,v])=>`<span class="meta-badge"><b>${k}</b> ${escapeHtml(v)}</span>`).join("")}</div>
        ${statement}
        <p class="publication-state">${published ? "Solution published" : "Completed problem — solution unpublished"}</p>
        ${problem.approach ? `<div class="detail-block"><span>Approach &amp; Logic</span><p>${escapeHtml(problem.approach)}</p></div>` : ""}
        ${source}
        ${problem.input ? `<div class="code-label">Sample input</div><pre><code>${escapeHtml(problem.input)}</code></pre>` : ""}
        ${problem.output ? `<div class="code-label">Sample output</div><pre><code>${escapeHtml(problem.output)}</code></pre>` : ""}
        ${problem.officialUrl ? `<p><a href="${escapeHtml(problem.officialUrl)}">Official problem ↗</a></p>` : ""}
        ${problem.testCases?.length ? `<details><summary>Official test cases (${problem.testCases.length})</summary>${problem.testCases.map((t,i)=>`<div class="detail-block"><p>Test ${i+1} · ${escapeHtml(t.status || "Not run")}</p><p>Input</p><pre><code>${escapeHtml(t.input)}</code></pre><p>Expected output</p><pre><code>${escapeHtml(t.output)}</code></pre></div>`).join("")}</details>` : ""}
        ${problem.timeComplexity ? `<p>Time: ${escapeHtml(problem.timeComplexity)} · Space: ${escapeHtml(problem.spaceComplexity)}</p>` : ""}
        ${problem.learned ? `<div class="detail-block"><span>Key Learnings</span><p>${escapeHtml(problem.learned)}</p></div>` : ""}
        ${problem.githubUrl ? `<p><a href="${escapeHtml(problem.githubUrl)}">GitHub solution ↗</a></p>` : ""}
        ${published ? `<div class="problem-links"><a href="${problemFilename(entry.day,index)}">Open individual problem ↗</a> <button class="share-button" type="button" onclick="navigator.clipboard.writeText('${data.siteUrl}${problemFilename(entry.day,index)}').then(()=>this.textContent='Copied').catch(()=>window.prompt('Copy problem link','${data.siteUrl}${problemFilename(entry.day,index)}'))">Copy problem link</button> <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(data.siteUrl+problemFilename(entry.day,index))}">Share on LinkedIn ↗</a></div>` : ""}
      </article>`;
}

function pageHtml(entry, index = null) {
  const day = padDay(entry.day);
  const single = index !== null;
  const canonical = data.siteUrl + (single ? problemFilename(entry.day,index) : `day-${day}.html`);
  const pageTitle = single ? `${entry.problems[index].title} — Day ${entry.day}, Problem ${index+1} | Java With Shubh` : `Java With Shubh Day ${entry.day} — 100 Days of Java`;
  const description = single ? `Java solution and practice details for ${entry.problems[index].title}, Day ${entry.day}, Problem ${index+1} of Java With Shubh.` : `Day ${entry.day} of Shubh Gupta's Java With Shubh 100 Days of Java challenge. Completed; verified solution details are published only when available.`;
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
  <meta name="author" content="Shubh Gupta">
  <meta property="og:site_name" content="Java With Shubh">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${canonical}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${data.siteUrl}assets/shubh-dev-og.png">
  <meta property="og:image:alt" content="Java With Shubh 100 Days of Java challenge">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(description)}">
  <meta name="twitter:image" content="${data.siteUrl}assets/shubh-dev-og.png">
  <title>${escapeHtml(pageTitle)} | Shubh Gupta</title>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "${canonical}#webpage",
    "url": "${canonical}",
    "name": "${escapeJson(pageTitle)}",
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
      <a class="brand" href="index.html"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span><span>Java With Shubh</span></a>
      <div class="nav-menu static-menu"><a href="index.html#progress">Progress</a><a href="index.html#journal">Journal</a><a href="index.html#connect">Connect</a></div>
    </nav>
  </header>
  <main id="main-content" class="static-day-page">
    <div class="container" id="day-${entry.day}">
      <p class="eyebrow"><span data-day-status="${entry.day}" data-solved="${entry.solvedProblems}">${entry.solvedProblems === 2 ? "Completed" : "In Progress"}</span> · Day ${entry.day}</p>
      <h1>${escapeHtml(pageTitle)}</h1>
      <p class="static-day-summary">${single ? `Problem ${index+1} · <a href="day-${day}.html">View complete Day ${entry.day}</a>` : "Two Java problem slots for this day. Verified solution details appear only when they are published."}</p>
      <div class="problem-card-grid"${single ? ' style="grid-template-columns:minmax(0,1fr)"' : ""}>
${(single ? problemHtml(entry.problems[index],index,entry) : entry.problems.map((p,i)=>problemHtml(p,i,entry)).join("\n"))}
      </div>
      <nav class="day-pagination" aria-label="Published challenge navigation">${previous}${next}</nav>
    </div>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><span>© ${new Date().getFullYear()} Java With Shubh · Shubh Gupta</span><span>Consistency Compounds.</span></div></footer>
<script src="day-status.js"></script><script>function refreshStatus(){const e=document.querySelector("[data-day-status]");const s=JavaChallengeStatus.status({day:Number(e.dataset.dayStatus),solvedProblems:Number(e.dataset.solved)});e.textContent=({"in-progress":"In Progress",completed:"Completed",upcoming:"Upcoming",incomplete:"Incomplete"})[s]+" · "+Number(e.dataset.solved)*50+"%";}refreshStatus();setInterval(refreshStatus,1000);</script>
</body>
</html>
`;
}

publishedEntries.forEach((entry) => {
  const filename = `day-${padDay(entry.day)}.html`;
  fs.writeFileSync(path.join(outputDirectory, filename), pageHtml(entry), "utf8");
  entry.problems.forEach((p,i)=>{if(p.solutionPublished && p.sourceCode) fs.writeFileSync(path.join(outputDirectory,problemFilename(entry.day,i)),pageHtml(entry,i),"utf8");});
});

const sitemapUrls = [
  `  <url><loc>${data.siteUrl}</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
  ...publishedEntries.map((entry) =>
    `  <url><loc>${data.siteUrl}day-${padDay(entry.day)}.html</loc><changefreq>monthly</changefreq><priority>0.8</priority></url>`
  ),
  ...publishedEntries.flatMap(entry=>entry.problems.flatMap((p,i)=>p.solutionPublished && p.sourceCode ? [`  <url><loc>${data.siteUrl}${problemFilename(entry.day,i)}</loc><changefreq>monthly</changefreq><priority>0.7</priority></url>`] : []))
];

fs.writeFileSync(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`,
  "utf8"
);

console.log(`Generated ${publishedEntries.length} static challenge pages and sitemap.xml.`);
