import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

export default function TravelPartnerSection() {
  return (
    <ScrollRevealSection className="relative mx-auto w-[84%] max-w-277.5 py-28 max-[1050px]:w-[88%] max-sm:w-[86%] max-sm:py-19">
      <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[.14em] text-[#788177] max-sm:text-[10px]">
        <span className="text-[11px] text-green">01</span> A TRAVEL PARTNER
        THAT GETS YOU
      </div>
      <div className="mt-10 grid grid-cols-[1.05fr_.74fr] items-end gap-[11%] max-sm:mt-7 max-sm:grid-cols-1 max-sm:gap-5.5 [&_h2]:m-0 [&_h2]:text-[clamp(39px,5.2vw,67px)] [&_h2]:leading-tight [&_h2]:font-normal [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_span]:text-green [&_p]:mb-5.75 [&_p]:text-[15px] [&_p]:leading-[1.9] [&_p]:text-[#6c776e]">
        <h2>
          More than a booking.
          <br />
          <span>A better way to go.</span>
        </h2>
        <div>
          <p>
            At Sarai Pearls Travels &amp; Tours, we bring flights, visa
            assistance, hotels and holidays together around you. Whether
            you&apos;re travelling for business, a family vacation or a
            special occasion, we&apos;ll help you plan with confidence.
          </p>
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] bg-lime px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]"
            href="/about"
          >
            Get to know us <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </ScrollRevealSection>
  );
}
