import Link from "next/link";
import type { IconType } from "react-icons";
import { FiArrowUpRight, FiFileText, FiHome, FiSend, FiSun } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

interface Highlight {
  Icon: IconType;
  title: string;
  description: string;
}

const highlights: Highlight[] = [
  {
    Icon: FiFileText,
    title: "Visa assistance",
    description: "Guidance for your application and destination.",
  },
  {
    Icon: FiSend,
    title: "Flight bookings",
    description: "Local and international flight reservations.",
  },
  {
    Icon: FiHome,
    title: "Hotels & stays",
    description: "Accommodation to suit your plans and budget.",
  },
  {
    Icon: FiSun,
    title: "Holiday packages",
    description: "Thoughtful trips for couples, families and groups.",
  },
];

export default function ServicesOverviewSection() {
  return (
    <ScrollRevealSection className="mx-auto w-[84%] max-w-277.5 py-24 max-[1050px]:w-[88%] max-sm:w-[86%]">
      <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:leading-tight [&_h2]:font-normal [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> HELP FOR EVERY PART OF YOUR TRIP
          </p>
          <h2>
            Wherever you&apos;re going,
            <br />
            <em>we&apos;re here to help.</em>
          </h2>
        </div>
        <Link
          className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] bg-lime px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee] sm:mt-0"
          href="/services"
        >
          See all our services <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map(({ Icon, title, description }) => (
          <article
            className="min-h-55 border border-[#dfe3d9] bg-paper p-6 transition-colors hover:bg-white [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-normal [&_h3]:text-forest [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#717b72]"
            key={title}
          >
            <span className="grid size-8.5 place-items-center rounded-full bg-[#e9f0dd] text-green">
              <Icon size={18} aria-hidden="true" />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </ScrollRevealSection>
  );
}
