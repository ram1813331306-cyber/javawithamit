"use strict";

const STORAGE_KEY = "javaWithAmitProgress";
const VALID_STATUSES = ["upcoming", "in-progress", "completed"];
const BASELINE_PROGRESS = Object.fromEntries(
  Array.from({ length: 10 }, (_, index) => [String(index + 1), "completed"])
);

function createProblem(number, override = {}) {
  return {
    number,
    title: override.title || "",
    statement: override.statement || override.description || "",
    description: override.description || "",
    approach: override.approach || "",
    sourceCode: override.sourceCode || override.solution || "",
    input: override.input || "",
    output: override.output || "",
    difficulty: override.difficulty || "",
    timeComplexity: override.timeComplexity || "",
    spaceComplexity: override.spaceComplexity || "",
    learned: override.learned || "",
    topic: override.topic || "",
    linkedinUrl: override.linkedinUrl || "",
    githubUrl: override.githubUrl || "",
    officialUrl: override.officialUrl || ""
  };
}

function challengeDate(day) {
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC"
  }).format(new Date(Date.UTC(2026, 11, day)));
}

// Add two verified problem details for a day by editing this object.
// Leave fields empty until the title, solution, output, and links are confirmed.
const dailyProblemOverrides = {
  // 11: {
  //   status: "upcoming",
  //   problems: [
  //     {
  //       number: 21,
  //       title: "",
  //       statement: "",
  //       approach: "",
  //       sourceCode: "",
  //       input: "",
  //       output: "",
  //       difficulty: "",
  //       timeComplexity: "",
  //       spaceComplexity: "",
  //       learned: "",
  //       topic: "",
  //       githubUrl: "",
  //       linkedinUrl: "",
  //       officialUrl: ""
  //     },
  //     { number: 22, title: "", statement: "", approach: "", sourceCode: "", input: "", output: "", difficulty: "", timeComplexity: "", spaceComplexity: "", learned: "", topic: "", githubUrl: "", linkedinUrl: "", officialUrl: "" }
  //   ]
  // }
};

const challengeEntries = Array.from({ length: 100 }, (_, index) => {
  const day = index + 1;
  const override = dailyProblemOverrides[day] || {};
  const problems = override.problems
    ? override.problems.map((problem) => createProblem(problem.number, problem))
    : [createProblem(day * 2 - 1), createProblem(day * 2)];

  return {
    day,
    date: challengeDate(day),
    status: override.status || (day <= 10 ? "completed" : "upcoming"),
    problems
  };
});

const state = {
  progress: loadProgress(),
  trackerFilter: "all"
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

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") {
      return { ...BASELINE_PROGRESS };
    }

    const validSaved = Object.fromEntries(
      Object.entries(saved).filter(([day, status]) =>
        Number.isInteger(Number(day)) &&
        Number(day) >= 1 &&
        Number(day) <= 100 &&
        VALID_STATUSES.includes(status)
      )
    );

    return { ...BASELINE_PROGRESS, ...validSaved };
  } catch (error) {
    console.warn("Saved JavaWithAmit progress could not be read.", error);
    return { ...BASELINE_PROGRESS };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch (error) {
    console.warn("JavaWithAmit progress could not be saved.", error);
  }
}

function getStatus(day) {
  return state.progress[String(day)] ||
    challengeEntries.find((entry) => entry.day === day)?.status ||
    "upcoming";
}

function statusLabel(status) {
  return status === "in-progress"
    ? "In progress"
    : status.charAt(0).toUpperCase() + status.slice(1);
}

function nextStatus(status) {
  const index = VALID_STATUSES.indexOf(status);
  return VALID_STATUSES[(index + 1) % VALID_STATUSES.length];
}

function createDayCards() {
  const fragment = document.createDocumentFragment();

  // December 1, 2026 is a Tuesday, so the first calendar cell follows Monday.
  const startSpacer = document.createElement("span");
  startSpacer.className = "calendar-spacer";
  startSpacer.setAttribute("aria-hidden", "true");
  fragment.appendChild(startSpacer);

  for (let day = 1; day <= 100; day += 1) {
    const status = getStatus(day);
    const card = document.createElement("button");
    card.type = "button";
    card.className = `day-card ${status}${day === 11 ? " next-challenge" : ""}`;
    card.dataset.day = String(day);
    card.dataset.status = status;
    card.setAttribute("aria-label", `Day ${day}: ${statusLabel(status)}${day === 11 ? ", next challenge" : ""}. Activate to change status.`);
    card.innerHTML = `<span><strong>${day}</strong><span>${statusLabel(status)}</span></span>`;
    fragment.appendChild(card);
  }

  dayGrid.appendChild(fragment);
}

function updateDayCard(card, status) {
  card.className = `day-card ${status}${card.dataset.day === "11" ? " next-challenge" : ""}`;
  card.dataset.status = status;
  card.setAttribute("aria-label", `Day ${card.dataset.day}: ${statusLabel(status)}${card.dataset.day === "11" ? ", next challenge" : ""}. Activate to change status.`);
  card.querySelector("span > span").textContent = statusLabel(status);
  card.hidden = state.trackerFilter !== "all" && state.trackerFilter !== status;
}

function calculateStreak() {
  let streak = 0;
  for (let day = 1; day <= 100; day += 1) {
    if (getStatus(day) !== "completed") {
      break;
    }
    streak += 1;
  }
  return streak;
}

function updateMilestones(completedDays) {
  document.querySelectorAll(".milestone-badge").forEach((badge) => {
    const achieved = completedDays >= Number(badge.dataset.days);
    badge.classList.toggle("achieved", achieved);
    badge.querySelector("small").textContent = achieved ? "Achieved" : "Upcoming";
  });
}

function updateProgressSummary() {
  const counts = { completed: 0, "in-progress": 0, upcoming: 0 };

  for (let day = 1; day <= 100; day += 1) {
    counts[getStatus(day)] += 1;
  }

  const percentage = counts.completed;
  const problemsSolved = counts.completed * 2;
  const remainingProblems = 200 - problemsSolved;
  const streak = calculateStreak();

  progressPercent.textContent = `${percentage}%`;
  progressBarFill.style.width = `${percentage}%`;
  progressBar.setAttribute("aria-valuenow", String(percentage));
  completedCount.textContent = String(counts.completed);
  inProgressCount.textContent = String(counts["in-progress"]);
  upcomingCount.textContent = String(counts.upcoming);

  document.getElementById("dashboard-days").textContent = `${counts.completed}/100`;
  document.getElementById("dashboard-problems").textContent = `${problemsSolved}/200`;
  document.getElementById("dashboard-overall").textContent = `${percentage}%`;
  document.getElementById("dashboard-remaining").textContent = `${remainingProblems}/200`;
  document.getElementById("dashboard-streak").textContent = `${streak} Days`;

  updateMilestones(counts.completed);
}

function applyTrackerFilter(filter) {
  state.trackerFilter = filter;
  dayGrid.querySelectorAll(".day-card").forEach((card) => {
    card.hidden = filter !== "all" && card.dataset.status !== filter;
  });
}

function handleDayClick(event) {
  const card = event.target.closest(".day-card");
  if (!card) {
    return;
  }

  const day = card.dataset.day;
  const status = nextStatus(getStatus(Number(day)));
  state.progress[day] = status;
  saveProgress();
  updateDayCard(card, status);
  updateProgressSummary();
  trackerAnnouncement.textContent = `Day ${day} changed to ${statusLabel(status)}.`;
}

function resetProgress() {
  const confirmed = window.confirm("Reset the tracker to the current 10 completed days?");
  if (!confirmed) {
    return;
  }

  state.progress = { ...BASELINE_PROGRESS };
  saveProgress();
  dayGrid.querySelectorAll(".day-card").forEach((card) => {
    updateDayCard(card, getStatus(Number(card.dataset.day)));
  });
  updateProgressSummary();
  trackerAnnouncement.textContent = "Tracker reset to 10 completed days.";
}

function renderJournal() {
  const query = journalSearch.value.trim().toLowerCase();
  const filter = journalFilter.value;
  const topic = topicFilter.value;
  const visibleEntries = challengeEntries.filter((entry) => {
    const status = getStatus(entry.day);
    const matchesFilter = filter === "all" || status === filter;
    const matchesTopic = topic === "all" ||
      entry.problems.some((problem) => problem.topic === topic);
    const problemText = entry.problems
      .map((problem) => `Problem ${problem.number} ${problem.number} ${problem.title} ${problem.statement} ${problem.topic}`)
      .join(" ");
    const searchableText = `Day ${entry.day} ${entry.date} ${problemText}`.toLowerCase();
    return matchesFilter && matchesTopic && searchableText.includes(query);
  });

  journalList.replaceChildren();

  visibleEntries.forEach((entry) => {
    const status = getStatus(entry.day);
    const article = document.createElement("article");
    article.className = "daily-entry";
    article.dataset.status = status;
    const shareButton = status === "completed"
      ? `<button class="share-button" type="button" data-share-day="${entry.day}" aria-label="Share completed Day ${entry.day}">Share Day ${entry.day}</button>`
      : "";
    article.innerHTML = `
      <header>
        <span>Day ${entry.day} · ${escapeHtml(entry.date)}</span>
        <div class="entry-actions"><strong>${statusLabel(status)}</strong>${shareButton}</div>
      </header>
      <div class="problem-card-grid">
        ${entry.problems.map(problemCardHtml).join("")}
      </div>
    `;
    journalList.appendChild(article);
  });

  journalEmpty.hidden = visibleEntries.length !== 0;
}

function problemCardHtml(problem) {
  const title = problem.title
    ? `<h3>${escapeHtml(problem.title)}</h3>`
    : `<h3>Problem ${problem.number}</h3>`;
  const statement = problem.statement
    ? `<p>${escapeHtml(problem.statement)}</p>`
    : "";
  const approach = problem.approach
    ? `<div class="detail-block"><span>My approach</span><p>${escapeHtml(problem.approach)}</p></div>`
    : "";
  const difficulty = problem.difficulty
    ? `<dl><dt>Difficulty</dt><dd>${escapeHtml(problem.difficulty)}</dd></dl>`
    : "";
  const topic = problem.topic
    ? `<dl><dt>Java topic</dt><dd>${escapeHtml(problem.topic)}</dd></dl>`
    : "";
  const sourceCode = problem.sourceCode
    ? `<div class="code-label">Java source code</div>
       <button class="copy-button problem-copy" type="button" data-copy-target="problem-${problem.number}-code" aria-label="Copy Problem ${problem.number} Java code">Copy code</button>
       <pre><code id="problem-${problem.number}-code">${escapeHtml(problem.sourceCode)}</code></pre>`
    : "";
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
    ? `<div class="detail-block"><span>What I learned</span><p>${escapeHtml(problem.learned)}</p></div>`
    : "";
  const links = [
    problemLinkHtml("GitHub solution", problem.githubUrl, "solution"),
    problemLinkHtml("LinkedIn post", problem.linkedinUrl, "post"),
    problemLinkHtml("Official problem", problem.officialUrl, "problem")
  ].filter(Boolean).join("");

  return `
    <section class="problem-card">
      ${title}
      ${statement}
      ${approach}
      ${difficulty}
      ${topic}
      ${sourceCode}
      ${input}
      ${output}
      ${complexity}
      ${learned}
      ${links ? `<div class="problem-links">${links}</div>` : ""}
    </section>
  `;
}

function problemLinkHtml(label, url, linkType) {
  if (isSafeHttpUrl(url)) {
    return `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
  }
  return "";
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
    challengeEntries.flatMap((entry) => entry.problems.map((problem) => problem.topic))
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

async function shareCompletedDay(day) {
  const url = `https://xyzcoderr.github.io/code-tapasya/#day-${day}`;
  const text = `JavaWithAmit — completed Day ${day} of the 100 Days of Java — Logic Building Challenge by Shubh Gupta.`;

  try {
    if (navigator.share) {
      await navigator.share({ title: "JavaWithAmit", text, url });
      return;
    }

    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      "_blank",
      "noopener,noreferrer"
    );
  } catch (error) {
    console.warn("Completed challenge could not be shared.", error);
  }
}

async function copySnippet(button) {
  const target = document.getElementById(button.dataset.copyTarget);
  const text = target ? target.textContent : "";
  const announcement = document.getElementById("copy-announcement");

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
    announcement.textContent = "Code snippet copied.";
  } catch (error) {
    console.warn("Code snippet could not be copied.", error);
    button.textContent = "Try again";
    announcement.textContent = "Copy failed. Select the code manually.";
  }

  window.setTimeout(() => {
    button.textContent = "Copy";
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
  createDayCards();
  updateProgressSummary();
  renderJournal();
  populateTopicFilter();
  setupMobileMenu();
  setupScrollEffects();

  document.getElementById("current-year").textContent = String(new Date().getFullYear());
  dayGrid.addEventListener("click", handleDayClick);
  document.getElementById("reset-progress").addEventListener("click", resetProgress);

  document.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-button").forEach((item) => {
        item.classList.toggle("active", item === button);
        item.setAttribute("aria-pressed", String(item === button));
      });
      applyTrackerFilter(button.dataset.filter);
    });
  });

  journalSearch.addEventListener("input", renderJournal);
  journalFilter.addEventListener("change", renderJournal);
  topicFilter.addEventListener("change", renderJournal);

  journalList.addEventListener("click", (event) => {
    const copyButton = event.target.closest(".problem-copy");
    if (copyButton) {
      copySnippet(copyButton);
      return;
    }

    const shareButton = event.target.closest("[data-share-day]");
    if (shareButton) {
      shareCompletedDay(Number(shareButton.dataset.shareDay));
    }
  });

  document.querySelectorAll(".copy-button").forEach((button) => {
    button.addEventListener("click", () => copySnippet(button));
  });
}

initialize();
