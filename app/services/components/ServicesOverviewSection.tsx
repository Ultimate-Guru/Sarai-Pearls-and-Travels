import Link from "next/link";
import type { IconType } from "react-icons";
import {
  FiArrowUpRight,
  FiCompass,
  FiFileText,
  FiHome,
  FiMapPin,
  FiMessageCircle,
  FiSend,
  FiShield,
  FiSun,
} from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

interface Service {
  number: string;
  Icon: IconType;
  title: string;
  text: string;
}

const services: Service[] = [
  {
    number: "01",
    Icon: FiFileText,
    title: "Visa assistance",
    text: "Get guidance on visa requirements and application preparation for your chosen destination.",
  },
  {
    number: "02",
    Icon: FiSend,
    title: "Flight bookings",
    text: "We help you explore local and international flight options for your travel dates.",
  },
  {
    number: "03",
    Icon: FiHome,
    title: "Hotel reservations",
    text: "Find accommodation options that fit the location, comfort and budget you have in mind.",
  },
  {
    number: "04",
    Icon: FiSun,
    title: "Holiday & tour packages",
    text: "Plan a getaway for yourself, your family or a group, with trip details brought together in one place.",
  },
  {
    number: "05",
    Icon: FiShield,
    title: "Travel insurance",
    text: "Ask us about arranging travel insurance as part of your travel planning.",
  },
  {
    number: "06",
    Icon: FiMapPin,
    title: "Airport transfers",
    text: "Include airport transfer arrangements as you plan the practical details of your trip.",
  },
  {
    number: "07",
    Icon: FiMessageCircle,
    title: "Travel consultation",
    text: "Talk through your destination, timing and travel needs with our team before you book.",
  },
  {
    number: "08",
    Icon: FiCompass,
    title: "Personal travel planning",
    text: "Have a specific request? Tell us what you need and we’ll help you explore the available options.",
  },
];

export default function ServicesOverviewSection() {
  return (
    <ScrollRevealSection className="mx-auto w-[84%] max-w-277.5 py-24 max-sm:w-[86%] max-sm:py-18 max-[1050px]:w-[88%]">
      <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(35px,9vw,48px)]">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> HOW WE CAN HELP
          </p>
          <h2>
            Travel support for
            <br />
            <em>the whole journey.</em>
          </h2>
        </div>
        <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">
          Tell us what you need, and we&apos;ll help you understand the next
          steps. Services and bookings are subject to requirements and
          availability.
        </p>
      </div>
      <div className="mt-11 grid grid-cols-1 border-l border-t border-[#dfe3d9] max-sm:mt-7.5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <article
            className="flex min-h-67.5 flex-col items-start border-b border-r border-[#dfe3d9] p-6 transition-colors hover:bg-white max-sm:min-h-0 max-sm:p-5 [&_h3]:mb-2.5 [&_h3]:mt-6 [&_h3]:text-2xl [&_h3]:font-normal [&_h3]:tracking-tight [&_h3]:text-forest [&_p]:mb-5 [&_p]:text-[15px] [&_p]:leading-[1.7] [&_p]:text-[#717b72] max-sm:[&_h3]:text-xl max-sm:[&_p]:text-sm"
            key={service.number}
          >
            <div className="flex w-full items-center justify-between text-xs font-semibold tracking-widest text-[#889088]">
              <span>{service.number} / 08</span>
              <span className="grid size-8.5 place-items-center rounded-full bg-[#e9f0dd] text-green">
                <service.Icon size={18} aria-hidden="true" />
              </span>
            </div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <Link
              className="mt-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors bg-lime hover:border-lime hover:bg-[#f5f8ee]"
              href="/contact"
            >
              Enquire <FiArrowUpRight aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
      <p className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-[#69756c]">
        <span className="size-2 shrink-0 rounded-full bg-leaf" /> Visa
        decisions are made by the relevant authorities. We provide assistance
        with the application process, not a guarantee of approval.
      </p>
    </ScrollRevealSection>
  );
}
