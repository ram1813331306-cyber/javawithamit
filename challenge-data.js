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
  "1": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 1,
        "title": "The Kingdom's Number Oracle",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-001/problem-01-The-Kingdom%27s-Number-Oracle/1-question.md",
        "topic": "Conditions and Decisions",
        "difficulty": "Beginner",
        "input": "125",
        "output": "SURPLUS",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day1q1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int n = sc.nextInt();\n\n        if (n > 0) {\n            System.out.println(\"SURPLUS\");\n        } else if (n < 0) {\n            System.out.println(\"SHORTFALL\");\n        } else {\n            System.out.println(\"BALANCED\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Compare the number with zero and select the matching status. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day01/Day1q1.java",
        "testCases": [
          {
            "input": "125",
            "output": "SURPLUS",
            "status": "Passed"
          },
          {
            "input": "-48",
            "output": "SHORTFALL",
            "status": "Passed"
          },
          {
            "input": "0",
            "output": "BALANCED",
            "status": "Passed"
          },
          {
            "input": "1",
            "output": "SURPLUS",
            "status": "Passed"
          },
          {
            "input": "-1",
            "output": "SHORTFALL",
            "status": "Passed"
          },
          {
            "input": "1000000000",
            "output": "SURPLUS",
            "status": "Passed"
          },
          {
            "input": "-1000000000",
            "output": "SHORTFALL",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D001-P01",
        "day": 1,
        "role": "Primary",
        "learned": "Learning objectives: Translate a story into precise input and output rules; Identify mutually exclusive categories; Check whether cases cover the complete input space; Handle zero as a separate boundary case; Trace an if-else chain manually"
      },
      {
        "number": 2,
        "title": "The Royal Eligibility Gate",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-001/problem-02-royal-eligibility-gate/1-question.md",
        "topic": "Conditions and Decisions",
        "difficulty": "Beginner",
        "input": "45 20 60",
        "output": "ELIGIBLE",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day1q2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int n = sc.nextInt();\n        int lower = sc.nextInt();\n        int upper = sc.nextInt();\n\n        if (n < lower) {\n            System.out.println(\"BELOW_RANGE\");\n        } else if (n > upper) {\n            System.out.println(\"ABOVE_RANGE\");\n        } else {\n            System.out.println(\"ELIGIBLE\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Compare the registration number with both inclusive limits. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day01/Day1q2.java",
        "testCases": [
          {
            "input": "45 20 60",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "20 20 60",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "60 20 60",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "19 20 60",
            "output": "BELOW_RANGE",
            "status": "Passed"
          },
          {
            "input": "61 20 60",
            "output": "ABOVE_RANGE",
            "status": "Passed"
          },
          {
            "input": "20 20 20",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "19 20 20",
            "output": "BELOW_RANGE",
            "status": "Passed"
          },
          {
            "input": "21 20 20",
            "output": "ABOVE_RANGE",
            "status": "Passed"
          },
          {
            "input": "-5 -10 0",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "0 -10 0",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "-11 -10 0",
            "output": "BELOW_RANGE",
            "status": "Passed"
          },
          {
            "input": "1 -10 0",
            "output": "ABOVE_RANGE",
            "status": "Passed"
          },
          {
            "input": "1000000000 -1000000000 1000000000",
            "output": "ELIGIBLE",
            "status": "Passed"
          },
          {
            "input": "-1000000000 -1000000000 1000000000",
            "output": "ELIGIBLE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D001-P02",
        "day": 1,
        "role": "Challenge Extension",
        "learned": "Learning objectives: Interpret whether interval endpoints are included; Distinguish < from <= and > from >=; Classify a value below, inside, or above an interval; Use constraints to understand valid input assumptions; Design tests for exact boundaries and adjacent values"
      }
    ]
  },
  "2": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 3,
        "title": "The Skywatcher's Missing Day",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-002/problem-01-skywatchers-missing-day/1-question.md",
        "topic": "Multiple Conditions",
        "difficulty": "Beginner",
        "input": "2024",
        "output": "LEAP_YEAR",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day2q1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int year = sc.nextInt();\n\n        if (year % 400 == 0 || (year % 4 == 0 && year % 100 != 0)) {\n            System.out.println(\"LEAP_YEAR\");\n        } else {\n            System.out.println(\"COMMON_YEAR\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Apply the divisible-by-400 exception and the divisible-by-4 but not 100 rule. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day02/Day2q1.java",
        "testCases": [
          {
            "input": "2024",
            "output": "LEAP_YEAR",
            "status": "Passed"
          },
          {
            "input": "2023",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "1900",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "2000",
            "output": "LEAP_YEAR",
            "status": "Passed"
          },
          {
            "input": "2100",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "2400",
            "output": "LEAP_YEAR",
            "status": "Passed"
          },
          {
            "input": "4",
            "output": "LEAP_YEAR",
            "status": "Passed"
          },
          {
            "input": "1",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "100",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "400",
            "output": "LEAP_YEAR",
            "status": "Passed"
          },
          {
            "input": "9999",
            "output": "COMMON_YEAR",
            "status": "Passed"
          },
          {
            "input": "100000",
            "output": "LEAP_YEAR",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D002-P01",
        "day": 2,
        "role": "Primary",
        "learned": "Learning objectives: Translate a rule with exceptions into Boolean logic; Use modulo to test divisibility; Combine conditions using AND and OR; Handle century-year exceptions; Explain decision-tree ordering; Design tests for incomplete implementations"
      },
      {
        "number": 4,
        "title": "The Calendar Cartographer's Ledger",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-002/problem-02-calendar-cartographers-ledger/1-question.md",
        "topic": "Multiple Conditions",
        "difficulty": "Beginner",
        "input": "2020 2025",
        "output": "2",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day2q2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int start = sc.nextInt() - 1;\n        int end = sc.nextInt();\n\n        int beforeStart = start / 4 - start / 100 + start / 400;\n        int throughEnd = end / 4 - end / 100 + end / 400;\n\n        System.out.println(throughEnd - beforeStart);\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Count leap years through each endpoint using division and subtract the count before the start. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day02/Day2q2.java",
        "testCases": [
          {
            "input": "2020 2025",
            "output": "2",
            "status": "Passed"
          },
          {
            "input": "1899 1901",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "1999 2001",
            "output": "1",
            "status": "Passed"
          },
          {
            "input": "2021 2023",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "2024 2024",
            "output": "1",
            "status": "Passed"
          },
          {
            "input": "2023 2023",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "2000 2000",
            "output": "1",
            "status": "Passed"
          },
          {
            "input": "1900 1900",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "2000 2400",
            "output": "98",
            "status": "Passed"
          },
          {
            "input": "1 4",
            "output": "1",
            "status": "Passed"
          },
          {
            "input": "1 3",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "9996 10000",
            "output": "2",
            "status": "Passed"
          },
          {
            "input": "1 100000",
            "output": "24250",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D002-P02",
        "day": 2,
        "role": "Challenge Extension",
        "learned": "Learning objectives: Reuse a decision rule across a range; Traverse an inclusive integer interval; Maintain a counter based on a Boolean condition; Handle single-element ranges; Explain why every year is visited exactly once; Analyze iteration cost; Recognize when a mathematical formula may be preferable"
      }
    ]
  },
  "3": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 5,
        "title": "The Signal Engineer's Compatibility Test",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-003/problem-01-signal-engineers-compatibility-test/1-question.md",
        "topic": "Divisibility",
        "difficulty": "Beginner",
        "input": "105 3\n3 5 7",
        "output": "COMPATIBLE",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day3q1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int n = sc.nextInt();\n        int k = sc.nextInt();\n        boolean compatible = true;\n\n        for (int i = 0; i < k; i++) {\n            int divisor = sc.nextInt();\n            if (n % divisor != 0) {\n                compatible = false;\n            }\n        }\n\n        if (compatible) {\n            System.out.println(\"COMPATIBLE\");\n        } else {\n            System.out.println(\"NOT_COMPATIBLE\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Read every divisor and keep a flag indicating whether all divide the number. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(K)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day03/Day3q1.java",
        "testCases": [
          {
            "input": "105 3\n3 5 7",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "60 3\n2 3 7",
            "output": "NOT_COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "35 3\n2 5 7",
            "output": "NOT_COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "81 1\n9",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "37 2\n1 37",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "100 3\n2 4 5",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "100 3\n2 3 5",
            "output": "NOT_COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "49 2\n7 7",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "1 2\n1 1",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "999999937 1\n2",
            "output": "NOT_COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "1000000000 2\n10 1000000000",
            "output": "COMPATIBLE",
            "status": "Passed"
          },
          {
            "input": "1000000000 2\n3 5",
            "output": "NOT_COMPATIBLE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D003-P01",
        "day": 3,
        "role": "Primary",
        "learned": "Learning objectives: Check divisibility using remainder; Translate every into logical AND; Process a variable number of requirements; Maintain an all-checks Boolean state; Avoid overwriting an earlier failure; Design tests distinguishing AND from OR"
      },
      {
        "number": 6,
        "title": "The Greenhouse's Harvest Selection",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-003/problem-02-greenhouses-harvest-selection/1-question.md",
        "topic": "Divisibility",
        "difficulty": "Beginner",
        "input": "1 50 3 5",
        "output": "15 30 45",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day3q2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int left = sc.nextInt();\n        int right = sc.nextInt();\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        boolean first = true;\n\n        for (int i = left; i <= right; i++) {\n            if (i % a == 0 && i % b == 0) {\n                if (!first) {\n                    System.out.print(\" \");\n                }\n                System.out.print(i);\n                first = false;\n            }\n        }\n\n        if (first) {\n            System.out.print(\"NONE\");\n        }\n        System.out.println();\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Scan the inclusive interval and print values divisible by both divisors; print NONE if no match exists. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(R-L+1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day03/Day3q2.java",
        "testCases": [
          {
            "input": "1 50 3 5",
            "output": "15 30 45",
            "status": "Passed"
          },
          {
            "input": "10 20 4 7",
            "output": "NONE",
            "status": "Passed"
          },
          {
            "input": "20 30 5 6",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "12 12 3 4",
            "output": "12",
            "status": "Passed"
          },
          {
            "input": "1 10 1 3",
            "output": "3 6 9",
            "status": "Passed"
          },
          {
            "input": "1 20 2 4",
            "output": "4 8 12 16 20",
            "status": "Passed"
          },
          {
            "input": "1 30 4 6",
            "output": "12 24",
            "status": "Passed"
          },
          {
            "input": "14 14 2 7",
            "output": "14",
            "status": "Passed"
          },
          {
            "input": "15 30 5 6",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "16 30 5 6",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "1 10 11 13",
            "output": "NONE",
            "status": "Passed"
          },
          {
            "input": "99990 100000 2 5",
            "output": "99990 100000",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D003-P02",
        "day": 3,
        "role": "Challenge Extension",
        "learned": "Learning objectives: Combine multiple divisibility conditions; Use AND when every requirement must pass; Traverse an inclusive integer range; Print each qualifying value exactly once; Detect an empty result; Explain sorted output from traversal order; Connect common multiples to least common multiple"
      }
    ]
  },
  "4": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 7,
        "title": "The Twin Engines' Performance Trial",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-004/problem-01-twin-engines-performance-trial/1-question.md",
        "topic": "Comparison Logic",
        "difficulty": "Beginner",
        "input": "18 12",
        "output": "ENGINE_A",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day4q1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n\n        if (a > b) {\n            System.out.println(\"ENGINE_A\");\n        } else if (a < b) {\n            System.out.println(\"ENGINE_B\");\n        } else {\n            System.out.println(\"TIE\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Compare both scores and handle equality separately. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day04/Day4q1.java",
        "testCases": [
          {
            "input": "18 12",
            "output": "ENGINE_A",
            "status": "Passed"
          },
          {
            "input": "7 15",
            "output": "ENGINE_B",
            "status": "Passed"
          },
          {
            "input": "9 9",
            "output": "TIE",
            "status": "Passed"
          },
          {
            "input": "-4 -9",
            "output": "ENGINE_A",
            "status": "Passed"
          },
          {
            "input": "-9 -4",
            "output": "ENGINE_B",
            "status": "Passed"
          },
          {
            "input": "0 0",
            "output": "TIE",
            "status": "Passed"
          },
          {
            "input": "0 -1",
            "output": "ENGINE_A",
            "status": "Passed"
          },
          {
            "input": "-1 0",
            "output": "ENGINE_B",
            "status": "Passed"
          },
          {
            "input": "1000000000 -1000000000",
            "output": "ENGINE_A",
            "status": "Passed"
          },
          {
            "input": "-1000000000 1000000000",
            "output": "ENGINE_B",
            "status": "Passed"
          },
          {
            "input": "1 2",
            "output": "ENGINE_B",
            "status": "Passed"
          },
          {
            "input": "2 1",
            "output": "ENGINE_A",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D004-P01",
        "day": 4,
        "role": "Primary",
        "learned": "Learning objectives: Compare two signed integers precisely; Handle greater-than, less-than, and equality cases; Build mutually exclusive conditional branches; Test negative and boundary values"
      },
      {
        "number": 8,
        "title": "The Championship Scoreboard",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-004/problem-02-championship-scoreboard/1-question.md",
        "topic": "Comparison Logic",
        "difficulty": "Beginner",
        "input": "92 85 78",
        "output": "92\n1",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day4q2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int a = sc.nextInt();\n        int b = sc.nextInt();\n        int c = sc.nextInt();\n\n        int max = Math.max(a, Math.max(b, c));\n        int count = 0;\n\n        if (a == max) {\n            count++;\n        }\n        if (b == max) {\n            count++;\n        }\n        if (c == max) {\n            count++;\n        }\n\n        System.out.println(max);\n        System.out.println(count);\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Find the maximum score and count how many scores equal it. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day04/Day4q2.java",
        "testCases": [
          {
            "input": "92 85 78",
            "output": "92\n1",
            "status": "Passed"
          },
          {
            "input": "76 91 91",
            "output": "91\n2",
            "status": "Passed"
          },
          {
            "input": "88 88 88",
            "output": "88\n3",
            "status": "Passed"
          },
          {
            "input": "-5 -2 -9",
            "output": "-2\n1",
            "status": "Passed"
          },
          {
            "input": "4 9 2",
            "output": "9\n1",
            "status": "Passed"
          },
          {
            "input": "9 4 9",
            "output": "9\n2",
            "status": "Passed"
          },
          {
            "input": "4 9 9",
            "output": "9\n2",
            "status": "Passed"
          },
          {
            "input": "0 0 -1",
            "output": "0\n2",
            "status": "Passed"
          },
          {
            "input": "-1 -1 -1",
            "output": "-1\n3",
            "status": "Passed"
          },
          {
            "input": "1000000000 999999999 1000000000",
            "output": "1000000000\n2",
            "status": "Passed"
          },
          {
            "input": "-1000000000 -999999999 -1000000000",
            "output": "-999999999\n1",
            "status": "Passed"
          },
          {
            "input": "5 6 7",
            "output": "7\n1",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D004-P02",
        "day": 4,
        "role": "Challenge Extension",
        "learned": "Learning objectives: Find a maximum without sorting; Count values tied at a maximum; Separate maximum selection from tie counting; Handle negative and boundary values"
      }
    ]
  },
  "5": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 9,
        "title": "The Lighthouse's Storm-Signal Console",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-005/problem-01-lighthouse-storm-signal/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "1 1 0 0",
        "output": "ACTIVATE",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day5q1 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int p = sc.nextInt();\n        int t = sc.nextInt();\n        int d = sc.nextInt();\n        int m = sc.nextInt();\n\n        if (p == 1 && (t == 1 || d == 1) && m == 0) {\n            System.out.println(\"ACTIVATE\");\n        } else {\n            System.out.println(\"STANDBY\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Require power, at least one signal condition, and no maintenance flag. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day05/Day5q1.java",
        "testCases": [
          {
            "input": "1 1 0 0",
            "output": "ACTIVATE",
            "status": "Passed"
          },
          {
            "input": "1 0 1 0",
            "output": "ACTIVATE",
            "status": "Passed"
          },
          {
            "input": "1 1 1 0",
            "output": "ACTIVATE",
            "status": "Passed"
          },
          {
            "input": "1 0 0 0",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 1 0 0",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 0 1 0",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 1 1 0",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "1 1 0 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "1 0 1 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "1 1 1 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 0 0 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 0 0 0",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 1 0 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "0 0 1 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "1 0 0 1",
            "output": "STANDBY",
            "status": "Passed"
          },
          {
            "input": "1 1 0 0",
            "output": "ACTIVATE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D005-P01",
        "day": 5,
        "role": "",
        "learned": "Learning objectives: boolean_values; logical_and; logical_or; logical_not; parentheses_and_grouping; compound_conditions"
      },
      {
        "number": 10,
        "title": "The Clockwork Citadel's Three-Gate Protocol",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-005/problem-02-clockwork-citadel-gate/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "1 1 0 0 0",
        "output": "UNLOCK",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day5q2 {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n\n        int k = sc.nextInt();\n        int b = sc.nextInt();\n        int e = sc.nextInt();\n        int o = sc.nextInt();\n        int l = sc.nextInt();\n\n        if (l == 0 && ((k == 1 && b == 1) || (e == 1 && o == 1))) {\n            System.out.println(\"UNLOCK\");\n        } else {\n            System.out.println(\"REMAIN_LOCKED\");\n        }\n\n        sc.close();\n    }\n}\n",
        "solutionPublished": true,
        "approach": "Check the lock flag first and require either valid pair of gate conditions. (AI-assisted practice reconstruction; not an original historical submission.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day05/Day5q2.java",
        "testCases": [
          {
            "input": "1 1 0 0 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "0 0 1 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "1 0 1 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "0 1 0 0 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 0 0 0 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "0 0 1 0 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "0 0 0 1 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 1 0 0 1",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "0 0 1 1 1",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 1 1 1 1",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 0 1 0 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "0 1 0 1 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 1 0 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "0 1 1 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "1 0 1 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "0 0 0 0 0",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "1 1 1 0 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "0 0 1 1 0",
            "output": "UNLOCK",
            "status": "Passed"
          },
          {
            "input": "1 0 0 1 1",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          },
          {
            "input": "0 1 1 0 1",
            "output": "REMAIN_LOCKED",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D005-P02",
        "day": 5,
        "role": "",
        "learned": "Learning objectives: boolean_values; logical_and; logical_or; logical_not; parentheses_and_grouping; compound_conditions"
      }
    ]
  },
  "6": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 11,
        "title": "The Aurora Rescue Drone's Launch Check",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-006/problem-01-aurora-rescue-drone-launch-check/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "35 30 80",
        "output": "LAUNCH",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day6q1{\n    public static void main(String[] args) {\n        Scanner sc= new Scanner(System.in);\n\n        int charge = sc.nextInt();\n        int minimumSafe = sc.nextInt();\n        int maxmumSafe = sc.nextInt();\n\n        if(charge>=minimumSafe && charge<=maxmumSafe){\n            System.out.println(\"LAUNCH\");\n        }\n        else{\n            System.out.println(\"HOLD\");\n        }\n\n        sc.close();\n    }\n}",
        "solutionPublished": true,
        "approach": "Check whether charge lies within both inclusive safety limits.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day06/Day6q1.java",
        "testCases": [
          {
            "input": "35 30 80",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "30 30 80",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "80 30 80",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "29 30 80",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "81 30 80",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "0 0 100",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "100 0 100",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "0 1 100",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "100 0 99",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "50 50 50",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "49 50 50",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "51 50 50",
            "output": "HOLD",
            "status": "Passed"
          },
          {
            "input": "1 1 1",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "99 99 100",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "100 99 100",
            "output": "LAUNCH",
            "status": "Passed"
          },
          {
            "input": "0 0 0",
            "output": "LAUNCH",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D006-P01",
        "day": 6,
        "role": "",
        "learned": "Learning objectives: inclusive_boundaries; exclusive_boundaries; interval_membership; relational_operators; boundary_value_testing"
      },
      {
        "number": 12,
        "title": "The Midnight Museum's Entry Window",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-006/problem-02-midnight-museum-entry-window/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "540 540 600",
        "output": "ADMIT",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day6q2{\n    public static void main(String[] args) {\n        Scanner sc= new Scanner(System.in);\n\n        int entryMinute = sc.nextInt();\n        int openingMinute = sc.nextInt();\n        int closingMinute = sc.nextInt();\n\n        if(entryMinute>=openingMinute && entryMinute<closingMinute){\n            System.out.println(\"ADMIT\");\n        }\n        else{\n            System.out.println(\"WAIT\");\n        }\n\n        sc.close();\n    }\n}",
        "solutionPublished": true,
        "approach": "Admit only when entry is at or after opening and strictly before closing.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day06/Day6q2.java",
        "testCases": [
          {
            "input": "540 540 600",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "599 540 600",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "600 540 600",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "539 540 600",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "720 600 780",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "600 600 780",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "779 600 780",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "780 600 780",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "0 0 1",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "1 0 1",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "1438 1400 1439",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "1439 1400 1439",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "100 100 101",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "99 100 101",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "101 100 101",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "700 600 700",
            "output": "WAIT",
            "status": "Passed"
          },
          {
            "input": "601 600 700",
            "output": "ADMIT",
            "status": "Passed"
          },
          {
            "input": "699 600 700",
            "output": "ADMIT",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D006-P02",
        "day": 6,
        "role": "",
        "learned": "Learning objectives: inclusive_boundaries; exclusive_boundaries; interval_membership; relational_operators; boundary_value_testing"
      }
    ]
  },
  "7": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 13,
        "title": "The Skyrail Courier Guild's Cargo Insurance",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-007/problem-01-skyrail-cargo-insurance/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "1",
        "output": "12",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day7q1 {\n    public static void main(String[] args) {\n        Scanner sc= new Scanner(System.in);\n\n        int mass = sc.nextInt();\n\n        if(mass<=10 ){\n            System.out.println(\"12\");\n        }\n        if(mass>10 && mass<=50 ){\n            System.out.println(\"30\");\n        }\n        if(mass>50 ){\n            System.out.println(\"65\");\n        }\n    \n\n        sc.close();\n    }\n    \n}\n",
        "solutionPublished": true,
        "approach": "Select the fixed insurance fee using the mass thresholds 10 and 50.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day07/Day7q1.java",
        "testCases": [
          {
            "input": "1",
            "output": "12",
            "status": "Passed"
          },
          {
            "input": "7",
            "output": "12",
            "status": "Passed"
          },
          {
            "input": "10",
            "output": "12",
            "status": "Passed"
          },
          {
            "input": "11",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "25",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "50",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "51",
            "output": "65",
            "status": "Passed"
          },
          {
            "input": "100",
            "output": "65",
            "status": "Passed"
          },
          {
            "input": "1000000",
            "output": "65",
            "status": "Passed"
          },
          {
            "input": "9",
            "output": "12",
            "status": "Passed"
          },
          {
            "input": "49",
            "output": "30",
            "status": "Passed"
          },
          {
            "input": "52",
            "output": "65",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D007-P01",
        "day": 7,
        "role": "",
        "learned": "Learning objectives: ordered_conditional_branches; threshold_classification; interval_partitioning; flat_tier_pricing; progressive_pricing; boundary_testing"
      },
      {
        "number": 14,
        "title": "The Undersea City's Water Conservation Bill",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-007/problem-02-undersea-city-water-bill/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "0",
        "output": "0",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day7q2 {\n    public static void main(String[] args) {\n        Scanner sc= new Scanner(System.in);\n\n        int units = sc.nextInt();\n        long bill;\n\n        if(units<=100 ){\n            bill = units * 2;\n        }\n        \n        else if(units<=200){\n            bill = 200 + (units - 100 ) * 3;    \n        }\n        else{\n            bill = 500 + (units - 200) * 5;\n        }\n        \n        System.out.println(bill);\n    \n        sc.close();\n    }\n    \n\n\n    }\n    \n\n",
        "solutionPublished": true,
        "approach": "Calculate the progressive bill using the first 100 units, next 100 units and remaining units.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day07/Day7q2.java",
        "testCases": [
          {
            "input": "0",
            "output": "0",
            "status": "Passed"
          },
          {
            "input": "1",
            "output": "2",
            "status": "Passed"
          },
          {
            "input": "50",
            "output": "100",
            "status": "Passed"
          },
          {
            "input": "99",
            "output": "198",
            "status": "Passed"
          },
          {
            "input": "100",
            "output": "200",
            "status": "Passed"
          },
          {
            "input": "101",
            "output": "203",
            "status": "Passed"
          },
          {
            "input": "150",
            "output": "350",
            "status": "Passed"
          },
          {
            "input": "199",
            "output": "497",
            "status": "Passed"
          },
          {
            "input": "200",
            "output": "500",
            "status": "Passed"
          },
          {
            "input": "201",
            "output": "505",
            "status": "Passed"
          },
          {
            "input": "250",
            "output": "750",
            "status": "Passed"
          },
          {
            "input": "100000",
            "output": "499500",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D007-P02",
        "day": 7,
        "role": "",
        "learned": "Learning objectives: ordered_conditional_branches; threshold_classification; interval_partitioning; flat_tier_pricing; progressive_pricing; boundary_testing"
      }
    ]
  },
  "8": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 15,
        "title": "The Asteria Observatory's Signal Classification",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-008/problem-01-asteria-observatory-signal-classifier/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "0",
        "output": "WEAK",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day8q1 {\n    public static void main(String[] args) {\n        \n        Scanner sc= new Scanner(System.in);\n\n        int strength = sc.nextInt();\n\n        if(strength < 30 ){\n            System.out.println(\"WEAK\");\n        }\n        else if(strength <= 70){\n            System.out.println(\"STABLE\");   \n        }\n        else{\n            System.out.println(\"STRONG\");\n        }\n    \n        sc.close();\n    }\n    \n}\n",
        "solutionPublished": true,
        "approach": "Classify signal strength using the thresholds 30 and 70.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day08/Day8q1.java",
        "testCases": [
          {
            "input": "0",
            "output": "WEAK",
            "status": "Passed"
          },
          {
            "input": "1",
            "output": "WEAK",
            "status": "Passed"
          },
          {
            "input": "29",
            "output": "WEAK",
            "status": "Passed"
          },
          {
            "input": "30",
            "output": "STABLE",
            "status": "Passed"
          },
          {
            "input": "31",
            "output": "STABLE",
            "status": "Passed"
          },
          {
            "input": "50",
            "output": "STABLE",
            "status": "Passed"
          },
          {
            "input": "69",
            "output": "STABLE",
            "status": "Passed"
          },
          {
            "input": "70",
            "output": "STABLE",
            "status": "Passed"
          },
          {
            "input": "71",
            "output": "STRONG",
            "status": "Passed"
          },
          {
            "input": "99",
            "output": "STRONG",
            "status": "Passed"
          },
          {
            "input": "100",
            "output": "STRONG",
            "status": "Passed"
          },
          {
            "input": "55",
            "output": "STABLE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D008-P01",
        "day": 8,
        "role": "",
        "learned": "Learning objectives: domain_partitioning; mutually_exclusive_categories; exhaustive_categories; ordered_conditional_branches; inclusive_and_exclusive_boundaries; classification_testing"
      },
      {
        "number": 16,
        "title": "The Kingdom of Veloria's Citizen Records",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-008/problem-02-kingdom-of-veloria-citizen-records/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "0",
        "output": "CHILD",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day8q2 {\n    public static void main(String[] args) {\n        \n        Scanner sc= new Scanner(System.in);\n\n        int age = sc.nextInt();\n\n        if(age < 13 ){\n            System.out.println(\"CHILD\");\n        }\n        else if(age <= 19){\n            System.out.println(\"TEENAGER\");   \n        }\n        else if(age <= 59){\n            System.out.println(\"ADULT\");\n        }\n        else{\n            System.out.println(\"ELDER\");\n        }\n    \n        sc.close();\n    }\n    \n}\n",
        "solutionPublished": true,
        "approach": "Classify age using the boundaries 13, 20 and 60.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day08/Day8q2.java",
        "testCases": [
          {
            "input": "0",
            "output": "CHILD",
            "status": "Passed"
          },
          {
            "input": "1",
            "output": "CHILD",
            "status": "Passed"
          },
          {
            "input": "12",
            "output": "CHILD",
            "status": "Passed"
          },
          {
            "input": "13",
            "output": "TEENAGER",
            "status": "Passed"
          },
          {
            "input": "14",
            "output": "TEENAGER",
            "status": "Passed"
          },
          {
            "input": "19",
            "output": "TEENAGER",
            "status": "Passed"
          },
          {
            "input": "20",
            "output": "ADULT",
            "status": "Passed"
          },
          {
            "input": "21",
            "output": "ADULT",
            "status": "Passed"
          },
          {
            "input": "42",
            "output": "ADULT",
            "status": "Passed"
          },
          {
            "input": "59",
            "output": "ADULT",
            "status": "Passed"
          },
          {
            "input": "60",
            "output": "ELDER",
            "status": "Passed"
          },
          {
            "input": "61",
            "output": "ELDER",
            "status": "Passed"
          },
          {
            "input": "119",
            "output": "ELDER",
            "status": "Passed"
          },
          {
            "input": "120",
            "output": "ELDER",
            "status": "Passed"
          },
          {
            "input": "10",
            "output": "CHILD",
            "status": "Passed"
          },
          {
            "input": "25",
            "output": "ADULT",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D008-P02",
        "day": 8,
        "role": "",
        "learned": "Learning objectives: domain_partitioning; mutually_exclusive_categories; exhaustive_categories; ordered_conditional_branches; inclusive_and_exclusive_boundaries; classification_testing"
      }
    ]
  },
  "9": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 17,
        "title": "The Moonbase Rover's Mission Decision Tree",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-009/problem-01-moonbase-rover/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "0 CLEAR 1",
        "output": "RETURN_TO_BASE",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day9q1 {\n    public static void main(String[] args) {\n        \n        Scanner sc= new Scanner(System.in);\n\n        int    B = sc.nextInt();\n        String T = sc.next();\n        int    S = sc.nextInt();\n\n        if(B < 20 ){\n            System.out.println(\"RETURN_TO_BASE\");\n        }\n        else if(T.equals(\"STORM\")){\n            System.out.println(\"SHELTER\");   \n        }\n        else if(T.equals(\"ROCKY\")){\n            if(S==1){\n                System.out.println(\"PROCEED_SLOWLY\");\n\n            }\n            else{\n                System.out.println(\"SHELTER\");\n            }\n        }\n        else if(T.equals(\"CLEAR\")){\n            if(B >= 60){\n                System.out.println(\"EXPLORE\");\n\n            }\n            else{\n                System.out.println(\"PROCEED_CAUTIOUSLY\");\n            }\n\n        }\n    \n        sc.close();\n    }\n    \n}\n\n    ",
        "solutionPublished": true,
        "approach": "Prioritize low battery, then terrain and sensor status; use battery threshold 60 on clear terrain. (Output spelling corrected.)",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day09/Day9q1.java",
        "testCases": [
          {
            "input": "0 CLEAR 1",
            "output": "RETURN_TO_BASE",
            "status": "Passed"
          },
          {
            "input": "19 STORM 0",
            "output": "RETURN_TO_BASE",
            "status": "Passed"
          },
          {
            "input": "20 STORM 1",
            "output": "SHELTER",
            "status": "Passed"
          },
          {
            "input": "100 STORM 1",
            "output": "SHELTER",
            "status": "Passed"
          },
          {
            "input": "75 ROCKY 1",
            "output": "PROCEED_SLOWLY",
            "status": "Passed"
          },
          {
            "input": "55 ROCKY 0",
            "output": "SHELTER",
            "status": "Passed"
          },
          {
            "input": "20 ROCKY 1",
            "output": "PROCEED_SLOWLY",
            "status": "Passed"
          },
          {
            "input": "59 CLEAR 1",
            "output": "PROCEED_CAUTIOUSLY",
            "status": "Passed"
          },
          {
            "input": "60 CLEAR 1",
            "output": "EXPLORE",
            "status": "Passed"
          },
          {
            "input": "100 CLEAR 0",
            "output": "EXPLORE",
            "status": "Passed"
          },
          {
            "input": "20 CLEAR 1",
            "output": "PROCEED_CAUTIOUSLY",
            "status": "Passed"
          },
          {
            "input": "19 CLEAR 0",
            "output": "RETURN_TO_BASE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D009-P01",
        "day": 9,
        "role": "",
        "learned": "Learning objectives: decision trees; ordered decisions; nested if-else; priority rules; boundary-value analysis"
      },
      {
        "number": 18,
        "title": "The Skyport's Autonomous Baggage Routing System",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-009/problem-02-skyport-baggage-routing/1-question.md",
        "topic": "",
        "difficulty": "Beginner",
        "input": "0 0 DOMESTIC 0",
        "output": "MANUAL_INSPECTION",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day9q2 {\n    public static void main(String[] args) {\n        \n        Scanner sc= new Scanner(System.in);\n\n        int    S = sc.nextInt();\n        int    O = sc.nextInt();\n        String D = sc.next();\n        int    F = sc.nextInt();\n\n        if(S == 0 ){\n            System.out.println(\"MANUAL_INSPECTION\");\n        }\n        else if(O == 1){\n            System.out.println(\"SPECIAL_BELT\");   \n        }\n        else if(D.equals(\"INTERNATIONAL\")){\n                System.out.println(\"CUSTOMS_BELT\");\n            }\n        \n        else if(D.equals(\"DOMESTIC\")){\n            if(F == 1){\n                System.out.println(\"CARE_HANDLING_BELT\");\n            }\n            else{\n                System.out.println(\"STANDARD_BELT\");\n            }\n        }\n        sc.close();\n\n    }\n\n}\n    \n\n",
        "solutionPublished": true,
        "approach": "Prioritize scan failure, oversized baggage, international routing, then domestic fragility.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day09/Day9q2.java",
        "testCases": [
          {
            "input": "0 0 DOMESTIC 0",
            "output": "MANUAL_INSPECTION",
            "status": "Passed"
          },
          {
            "input": "0 1 INTERNATIONAL 1",
            "output": "MANUAL_INSPECTION",
            "status": "Passed"
          },
          {
            "input": "1 1 DOMESTIC 1",
            "output": "SPECIAL_BELT",
            "status": "Passed"
          },
          {
            "input": "1 1 INTERNATIONAL 0",
            "output": "SPECIAL_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 INTERNATIONAL 0",
            "output": "CUSTOMS_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 INTERNATIONAL 1",
            "output": "CUSTOMS_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 DOMESTIC 1",
            "output": "CARE_HANDLING_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 DOMESTIC 0",
            "output": "STANDARD_BELT",
            "status": "Passed"
          },
          {
            "input": "0 1 DOMESTIC 0",
            "output": "MANUAL_INSPECTION",
            "status": "Passed"
          },
          {
            "input": "1 1 DOMESTIC 0",
            "output": "SPECIAL_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 INTERNATIONAL 1",
            "output": "CUSTOMS_BELT",
            "status": "Passed"
          },
          {
            "input": "1 0 DOMESTIC 1",
            "output": "CARE_HANDLING_BELT",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D009-P02",
        "day": 9,
        "role": "",
        "learned": "Learning objectives: decision trees; ordered routing; nested if-else; priority rules; branch coverage"
      }
    ]
  },
  "10": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 19,
        "title": "The Orion Relief Network's Emergency Dispatch",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-010/problem-01-orion-relief-dispatch/1-question.md",
        "topic": "",
        "difficulty": "Beginner To Intermediate",
        "input": "0 1 0 1",
        "output": "INVALID_REQUEST",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day10q1 {\n    public static void main(String[] args) {\n        \n        Scanner sc= new Scanner(System.in);\n\n        int E = sc.nextInt();\n        int D = sc.nextInt();\n        int F = sc.nextInt();\n        int P = sc.nextInt();\n\n        if (E < 1 || E > 5 ){\n            System.out.println(\"INVALID_REQUEST\");\n        }\n        else if (D == 0){\n            System.out.println(\"DEPOT_UNAVAILABLE\");   \n        }\n        else if (E == 5){\n            System.out.println(\"CRITICAL_RESPONSE\");\n        }\n        else if (F == 1){\n            System.out.println(\"FLOOD_RESPONSE\");\n        }\n        else if (E >= 3 && P == 1){\n            System.out.println(\"PRIORITY_RESPONSE\");\n        }\n        else {\n            System.out.println(\"STANDARD_RESPONSE\");\n            \n        }\n\n        \n        sc.close();\n\n    }\n\n}\n    \n\n",
        "solutionPublished": true,
        "approach": "Check emergency validity and depot availability before critical, flood and priority rules.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day10/Day10q1.java",
        "testCases": [
          {
            "input": "0 1 0 1",
            "output": "INVALID_REQUEST",
            "status": "Passed"
          },
          {
            "input": "-10 1 0 0",
            "output": "INVALID_REQUEST",
            "status": "Passed"
          },
          {
            "input": "1 1 0 0",
            "output": "STANDARD_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "3 0 1 1",
            "output": "DEPOT_UNAVAILABLE",
            "status": "Passed"
          },
          {
            "input": "5 1 1 1",
            "output": "CRITICAL_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "4 1 1 0",
            "output": "FLOOD_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "3 1 0 1",
            "output": "PRIORITY_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "2 1 0 1",
            "output": "STANDARD_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "4 1 0 0",
            "output": "STANDARD_RESPONSE",
            "status": "Passed"
          },
          {
            "input": "5 0 1 1",
            "output": "DEPOT_UNAVAILABLE",
            "status": "Passed"
          },
          {
            "input": "6 1 0 1",
            "output": "INVALID_REQUEST",
            "status": "Passed"
          },
          {
            "input": "5 1 0 1",
            "output": "CRITICAL_RESPONSE",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D010-P01",
        "day": 10,
        "role": "",
        "learned": "Learning objectives: range validation; inclusive boundaries; ordered decision trees; Boolean AND; Boolean OR; priority rules; combined conditions; boundary-value testing"
      },
      {
        "number": 20,
        "title": "The Aurora City's Smart Transit Fare Calculator",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-010/problem-02-aurora-transit-fare/1-question.md",
        "topic": "",
        "difficulty": "Beginner To Intermediate",
        "input": "-1 1 0 0",
        "output": "INVALID_JOURNEY",
        "sourceCode": "import java.util.Scanner;\n\npublic class Day10q2 {\n    public static void main(String[] args) {\n\n        Scanner sc = new Scanner(System.in);\n\n        int A = sc.nextInt();\n        int Z = sc.nextInt();\n        int C = sc.nextInt();\n        int P = sc.nextInt();\n\n        // Step 1: Validate Journey\n\n        if (A < 0 || A > 120 || Z < 1 || Z > 4 ||\n            (C != 0 && C != 1) || (P != 0 && P != 1)) {\n\n            System.out.println(\"INVALID_JOURNEY\");\n\n        } else {\n\n            // Step 2: Calculate Base Fare\n\n            int fare = 0;\n\n            switch (Z) {\n                case 1:\n                    fare = 10;\n                    break;\n\n                case 2:\n                    fare = 18;\n                    break;\n\n                case 3:\n                    fare = 25;\n                    break;\n\n                case 4:\n                    fare = 30;\n                    break;\n            }\n\n            int baseFare = fare;\n\n            // Step 3: Age Discount\n\n            if (A < 12) {\n                fare = fare - (fare * 50 / 100);\n            }\n            else if (A >= 60) {\n                fare = fare - (fare * 30 / 100);\n            }\n\n            // Step 4: Travel Card Discount\n\n            if (C == 1) {\n                fare = fare - (fare * 10 / 100);\n            }\n\n            // Step 5: Peak Hour Surcharge\n\n            if (P == 1) {\n                fare = fare + (baseFare * 20 / 100);\n            }\n\n            // Step 6: Final Fare\n\n            System.out.println(fare);\n        }\n\n        sc.close();\n    }\n}",
        "solutionPublished": true,
        "approach": "Validate inputs, choose base fare by zone, apply age and card discounts, then add the peak surcharge based on base fare.",
        "timeComplexity": "O(1)",
        "spaceComplexity": "O(1)",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day10/Day10q2.java",
        "testCases": [
          {
            "input": "-1 1 0 0",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "121 1 0 0",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "0 1 0 0",
            "output": "10",
            "status": "Needs review"
          },
          {
            "input": "11 1 0 0",
            "output": "5",
            "status": "Passed"
          },
          {
            "input": "12 1 0 0",
            "output": "10",
            "status": "Passed"
          },
          {
            "input": "59 1 0 0",
            "output": "10",
            "status": "Passed"
          },
          {
            "input": "60 1 0 0",
            "output": "7",
            "status": "Passed"
          },
          {
            "input": "30 0 1 1",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "30 5 1 1",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "30 1 2 0",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "30 1 0 -1",
            "output": "INVALID_JOURNEY",
            "status": "Passed"
          },
          {
            "input": "30 4 1 0",
            "output": "27",
            "status": "Passed"
          },
          {
            "input": "65 3 0 1",
            "output": "23",
            "status": "Passed"
          },
          {
            "input": "8 4 0 1",
            "output": "21",
            "status": "Passed"
          },
          {
            "input": "10 2 1 0",
            "output": "9",
            "status": "Passed"
          },
          {
            "input": "30 4 1 1",
            "output": "33",
            "status": "Passed"
          }
        ],
        "problemId": "JAVA100-D010-P02",
        "day": 10,
        "role": "",
        "learned": "Learning objectives: input validation; piecewise logic; age classification; sequential percentage calculations; integer division; truncation; preserving original values; combined conditional and arithmetic reasoning"
      }
    ]
  },
  "11": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 21,
        "title": "The King's Counting Oath",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-011/problem-01-kings-counting-oath/1-question.md",
        "topic": "Basic iteration",
        "difficulty": "Beginner",
        "input": "5",
        "output": "1 2 3 4 5\n15",
        "testCases": [],
        "problemId": "JAVA100-D011-P01",
        "day": 11,
        "role": "",
        "learned": "Learning objectives: for loop; inclusive range; accumulator; sequential output; loop invariant",
        "sourceCode": "package solutions.Day11;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day11q1 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n\r\n        int n = sc.nextInt();\r\n\r\n        long sum = 0;\r\n\r\n        for(int i = 1;i <= n; i++){\r\n\r\n            if (i < n) {\r\n\r\n                System.out.print(\" \");\r\n            }\r\n        \r\n            sum+=i;\r\n\r\n            System.out.print(i + \" \");\r\n        }\r\n\r\n            System.out.println();\r\n            System.out.println(sum);\r\n\r\n        }\r\n    }\r\n",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day11/Day11q1.java"
      },
      {
        "number": 22,
        "title": "The Royal Scribe's Mathematical Shortcut",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-011/problem-02-royal-scribes-mathematical-shortcut/1-question.md",
        "topic": "Basic iteration",
        "difficulty": "Beginner",
        "input": "5",
        "output": "15\n15\nMATCH",
        "testCases": [],
        "problemId": "JAVA100-D011-P02",
        "day": 11,
        "role": "",
        "learned": "Learning objectives: counting loop; accumulator; arithmetic series; formula derivation; independent verification; time complexity; integer overflow",
        "sourceCode": "package solutions.Day11;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day11q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        long n = scanner.nextLong();\r\n\r\n        long iterativeSum = 0;\r\n\r\n        for (long number = 1; number <= n; number++) {\r\n            iterativeSum = iterativeSum + number;\r\n        }\r\n\r\n        long formulaSum = (n * (n + 1)) / 2;\r\n\r\n        System.out.println(iterativeSum);\r\n        System.out.println(formulaSum);\r\n\r\n        if (iterativeSum == formulaSum) {\r\n            System.out.println(\"MATCH\");\r\n        } else {\r\n            System.out.println(\"MISMATCH\");\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day11/Day11q2.java"
      }
    ]
  },
  "12": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 23,
        "title": "The Kingdom's Eligible Harvest",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-012/problem-01-kingdoms-eligible-harvest/1-question.md",
        "topic": "Counting loops",
        "difficulty": "Beginner",
        "input": "1 10 2",
        "output": "5",
        "testCases": [],
        "problemId": "JAVA100-D012-P01",
        "day": 12,
        "role": "",
        "learned": "Learning objectives: inclusive range traversal; modulo operator; divisibility; conditional counting; counter initialization",
        "sourceCode": "package solutions.Day12;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day12q1 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        long l = scanner.nextLong();\r\n        long r = scanner.nextLong();\r\n        long k = scanner.nextLong();\r\n\r\n        long count = 0;\r\n\r\n        for (long number = l; number <= r; number++) {\r\n            if (number % k == 0) {\r\n                count++;\r\n            }\r\n        }\r\n\r\n        System.out.println(count);\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day12/Day12q1.java"
      },
      {
        "number": 24,
        "title": "The Royal Festival's Double-Qualified Days",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-012/problem-02-royal-festivals-double-qualified-days/1-question.md",
        "topic": "Counting loops",
        "difficulty": "Beginner",
        "input": "1 30 2 3",
        "output": "5",
        "testCases": [],
        "problemId": "JAVA100-D012-P02",
        "day": 12,
        "role": "",
        "learned": "Learning objectives: inclusive range traversal; modulo operator; divisibility; logical AND; compound boolean condition; conditional counting",
        "sourceCode": "package solutions.Day12;\r\nimport java.util.Scanner;\r\n\r\npublic class Day12q2 {\r\n\r\n\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        long l = scanner.nextLong();\r\n        long r = scanner.nextLong();\r\n        long a = scanner.nextLong();\r\n        long b = scanner.nextLong();\r\n\r\n        long count = 0;\r\n\r\n        for (long number = l; number <= r; number++) {\r\n            if (number % a == 0 && number % b == 0) {\r\n                count++;\r\n            }\r\n        }\r\n\r\n        System.out.println(count);\r\n\r\n        scanner.close();\r\n    }\r\n}\r\n",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day12/Day12q2.java"
      }
    ]
  },
  "13": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 25,
        "title": "The Greenhouse Light Grid",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-013/problem-01-greenhouse-light-grid/1-question.md",
        "topic": "Nested loops",
        "difficulty": "Beginner",
        "input": "3 4",
        "output": "* * * *\n* * * *\n* * * *",
        "testCases": [],
        "problemId": "JAVA100-D013-P01",
        "day": 13,
        "role": "",
        "learned": "Learning objectives: nested for loops; row and column traversal; inner-loop reinitialization; output formatting",
        "sourceCode": "package solutions.Day13;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day13q1 {\r\n    public static void main(String[] args) {\r\n        Scanner sc = new Scanner(System.in);\r\n\r\n        int R = sc.nextInt(); \r\n        int C = sc.nextInt(); \r\n\r\n        for(int rows = 1; rows <= R; rows++){\r\n            for(int column = 1; column <= C; column++){\r\n                \r\n                if(column>1){\r\n                    System.out.print(\" \");\r\n\r\n                }\r\n                System.out.print(\"*\");\r\n            }\r\n\r\n            System.out.println();\r\n\r\n        }\r\n\r\n        sc.close();\r\n        \r\n    }\r\n    \r\n}\r\n",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day13/Day13q1.java"
      },
      {
        "number": 26,
        "title": "The Metro Station Staircase Display",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-013/problem-02-metro-station-staircase-display/1-question.md",
        "topic": "Nested loops",
        "difficulty": "Beginner",
        "input": "4",
        "output": "*\n* *\n* * *\n* * * *",
        "testCases": [],
        "problemId": "JAVA100-D013-P02",
        "day": 13,
        "role": "",
        "learned": "Learning objectives: nested for loops; variable inner-loop bound; row-dependent repetition; triangular numbers; time complexity",
        "sourceCode": "package solutions.Day13;\r\n\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day13q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        int n = scanner.nextInt();\r\n\r\n        for (int row = 1; row <= n; row++) {\r\n            for (int column = 1; column <= row; column++) {\r\n                if (column > 1) {\r\n                    System.out.print(\" \");\r\n                }\r\n\r\n                System.out.print(\"*\");\r\n            }\r\n\r\n            System.out.println();\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}\r\n    \r\n\r\n",
        "solutionPublished": true,
        "approach": "Participant-submitted solution; review and test before publishing.",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day13/Day13q2.java"
      }
    ]
  },
  "14": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 27,
        "title": "The Museum's Pixel Display",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-014/problem-01-museum-pixel-display/1-question.md",
        "topic": "Row-column relationships",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D014-P01",
        "day": 14,
        "role": "",
        "learned": "Learning objectives: nested loops; row and column coordinates; fixed inner-loop bounds; print versus println",
        "sourceCode": "package solutions.Day14;\r\n\r\nimport java.util.*;\r\n\r\npublic class Day14q1 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n        int n = sc.nextInt();\r\n\r\n        for(int i = 1; i <= n; i++){\r\n            for(int j = 1;j <= n; j++){\r\n\r\n                System.out.print(\"*\");\r\n\r\n            }\r\n\r\n            System.out.println();\r\n\r\n        }\r\n\r\n        sc.close();\r\n\r\n    }\r\n\r\n    \r\n}\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day14/Day14q1.java"
      },
      {
        "number": 28,
        "title": "The Greenhouse Window Frame",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-014/problem-02-greenhouse-window-frame/1-question.md",
        "topic": "Row-column relationships",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D014-P02",
        "day": 14,
        "role": "",
        "learned": "Learning objectives: nested loops; row and column coordinates; boundary conditions; Boolean expressions; logical OR; logical AND; conditional printing",
        "sourceCode": "package solutions.Day14;\r\n\r\nimport java.util.*;\r\n\r\npublic class Day14q2 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n        int n = sc.nextInt();\r\n\r\n        for(int row = 1; row <= n; row++){\r\n            for(int column = 1;column <= n; column++){\r\n\r\n                if (row == 1 || row == n || column == 1  || column == n) {\r\n                    System.out.print(\"*\");\r\n                }\r\n                else{\r\n                    System.out.print(\" \");\r\n                }\r\n            }\r\n\r\n            System.out.println();\r\n\r\n        }\r\n\r\n        sc.close();\r\n\r\n    }\r\n\r\n    \r\n}\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day14/Day14q2.java"
      }
    ]
  },
  "15": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 29,
        "title": "The Observatory's Number Ladder",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-015/problem-01-observatory-number-ladder/1-question.md",
        "topic": "Numerical patterns",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D015-P01",
        "day": 15,
        "role": "",
        "learned": "Learning objectives: nested loops; row-dependent loop bounds; row-based values; separators in formatted output; arithmetic series",
        "sourceCode": "import java.util.Scanner;\r\n\r\npublic class Day15q1 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        int n = scanner.nextInt();\r\n\r\n        for (int row = 1; row <= n; row++) {\r\n            for (int count = 1; count <= row; count++) {\r\n                if (count > 1) {\r\n                    System.out.print(\" \");\r\n                }\r\n                System.out.print(row);\r\n            }\r\n            System.out.println();\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day15/Day15q1.java"
      },
      {
        "number": 30,
        "title": "The Signal Tower's Counting Cascade",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-015/problem-02-signal-tower-counting-cascade/1-question.md",
        "topic": "Numerical patterns",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D015-P02",
        "day": 15,
        "role": "",
        "learned": "Learning objectives: nested loops; row-dependent loop bounds; running counter; state preservation across iterations; sequence generation; separators in formatted output",
        "sourceCode": "import java.util.Scanner;\r\n\r\npublic class Day15q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        int n = scanner.nextInt();\r\n        int number = 1;\r\n\r\n        for (int row = 1; row <= n; row++) {\r\n            for (int count = 1; count <= row; count++) {\r\n                if (count > 1) {\r\n                    System.out.print(\" \");\r\n                }\r\n                System.out.print(number);\r\n                number++;\r\n            }\r\n            System.out.println();\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day15/Day15q2.java"
      }
    ]
  },
  "16": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 31,
        "title": "The Aurora Light Pyramid",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-016/problem-01-aurora-light-pyramid/1-question.md",
        "topic": "Symmetry",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D016-P01",
        "day": 16,
        "role": "",
        "learned": "Learning objectives: nested loops; centered patterns; leading spaces; odd-number sequence; row-dependent loop bounds",
        "sourceCode": "package solutions.Day16;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day16q1 {\r\n\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        int n = scanner.nextInt();\r\n\r\n        for (int row = 1; row <= n; row++) {\r\n            for (int space = 1; space <= n - row; space++) {\r\n                System.out.print(\" \");\r\n            }\r\n\r\n            for (int star = 1; star <= 2 * row - 1; star++) {\r\n                System.out.print(\"*\");\r\n            }\r\n\r\n            System.out.println();\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}\r\n    \r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day16/Day16q1.java"
      },
      {
        "number": 32,
        "title": "The Snowflake's Diamond Trail",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-016/problem-02-snowflakes-diamond-trail/1-question.md",
        "topic": "Symmetry",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D016-P02",
        "day": 16,
        "role": "",
        "learned": "Learning objectives: nested loops; centered patterns; symmetry; increasing and decreasing loop counters; mirrored phases; leading spaces",
        "sourceCode": "package solutions.Day16;\r\n\r\nimport java.util.Scanner;\r\npublic class Day16q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n\r\n        int n = scanner.nextInt();\r\n\r\n        for (int row = 1; row <= n; row++) {\r\n            for (int space = 1; space <= n - row; space++) {\r\n                System.out.print(\" \");\r\n            }\r\n\r\n            for (int star = 1; star <= 2 * row - 1; star++) {\r\n                System.out.print(\"*\");\r\n            }\r\n\r\n            System.out.println();\r\n        }\r\n\r\n        for (int row = n - 1; row >= 1; row--) {\r\n            for (int space = 1; space <= n - row; space++) {\r\n                System.out.print(\" \");\r\n            }\r\n\r\n            for (int star = 1; star <= 2 * row - 1; star++) {\r\n                System.out.print(\"*\");\r\n            }\r\n\r\n            System.out.println();\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}\r\n    \r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day16/Day16q2.java"
      }
    ]
  },
  "17": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 33,
        "title": "The Lighthouse Checkerboard",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-017/problem-01-lighthouse-checkerboard/1-question.md",
        "topic": "Alternating patterns",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D017-P01",
        "day": 17,
        "role": "",
        "learned": "Learning objectives: nested loops; row and column coordinates; even and odd numbers; remainder operator; coordinate parity; conditional printing",
        "sourceCode": "package solutions.Day17;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day17q1 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n        int n = sc.nextInt();\r\n\r\n        for (int i = 1; i <= n; i++) {\r\n            for (int j = 1; j <= n; j++) {\r\n\r\n                if ((i + j) % 2 == 0) {\r\n                    System.out.print(\"X\");\r\n                } else {\r\n                    System.out.print(\"O\");\r\n                }\r\n            }\r\n            System.out.println();\r\n        }\r\n\r\n        sc.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day17/Day17q1.java"
      },
      {
        "number": 34,
        "title": "The Orbit Grid Switchboard",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-017/problem-02-orbit-grid-switchboard/1-question.md",
        "topic": "Alternating patterns",
        "difficulty": "Beginner",
        "input": "",
        "output": "",
        "testCases": [],
        "problemId": "JAVA100-D017-P02",
        "day": 17,
        "role": "",
        "learned": "Learning objectives: nested loops; rectangular grids; independent row and column bounds; coordinate parity; remainder operator; conditional printing",
        "sourceCode": "package solutions.Day17;*\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day17q2 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n\r\n        int r = sc.nextInt();\r\n        int c = sc.nextInt();\r\n\r\n        for (int i = 1; i <= r; i++) {\r\n            for (int j = 1; j <= c; j++) {\r\n\r\n                if ((i + j) % 2 == 0) {\r\n                    System.out.print(\"A\");\r\n                } else {\r\n                    System.out.print(\"S\");\r\n                }\r\n            }\r\n            System.out.println();\r\n        }\r\n\r\n        sc.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day17/Day17q2.java"
      }
    ]
  },
  "18": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 35,
        "title": "The Museum's Number Scanner",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-018/problem-01-museums-number-scanner/1-question.md",
        "topic": "Digit processing",
        "difficulty": "Beginner",
        "input": "5082",
        "output": "4",
        "testCases": [
          {
            "input": "5082",
            "output": "4"
          },
          {
            "input": "-730",
            "output": "3"
          },
          {
            "input": "0",
            "output": "1"
          },
          {
            "input": "7",
            "output": "1"
          },
          {
            "input": "-9",
            "output": "1"
          },
          {
            "input": "100000",
            "output": "6"
          },
          {
            "input": "2147483647",
            "output": "10"
          },
          {
            "input": "-2147483648",
            "output": "10"
          }
        ],
        "problemId": "JAVA100-D018-P01",
        "day": 18,
        "role": "",
        "learned": "Learning objectives: integer division; while loop; digit counting; zero edge case; signed integer handling",
        "sourceCode": "package solutions.Day18;\r\n\r\npublic class Day18q1 {\r\n    public static void main(String[] args) {\r\n        \r\n        int n = 5;\r\n\r\n        for (int i = 1; i <= n; i++) {\r\n            for (int j = 1; j <= n-i; j++) {\r\n                System.out.print(\" \");\r\n            }\r\n\r\n                for (int K = 1; K <= 2*i-1; K++) {\r\n                    System.out.print(\"*\");    \r\n                }\r\n                \r\n\r\n                System.out.println();\r\n            }\r\n\r\n            \r\n\r\n        }\r\n    }\r\n\r\n\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day18/Day18q1.java"
      },
      {
        "number": 36,
        "title": "The Deep-Space Telemetry Decoder",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-018/problem-02-deep-space-telemetry-decoder/1-question.md",
        "topic": "Digit processing",
        "difficulty": "Beginner",
        "input": "-80406",
        "output": "5",
        "testCases": [
          {
            "input": "-80406",
            "output": "5"
          },
          {
            "input": "0",
            "output": "1"
          },
          {
            "input": "-6",
            "output": "1"
          },
          {
            "input": "900000",
            "output": "6"
          },
          {
            "input": "1000000000",
            "output": "10"
          },
          {
            "input": "2147483647",
            "output": "10"
          },
          {
            "input": "-2147483648",
            "output": "10"
          },
          {
            "input": "42",
            "output": "2"
          }
        ],
        "problemId": "JAVA100-D018-P02",
        "day": 18,
        "role": "",
        "learned": "Learning objectives: integer division; while loop; digit counting; zero edge case; signed integer handling",
        "sourceCode": "package solutions.Day18;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day18q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n        int number = scanner.nextInt();\r\n\r\n        if (number == 0) {\r\n            System.out.println(1);\r\n        } else {\r\n            int count = 0;\r\n\r\n            while (number != 0) {\r\n                number = number / 10;\r\n                count++;\r\n            }\r\n\r\n            System.out.println(count);\r\n        }\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day18/Day18q2.java"
      }
    ]
  },
  "19": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 37,
        "title": "The Odometer Rewind",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-019/problem-01-odometer-rewind/1-question.md",
        "topic": "Repeated transformations",
        "difficulty": "Beginner",
        "input": "48270",
        "output": "7284",
        "testCases": [
          {
            "input": "48270",
            "output": "7284"
          },
          {
            "input": "-350",
            "output": "-53"
          },
          {
            "input": "0",
            "output": "0"
          },
          {
            "input": "7",
            "output": "7"
          },
          {
            "input": "-9",
            "output": "-9"
          },
          {
            "input": "1200",
            "output": "21"
          },
          {
            "input": "1534236469",
            "output": "OVERFLOW"
          },
          {
            "input": "-2147483412",
            "output": "-2143847412"
          },
          {
            "input": "2147483647",
            "output": "OVERFLOW"
          },
          {
            "input": "-2147483648",
            "output": "OVERFLOW"
          }
        ],
        "problemId": "JAVA100-D019-P01",
        "day": 19,
        "role": "",
        "learned": "Learning objectives: remainder; integer division; while loop; digit extraction; number reversal; overflow detection",
        "sourceCode": "package solutions.Day19;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day19q1 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n        int n = sc.nextInt();\r\n\r\n        long reverse = 0;\r\n\r\n        int temp = n;\r\n        \r\n        while (temp != 0) {\r\n\r\n            int lastDigit = temp%10; \r\n            reverse = reverse*10 + lastDigit;\r\n            temp/=10;    \r\n        }\r\n        \r\n        if(reverse > Integer.MAX_VALUE || reverse < Integer.MIN_VALUE){\r\n            System.out.println(\"OVERFLOW\");\r\n        }\r\n        else{\r\n            System.out.println(reverse);\r\n        }\r\n        \r\n        sc.close();\r\n    }\r\n    \r\n}\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day19/Day19q1.java"
      },
      {
        "number": 38,
        "title": "The Palindrome Checkpoint",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-019/problem-02-palindrome-checkpoint/1-question.md",
        "topic": "Repeated transformations",
        "difficulty": "Beginner",
        "input": "7337",
        "output": "YES",
        "testCases": [
          {
            "input": "7337",
            "output": "YES"
          },
          {
            "input": "7307",
            "output": "NO"
          },
          {
            "input": "-121",
            "output": "NO"
          },
          {
            "input": "0",
            "output": "YES"
          },
          {
            "input": "8",
            "output": "YES"
          },
          {
            "input": "10",
            "output": "NO"
          },
          {
            "input": "1001",
            "output": "YES"
          },
          {
            "input": "12021",
            "output": "YES"
          },
          {
            "input": "2147447412",
            "output": "YES"
          },
          {
            "input": "2147483647",
            "output": "NO"
          }
        ],
        "problemId": "JAVA100-D019-P02",
        "day": 19,
        "role": "",
        "learned": "Learning objectives: remainder; integer division; while loop; digit extraction; number reversal; palindrome; preserving original input",
        "sourceCode": "package solutions.Day19;\r\n        \r\nimport java.util.Scanner;\r\n        \r\n    public class Day19q2 {\r\n        public static void main(String[] args) {\r\n        \r\n            Scanner sc = new Scanner(System.in);\r\n            int n = sc.nextInt();\r\n        \r\n            int reverse = 0;\r\n        \r\n            int temp = n;\r\n                \r\n            while (temp != 0) {\r\n        \r\n            int lastDigit = temp%10; \r\n            reverse = reverse*10 + lastDigit;\r\n            temp/=10; \r\n            \r\n                }\r\n        \r\n                if(reverse==n){\r\n                    System.out.println(\"YES\");\r\n                }\r\n                else{\r\n                    System.out.println(\"NO\");\r\n                }\r\n                \r\n                sc.close();\r\n            }\r\n            \r\n        }\r\n        \r\n\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day19/Day19q2.java"
      }
    ]
  },
  "20": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 39,
        "title": "The Meteorologist's Digital Tally",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-020/problem-01-meteorologists-digital-tally/1-question.md",
        "topic": "Loop invariants",
        "difficulty": "Beginner",
        "input": "0",
        "output": "0",
        "testCases": [
          {
            "input": "0",
            "output": "0"
          },
          {
            "input": "1",
            "output": "1"
          },
          {
            "input": "9",
            "output": "9"
          },
          {
            "input": "10",
            "output": "1"
          },
          {
            "input": "10000",
            "output": "1"
          },
          {
            "input": "58304",
            "output": "20"
          },
          {
            "input": "70009",
            "output": "16"
          },
          {
            "input": "999",
            "output": "27"
          },
          {
            "input": "2147483647",
            "output": "46"
          },
          {
            "input": "1000000000",
            "output": "1"
          }
        ],
        "problemId": "JAVA100-D020-P01",
        "day": 20,
        "role": "",
        "sourceCode": "package solutions.Day20;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day20q1 {\r\n    public static void main(String[] args) {\r\n        Scanner sc = new Scanner(System.in);\r\n\r\n        int number = sc.nextInt();\r\n        int sum = 0;\r\n\r\n        while (number > 0) {\r\n            int digit = number % 10;\r\n            sum = sum + digit;\r\n            number = number / 10;\r\n        }\r\n\r\n        System.out.println(sum);\r\n        sc.close();\r\n    }\r\n}\r\n        \r\n    ",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day20/Day20q1.java"
      },
      {
        "number": 40,
        "title": "The Satellite's Signal Stabilizer",
        "statement": "Original problem statement, constraints and examples: see the official problem link below.",
        "officialUrl": "https://github.com/XYZcoderr/code-tapasya/blob/main/100-days-java-logic-building/challenges/day-020/problem-02-satellites-signal-stabilizer/1-question.md",
        "topic": "Loop invariants",
        "difficulty": "Beginner To Intermediate",
        "input": "0",
        "output": "0",
        "testCases": [
          {
            "input": "0",
            "output": "0"
          },
          {
            "input": "1",
            "output": "1"
          },
          {
            "input": "9",
            "output": "9"
          },
          {
            "input": "10",
            "output": "1"
          },
          {
            "input": "99",
            "output": "9"
          },
          {
            "input": "100",
            "output": "1"
          },
          {
            "input": "456",
            "output": "6"
          },
          {
            "input": "9875",
            "output": "2"
          },
          {
            "input": "1999",
            "output": "1"
          },
          {
            "input": "2147483647",
            "output": "1"
          }
        ],
        "problemId": "JAVA100-D020-P02",
        "day": 20,
        "role": "",
        "sourceCode": "package solutions.Day20;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day20q2 {\r\n    public static void main(String[] args) {\r\n        Scanner sc = new Scanner(System.in);\r\n\r\n        int number = sc.nextInt();\r\n\r\n        while (number >= 10) {\r\n            int sum = 0;\r\n            int remaining = number;\r\n\r\n            while (remaining > 0) {\r\n                int digit = remaining % 10;\r\n                sum = sum + digit;\r\n                remaining = remaining / 10;\r\n            }\r\n\r\n            number = sum;\r\n        }\r\n\r\n        System.out.println(number);\r\n        \r\n        sc.close();\r\n    }\r\n}\r\n\r\n    \r\n\r\n",
        "solutionPublished": true,
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day20/Day20q2.java"
      }
    ]
  },
  "21": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 41,
        "title": "",
        "statement": "",
        "approach": "",
        "sourceCode": "package solutions.Day21;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day21q1 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner sc = new Scanner(System.in);\r\n        int number = sc.nextInt();\r\n        \r\n        boolean isPrime = true;\r\n        \r\n        int i = 2;\r\n        while (i <= Math.sqrt(number)) {\r\n            if(number % i == 0){\r\n                isPrime = false;\r\n                break;\r\n            }\r\n            i++;\r\n        }\r\n        if(number == 1){\r\n            isPrime = false;\r\n        }\r\n        if (isPrime) {\r\n            System.out.println(\"PRIME\");\r\n        }\r\n        else{\r\n            System.out.println(\"NOT PRIME\");\r\n        }\r\n\r\n        sc.close();\r\n    }\r\n    \r\n}\r\n",
        "input": "",
        "output": "",
        "difficulty": "",
        "timeComplexity": "",
        "spaceComplexity": "",
        "learned": "",
        "topic": "",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day21/Day21q1.java",
        "linkedinUrl": "",
        "officialUrl": "",
        "solutionPublished": true
      },
      {
        "number": 42,
        "title": "",
        "statement": "",
        "approach": "",
        "sourceCode": "package solutions.Day21;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day21q2 {\r\n    public static void main(String[] args) {\r\n\r\n        Scanner scanner = new Scanner(System.in);\r\n        int number = scanner.nextInt();\r\n        scanner.close();\r\n\r\n        if (number <= 1){\r\n            System.out.println(\"NOT PRIME\");\r\n            return ;\r\n        }\r\n        int divisor= 2;\r\n\r\n        while (divisor <= number / divisor) {\r\n\r\n            if (number % divisor == 0){\r\n                int factor = number / divisor;\r\n                System.out.println(\"COMPOSITE\\\\n\" + divisor + \" \" + factor );\r\n                return;  \r\n            }\r\n            divisor++;\r\n        }\r\n        \r\n        System.out.println(\"PRIME\");\r\n            \r\n    }\r\n        \r\n    }\r\n    \r\n",
        "input": "",
        "output": "",
        "difficulty": "",
        "timeComplexity": "",
        "spaceComplexity": "",
        "learned": "",
        "topic": "",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day21/Day21q2.java",
        "linkedinUrl": "",
        "officialUrl": "",
        "solutionPublished": true
      }
    ]
  },
  "22": {
    "solvedProblems": 2,
    "problems": [
      {
        "number": 43,
        "title": "",
        "statement": "",
        "approach": "",
        "sourceCode": "package solutions.Day22;\r\n\r\nimport java.util.Scanner;\r\n\r\npublic class Day22q1 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n        int number = scanner.nextInt();\r\n\r\n        boolean firstPrinted = false;\r\n        int divisor = 1;\r\n\r\n        while (divisor <= number / divisor) {\r\n            if (number % divisor == 0) {\r\n                if (firstPrinted) {\r\n                    System.out.print(\" \");\r\n                }\r\n                System.out.print(divisor);\r\n                firstPrinted = true;\r\n            }\r\n            divisor++;\r\n        }\r\n\r\n        divisor--;\r\n        while (divisor >= 1) {\r\n            if (number % divisor == 0) {\r\n                int pairedDivisor = number / divisor;\r\n                if (pairedDivisor != divisor) {\r\n                    if (firstPrinted) {\r\n                        System.out.print(\" \");\r\n                    }\r\n                    System.out.print(pairedDivisor);\r\n                    firstPrinted = true;\r\n                }\r\n            }\r\n            divisor--;\r\n        }\r\n\r\n        System.out.println();\r\n\r\n        scanner.close();\r\n    }\r\n}",
        "input": "",
        "output": "",
        "difficulty": "",
        "timeComplexity": "",
        "spaceComplexity": "",
        "learned": "",
        "topic": "",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day22/Day22q1.java",
        "linkedinUrl": "",
        "officialUrl": "",
        "solutionPublished": true
      },
      {
        "number": 44,
        "title": "",
        "statement": "",
        "approach": "",
        "sourceCode": "package solutions.Day22;\r\nimport java.util.Scanner;\r\n\r\npublic class Day22q2 {\r\n    public static void main(String[] args) {\r\n        Scanner scanner = new Scanner(System.in);\r\n        int number = scanner.nextInt();\r\n\r\n        long divisorCount = 0;\r\n        int divisor = 1;\r\n\r\n        while (divisor <= number / divisor) {\r\n            if (number % divisor == 0) {\r\n                int pairedDivisor = number / divisor;\r\n\r\n                if (pairedDivisor == divisor) {\r\n                    divisorCount++;\r\n                } else {\r\n                    divisorCount += 2;\r\n                }\r\n            }\r\n            divisor++;\r\n        }\r\n\r\n        System.out.println(divisorCount);\r\n        scanner.close();\r\n    }\r\n}",
        "input": "",
        "output": "",
        "difficulty": "",
        "timeComplexity": "",
        "spaceComplexity": "",
        "learned": "",
        "topic": "",
        "githubUrl": "https://github.com/ram1813331306-cyber/javawithamit/blob/main/solutions/Day22/Day22q2.java",
        "linkedinUrl": "",
        "officialUrl": "",
        "solutionPublished": true
      }
    ]
  }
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
