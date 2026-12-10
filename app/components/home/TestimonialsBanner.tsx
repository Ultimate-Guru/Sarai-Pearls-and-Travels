import Link from "next/link";
import { FiArrowUpRight, FiStar } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

export default function TestimonialsBanner() {
  return (
    <ScrollRevealSection className="bg-forest text-white">
      <div className="mx-auto flex min-h-80 w-[84%] max-w-277.5 items-center justify-between gap-8 py-16 max-sm:w-[86%] max-sm:flex-col max-sm:items-start max-sm:justify-center [&_h2]:text-[clamp(42px,5.2vw,65px)] [&_h2]:leading-none [&_h2]:font-normal [&_h2]:tracking-tighter [&_h2_em]:font-normal [&_h2_em]:text-lime">
        <FiStar className="size-10 text-lime" aria-hidden="true" />
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-white/80 [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-lime">
            <span /> KIND WORDS FROM OUR TRAVELLERS
          </p>
          <h2>
            Good journeys.
            <br />
            <em>Good people.</em>
          </h2>
+        </div>
        <Link
          className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]"
          href="/about#testimonials"
        >
          Read our Google reviews <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </ScrollRevealSection>
  );
}
