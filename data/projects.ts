import "server-only";
import { site } from "./site";

export const PROJECT_STORIES = [
  {
    slug: "flickstat",
    caseStudy: "/pull/4/conversation",
    diskLabel: "Flickstat",
    shortLabel: "Stats",
    name: "Flickstat",
    kind: "Football analytics platform",
    problemTitle: "Matching players across data sources",
    summary:
      "Over 2,000 people use Flickstat each week for football stats. I built the matching logic that connects player records across four data feeds.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Python"],
    flow: [
      "Multiple data sources",
      "Python scrapers on cron",
      "Name normalization",
      "Supabase",
      "Next.js interface",
    ],
    live: site.flickstatUrl,
    liveLabel: "flickstat.com",
    role: "Full-stack development",
    timeline: "March 2026 to present",
    overview:
      "Flickstat is a football analytics platform covering the FIFA World Cup 2026 and the Premier League. It runs in production at flickstat.com and serves real-time match and player statistics to more than 2,000 people every week.",
    problem:
      "Match and player data is spread across several sources that rarely agree with each other. The same player or club appears under different names, and the numbers go stale quickly. Flickstat pulls those sources into one consistent, current view.",
    roles: [
      ["Next.js, TypeScript", "The frontend and its data-rich components"],
      ["Tailwind CSS", "A clean, responsive interface"],
      ["Supabase", "The database behind every stat"],
      ["Python", "Web scrapers that run on cron jobs"],
    ],
    challenges: [
      [
        "Keeping the data current",
        "Python web scrapers run on cron jobs and continuously harvest match and player data from multiple sources.",
      ],
      [
        "One player, several spellings",
        "Name normalization logic resolves entity conflicts across datasets, so every player and team maps to a single consistent entry in Supabase.",
      ],
      [
        "A lot of numbers on one screen",
        "UI components built in Next.js, TypeScript, and Tailwind CSS surface live player and match statistics in a clean, responsive layout.",
      ],
    ],
  },
  {
    slug: "ai-study-buddy",
    caseStudy: "/pull/3/conversation",
    diskLabel: "AI Study Buddy",
    shortLabel: "Study",
    name: "AI Study Buddy",
    kind: "AI-powered study app",
    problemTitle: "Turning handwritten notes into study material",
    summary:
      "Handwritten notes become flashcards and quizzes. If a vision model times out or hits a rate limit, the next one takes over.",
    stack: ["Next.js", "React", "MongoDB", "OpenRouter", "Cloudinary"],
    flow: [
      "Notes, PDFs, images",
      "Cloudinary upload",
      "Three-model fallback chain",
      "Flashcards, quizzes, summaries",
    ],
    github: "https://github.com/vedantnarang/ai-studdy-buddy",
    role: "Full-stack development",
    overview:
      "AI Study Buddy is a full-stack study application. Users upload notes, PDFs, and images, and the app generates flashcards, quizzes, and summaries using OpenRouter’s free vision-capable models.",
    problem:
      "Study material arrives in messy formats, including handwritten pages and diagrams, and turning it into something you can revise from takes time. Free AI models can do the work, but they hit rate limits.",
    roles: [
      ["Next.js, React", "The application and its interface"],
      ["MongoDB", "Storage for users and generated material"],
      ["OpenRouter", "Access to free vision-capable models"],
      ["Cloudinary", "Image hosting for the vision pipeline"],
    ],
    challenges: [
      [
        "Reading handwriting and diagrams",
        "A multimodal vision pipeline uploads images to Cloudinary and passes their public URLs to vision models, which extract handwritten text and diagram content.",
      ],
      [
        "Rate limits on free models",
        "A three-model fallback chain degrades gracefully: when one model is rate limited, the request moves on to the next.",
      ],
    ],
  },
  {
    slug: "shared-wallet",
    caseStudy: "/pull/2/conversation",
    diskLabel: "Shared Wallet",
    shortLabel: "Split",
    name: "Shared Wallet",
    kind: "Real-time expense sharing",
    problemTitle: "Keeping shared balances in sync",
    summary:
      "Friends can split bills and settle up in real time. A ledger tracks each pair of people so partial payments leave everyone else’s balance intact.",
    stack: ["Next.js", "React", "Convex", "Clerk", "Tailwind CSS"],
    flow: ["Group expense added", "Convex real-time sync", "2D ledger", "Balances and settlements"],
    github: "https://github.com/vedantnarang/Shared-Wallet",
    role: "Full-stack development",
    overview:
      "Shared Wallet is a real-time expense sharing application in the style of Splitwise. It supports group expenses, settlements, and balance tracking.",
    problem:
      "When several people add and settle expenses at the same moment, everyone’s balance has to stay correct, and it has to update for the whole group straight away.",
    roles: [
      ["Next.js, React", "The application and its interface"],
      ["Convex", "Real-time data and conflict handling"],
      ["Clerk", "Sign-in and user accounts"],
      ["Tailwind CSS", "Styling"],
    ],
    challenges: [
      [
        "Working out who owes whom",
        "A 2D ledger model tracks balances between every pair of people in a group and drives debt resolution.",
      ],
      [
        "Several people editing at once",
        "Convex handles real-time synchronization and conflicts, which simplifies concurrency when multiple users update shared expenses.",
      ],
    ],
  },
  {
    slug: "face-attendance",
    diskLabel: "Face Check",
    shortLabel: "Faces",
    name: "Face Recognition Attendance",
    kind: "Computer vision",
    problemTitle: "Preventing fake and duplicate check-ins",
    summary:
      "A webcam can see the same face in hundreds of frames. I built an attendance system that checks for spoofs and skips duplicate entries.",
    stack: ["Python", "OpenCV", "YOLOv8", "cvzone"],
    flow: [
      "Webcam frame",
      "YOLOv8 spoof check",
      "Face matching",
      "Recent attendance check",
      "Timestamped entry",
    ],
    github: "https://github.com/vedantnarang/face-recognition-attendance-with-spoof-detection",
    role: "Computer vision development",
    overview:
      "The Python app checks a webcam feed for known faces. It displays the attendance status on the video and records the time when someone checks in.",
    problem:
      "A camera can pick up a face on a phone screen. It can also keep seeing the same person after they have checked in. Both situations can put incorrect entries in an attendance log.",
    roles: [
      ["Python and OpenCV", "Capture and process video frames."],
      ["YOLOv8", "Flag potential spoofs before face matching."],
      ["cvzone", "Draw the result on the video feed."],
    ],
    challenges: [
      [
        "A face on a screen",
        "I check the frame for signs of a spoof before comparing the face with stored encodings. A flagged frame stops there.",
      ],
      [
        "Many frames, one visit",
        "After a match, I check for a recent entry before writing another timestamp.",
      ],
    ],
  },
  {
    slug: "visitor-management",
    diskLabel: "Visitor Log",
    shortLabel: "Visits",
    name: "Visitor Management",
    kind: "Reception and check-in",
    problemTitle: "Replacing the paper visitor log",
    summary:
      "I built Barista’s visitor management system during my second year of college. One check-in creates a log entry and a printable ID card.",
    stack: ["Node.js", "Express", "MongoDB", "EJS"],
    flow: ["Registration form", "Express route", "MongoDB visit record", "Printable ID card"],
    github: "https://github.com/vedantnarang/visitor-management-system",
    role: "Information Technology Intern",
    overview:
      "At Barista Coffee Company Ltd., I built a web application for reception. Visitors enter their details on a form, and the receptionist can print an ID card from the result.",
    problem:
      "A paper register stores a name on a page. Reception also needs a record of when someone arrived and a pass they can carry into the office.",
    roles: [
      ["Node.js and Express", "Handle check-in requests and capture the arrival time."],
      ["MongoDB", "Keep the visit details together in one record."],
      ["EJS", "Render the visitor details as a printable pass."],
    ],
    challenges: [
      [
        "One form, two outputs",
        "I used the details from the same registration to write the visit log and generate the ID card. Reception can print the pass without typing everything again.",
      ],
    ],
  },
] as const;

export type ProjectSlug = (typeof PROJECT_STORIES)[number]["slug"];

export const PROJECTS = PROJECT_STORIES.map((story) => ({
  slug: story.slug,
  name: story.name,
  diskLabel: story.diskLabel,
  shortLabel: story.shortLabel,
  summary: story.summary,
  stack: story.stack,
  caseStudy: "caseStudy" in story ? story.caseStudy : null,
  link:
    "live" in story
      ? { href: story.live, label: "Visit live site" }
      : { href: story.github, label: "View on GitHub" },
}));

export type Project = (typeof PROJECTS)[number];
