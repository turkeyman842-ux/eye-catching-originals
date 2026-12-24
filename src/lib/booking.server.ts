import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { notifyOwner } from "@lovable.dev/email-js";
import { formatDateLong, formatSlot } from "./booking";
import { BARBERS, SERVICES } from "./shop";
import type { BookingInput } from "./booking-schema";

/** Times already held for a barber on a date. Returns times only, never customer details. */
export async function fetchTakenTimes(barberId: string, date: string): Promise<string[]> {
  const { data, error } = await supabaseAdmin
    .from("appointment_requests")
    .select("appointment_time")
    .eq("barber_id", barberId)
    .eq("appointment_date", date)
    .neq("status", "cancelled");
  if (error) {
    console.error("[booking] could not load taken times", error.message);
    throw new Error("Could not load availability");
  }
  return data.map((row) => row.appointment_time.slice(0, 5));
}

export async function insertAppointmentRequest(
  input: BookingInput,
): Promise<{ ok: true; id: string } | { ok: false; reason: "slot_taken" }> {
  const { data, error } = await supabaseAdmin
    .from("appointment_requests")
    .insert({
      service_id: input.serviceId,
      barber_id: input.barberId,
      appointment_date: input.date,
      appointment_time: input.time,
      customer_name: input.name,
      customer_email: input.email.toLowerCase(),
      customer_phone: input.phone,
      notes: input.notes === "" ? null : input.notes,
    })
    .select("id")
    .single();
  if (error) {
    if (error.code === "23505") return { ok: false, reason: "slot_taken" };
    console.error("[booking] could not save request", error.message);
    throw new Error("Could not save the request");
  }
  return { ok: true, id: data.id };
}

/** Emails the project's owner about one stored request. Never throws. */
export async function notifyOwnerOfRequest(id: string, input: BookingInput): Promise<void> {
  const service = SERVICES.find((s) => s.id === input.serviceId)?.name ?? input.serviceId;
  const barber = BARBERS.find((b) => b.id === input.barberId)?.name ?? input.barberId;
  const result = await notifyOwner(
    {
      subject: "New appointment request - Crown & Co.",
      text: [
        `Service: ${service}`,
        `Barber: ${barber}`,
        `When: ${formatDateLong(input.date)} at ${formatSlot(input.time)}`,
        "",
        `Name: ${input.name}`,
        `Email: ${input.email}`,
        `Phone: ${input.phone}`,
        input.notes === "" ? "" : `Notes: ${input.notes}`,
      ].join("\n"),
      replyTo: input.email,
    },
    { apiKey: process.env["LOVABLE_API_KEY"], idempotencyKey: `appointment-${id}` },
  );
  console.log("owner notification", JSON.stringify(result));
}
