import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ClientOnly } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { format } from "date-fns";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { availableSlots, formatDateLong, formatSlot, isDateBookable } from "@/lib/booking";
import { bookingSchema, type BookingInput } from "@/lib/booking-schema";
import { getTakenSlots, requestAppointment } from "@/lib/booking.functions";
import { BARBERS, SERVICES } from "@/lib/shop";
import { cn } from "@/lib/utils";

type Errors = Partial<Record<keyof BookingInput, string>>;

const choice = (active: boolean) =>
  cn(
    "border px-4 py-4 text-left transition-colors",
    active ? "border-primary bg-accent" : "border-border hover:border-foreground/50",
  );

function Step({ n, title, error, children }: { n: number; title: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <section className="border-t border-border py-10">
      <h2 className="flex items-baseline gap-4 text-3xl">
        <span className="font-display text-lg italic text-primary">N° 0{n}</span>
        {title}
      </h2>
      {error ? <p role="alert" className="mt-3 text-sm text-destructive">{error}</p> : null}
      <div className="mt-6">{children}</div>
    </section>
  );
}

export function BookingForm({ initialService, initialBarber }: { initialService: string; initialBarber: string }) {
  const queryClient = useQueryClient();
  const [serviceId, setServiceId] = useState(SERVICES.some((s) => s.id === initialService) ? initialService : "");
  const [barberId, setBarberId] = useState(BARBERS.some((b) => b.id === initialBarber) ? initialBarber : "");
  const [day, setDay] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState("");
  const [fields, setFields] = useState({ name: "", email: "", phone: "", notes: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<{ reference: string; input: BookingInput } | null>(null);

  const date = day ? format(day, "yyyy-MM-dd") : "";
  const fetchTaken = useServerFn(getTakenSlots);
  const submit = useServerFn(requestAppointment);

  const taken = useQuery({
    queryKey: ["taken-slots", barberId, date],
    queryFn: () => fetchTaken({ data: { barberId, date } }),
    enabled: barberId !== "" && date !== "",
    staleTime: 15_000,
  });
  const slots = date === "" ? [] : availableSlots(date, taken.data ?? [], new Date());

  const mutation = useMutation({
    mutationFn: (input: BookingInput) => submit({ data: input }),
    onSuccess: (result, input) => {
      void queryClient.invalidateQueries({ queryKey: ["taken-slots"] });
      if (result.ok) {
        setConfirmed({ reference: result.reference, input });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setTime("");
        toast.error(
          result.reason === "slot_taken"
            ? "That time was just taken. Please choose another."
            : "That time is no longer available. Please choose another.",
        );
      }
    },
    onError: () => toast.error("Something went wrong. Please try again."),
  });

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = bookingSchema.safeParse({ serviceId, barberId, date, time, ...fields });
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof BookingInput | undefined;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please check the highlighted steps.");
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  if (confirmed) {
    const service = SERVICES.find((s) => s.id === confirmed.input.serviceId);
    const barber = BARBERS.find((b) => b.id === confirmed.input.barberId);
    return (
      <div className="border border-primary/50 bg-card p-8 md:p-12" role="status">
        <p className="eyebrow">Request received · {confirmed.reference}</p>
        <h2 className="mt-5 text-4xl md:text-5xl">Thank you, {confirmed.input.name.split(" ")[0]}.</h2>
        <p className="mt-6 text-lg">
          {service?.name} with {barber?.name}
          <br />
          {formatDateLong(confirmed.input.date)} at {formatSlot(confirmed.input.time)}
        </p>
        <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground">
          This is a portfolio demonstration. Your request was saved, but Crown &amp; Co. is a
          fictional shop, so no real appointment has been made.
        </p>
        <Button variant="line" size="xl" className="mt-8" onClick={() => { setConfirmed(null); setTime(""); }}>
          Make another request
        </Button>
      </div>
    );
  }

  const field = (key: "name" | "email" | "phone", label: string, type: string, autoComplete: string) => (
    <div>
      <Label htmlFor={key}>{label}</Label>
      <Input
        id={key}
        type={type}
        autoComplete={autoComplete}
        value={fields[key]}
        onChange={(e) => setFields((f) => ({ ...f, [key]: e.target.value }))}
        aria-invalid={errors[key] ? true : undefined}
        className="mt-2 h-12 rounded-none"
      />
      {errors[key] ? <p role="alert" className="mt-2 text-sm text-destructive">{errors[key]}</p> : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate>
      <Step n={1} title="Choose a service" error={errors.serviceId}>
        <div role="radiogroup" aria-label="Service" className="grid gap-3 sm:grid-cols-2">
          {SERVICES.map((s) => (
            <button key={s.id} type="button" role="radio" aria-checked={serviceId === s.id} onClick={() => setServiceId(s.id)} className={choice(serviceId === s.id)}>
              <span className="flex justify-between gap-4 font-display text-xl">
                {s.name} <span>${s.price}</span>
              </span>
              <span className="mt-1 block text-xs text-muted-foreground">{s.minutes} min</span>
            </button>
          ))}
        </div>
      </Step>

      <Step n={2} title="Choose a barber" error={errors.barberId}>
        <div role="radiogroup" aria-label="Barber" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {BARBERS.map((b) => (
            <button key={b.id} type="button" role="radio" aria-checked={barberId === b.id} onClick={() => { setBarberId(b.id); setTime(""); }} className={choice(barberId === b.id)}>
              <img src={b.image} alt="" loading="lazy" className="aspect-square w-full object-cover grayscale" />
              <span className="mt-3 block font-display text-lg">{b.name}</span>
              <span className="block text-xs text-muted-foreground">{b.role}</span>
            </button>
          ))}
        </div>
      </Step>

      <Step n={3} title="Pick a date and time" error={errors.date ?? errors.time}>
        <div className="grid gap-8 md:grid-cols-[auto_minmax(0,1fr)]">
          <ClientOnly fallback={<div className="h-80 w-72 animate-pulse bg-card" />}>
            <Calendar
              mode="single"
              selected={day}
              onSelect={(d) => { setDay(d); setTime(""); }}
              disabled={(d) => !isDateBookable(format(d, "yyyy-MM-dd"), new Date())}
              showOutsideDays={false}
              className="border border-border bg-card"
            />
          </ClientOnly>
          <div>
            {date === "" || barberId === "" ? (
              <p className="text-sm text-muted-foreground">Choose a barber and a date to see open times. We are closed on Mondays.</p>
            ) : taken.isLoading ? (
              <p className="text-sm text-muted-foreground">Checking availability…</p>
            ) : taken.isError ? (
              <p role="alert" className="text-sm text-destructive">Could not load availability. Please try again.</p>
            ) : (
              <>
                <p className="text-sm text-muted-foreground">{formatDateLong(date)} · shop time (New York)</p>
                <div role="radiogroup" aria-label="Time" className="mt-4 grid grid-cols-3 gap-2">
                  {slots.map((slot) => (
                    <button
                      key={slot.time}
                      type="button"
                      role="radio"
                      aria-checked={time === slot.time}
                      disabled={!slot.available}
                      onClick={() => setTime(slot.time)}
                      className={cn(choice(time === slot.time), "py-3 text-center text-sm disabled:cursor-not-allowed disabled:text-muted-foreground/50 disabled:line-through disabled:hover:border-border")}
                    >
                      {formatSlot(slot.time)}
                    </button>
                  ))}
                </div>
                {slots.every((s) => !s.available) ? <p className="mt-4 text-sm text-muted-foreground">No open times left on this day.</p> : null}
              </>
            )}
          </div>
        </div>
      </Step>

      <Step n={4} title="Your details">
        <div className="grid gap-6 sm:grid-cols-2">
          {field("name", "Full name", "text", "name")}
          {field("phone", "Phone", "tel", "tel")}
          <div className="sm:col-span-2">{field("email", "Email", "email", "email")}</div>
          <div className="sm:col-span-2">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" maxLength={500} value={fields.notes} onChange={(e) => setFields((f) => ({ ...f, notes: e.target.value }))} className="mt-2 min-h-24 rounded-none" />
            {errors.notes ? <p role="alert" className="mt-2 text-sm text-destructive">{errors.notes}</p> : null}
          </div>
          <div aria-hidden="true" className="absolute -left-[9999px]">
            <label htmlFor="company">Company</label>
            <input id="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={(e) => setFields((f) => ({ ...f, company: e.target.value }))} />
          </div>
        </div>
      </Step>

      <div className="border-t border-border pt-8">
        <p className="text-sm text-muted-foreground">
          Demonstration only: submitting sends a request, not a confirmed booking.
        </p>
        <Button type="submit" variant="bronze" size="xl" className="mt-5 w-full sm:w-auto" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending…" : "Send appointment request"}
        </Button>
      </div>
    </form>
  );
}
