"use strict";

const challengeData = window.JavaWithAmitChallengeData;
const JOURNAL_PAGE_SIZE = 10;

try {
  window.localStorage.removeItem("javaWithAmitProgress");
} catch (error) {
  console.warn("Legacy JavaWithAmit progress data could not be cleared.", error);
}

const state = {
  trackerFilter: "all",
  journalPage: 1
};

const dayGrid = document.getElementById("day-grid");
const progressPercent = document.getElementById("progress-percent");
const progressBar = document.querySelector(".progress-bar");
const progressBarFill = document.getElementById("progress-bar-fill");
const completedCount = document.getElementById("completed-count");
const inProgressCount = document.getElementById("in-progress-count");
const upcomingCount = document.getElementById("upcoming-count");
const trackerAnnouncement = document.getElementById("tracker-announcement");
const journalList = document.getElementById("journal-list");
const journalEmpty = document.getElementById("journal-empty");
const journalSearch = document.getElementById("journal-search");
const journalFilter = document.getElementById("journal-filter");
const topicFilter = document.getElementById("topic-filter");
const loadMoreButton = document.getElementById("load-more");
const resetProgressButton = document.getElementById("reset-progress");

function validateChallengeData(data) {
  if (!data || !Array.isArray(data.entries)) {
    throw new Error("Challenge data is unavailable. Ensure challenge-data.js loads before script.js.");
  }

  if (
    data.totalDays !== 100 ||
    data.problemsPerDay !== 2 ||
    data.totalProblems !== 200 ||
    data.entries.length !== data.totalDays
  ) {
    throw new Error("Challenge data has an invalid 100-day or 200-problem structure.");
  }

  data.entries.forEach((entry, index) => {
    if (
      !entry ||
      entry.day !== index + 1 ||
      !Number.isInteger(entry.solvedProblems) ||
      entry.solvedProblems < 0 ||
      entry.solvedProblems > data.problemsPerDay ||
      !Array.isArray(entry.problems) ||
      entry.problems.length !== data.problemsPerDay
    ) {
      throw new Error(`Challenge data is invalid for day ${index + 1}.`);
    }
  });
}

function showInitializationError(error) {
  console.error("JavaWithAmit initialization failed.", error);

  const main = document.getElementById("main-content");
  if (!main) {
    return;
  }

  const existingError = main.querySelector(".initialization-error");
  if (existingError) {
    existingError.remove();
  }

  const errorPanel = document.createElement("div");
  errorPanel.className = "initialization-error";
  errorPanel.setAttribute("role", "alert");
  errorPanel.textContent =
    "The challenge tracker could not initialize. Existing website content remains available.";
  main.prepend(errorPanel);
}

function getStatus(entry) { return window.JavaChallengeStatus.status(entry); }

function statusLabel(status) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

function formatPercentage(value) {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function calculateStreak() {
  let streak = 0;
  for (const entry of challengeData.entries) {
    if (entry.solvedProblems === 0) {
      break;
    }
    streak += 1;
  }
  return streak;
}

function calculateSummary() {
  const counts = { completed: 0, "in-progress": 0, upcoming: 0, incomplete: 0 };
  let solvedProblems = 0;

  challengeData.entries.forEach((entry) => {
    counts[getStatus(entry)] += 1;
    solvedProblems += entry.solvedProblems;
  });

  const percentage = (solvedProblems / challengeData.totalProblems) * 100;
  const remainingProblems = challengeData.totalProblems - solvedProblems;
  const nextEntry = challengeData.entries.find(
    (entry) => entry.solvedProblems < challengeData.problemsPerDay
  );

  return {
    counts,
    solvedProblems,
    remainingProblems,
    percentage,
    streak: calculateStreak(),
    nextEntry
  };
}

function createDayCards() {
  const fragment = document.createDocumentFragment();
  const summary = calculateSummary();
  const nextDay = summary.nextEntry ? summary.nextEntry.day : null;

  const spacer = document.createElement("span");
  spacer.className = "calendar-spacer";
  spacer.setAttribute("aria-hidden", "true");
  fragment.appendChild(spacer);

  challengeData.entries.forEach((entry) => {
    const status = getStatus(entry);
    const card = document.createElement("article");
    card.className = `day-card ${status}${entry.day === nextDay ? " next-challenge" : ""}`;
    card.dataset.day = String(entry.day);
    card.dataset.status = status;
    card.id = `day-${entry.day}`;
    card.setAttribute(
      "aria-label",
      `Day ${entry.day}: ${statusLabel(status)}, ${entry.solvedProblems} of ${challengeData.problemsPerDay} problems solved${entry.day === nextDay ? ", next challenge" : ""}`
    );
    card.innerHTML = `<span><strong>${entry.day}</strong><span>${statusLabel(status)} · ${entry.solvedProblems*50}%</span></span>`;
    fragment.appendChild(card);
  });

  dayGrid.appendChild(fragment);
}

function updateMilestones(completedDays) {
  document.querySelectorAll(".milestone-badge").forEach((badge) => {
    const achieved = completedDays >= Number(badge.dataset.days);
    badge.classList.toggle("achieved", achieved);
    badge.querySelector("small").textContent = achieved ? "Achieved" : "Upcoming";
  });
}

function updateProgressSummary() {
  const summary = calculateSummary();
  const percentageText = formatPercentage(summary.percentage);

  progressPercent.textContent = `${percentageText}%`;
  progressBarFill.style.width = `${summary.percentage}%`;
  progressBar.setAttribute("aria-valuenow", percentageText);
  completedCount.textContent = String(summary.counts.completed);
  inProgressCount.textContent = String(summary.counts["in-progress"]);
  upcomingCount.textContent = String(summary.counts.upcoming);
  document.getElementById("incomplete-count").textContent = String(summary.counts.incomplete);

  document.getElementById("dashboard-days").textContent =
    `${summary.counts.completed}/${challengeData.totalDays}`;
  document.getElementById("dashboard-problems").textContent =
    `${summary.solvedProblems}/${challengeData.totalProblems}`;
  document.getElementById("dashboard-remaining").textContent =
    `${summary.remainingProblems}/${challengeData.totalProblems}`;
  document.getElementById("dashboard-overall").textContent = `${percentageText}%`;
  document.getElementById("dashboard-streak").textContent = `${summary.streak} Days`;

  updateMilestones(summary.counts.completed);
  updateNextChallenge(summary.nextEntry);
}

function updateNextChallenge(entry) {
  const dayElement = document.getElementById("next-challenge-day");
  const problemsElement = document.getElementById("next-challenge-problems");

  if (!entry) {
    dayElement.textContent = "Challenge complete";
    problemsElement.textContent = "All 200 problems completed";
    return;
  }

  const firstProblem = entry.problems[0].number;
  const secondProblem = entry.problems[1].number;
  dayElement.textContent = `Day ${entry.day} · ${formatDate(entry.date)}`;
  problemsElement.textContent = `Problem ${firstProblem} & Problem ${secondProblem}`;
}

function formatDate(value) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(`${value}T00:00:00Z`));
}

function applyTrackerFilter(filter) {
  state.trackerFilter = filter;
  dayGrid.querySelectorAll(".day-card").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.status !== filter;
  });
  trackerAnnouncement.textContent = `${filter === "all" ? "All" : statusLabel(filter)} days shown.`;
}

function filteredJournalEntries() {
  const query = journalSearch.value.trim().toLowerCase();
  const statusFilter = journalFilter.value;
  const topic = topicFilter.value;

  return challengeData.entries.filter((entry) => {
    const status = getStatus(entry);
    const statusMatches = statusFilter === "all" || status === statusFilter;
    const topicMatches =
      topic === "all" ||
      entry.problems.some((problem) => problem.topic === topic);
    const searchableText = [
      `Day ${entry.day}`,
      entry.date,
      ...entry.problems.flatMap((problem) => [
        `Problem ${problem.number}`,
        problem.number,
        problem.title,
        problem.statement,
        problem.topic
      ])
    ].join(" ").toLowerCase();

    return statusMatches && topicMatches && searchableText.includes(query);
  });
}

function renderJournal(resetPage = true) {
  if (resetPage) {
    state.journalPage = 1;
  }

  const entries = filteredJournalEntries();
  const visibleCount = state.journalPage * JOURNAL_PAGE_SIZE;
  const visibleEntries = entries.slice(0, visibleCount);

  journalList.replaceChildren();

  visibleEntries.forEach((entry) => {
    const status = getStatus(entry);
    const article = document.createElement("article");
    article.className = "daily-entry";
    article.dataset.status = status;
    article.id = `day-${entry.day}`;
    article.innerHTML = `
      <header>
        <span>Day ${entry.day} · ${escapeHtml(formatDate(entry.date))}</span>
        <div class="entry-actions">
          <strong>${statusLabel(status)} · ${entry.solvedProblems}/${challengeData.problemsPerDay} problems</strong>
          ${entry.solvedProblems > 0 ? `<a class="share-button" href="day-${String(entry.day).padStart(2, "0")}.html">View Day ${entry.day} solutions</a>` : ""}
          ${status === "completed" ? `<button class="share-button" type="button" data-share-day="${entry.day}" aria-label="Share completed Day ${entry.day}">Share Day ${entry.day}</button>` : ""}
        </div>
      </header>
      <div class="problem-card-grid">
        ${entry.problems.map((problem) => problemCardHtml(problem, status, entry.day)).join("")}
      </div>
    `;
    journalList.appendChild(article);
  });

  journalEmpty.hidden = entries.length !== 0;
  loadMoreButton.hidden = visibleCount >= entries.length;
  loadMoreButton.textContent =
    visibleCount < entries.length
      ? `Load more (${entries.length - visibleCount} remaining)`
      : "All challenge days loaded";
}

function problemCardHtml(problem, dayStatus, day) {
  const relativeProblemUrl = `day-${String(day).padStart(2, "0")}-problem-${String((problem.number - 1) % 2 + 1).padStart(2, "0")}.html`;
  const problemUrl = challengeData.siteUrl + relativeProblemUrl;
  const linkTitle = problem.title ? escapeHtml(problem.title) : `Problem ${problem.number}`;
  const shareLinks = problem.solutionPublished && problem.sourceCode ? `<div class="problem-links"><a href="${escapeHtml(relativeProblemUrl)}">${linkTitle} solution (Day ${day}) ↗</a><button class="share-button" type="button" data-share-problem="${escapeHtml(problemUrl)}">Copy problem link</button><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(problemUrl)}">Share on LinkedIn ↗</a></div>` : "";
  const title = problem.title
    ? escapeHtml(problem.title)
    : `Problem ${problem.number}`;
  const statement = problem.statement
    ? `<p>${escapeHtml(problem.statement)}</p>`
    : `<p>${dayStatus === "upcoming" ? "Problem details pending." : "Problem details pending."}</p>`;
  const approach = problem.approach
    ? detailBlockHtml("Approach", problem.approach)
    : "";
  const difficulty = problem.difficulty
    ? `<dl><dt>Difficulty</dt><dd>${escapeHtml(problem.difficulty)}</dd></dl>`
    : "";
  const topic = problem.topic
    ? `<dl><dt>Java topic</dt><dd>${escapeHtml(problem.topic)}</dd></dl>`
    : "";
  const sourceCode = problem.solutionPublished && problem.sourceCode
    ? `<div class="code-label">Java source code</div>
       <button class="copy-button problem-copy" type="button" data-copy-target="problem-${problem.number}-code" aria-label="Copy Problem ${problem.number} Java code">Copy code</button>
       <pre><code id="problem-${problem.number}-code">${escapeHtml(problem.sourceCode)}</code></pre>`
    : `<p class="unpublished">${dayStatus === "upcoming" ? "Java solution pending." : "Java solution not published."}</p>`;
  const input = problem.input
    ? `<div class="code-label">Input</div><pre><code>${escapeHtml(problem.input)}</code></pre>`
    : "";
  const output = problem.output
    ? `<div class="code-label">Output</div><pre><code>${escapeHtml(problem.output)}</code></pre>`
    : "";
  const complexity = (problem.timeComplexity || problem.spaceComplexity)
    ? `<dl class="complexity-list">
         ${problem.timeComplexity ? `<div><dt>Time</dt><dd>${escapeHtml(problem.timeComplexity)}</dd></div>` : ""}
         ${problem.spaceComplexity ? `<div><dt>Space</dt><dd>${escapeHtml(problem.spaceComplexity)}</dd></div>` : ""}
       </dl>`
    : "";
  const learned = problem.learned
    ? detailBlockHtml("What I learned", problem.learned)
    : "";
  const links = [
    problemLinkHtml("GitHub solution", problem.githubUrl),
    problemLinkHtml("LinkedIn post", problem.linkedinUrl),
    problemLinkHtml("Official problem", problem.officialUrl)
  ].filter(Boolean).join("");

  return `
    <section class="problem-card">
      <h3>${title}</h3>
      <div class="problem-meta">${[["Problem ID",problem.problemId],["Day",problem.day ? String(problem.day).padStart(2,"0") : ""],["Topic",problem.topic],["Difficulty",problem.difficulty],["Role",problem.role]].filter(([,v])=>v).map(([k,v])=>`<span class="meta-badge"><b>${k}</b> ${escapeHtml(v)}</span>`).join("")}</div>
      ${statement}
      ${approach}
      ${sourceCode}
      ${input}${output}
      ${problem.testCases?.length ? `<details><summary>Official test cases (${problem.testCases.length})</summary>${problem.testCases.map((t,i)=>`<div class="detail-block"><span>Test ${i+1} · ${escapeHtml(t.status || "Not run")}</span><div class="code-label">Input</div><pre><code>${escapeHtml(t.input)}</code></pre><div class="code-label">Expected output</div><pre><code>${escapeHtml(t.output)}</code></pre></div>`).join("")}</details>` : ""}
      ${complexity}
      ${learned}
      ${links ? `<div class="problem-links">${links}</div>` : ""}
      ${shareLinks}
    </section>
  `;
}

function detailBlockHtml(label, value) {
  return `<div class="detail-block"><span>${escapeHtml(label)}</span><p>${escapeHtml(value)}</p></div>`;
}

function problemLinkHtml(label, url) {
  if (!isSafeHttpUrl(url)) {
    return "";
  }
  return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)} ↗</a>`;
}

function isSafeHttpUrl(value) {
  if (!value) {
    return false;
  }

  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function escapeHtml(value) {
  const element = document.createElement("div");
  element.textContent = String(value);
  return element.innerHTML;
}

function populateTopicFilter() {
  const topics = [...new Set(
    challengeData.entries.flatMap((entry) =>
      entry.problems.map((problem) => problem.topic)
    )
  )].filter(Boolean).sort();

  topicFilter.replaceChildren();
  const allOption = document.createElement("option");
  allOption.value = "all";
  allOption.textContent = "All Java topics";
  topicFilter.appendChild(allOption);

  topics.forEach((topic) => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    topicFilter.appendChild(option);
  });

  topicFilter.hidden = topics.length === 0;
}

async function copySnippet(button) {
  const target = document.getElementById(button.dataset.copyTarget);
  const text = target ? target.textContent : "";

  if (!text) {
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      fallbackCopy(text);
    }
    button.textContent = "Copied!";
  } catch (error) {
    console.warn("Code snippet could not be copied.", error);
    button.textContent = "Try again";
  }

  window.setTimeout(() => {
    button.textContent = "Copy code";
  }, 1800);
}

function fallbackCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();

  if (!copied) {
    throw new Error("Fallback copy command failed.");
  }
}

async function shareCompletedDay(day) {
  const dayNumber = String(day).padStart(2, "0");
  const url = `${challengeData.siteUrl}day-${dayNumber}.html#day-${day}`;
  const text = `JavaWithAmit — completed Day ${day} of the 100 Days Java Challenge by Shubh Gupta. #JavaWithAmit #DSAWithAmit #DSAChallenge #ProblemSolving #DataStructuresAndAlgorithms`;

  if (navigator.share) {
    try {
      await navigator.share({ title: "JavaWithAmit", text, url });
      return;
    } catch (error) {
      console.warn("Native sharing failed; opening LinkedIn sharing.", error);
    }
  }

  window.open(
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    "_blank",
    "noopener,noreferrer"
  );
}

function setupMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("primary-menu");

  toggle.addEventListener("click", () => {
    const isOpen = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    menu.classList.toggle("open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });

  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation menu");
      menu.classList.remove("open");
      document.body.classList.remove("menu-open");
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      toggle.click();
      toggle.focus();
    }
  });
}

function setupScrollEffects() {
  const header = document.querySelector(".site-header");
  const revealElements = document.querySelectorAll(".reveal");

  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 18);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("visible"));
  }
}

function initialize() {
  try {
    validateChallengeData(challengeData);
    createDayCards();
    updateProgressSummary();
    populateTopicFilter();
    renderJournal();
    setupMobileMenu();
    setupScrollEffects();

    document.getElementById("current-year").textContent = String(new Date().getFullYear());

    document.querySelectorAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => {
        document.querySelectorAll(".filter-button").forEach((item) => {
          item.classList.toggle("active", item === button);
          item.setAttribute("aria-pressed", String(item === button));
        });
        applyTrackerFilter(button.dataset.filter);
      });
    });

    journalSearch.addEventListener("input", () => renderJournal(true));
    journalFilter.addEventListener("change", () => renderJournal(true));
    topicFilter.addEventListener("change", () => renderJournal(true));
    loadMoreButton.addEventListener("click", () => {
      state.journalPage += 1;
      renderJournal(false);
    });

    resetProgressButton.addEventListener("click", () => {
      state.trackerFilter = "all";
      state.journalPage = 1;
      journalSearch.value = "";
      journalFilter.value = "all";
      topicFilter.value = "all";
      document.querySelectorAll(".filter-button").forEach((button) => {
        const active = button.dataset.filter === "all";
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      applyTrackerFilter("all");
      renderJournal(true);
      trackerAnnouncement.textContent = "Published challenge view reset.";
    });

    journalList.addEventListener("click", (event) => {
      const copyButton = event.target.closest(".problem-copy");
      if (copyButton) {
        copySnippet(copyButton);
        return;
      }

      const problemShare = event.target.closest("[data-share-problem]");
      if (problemShare) {
        const url = problemShare.dataset.shareProblem;
        Promise.resolve().then(()=>navigator.clipboard.writeText(url)).then(()=>problemShare.textContent="Copied!").catch(()=>window.prompt("Copy problem link",url));
        return;
      }
      const shareButton = event.target.closest("[data-share-day]");
      if (shareButton) {
        shareCompletedDay(Number(shareButton.dataset.shareDay));
      }
    });

    document.querySelectorAll(".copy-button:not(.problem-copy)").forEach((button) => {
      button.addEventListener("click", () => copySnippet(button));
    });

    document.documentElement.classList.add("js-ready");
  } catch (error) {
    showInitializationError(error);
  }
}

initialize();

let lastChallengeDay = window.JavaChallengeStatus.currentDay();
function refreshChallengeDay(){const day=window.JavaChallengeStatus.currentDay();if(day===lastChallengeDay)return;lastChallengeDay=day;dayGrid.replaceChildren();createDayCards();updateProgressSummary();applyTrackerFilter(state.trackerFilter);renderJournal();}
setInterval(refreshChallengeDay,1000);document.addEventListener("visibilitychange",refreshChallengeDay);
