import { FiPlus } from "react-icons/fi";
import ScrollRevealSection from "./scroll-reveal-section";

type FaqGroup = {
  category: string;
  questions: {
    question: string;
    answer: string;
  }[];
};

const faqGroups = {
  home: [
    {
      category: "General travel questions",
      questions: [
        {
          question: "What services does Sarai Pearls Travels & Tours offer?",
          answer:
            "We offer visa assistance, local and international flight bookings, hotel reservations, holiday and tour packages, travel insurance, e-visa services, itinerary planning and airport transfers.",
        },
        {
          question: "Where is Sarai Pearls Travels & Tours located?",
          answer:
            "Our office is in Festac Town, Lagos, Nigeria. You can also reach us by phone or through our social media platforms.",
        },
        {
          question: "Can I book your services if I am not based in Lagos?",
          answer:
            "Yes. We serve clients across Nigeria and beyond, and most of our services can be arranged remotely.",
        },
        {
          question: "How do I get started?",
          answer:
            "Contact us by WhatsApp, phone or our website enquiry form. Tell us your destination, travel dates and what you need, and our team will guide you through the next steps.",
        },
        {
          question: "Do you assist with travel itineraries?",
          answer:
            "Yes. We help with itinerary guidance, accommodation arrangements, destination information and other relevant travel planning.",
        },
      ],
    },
  ],
  about: [
    {
      category: "Visa assistance",
      questions: [
        {
          question: "Which countries do you assist with visa applications for?",
          answer:
            "We assist with visa applications for the United Kingdom, United States, Canada, Schengen countries and selected other destinations.",
        },
        {
          question: "Do you guarantee visa approval?",
          answer:
            "No. Visa decisions are made solely by the relevant embassy, consulate or immigration authority. We provide guidance and application support to help you prepare a complete application.",
        },
        {
          question: "What documents do I need for a visa application?",
          answer:
            "Requirements vary by destination, visa type and personal circumstances. They may include a valid passport, bank statements, employment or business documents, itinerary and accommodation details. We will provide a personalised checklist for your application.",
        },
        {
          question: "Can you help if my visa application was previously refused?",
          answer:
            "Yes. We can review the refusal reasons and advise on possible improvements before a fresh application. A new application does not guarantee approval.",
        },
      ],
    },
  ],
  services: [
    {
      category: "Flight bookings",
      questions: [
        {
          question: "Can I book both local and international flights through Sarai Pearls?",
          answer:
            "Yes. We assist with domestic and international flight bookings, helping you find options that suit your budget and schedule.",
        },
        {
          question: "Can you help me find affordable flight tickets?",
          answer:
            "We can compare available flight options based on your preferred dates, destination and budget.",
        },
        {
          question: "Can I change or cancel my flight after booking?",
          answer:
            "Changes and cancellations depend on the airline's fare rules and your ticket conditions. Additional charges may apply. Contact us for help with your booking.",
        },
      ],
    },
    {
      category: "Holiday packages, hotels and tours",
      questions: [
        {
          question: "What destinations do your holiday packages cover?",
          answer:
            "We organise holidays and tours to destinations such as Qatar, Zanzibar, Kenya, Rwanda, Morocco, Egypt and other selected destinations.",
        },
        {
          question: "Do holiday packages include flights and accommodation?",
          answer:
            "Inclusions vary. Packages may include flights, hotel accommodation, airport transfers, tours or activities, or only selected services. We will explain what is included before you pay.",
        },
      ],
    },
  ],
  contact: [
    {
      category: "Payments, Bookings & Travel Support",
      questions: [
        {
          question: "How do I make payment for your services?",
          answer:
            "Once you have selected a service, our team will provide a quotation and payment instructions. Only pay through business payment channels confirmed by our team.",
        },
        {
          question: "Are service fees included in the quoted prices?",
          answer:
            "This depends on the service. We will clearly communicate any applicable service fees and additional charges before payment.",
        },
        {
          question: "Can I get a refund if I change my mind?",
          answer:
            "Refunds depend on the service, supplier policies, airline or hotel terms, and whether the service has been processed or confirmed. We will explain the applicable policy before you proceed.",
        },
         {
          question: "How can I contact Sarai Pearls Travels & Tours?",
          answer:
            "Call or WhatsApp us using the numbers on this page, email saraipearlstravelsandtours@gmail.com, or reach out through our Instagram and the enquiry form on this page.",
        },
      ],
    },
  ],
} satisfies Record<string, FaqGroup[]>;

type FaqPage = keyof typeof faqGroups;

export default function FAQSection({ page }: { page: FaqPage }) {
  return (
    <ScrollRevealSection
      className="bg-paper py-20 max-sm:py-16"
      aria-labelledby={`${page}-faq-heading`}
    >
      <div className="mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <p className="mb-5 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green">
          <span className="inline-block h-px w-5.75 bg-leaf" />
          A FEW HELPFUL ANSWERS
        </p>
        <h2
          className="mb-9 text-[clamp(38px,4.7vw,59px)] font-normal leading-tight tracking-[-.055em] text-forest max-sm:mb-7 max-sm:text-[clamp(42px,10vw,57px)]"
          id={`${page}-faq-heading`}
        >
          Frequently asked <em className="font-normal text-green">questions.</em>
        </h2>
        <div className="grid gap-8 md:grid-cols-2 md:gap-x-12">
          {faqGroups[page].map((group) => (
            <section key={group.category} aria-label={group.category}>
              <h3 className="mb-3 text-lg font-semibold text-forest">
                {group.category}
              </h3>
              <div className="border-t border-[#dfe3d9]">
                {group.questions.map(({ question, answer }) => (
                  <details
                    className="group border-b border-[#dfe3d9]"
                    key={question}
                  >
                    <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-forest marker:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green [&::-webkit-details-marker]:hidden">
                      {question}
                      <FiPlus
                        className="size-4 shrink-0 text-green transition-transform group-open:rotate-45"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pb-4 pr-8 text-sm leading-[1.8] text-[#657167]">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </ScrollRevealSection>
  );
}
