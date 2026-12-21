"use strict";

const fs = require("fs");
const path = require("path");
const data = require("./challenge-data.js");

const outputDirectory = __dirname;
const publishedEntries = data.entries.filter((entry) => entry.solvedProblems > 0);
const SITE_NAME = "JavaWithAmit";
const AUTHOR_NAME = "Shubh Gupta";
const MENTOR_NAME = "Amit Kumar Gosh Sir";
const OG_IMAGE = `${data.siteUrl}assets/shubh-dev-og.png`;
const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;
const TODAY_IST = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
  year: "numeric",
  month: "2-digit",
  day: "2-digit"
}).format(new Date());

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value) {
  return escapeHtml(value);
}

function padDay(day) {
  return String(day).padStart(2, "0");
}

function problemFilename(day, index) {
  return `day-${padDay(day)}-problem-${padDay(index + 1)}.html`;
}

function truncateText(value, maxLength = 158) {
  const clean = String(value).replace(/\s+/g, " ").trim();
  if (clean.length <= maxLength) {
    return clean;
  }
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  let trimmed = (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).replace(/[,:;–—-]+$/, "");
  while (/\s+(and|or|by|of|the|a|an|in|on|with|for|to)$/i.test(trimmed)) {
    trimmed = trimmed.replace(/\s+(and|or|by|of|the|a|an|in|on|with|for|to)$/i, "").replace(/[,:;–—-]+$/, "");
  }
  return `${trimmed}.`;
}

function getDayTopics(entry) {
  return [...new Set(entry.problems.map((p) => (p.topic || "").trim()).filter(Boolean))];
}

function getProblemTitle(problem, entry, index) {
  const raw = (problem.title || "").trim();
  return raw || `Day ${entry.day} Problem ${index + 1}`;
}

function getDayLabel(entry) {
  const topics = getDayTopics(entry);
  if (topics.length) {
    return topics.join(" & ");
  }
  const titles = entry.problems
    .filter((p) => p.solutionPublished && p.title)
    .map((p) => p.title.trim());
  if (titles.length) {
    return titles[0];
  }
  return "Java Practice Solutions";
}

function buildSeoMeta(entry, index = null) {
  const day = padDay(entry.day);
  const single = index !== null;
  const canonical = data.siteUrl + (single ? problemFilename(entry.day, index) : `day-${day}.html`);
  const topics = getDayTopics(entry);
  const dayLabel = getDayLabel(entry);
  const statusWord = entry.solvedProblems === 2 ? "Completed" : "In-progress";

  if (single) {
    const problem = entry.problems[index];
    const title = getProblemTitle(problem, entry, index);
    const metaParts = [];
    if (problem.topic) metaParts.push(problem.topic);
    if (problem.difficulty) metaParts.push(problem.difficulty);
    const context = metaParts.length ? ` (${metaParts.join(", ")})` : "";
    const complexity = problem.timeComplexity ? ` ${problem.timeComplexity} time.` : "";
    const candidates = [
      `${SITE_NAME} Day ${entry.day} P${index + 1}: ${title}${context}. Java code & notes by ${AUTHOR_NAME}.${complexity}`,
      `${SITE_NAME} Day ${entry.day} P${index + 1}: ${title}${context}. Java solution by ${AUTHOR_NAME}.`,
      `${SITE_NAME} Day ${entry.day} P${index + 1}: ${title}. Java solution by ${AUTHOR_NAME}.`
    ];
    const description = candidates.find((c) => c.length <= 158) || truncateText(candidates[candidates.length - 1]);
    return {
      canonical,
      htmlTitle: `${title} – Day ${entry.day}, Problem ${index + 1} | ${SITE_NAME}`,
      heading: `${title} — ${SITE_NAME} Day ${entry.day}`,
      ogTitle: `${title} – Day ${entry.day} | ${SITE_NAME}`,
      ogAlt: `${title} – ${SITE_NAME} Day ${entry.day} Java solution by ${AUTHOR_NAME}`,
      description
    };
  }

  const publishedTitles = entry.problems
    .filter((p) => p.solutionPublished || p.title)
    .map((p) => (p.title || "").trim())
    .filter(Boolean);
  const problemList = publishedTitles.length
    ? publishedTitles.join(" & ")
    : `${entry.solvedProblems} of 2 Java problems submitted`;
  const topicNote = topics.length ? ` (${topics.join(", ")})` : "";
  const candidates = [
    `${SITE_NAME} Day ${entry.day}: ${problemList}${topicNote}. ${statusWord} Java solutions by ${AUTHOR_NAME}.`,
    `${SITE_NAME} Day ${entry.day}: ${problemList}. ${statusWord} Java solutions by ${AUTHOR_NAME}.`,
    `${SITE_NAME} Day ${entry.day}: ${dayLabel}. ${statusWord} Java solutions by ${AUTHOR_NAME}.`
  ];
  const description = candidates.find((c) => c.length <= 158) || truncateText(candidates[candidates.length - 1]);
  return {
    canonical,
    htmlTitle: `${SITE_NAME} Day ${entry.day}: ${dayLabel} | ${AUTHOR_NAME}`,
    heading: `${SITE_NAME} Day ${entry.day}: ${dayLabel}`,
    ogTitle: `${SITE_NAME} Day ${entry.day}: ${dayLabel}`,
    ogAlt: `${SITE_NAME} Day ${entry.day} – ${dayLabel} by ${AUTHOR_NAME}`,
    description
  };
}

function buildStructuredData(entry, index, seo) {
  const single = index !== null;
  const day = padDay(entry.day);
  const dayUrl = `${data.siteUrl}day-${day}.html`;
  const datePublished = entry.date && entry.date <= TODAY_IST ? entry.date : undefined;
  const sameAs = [data.linkedinUrl, data.githubUrl].filter(Boolean);

  const authorNode = {
    "@type": "Person",
    "@id": `${data.siteUrl}#shubh-gupta`,
    name: AUTHOR_NAME,
    url: data.siteUrl,
    sameAs
  };

  const breadcrumbItems = [
    {
      "@type": "ListItem",
      position: 1,
      name: SITE_NAME,
      item: data.siteUrl
    },
    {
      "@type": "ListItem",
      position: 2,
      name: `Day ${entry.day}: ${getDayLabel(entry)}`,
      item: dayUrl
    }
  ];

  if (single) {
    breadcrumbItems.push({
      "@type": "ListItem",
      position: 3,
      name: getProblemTitle(entry.problems[index], entry, index),
      item: seo.canonical
    });
  }

  const pageNode = single
    ? {
        "@type": "TechArticle",
        "@id": `${seo.canonical}#article`,
        url: seo.canonical,
        mainEntityOfPage: seo.canonical,
        headline: seo.ogTitle,
        name: seo.htmlTitle,
        description: seo.description,
        inLanguage: "en",
        programmingLanguage: "Java",
        ...(datePublished ? { datePublished } : {}),
        ...(entry.problems[index].topic ? { articleSection: entry.problems[index].topic } : {}),
        image: OG_IMAGE,
        isPartOf: { "@id": `${data.siteUrl}#website` },
        author: { "@id": `${data.siteUrl}#shubh-gupta` },
        publisher: { "@id": `${data.siteUrl}#shubh-gupta` }
      }
    : {
        "@type": "WebPage",
        "@id": `${seo.canonical}#webpage`,
        url: seo.canonical,
        name: seo.htmlTitle,
        description: seo.description,
        inLanguage: "en",
        ...(datePublished ? { datePublished } : {}),
        isPartOf: { "@id": `${data.siteUrl}#website` },
        author: { "@id": `${data.siteUrl}#shubh-gupta` }
      };

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      pageNode,
      authorNode,
      {
        "@type": "BreadcrumbList",
        "@id": `${seo.canonical}#breadcrumb`,
        itemListElement: breadcrumbItems
      }
    ]
  };

  return JSON.stringify(schema, null, 2).replace(/</g, "\\u003c");
}

function problemHtml(problem, index, entry, isSinglePage) {
  const published = problem.solutionPublished && problem.sourceCode;
  const title = getProblemTitle(problem, entry, index);
  const file = problemFilename(entry.day, index);
  const shareUrl = `${data.siteUrl}${file}`;
  const statement = problem.statement
    ? `<p>${escapeHtml(problem.statement)}</p>`
    : `<p>Problem statement has not been published yet for this ${SITE_NAME} challenge slot.</p>`;
  const source = published
    ? `<div class="code-label">Java source code</div><button class="copy-button" type="button" onclick="navigator.clipboard.writeText(this.nextElementSibling.innerText).then(()=>this.textContent='Copied').catch(()=>this.textContent='Select code to copy')">Copy code</button><pre><code>${escapeHtml(problem.sourceCode)}</code></pre>`
    : `<p class="unpublished">Java solution not published.</p>`;

  return `
      <article class="problem-card">
        <h2>${escapeHtml(title)}</h2>
        <div class="problem-meta">${[["Problem ID", problem.problemId], ["Day", problem.day ? String(problem.day).padStart(2, "0") : ""], ["Topic", problem.topic], ["Difficulty", problem.difficulty], ["Role", problem.role]].filter(([, v]) => v).map(([k, v]) => `<span class="meta-badge"><b>${k}</b> ${escapeHtml(v)}</span>`).join("")}</div>
        ${statement}
        <p class="publication-state">${published ? "Solution published" : "Completed problem — solution unpublished"}</p>
        ${problem.approach ? `<div class="detail-block"><span>Approach &amp; Logic</span><p>${escapeHtml(problem.approach)}</p></div>` : ""}
        ${source}
        ${problem.input ? `<div class="code-label">Sample input</div><pre><code>${escapeHtml(problem.input)}</code></pre>` : ""}
        ${problem.output ? `<div class="code-label">Sample output</div><pre><code>${escapeHtml(problem.output)}</code></pre>` : ""}
        ${problem.officialUrl ? `<p><a href="${escapeHtml(problem.officialUrl)}" target="_blank" rel="noopener noreferrer">Official problem ↗</a></p>` : ""}
        ${problem.testCases?.length ? `<details><summary>Official test cases (${problem.testCases.length})</summary>${problem.testCases.map((t, i) => `<div class="detail-block"><p>Test ${i + 1} · ${escapeHtml(t.status || "Not run")}</p><p>Input</p><pre><code>${escapeHtml(t.input)}</code></pre><p>Expected output</p><pre><code>${escapeHtml(t.output)}</code></pre></div>`).join("")}</details>` : ""}
        ${problem.timeComplexity ? `<p>Time: ${escapeHtml(problem.timeComplexity)} · Space: ${escapeHtml(problem.spaceComplexity)}</p>` : ""}
        ${problem.learned ? `<div class="detail-block"><span>Key Learnings</span><p>${escapeHtml(problem.learned)}</p></div>` : ""}
        ${problem.githubUrl ? `<p><a href="${escapeHtml(problem.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub solution ↗</a></p>` : ""}
        ${published ? `<div class="problem-links">${isSinglePage ? `<a href="index.html">← ${SITE_NAME} Home</a>` : `<a href="${file}">View ${escapeHtml(title)} solution ↗</a>`} <button class="share-button" type="button" onclick="navigator.clipboard.writeText('${shareUrl}').then(()=>this.textContent='Copied').catch(()=>window.prompt('Copy problem link','${shareUrl}'))">Copy problem link</button> <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}">Share on LinkedIn ↗</a></div>` : ""}
      </article>`;
}

function buildPagination(entry, index, publishedPos) {
  const day = padDay(entry.day);
  if (index !== null) {
    const otherIndex = index === 0 ? 1 : 0;
    const otherProblem = entry.problems[otherIndex];
    const otherPublished = otherProblem && otherProblem.solutionPublished && otherProblem.sourceCode;
    const leftLink = `<a href="day-${day}.html">← Back to Day ${entry.day}: ${escapeHtml(getDayLabel(entry))}</a>`;
    const rightLink = otherPublished
      ? `<a href="${problemFilename(entry.day, otherIndex)}">Day ${entry.day} Problem ${otherIndex + 1}: ${escapeHtml(getProblemTitle(otherProblem, entry, otherIndex))} →</a>`
      : `<a href="index.html#journal">${SITE_NAME} Journal →</a>`;
    return `${leftLink}${rightLink}`;
  }

  const prevEntry = publishedPos > 0 ? publishedEntries[publishedPos - 1] : null;
  const nextEntry = publishedPos >= 0 && publishedPos < publishedEntries.length - 1
    ? publishedEntries[publishedPos + 1]
    : null;
  const previous = prevEntry
    ? `<a href="day-${padDay(prevEntry.day)}.html" rel="prev">← Day ${prevEntry.day}: ${escapeHtml(getDayLabel(prevEntry))}</a>`
    : `<a href="index.html">← ${SITE_NAME} Home</a>`;
  const next = nextEntry
    ? `<a href="day-${padDay(nextEntry.day)}.html" rel="next">Day ${nextEntry.day}: ${escapeHtml(getDayLabel(nextEntry))} →</a>`
    : `<a href="index.html#progress">${SITE_NAME} Progress Tracker →</a>`;
  return `${previous}${next}`;
}

function pageHtml(entry, index = null, publishedPos = -1) {
  const day = padDay(entry.day);
  const single = index !== null;
  const seo = buildSeoMeta(entry, index);
  const schemaJson = buildStructuredData(entry, index, seo);
  const pagination = buildPagination(entry, index, publishedPos);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#07111f">
  <meta name="description" content="${escapeHtml(seo.description)}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${seo.canonical}">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="en_US">
  <meta property="og:site_name" content="${SITE_NAME}">
  <meta property="og:title" content="${escapeHtml(seo.ogTitle)}">
  <meta property="og:description" content="${escapeHtml(seo.description)}">
  <meta property="og:url" content="${seo.canonical}">
  <meta property="og:image" content="${OG_IMAGE}">
  <meta property="og:image:width" content="${OG_IMAGE_WIDTH}">
  <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}">
  <meta property="og:image:alt" content="${escapeHtml(seo.ogAlt)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(seo.ogTitle)}">
  <meta name="twitter:description" content="${escapeHtml(seo.description)}">
  <meta name="twitter:url" content="${seo.canonical}">
  <meta name="twitter:image" content="${OG_IMAGE}">
  <meta name="twitter:image:alt" content="${escapeHtml(seo.ogAlt)}">
  <title>${escapeHtml(seo.htmlTitle)}</title>
  <link rel="stylesheet" href="style.css">
  <script type="application/ld+json">
${schemaJson}
  </script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  <header class="site-header scrolled">
    <nav class="navbar container" aria-label="Primary navigation">
      <a class="brand" href="index.html" aria-label="${SITE_NAME} home"><span class="brand-mark" aria-hidden="true">&lt;/&gt;</span><span>${SITE_NAME}</span></a>
      <div class="nav-menu static-menu"><a href="index.html#progress">Progress</a><a href="index.html#journal">Journal</a><a href="index.html#connect">Connect</a></div>
    </nav>
  </header>
  <main id="main-content" class="static-day-page">
    <div class="container" id="day-${entry.day}">
      <p class="eyebrow"><span data-day-status="${entry.day}" data-solved="${entry.solvedProblems}">${entry.solvedProblems === 2 ? "Completed" : "In Progress"}</span> · Day ${entry.day}</p>
      <h1>${escapeHtml(seo.heading)}</h1>
      <p class="static-day-summary">${single ? `Problem ${index + 1} of the ${SITE_NAME} 100 Days Java Challenge by ${AUTHOR_NAME} · <a href="day-${day}.html">View complete Day ${entry.day}</a> · <a href="index.html">Back to ${SITE_NAME}</a>` : `Daily Java solutions from the ${SITE_NAME} 100 Days Java Challenge by ${AUTHOR_NAME}, mentored by ${MENTOR_NAME}.`}</p>
      <div class="problem-card-grid"${single ? ' style="grid-template-columns:minmax(0,1fr)"' : ""}>
${single ? problemHtml(entry.problems[index], index, entry, true) : entry.problems.map((p, i) => problemHtml(p, i, entry, false)).join("\n")}
      </div>
      <nav class="day-pagination" aria-label="Published challenge navigation">${pagination}</nav>
    </div>
  </main>
  <footer class="site-footer"><div class="container footer-bottom"><span>© ${new Date().getFullYear()} ${SITE_NAME} · ${AUTHOR_NAME}</span><span>Guided by ${MENTOR_NAME}</span></div></footer>
<script src="day-status.js"></script><script>function refreshStatus(){const e=document.querySelector("[data-day-status]");const s=JavaChallengeStatus.status({day:Number(e.dataset.dayStatus),solvedProblems:Number(e.dataset.solved)});e.textContent=({"in-progress":"In Progress",completed:"Completed",upcoming:"Upcoming",incomplete:"Incomplete"})[s]+" · "+Number(e.dataset.solved)*50+"%";}refreshStatus();setInterval(refreshStatus,1000);</script>
</body>
</html>
`;
}

function updateHomepageInternalLinks() {
  const indexPath = path.join(outputDirectory, "index.html");
  if (!fs.existsSync(indexPath)) {
    return;
  }
  const startMarker = "<!-- DAILY-LINKS:START -->";
  const endMarker = "<!-- DAILY-LINKS:END -->";
  const html = fs.readFileSync(indexPath, "utf8");
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx <= startIdx) {
    return;
  }
  const links = publishedEntries
    .map((entry) => {
      const label = getDayLabel(entry);
      return `            <a href="day-${padDay(entry.day)}.html">Day ${entry.day}: ${escapeHtml(label)}</a>`;
    })
    .join("\n");
  const updated =
    html.slice(0, startIdx + startMarker.length) +
    "\n" +
    links +
    "\n            " +
    html.slice(endIdx);
  fs.writeFileSync(indexPath, updated, "utf8");
}

let generatedProblemCount = 0;
publishedEntries.forEach((entry, publishedPos) => {
  const filename = `day-${padDay(entry.day)}.html`;
  fs.writeFileSync(path.join(outputDirectory, filename), pageHtml(entry, null, publishedPos), "utf8");
  entry.problems.forEach((p, i) => {
    if (p.solutionPublished && p.sourceCode) {
      fs.writeFileSync(path.join(outputDirectory, problemFilename(entry.day, i)), pageHtml(entry, i, publishedPos), "utf8");
      generatedProblemCount++;
    }
  });
});

updateHomepageInternalLinks();

const seenUrls = new Set();
function sitemapEntry(url, changefreq, priority, lastmod) {
  if (seenUrls.has(url)) return null;
  seenUrls.add(url);
  const lastmodTag = lastmod && lastmod <= TODAY_IST ? `<lastmod>${escapeXml(lastmod)}</lastmod>` : "";
  return `  <url><loc>${escapeXml(url)}</loc>${lastmodTag}<changefreq>${changefreq}</changefreq><priority>${priority}</priority></url>`;
}

const latestPublishedDate = publishedEntries
  .map((entry) => entry.date)
  .filter((d) => d && d <= TODAY_IST)
  .sort()
  .pop();

const sitemapUrls = [
  sitemapEntry(data.siteUrl, "weekly", "1.0", latestPublishedDate),
  ...publishedEntries.map((entry) =>
    sitemapEntry(`${data.siteUrl}day-${padDay(entry.day)}.html`, "monthly", "0.8", entry.date)
  ),
  ...publishedEntries.flatMap((entry) =>
    entry.problems.flatMap((p, i) =>
      p.solutionPublished && p.sourceCode
        ? [sitemapEntry(`${data.siteUrl}${problemFilename(entry.day, i)}`, "monthly", "0.7", entry.date)]
        : []
    )
  )
].filter(Boolean);

fs.writeFileSync(
  path.join(outputDirectory, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join("\n")}\n</urlset>\n`,
  "utf8"
);

console.log(`Generated ${publishedEntries.length} static day pages, ${generatedProblemCount} problem pages, updated homepage links, and sitemap.xml (${sitemapUrls.length} URLs).`);
