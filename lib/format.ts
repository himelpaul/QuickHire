const DAY = 24 * 60 * 60 * 1000;
const ZONE = "Asia/Dhaka";

const dayMonth = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  timeZone: ZONE,
});
const isoDay = new Intl.DateTimeFormat("en-CA", { timeZone: ZONE });

export const formatDay = (date: string | Date) => dayMonth.format(new Date(date));

/** Whole calendar days from today to a date, both read in Dhaka. */
export function daysUntil(date: string | Date) {
  const day = (value: string | Date) =>
    Date.parse(isoDay.format(new Date(value)));
  return Math.round((day(date) - day(new Date())) / DAY);
}

export function closingLabel(deadline?: string | null) {
  if (!deadline) return "Open until filled";
  const days = daysUntil(deadline);
  if (days < 0) return `Closed ${formatDay(deadline)}`;
  if (days === 0) return "Closes today";
  if (days === 1) return "Closes tomorrow";
  if (days <= 7) return `${days} days left`;
  return `Closes ${formatDay(deadline)}`;
}

export function postedLabel(createdAt: string) {
  const days = -daysUntil(createdAt);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  return `Posted ${days} days ago`;
}

export const isClosed = (deadline?: string | null) =>
  Boolean(deadline) && daysUntil(deadline as string) < 0;

export const plural = (count: number, word: string, many = `${word}s`) =>
  `${count} ${count === 1 ? word : many}`;
