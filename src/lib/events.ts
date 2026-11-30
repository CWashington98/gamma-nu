import data from "../data/events.json";

export type ChapterEvent = {
  title: string;
  /** "2027-04-10" for an all-day event, "2027-04-17T19:00" for a timed one. Eastern time. */
  start: string;
  end?: string;
  location?: string;
  summary?: string;
  link?: string;
};

export const sample = data.sample;

const isAllDay = (e: ChapterEvent) => !e.start.includes("T");

/** When the event is over, as a timestamp. Used to drop past events at build time and in the browser. */
export function endsAt(e: ChapterEvent): string {
  const last = e.end ?? e.start;
  return last.includes("T") ? last : `${last}T23:59`;
}

export function upcoming(now = new Date()): ChapterEvent[] {
  const today = now.toISOString().slice(0, 16);
  return (data.events as ChapterEvent[])
    .filter((e) => endsAt(e) >= today)
    .sort((a, b) => a.start.localeCompare(b.start));
}

// Dates are written in Eastern time; parse them as plain calendar values so the server's timezone never shifts them.
function parts(s: string) {
  const [d, t] = s.split("T");
  const [y, m, day] = d.split("-").map(Number);
  const [h, min] = (t ?? "00:00").split(":").map(Number);
  return { y, m, day, h, min };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

function clock(h: number, min: number) {
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 || 12;
  return min ? `${hour}:${String(min).padStart(2, "0")}${suffix}` : `${hour}${suffix}`;
}

export function dateBadge(e: ChapterEvent) {
  const p = parts(e.start);
  return { month: MONTHS[p.m - 1], day: p.day };
}

/** "Wed, Jan 20, 6:30pm to 8:30pm" or "Mon, Feb 15 to Fri, Feb 19" */
export function when(e: ChapterEvent): string {
  const s = parts(e.start);
  const weekday = DAYS[new Date(Date.UTC(s.y, s.m - 1, s.day)).getUTCDay()];
  let text = `${weekday}, ${MONTHS[s.m - 1]} ${s.day}`;
  if (!isAllDay(e)) text += `, ${clock(s.h, s.min)}`;
  if (e.end) {
    const en = parts(e.end);
    const sameDay = e.end.slice(0, 10) === e.start.slice(0, 10);
    if (sameDay && e.end.includes("T")) text += ` to ${clock(en.h, en.min)}`;
    else if (!sameDay) {
      const endWeekday = DAYS[new Date(Date.UTC(en.y, en.m - 1, en.day)).getUTCDay()];
      text += ` to ${endWeekday}, ${MONTHS[en.m - 1]} ${en.day}`;
    }
  }
  return text;
}

const pad = (n: number) => String(n).padStart(2, "0");
const stamp = (s: string, allDay: boolean) => {
  const p = parts(s);
  const date = `${p.y}${pad(p.m)}${pad(p.day)}`;
  return allDay ? date : `${date}T${pad(p.h)}${pad(p.min)}00`;
};

export function googleCalendarUrl(e: ChapterEvent): string {
  const allDay = isAllDay(e);
  let end: string;
  if (allDay) {
    // Google treats the end date of an all-day event as exclusive.
    const p = parts(e.end ?? e.start);
    const next = new Date(Date.UTC(p.y, p.m - 1, p.day + 1));
    end = `${next.getUTCFullYear()}${pad(next.getUTCMonth() + 1)}${pad(next.getUTCDate())}`;
  } else {
    end = stamp(e.end ?? e.start.replace(/T(\d+)/, (_, h) => `T${pad(Math.min(+h + 2, 23))}`), false);
  }
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: e.title,
    dates: `${stamp(e.start, allDay)}/${end}`,
    details: e.summary ?? "",
    location: e.location ?? "",
    ctz: "America/New_York",
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
