import { OPENING_HOURS } from "./shop";

/** Appointment times are always in the shop's own time zone. */
export const SHOP_TIME_ZONE = "America/New_York";
/** How far ahead a visitor may request an appointment. */
export const BOOKING_WINDOW_DAYS = 60;

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** The current date (YYYY-MM-DD) and minutes past midnight at the shop. */
export function shopNow(now: Date): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: SHOP_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

function toUtcNoon(date: string): Date {
  return new Date(`${date}T12:00:00Z`);
}

export function addDays(date: string, days: number): string {
  const d = toUtcNoon(date);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function isRealDate(date: string): boolean {
  if (!DATE_RE.test(date)) return false;
  const d = toUtcNoon(date);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

function hoursFor(date: string): { open: number; close: number } | null {
  const entry = OPENING_HOURS[toUtcNoon(date).getUTCDay()];
  if (!entry || entry.close <= entry.open) return null;
  return entry;
}

/** A date can be requested when it is today or later, within the window, and the shop is open. */
export function isDateBookable(date: string, now: Date): boolean {
  if (!isRealDate(date)) return false;
  const today = shopNow(now).date;
  if (date < today || date > addDays(today, BOOKING_WINDOW_DAYS)) return false;
  return hoursFor(date) !== null;
}

/** Hourly appointment start times for a date, e.g. "09:00". Empty when the shop is closed. */
export function slotsForDate(date: string): string[] {
  if (!isRealDate(date)) return [];
  const hours = hoursFor(date);
  if (!hours) return [];
  const slots: string[] = [];
  for (let h = hours.open; h < hours.close; h++) slots.push(`${pad(h)}:00`);
  return slots;
}

function minutesOf(time: string): number {
  const [h, m] = time.split(":");
  return Number(h) * 60 + Number(m);
}

/** A slot can be requested when its date is bookable, it has not started yet and nobody holds it. */
export function isSlotBookable(
  date: string,
  time: string,
  now: Date,
  taken: readonly string[] = [],
): boolean {
  if (!isDateBookable(date, now)) return false;
  if (!slotsForDate(date).includes(time)) return false;
  const current = shopNow(now);
  if (date === current.date && minutesOf(time) <= current.minutes) return false;
  return !taken.includes(time);
}

export function availableSlots(
  date: string,
  taken: readonly string[],
  now: Date,
): { time: string; available: boolean }[] {
  if (!isDateBookable(date, now)) return [];
  return slotsForDate(date).map((time) => ({
    time,
    available: isSlotBookable(date, time, now, taken),
  }));
}

export function formatSlot(time: string): string {
  const total = minutesOf(time);
  const h24 = Math.floor(total / 60);
  const m = total % 60;
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h}:${pad(m)} ${h24 >= 12 ? "PM" : "AM"}`;
}

export function formatDateLong(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "UTC",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(toUtcNoon(date));
}
