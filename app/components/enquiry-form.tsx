"use client";

import { useEffect, useRef, type FormEvent } from "react";
import { FiArrowUpRight } from "react-icons/fi";

const services = [
  "Visa Assistance",
  "Flight Booking",
  "Hotel Reservation",
  "Holiday & Tour Packages",
  "Travel Insurance",
  "Airport Transfers",
  "Travel Consultation",
  "Other Travel Services",
];

const budgetOptions = [
  "Under ₦500,000",
  "₦500,000 – ₦1,500,000",
  "₦1,500,000 – ₦3,000,000",
  "₦3,000,000 and above",
];

const fields = [
  ["fullName", "Full name"],
  ["email", "Email address"],
  ["phone", "Phone / WhatsApp"],
  ["service", "Service required"],
  ["destination", "Preferred destination"],
  ["departureCity", "Departure city"],
  ["travelDate", "Intended travel date"],
  ["returnDate", "Return date"],
  ["travellers", "Number of travellers"],
  ["budget", "Estimated budget"],
  ["additionalInfo", "Additional information"],
] as const;

export default function EnquiryForm() {
  const travelDateInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const date = new Date();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    if (travelDateInput.current) {
      travelDateInput.current.min = `${date.getFullYear()}-${month}-${day}`;
    }
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const details = fields
      .map(([name, label]) => {
        const value = formData.get(name)?.toString().trim();
        return value ? `${label}: ${value}` : null;
      })
      .filter((line): line is string => line !== null);
    const message = [
      "Hello Sarai Pearls Travels & Tours! I’d like help planning a trip.",
      "",
      ...details,
    ].join("\n");

    window.open(
      `https://wa.me/2349071124626?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    form.reset();
  }

  return (
    <form className="p-7 max-sm:p-5 [&_label]:flex [&_label]:min-w-0 [&_label]:flex-col [&_label]:gap-1.75 [&_label]:text-[13px] [&_label]:font-semibold [&_label]:text-[#4c5c50] [&_label>span]:text-[#9a5540] [&_input]:min-h-12 [&_input]:w-full [&_input]:rounded-xs [&_input]:border [&_input]:border-[#e4e8df] [&_input]:bg-[#fffefa] [&_input]:px-3 [&_input]:text-sm [&_input]:font-normal [&_input]:text-ink [&_input]:outline-hidden [&_input]:transition [&_input]:focus:border-[#85b860] [&_input]:focus:ring-4 [&_input]:focus:ring-lime/15 [&_select]:min-h-12 [&_select]:w-full [&_select]:rounded-xs [&_select]:border [&_select]:border-[#e4e8df] [&_select]:bg-[#fffefa] [&_select]:px-3 [&_select]:text-sm [&_select]:text-ink [&_textarea]:min-h-18.25 [&_textarea]:w-full [&_textarea]:resize-y [&_textarea]:rounded-xs [&_textarea]:border [&_textarea]:border-[#e4e8df] [&_textarea]:bg-[#fffefa] [&_textarea]:p-3 [&_textarea]:text-sm [&_textarea]:text-ink [&_textarea]:outline-hidden [&_textarea]:focus:border-[#85b860]" onSubmit={handleSubmit}>
      <div className="grid grid-cols-2 gap-x-3.5 gap-y-4 max-sm:grid-cols-1 max-sm:gap-y-3.5">
        <label>
          Full name
          <input autoComplete="name" type="text" name="fullName" placeholder="Full name" required />
        </label>
        <label>
          Email address
          <input autoComplete="email" name="email" placeholder="you@example.com" required type="email" />
        </label>
        <label>
          Phone / WhatsApp
          <input autoComplete="tel" name="phone" placeholder="Phone Number" required type="tel" />
        </label>
        <label>
          Service required
          <select defaultValue="" name="service" required>
            <option disabled value="">Choose a service</option>
            {services.map((service) => <option key={service}>{service}</option>)}
          </select>
        </label>
        <label>
          Preferred destination
          <input name="destination" placeholder="Where would you love to go?" />
        </label>
        <label>
          Departure city
          <input name="departureCity" placeholder="e.g. Lagos" />
        </label>
        <label>
          Intended travel date
          <input ref={travelDateInput} name="travelDate" type="date" />
        </label>
        <label>
          Return date
          <input name="returnDate" type="date" />
        </label>
        <label>
          Number of travellers
          <input min="1" name="travellers" placeholder="1" type="number" />
        </label>
        <label>
          Estimated budget
          <select defaultValue="" name="budget">
            <option value="">Choose a range</option>
            {budgetOptions.map((budget) => <option key={budget}>{budget}</option>)}
          </select>
        </label>
        <label className="col-span-full">
          Additional information
          <textarea className="max-h-52 resize-y" name="additionalInfo" placeholder="Tell us a little more about the trip you have in mind..." rows={4} />
        </label>
      </div>
      <div className="mt-6 flex items-center gap-3.25 max-sm:flex-col max-sm:items-start max-sm:gap-2.25">
        <button className="inline-flex min-h-10.75 items-center justify-center gap-3 rounded-md bg-green px-5 text-sm font-semibold text-white transition-colors hover:bg-forest focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-green cursor-pointer" type="submit">
          Send enquiry <FiArrowUpRight aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}