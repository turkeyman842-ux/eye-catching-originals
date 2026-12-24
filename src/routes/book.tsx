import { createFileRoute } from "@tanstack/react-router";

import { BookingForm } from "@/components/BookingForm";
import { PageHero } from "@/components/PageHero";

export const Route = createFileRoute("/book")({
  validateSearch: (search: Record<string, unknown>): { service?: string; barber?: string } => {
    const service = search["service"];
    const barber = search["barber"];
    return {
      ...(typeof service === "string" && service !== "" ? { service } : {}),
      ...(typeof barber === "string" && barber !== "" ? { barber } : {}),
    };
  },
  head: () => ({
    meta: [
      { title: "Book an Appointment — Crown & Co." },
      { name: "description", content: "Request an appointment at Crown & Co.: choose a service, a barber, a date and a time." },
      { property: "og:title", content: "Book an Appointment — Crown & Co." },
      { property: "og:description", content: "Request an appointment at Crown & Co.: choose a service, a barber, a date and a time." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: BookPage,
});

function BookPage() {
  const { service, barber } = Route.useSearch();
  return (
    <>
      <PageHero
        label="Appointments"
        title={<>Request <em className="text-primary">your hour.</em></>}
        intro="Choose a service, a barber and a time. This is a demonstration: requests are saved, but no real appointment is made."
      />
      <div className="mx-auto max-w-4xl px-6 py-16 md:px-10">
        <BookingForm initialService={service ?? ""} initialBarber={barber ?? ""} />
      </div>
    </>
  );
}
