import type { Contributions } from "@/data/contributions";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export interface ContributionDay {
  title: string;
  level: number;
}

interface Calendar {
  total: number;
  range: string;
  weeks: number;
  months: { column: number; label: string }[];
  days: (ContributionDay | null)[];
}

function dateLabel(date: Date): string {
  return `${date.getUTCDate()} ${MONTHS[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function buildCalendar(contributions: Contributions): Calendar {
  const { days: entries, total } = contributions;
  const start = new Date(entries[0].date);
  const end = new Date(entries[entries.length - 1].date);
  const offset = start.getUTCDay();
  const weeks = Math.ceil((offset + entries.length) / 7);
  const days: Calendar["days"] = Array(weeks * 7).fill(null);
  const months: Calendar["months"] = [];

  entries.forEach(({ date, count, level }, index) => {
    const day = new Date(date);
    const cell = index + offset;
    const label = MONTHS[day.getUTCMonth()];
    if ((index === 0 || cell % 7 === 0) && day.getUTCDate() <= 14 && months.at(-1)?.label !== label) {
      months.push({ column: Math.floor(cell / 7) + 1, label });
    }
    days[cell] = {
      title: `${count || "No"} contribution${count === 1 ? "" : "s"} on ${dateLabel(day)}`,
      level,
    };
  });
  if (months.length > 1 && months[1].column - months[0].column < 3) months.shift();
  // A label over the final week alone would widen the scroll area.
  if (months.at(-1)?.column === weeks) months.pop();

  return {
    total,
    range: `${dateLabel(start)} – ${dateLabel(end)}`,
    weeks,
    months,
    days,
  };
}
