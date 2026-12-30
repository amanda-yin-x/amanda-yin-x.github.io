// Home starts with low effort. The button names the version it will show next.
export const introductions = [
  {
    name: "low",
    paragraphs: [
      "I build things and poke assumptions.",
      "I want to spend my time where I can do the most good. Lately, that’s meant working on technical AI safety research. I worry that the gap between what AI can do and what we can reliably oversee is growing too fast, so I study how to catch problems while we still have time to step in."
    ]
  },
  {
    name: "high",
    paragraphs: [
      "If an AI does a week’s work in an hour, how long does it take you to check it?",
      "Asking people to read faster doesn’t strike me as much of a safety plan. I study how to enforce an AI agent’s permissions as it works and how to tell if a model has spotted a safety test. What I really want to know is how it behaves when it thinks nobody’s watching."
    ]
  },
] as const;
