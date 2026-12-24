import { describe, expect, it } from "vitest";

import { availableSlots, isDateBookable, isSlotBookable, slotsForDate } from "@/lib/booking";

// Tuesday 5 January 2027, 10:30 AM at the shop (New York).
const NOW = new Date("2027-01-05T15:30:00Z");

describe("appointment availability", () => {
  it("rejects dates in the past", () => {
    expect(isDateBookable("2027-01-04", NOW)).toBe(false);
    expect(isDateBookable("2026-12-29", NOW)).toBe(false);
  });

  it("rejects days the shop is closed (Mondays)", () => {
    expect(isDateBookable("2027-01-11", NOW)).toBe(false);
    expect(slotsForDate("2027-01-11")).toEqual([]);
  });

  it("rejects dates beyond the 60-day booking window", () => {
    expect(isDateBookable("2027-03-06", NOW)).toBe(true);
    expect(isDateBookable("2027-03-09", NOW)).toBe(false);
  });

  it("offers only opening-hours slots", () => {
    expect(slotsForDate("2027-01-06")).toEqual([
      "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00",
    ]);
    expect(slotsForDate("2027-01-10")).toEqual(["10:00", "11:00", "12:00", "13:00", "14:00"]);
    expect(isSlotBookable("2027-01-06", "19:00", NOW)).toBe(false);
    expect(isSlotBookable("2027-01-06", "09:30", NOW)).toBe(false);
  });

  it("blocks today's times that have already passed", () => {
    expect(isSlotBookable("2027-01-05", "09:00", NOW)).toBe(false);
    expect(isSlotBookable("2027-01-05", "10:00", NOW)).toBe(false);
    expect(isSlotBookable("2027-01-05", "11:00", NOW)).toBe(true);
  });

  it("blocks times another customer already holds", () => {
    const slots = availableSlots("2027-01-06", ["11:00"], NOW);
    expect(slots.find((s) => s.time === "11:00")?.available).toBe(false);
    expect(slots.find((s) => s.time === "12:00")?.available).toBe(true);
  });
});
