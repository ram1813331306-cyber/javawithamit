# JavaWithAmit – 100 Days of Java Logic Building

A responsive static participant website for **Shubh Gupta's** 100 Days of Java — Logic Building Challenge through **Code Tapasya**, mentored by **Amit Kumar Ghosh Sir**.

This website is a personal learning journey and is not the official Code Tapasya platform. The official challenge repository is [XYZcoderr/code-tapasya](https://github.com/XYZcoderr/code-tapasya).

## Files

- `index.html` — semantic page structure, SEO metadata, Open Graph tags, JSON-LD, and crawlable challenge content
- `style.css` — responsive dark navy theme, cyan links, yellow accents, glass cards, and animations
- `script.js` — challenge data, calendar tracker, dashboard, 200 problem cards, localStorage, search/filter, sharing, and copy buttons
- `assets/java-with-amit-og.svg` — local Open Graph image
- `robots.txt` — crawler instructions
- `sitemap.xml` — sitemap for search engines

## Run locally

Open `index.html` directly in a browser, or serve the folder with a local static server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Push this folder to a GitHub repository.
2. In repository **Settings → Pages**, select the branch and root folder.
3. The deployment URL is configured as `https://xyzcoderr.github.io/code-tapasya/`. Update it in `index.html`, `robots.txt`, and `sitemap.xml` if the GitHub Pages URL changes.

## Add two verified problems for a new day

Edit `dailyProblemOverrides` near the top of `script.js`. Add the day number and both verified problem objects:

```javascript
const dailyProblemOverrides = {
  11: {
    status: "upcoming",
    problems: [
      {
        number: 21,
        title: "Verified problem title",
        statement: "Verified problem statement.",
        approach: "Verified explanation of my approach.",
        sourceCode: "public class Solution { /* verified Java solution */ }",
        input: "Verified input",
        output: "Verified output",
        difficulty: "Easy",
        timeComplexity: "O(n)",
        spaceComplexity: "O(1)",
        learned: "Verified learning takeaway.",
        topic: "Arrays",
        linkedinUrl: "https://www.linkedin.com/posts/...",
        githubUrl: "https://github.com/.../",
        officialUrl: "https://..."
      },
      {
        number: 22,
        title: "Verified problem title",
        statement: "Verified problem statement.",
        approach: "Verified explanation of my approach.",
        sourceCode: "public class Solution { /* verified Java solution */ }",
        input: "Verified input",
        output: "Verified output",
        difficulty: "Medium",
        timeComplexity: "O(n)",
        spaceComplexity: "O(n)",
        learned: "Verified learning takeaway.",
        topic: "Strings",
        linkedinUrl: "https://www.linkedin.com/posts/...",
        githubUrl: "https://github.com/.../",
        officialUrl: "https://..."
      }
    ]
  }
};
```

Only add real, verified problem information. The website hides unavailable fields and links instead of showing fake data.

The challenge starts with Days 1–10 completed. Day 11 is the next challenge. The tracker uses `upcoming`, `in-progress`, and `completed` statuses. The dashboard automatically calculates days completed, problems solved (`days × 2`), remaining problems, overall progress, and the consecutive completed-day streak.

## Progress storage

Tracker choices are saved in browser `localStorage` under `javaWithAmitProgress`. Clearing browser data or using a different browser/device resets the local tracker to the current 10 completed days. Challenge data remains the source for day status and dashboard values.

## Accessibility and performance

- Semantic landmarks and headings
- Skip link and visible keyboard focus
- Accessible labels and live announcements
- Mobile navigation and reduced-motion support
- No frameworks or third-party runtime dependencies
- System font stack and lightweight vanilla JavaScript
