import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

export default function ServicesCtaSection() {
  return (
    <ScrollRevealSection className="bg-forest text-white">
      <div className="mx-auto flex min-h-72.5 w-[84%] max-w-277.5 items-center justify-between gap-9 py-13.75 max-sm:w-[86%] max-sm:min-h-67.5 max-sm:flex-col max-sm:items-start max-sm:justify-center [&_h2]:text-[clamp(42px,5.2vw,65px)] [&_h2]:font-normal [&_h2]:leading-none [&_h2]:tracking-tighter [&_h2_em]:font-normal [&_h2_em]:text-lime">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf text-white/80">
            <span /> TELL US WHAT YOU HAVE IN MIND
          </p>
          <h2>
            Let&apos;s plan a trip
            <br />
            <em>that feels like yours.</em>
          </h2>
        </div>
        <Link
          className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98] "
          href="/contact"
        >
          Start planning <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </ScrollRevealSection>
  );
}
