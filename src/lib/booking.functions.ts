import { createServerFn } from "@tanstack/react-start";
import { bookingSchema, takenSlotsSchema } from "./booking-schema";
import { isSlotBookable } from "./booking";
import { fetchTakenTimes, insertAppointmentRequest, notifyOwnerOfRequest } from "./booking.server";

export type BookingResult =
  | { ok: true; reference: string }
  | { ok: false; reason: "slot_taken" | "unavailable" };

/** Public: which start times a barber already has on a date. Exposes times only. */
export const getTakenSlots = createServerFn({ method: "GET" })
  .inputValidator((d) => takenSlotsSchema.parse(d))
  .handler(async ({ data }) => fetchTakenTimes(data.barberId, data.date));

/** Public: store an appointment request after re-checking every rule on the server. */
export const requestAppointment = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }): Promise<BookingResult> => {
    if (!isSlotBookable(data.date, data.time, new Date())) {
      return { ok: false, reason: "unavailable" };
    }
    const result = await insertAppointmentRequest(data);
    if (!result.ok) return { ok: false, reason: result.reason };
    // A filled hidden field means a bot: the request is stored but not emailed.
    if (data.company === "") await notifyOwnerOfRequest(result.id, data);
    return { ok: true, reference: `CC-${result.id.slice(0, 6).toUpperCase()}` };
  });
