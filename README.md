# JavaWithAmit — 100 Days of Java

Static participant website for **Shubh Gupta's** 100 Days of Java — Logic Building Challenge through **Code Tapasya**, mentored by **Amit Kumar Ghosh Sir**.

This is a personal learning journey, not the official Code Tapasya platform. The official challenge repository remains [XYZcoderr/code-tapasya](https://github.com/XYZcoderr/code-tapasya).

## Files

- `index.html` — main website, SEO metadata, profile section, and semantic content
- `style.css` — dark navy, cyan, and yellow responsive theme
- `challenge-data.js` — the published challenge source of truth
- `script.js` — read-only dashboard, calendar, search/filter, pagination, sharing, and copy buttons
- `generate-day-pages.js` — generates static pages for published challenge days
- `day-01.html` through `day-10.html` — static, crawlable completed-day pages
- `assets/favicon.svg` — favicon
- `assets/shubh-gupta-profile.svg` — profile illustration placeholder
- `assets/java-with-amit-og.svg` — editable 1200×630 social image source
- `assets/java-with-amit-og.png` — 1200×630 social sharing image
- `robots.txt` and `sitemap.xml` — crawler configuration

## Published challenge data

Edit `challenge-data.js`, not `script.js`, to update challenge progress.

The `entries` array contains 100 days. Each day uses `solvedProblems`:

- `0` — upcoming
- `1` — partially completed
- `2` — completed

The dashboard, calendar, journal, next challenge, and streak are calculated automatically from these values. Visitors cannot edit or reset published progress.

## Publish two problems for a day

Add a verified override in `dailyOverrides` inside `challenge-data.js`:

```javascript
11: {
  solvedProblems: 0,
  problems: [
    {
      number: 21,
      title: "Verified title",
      statement: "Verified problem statement.",
      approach: "Verified explanation of my approach.",
      sourceCode: "public class Solution { /* verified Java code */ }",
      input: "Verified input",
      output: "Verified output",
      difficulty: "Easy",
      timeComplexity: "O(n)",
      spaceComplexity: "O(1)",
      learned: "Verified learning takeaway.",
      topic: "Arrays",
      githubUrl: "https://github.com/...",
      linkedinUrl: "https://www.linkedin.com/posts/...",
      officialUrl: "https://...",
      solutionPublished: true
    },
    {
      number: 22,
      title: "Verified title",
      statement: "Verified problem statement.",
      approach: "Verified explanation of my approach.",
      sourceCode: "public class Solution { /* verified Java code */ }",
      input: "Verified input",
      output: "Verified output",
      difficulty: "Medium",
      timeComplexity: "O(n)",
      spaceComplexity: "O(n)",
      learned: "Verified learning takeaway.",
      topic: "Strings",
      githubUrl: "https://github.com/...",
      linkedinUrl: "https://www.linkedin.com/posts/...",
      officialUrl: "https://...",
      solutionPublished: true
    }
  ]
}
```

Only add verified information. Empty fields and unavailable links remain hidden. Set `solutionPublished` to `true` only when the Java source code is verified and ready to publish.

## Update progress

Change `solvedProblems` for the relevant day:

- Set `2` after both problems are solved.
- Set `1` for a partially completed day.
- Keep `0` for upcoming days.

The website automatically calculates:

- Completed days
- Problems solved
- Remaining problems
- Completion percentage
- Consecutive coding streak
- Next challenge day

## Generate static day pages

Run:

```powershell
node generate-day-pages.js
```

This generates static pages only for days with `solvedProblems > 0`, updates `sitemap.xml`, and creates internal previous/next links. Upcoming days do not receive empty pages.

## Deploy to GitHub Pages

The participant website URL is configured as:

```text
https://ram1813331306-cyber.github.io/javawithamit/
```

To deploy:

1. Commit `index.html`, `style.css`, `script.js`, `challenge-data.js`, static day pages, assets, `robots.txt`, and `sitemap.xml`.
2. Push the files to the `javawithamit` repository.
3. In GitHub repository **Settings → Pages**, deploy from the branch and root folder.
4. Run `node generate-day-pages.js` after challenge data changes.
5. Commit the regenerated day pages and sitemap.

If the GitHub Pages URL changes, update `siteUrl` in `challenge-data.js`, canonical/OG/JSON-LD values in `index.html`, `robots.txt`, and `sitemap.xml`, then regenerate day pages.

## Profile photo

`assets/shubh-gupta-profile.svg` is a branded placeholder. Replace it with a real photo while keeping the same filename, or update the `img` source in `index.html`. Do not add an unverified personal photo URL.

## Accessibility and performance

- Read-only published progress
- 10 daily entries rendered per page
- Keyboard-accessible navigation and controls
- Reduced-motion support
- Safe HTTP URL validation
- No third-party runtime dependencies
- GitHub Pages-compatible static files

## Automatic daily updates
Save solutions/Day15/Day15q1.java (and q2 when ready). Push the Java files; GitHub Actions runs node update-day.js before deployment. For local preview run the same command. Optional problem-1.json or problem-2.json beside the Java file supplies verified metadata (title, statement, topic, difficulty, approach, testCases, officialUrl). A nonempty Java class with main is treated as a submitted solution, not a verified correct answer. Never submit unfinished code. Status uses IST and refreshes in the browser.
