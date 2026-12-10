(function (root, factory) {
  const challengeData = factory();

  if (typeof module === "object" && module.exports) {
    module.exports = challengeData;
  }

  if (root) {
    root.JavaWithAmitChallengeData = challengeData;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  const siteUrl = "https://ram1813331306-cyber.github.io/javawithamit/";

  function challengeDate(day) {
    const date = new Date(Date.UTC(2026, 11, day));
    return date.toISOString().slice(0, 10);
  }

  function createProblem(number) {
    return {
      number,
      title: "",
      statement: "",
      approach: "",
      sourceCode: "",
      input: "",
      output: "",
      difficulty: "",
      timeComplexity: "",
      spaceComplexity: "",
      learned: "",
      topic: "",
      githubUrl: "",
      linkedinUrl: "",
      officialUrl: "",
      solutionPublished: false
    };
  }

  // Add verified details for a day here. solvedProblems may be 0, 1, or 2.
  // Keep solutionPublished false until the Java solution is verified and published.
  const dailyOverrides = {
    // 11: {
    //   solvedProblems: 0,
    //   problems: [
    //     { number: 21, title: "", statement: "", approach: "", sourceCode: "", input: "", output: "", difficulty: "", timeComplexity: "", spaceComplexity: "", learned: "", topic: "", githubUrl: "", linkedinUrl: "", officialUrl: "", solutionPublished: false },
    //     { number: 22, title: "", statement: "", approach: "", sourceCode: "", input: "", output: "", difficulty: "", timeComplexity: "", spaceComplexity: "", learned: "", topic: "", githubUrl: "", linkedinUrl: "", officialUrl: "", solutionPublished: false }
    //   ]
    // }
  };

  const entries = Array.from({ length: 100 }, (_, index) => {
    const day = index + 1;
    const override = dailyOverrides[day] || {};
    const solvedProblems = Math.min(2, Math.max(0, Number(override.solvedProblems ?? (day <= 10 ? 2 : 0))));
    const problems = override.problems
      ? override.problems.map((problem) => ({ ...createProblem(problem.number), ...problem }))
      : [createProblem(day * 2 - 1), createProblem(day * 2)];

    return {
      day,
      date: challengeDate(day),
      solvedProblems,
      problems
    };
  });

  return Object.freeze({
    participant: "Shubh Gupta",
    mentor: "Amit Kumar Ghosh Sir",
    platform: "Code Tapasya",
    siteUrl,
    linkedinUrl: "https://www.linkedin.com/in/shubh-gupta-001883396/",
    githubUrl: "https://github.com/ram1813331306-cyber",
    officialRepositoryUrl: "https://github.com/XYZcoderr/code-tapasya",
    totalDays: 100,
    problemsPerDay: 2,
    totalProblems: 200,
    entries: Object.freeze(entries)
  });
});
