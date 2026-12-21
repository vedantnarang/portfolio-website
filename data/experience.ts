import { CURRENT_ROLE } from "@/components/home/shared/profile";

interface Chapter {
  label: string;
  employer: string;
  role: string;
  paragraphs: readonly { emphasis?: string; text: string }[];
  source?: string;
}

export const EXPERIENCE: readonly Chapter[] = [
  {
    label: "Year two",
    employer: "Barista Coffee Company Ltd.",
    role: "Information Technology Intern",
    paragraphs: [
      {
        text: "In my second year of college, I built a visitor management system for Barista. The last step was something you could hold in your hand.",
      },
      {
        text: "A visitor filled out a form. My Node.js app used Express to record the check-in in MongoDB and turn those details into a printable ID card.",
      },
    ],
    source: "https://github.com/vedantnarang/visitor-management-system",
  },
  {
    label: "Year three",
    employer: "Walker Chandiok & Co. LLP",
    role: "ERP Intern at Grant Thornton Bharat · June–July 2025",
    paragraphs: [
      {
        text: "In my third year, I followed a different kind of record. When the firm added a client in Salesforce, how did that information reach the people logging hours against a job?",
      },
      {
        text: "I traced that handoff into WCGT360 and tested timesheets, approvals and expense reports for more than 100 internal users.",
      },
    ],
  },
  {
    label: "Full-time",
    employer: CURRENT_ROLE.company,
    role: `Software Development Intern → ${CURRENT_ROLE.title}`,
    paragraphs: [
      {
        text: "I joined Square Yards in March 2026 as an intern, building Next.js interfaces for an AI image generation tool for interior designers.",
      },
      {
        emphasis: "I earned a pre-placement offer (PPO)",
        text: " and stayed at Square Yards as a full-time engineer.",
      },
      {
        text: "I work on the Node.js code that checks who’s signed in, secures requests to AI providers and delivers the finished images through a CDN.",
      },
    ],
  },
];
