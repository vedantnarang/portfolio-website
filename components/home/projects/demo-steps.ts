import type { ProjectSlug } from "@/data/projects";
import type { Glyph } from "./pixel-glyph";

type Circuit = readonly [Glyph, Glyph, Glyph];
export interface Frame {
  art: Circuit | "pass";
  title: string;
  detail: string;
  action: string;
}

function frame(art: Frame["art"], title: string, detail: string, action: string): Frame {
  return { art, title, detail, action };
}

const SAMPLE_NAMES = [
  ["Héctor Bellerín", "Hector Bellerin"],
  ["Çakır", "Cakir"],
  ["Søren", "Soren"],
];
function nameKey(name: string) {
  return name
    .toLowerCase()
    .replaceAll("ø", "o")
    .replaceAll("ı", "i")
    .replaceAll("ß", "ss")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/-/g, " ")
    .replace(/[^a-z0-9 ]/g, "")
    .trim();
}

function namesDemo(turn: number): Frame {
  const pair = SAMPLE_NAMES[Math.floor(turn / 2) % SAMPLE_NAMES.length];
  const keys = pair.map(nameKey);
  if (turn % 2 === 0) {
    return frame(
      ["jersey", "model", "jersey"],
      pair.join(" / "),
      "Two feeds, two spellings. Do their search keys match?",
      "Compare names",
    );
  } else {
    return frame(
      ["jersey", "done", "jersey"],
      keys[0] === keys[1] ? "Same search key" : "Different keys",
      "Both become “" + keys[0] + "”. A shared key is a clue, not proof of identity.",
      "Try another pair",
    );
  }
}
function studyDemo(turn: number): Frame {
  const step = turn % 4;
  const art: Circuit = [
    step ? "blocked" : "model",
    step > 1 ? "blocked" : "model",
    step === 3 ? "card" : "model",
  ];
  const states = [
    [
      "One page of notes",
      "Three vision models can read it. What if the first hits its limit?",
      "Simulate a rate limit",
    ],
    ["Model 1 · 429", "The first model is busy. The next one gets the same page.", "Try model 2"],
    ["Model 2 · Timeout", "Still no response. There’s one model left in the chain.", "Try model 3"],
    ["Flashcard ready", "What does HTTP 429 mean? Too many requests.", "Replay fallback"],
  ] as const;
  const [title, detail, action] = states[step];
  return frame(art, title, detail, action);
}
function walletDemo(turn: number): Frame {
  const step = turn % 4;
  const owed = 900 / 3,
    paid = [0, 0, 100, 300][step];
  const art: Circuit = ["wallet", step === 3 ? "done" : "coin", "wallet"];
  const states = [
    ["Dinner for three", "Mira paid ₹900. Split the bill equally with Dev and Jo.", "Split ₹900"],
    [
      "₹" + owed + " each",
      "Dev and Jo each owe Mira ₹" + owed + ". Track Dev’s share.",
      "Dev pays ₹100",
    ],
    [
      "₹" + (owed - paid) + " left for Dev",
      "Dev paid ₹" + paid + ". Jo’s balance stays at ₹" + owed + ".",
      "Dev pays ₹200",
    ],
    [
      "Dev is settled",
      "Mira received ₹" + paid + " from Dev. Jo still owes her ₹" + owed + ".",
      "Reset the bill",
    ],
  ] as const;
  const [title, detail, action] = states[step];
  return frame(art, title, detail, action);
}
function attendanceDemo(turn: number): Frame {
  const step = turn % 4;
  const states = [
    [
      "camera",
      "face",
      "A sample check-in",
      "No camera needed. Try a photo displayed on a phone.",
      "Test a phone photo",
    ],
    [
      "phone",
      "blocked",
      "Frame rejected",
      "The simulated spoof check flags the screen. Entries recorded: 0.",
      "Try a live match",
    ],
    [
      "face",
      "done",
      "Attendance recorded",
      "A known face matched. What if it stays in view?",
      "Repeat the same match",
    ],
    [
      "face",
      "done",
      "Still one entry",
      "The recent entry prevents a second check-in.",
      "Reset check-in",
    ],
  ] as const;
  const [source, result, title, detail, action] = states[step];
  return frame([source, "camera", result], title, detail, action);
}
function visitorDemo(turn: number): Frame {
  const step = turn % 3;
  if (step === 2) {
    return frame(
      "pass",
      "Asha’s visitor pass",
      "Barista Coffee Company Ltd. · 09:41 · Sample pass",
      "Start a new visit",
    );
  }
  const states = [
    [
      "face",
      "card",
      "A visitor arrives",
      "Sample visitor: Asha. Check in once to create a record and a pass.",
      "Check in Asha",
    ],
    [
      "card",
      "done",
      "Visit saved · 09:41",
      "The log and the visitor pass use the same check-in details.",
      "Preview the pass",
    ],
  ] as const;
  const [source, result, title, detail, action] = states[step];
  return frame([source, "card", result], title, detail, action);
}
export const DEMOS: Record<ProjectSlug, (turn: number) => Frame> = {
  "face-attendance": attendanceDemo,
  "visitor-management": visitorDemo,
  flickstat: namesDemo,
  "ai-study-buddy": studyDemo,
  "shared-wallet": walletDemo,
};
