import { z } from "zod";
import { BARBERS, SERVICES } from "./shop";

export const bookingSchema = z.object({
  serviceId: z.string().refine((id) => SERVICES.some((s) => s.id === id), "Choose a service"),
  barberId: z.string().refine((id) => BARBERS.some((b) => b.id === id), "Choose a barber"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  time: z.string().regex(/^\d{2}:\d{2}$/, "Choose a time"),
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(80, "Name must be under 80 characters"),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .max(255, "Email must be under 255 characters"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9+()\-.\s]{7,20}$/, "Enter a valid phone number"),
  notes: z.string().trim().max(500, "Notes must be under 500 characters"),
  /** Hidden field real visitors leave empty; filled in by bots. */
  company: z.string().max(200),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export const takenSlotsSchema = z.object({
  barberId: z.string().refine((id) => BARBERS.some((b) => b.id === id)),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
