import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

export default function ServicesHeroSection() {
  return (
    <ScrollRevealSection className="relative flex min-h-110 items-center overflow-hidden bg-[#24402e] bg-cover bg-center text-[#fffef4] before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(14,35,22,.79),rgba(19,40,27,.46)_58%,rgba(19,40,27,.12))] before:content-[''] max-sm:min-h-101.25 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2000&q=85')]">
      <div className="relative z-10 mx-auto w-[84%] max-w-277.5 py-18.75 max-sm:w-[86%] max-sm:py-15.75 [&_h1]:m-0 [&_h1]:text-[clamp(47px,7vw,88px)] [&_h1]:font-normal [&_h1]:leading-[.98] [&_h1]:tracking-[-.055em] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_p:not(.eyebrow)]:mt-6 [&_p:not(.eyebrow)]:max-w-150 [&_p:not(.eyebrow)]:text-lg [&_p:not(.eyebrow)]:leading-[1.75] [&_p:not(.eyebrow)]:text-white/90 [&_.button]:mt-6.5">
        <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf text-white/80">
          <span /> A LITTLE HELP GOES A LONG WAY
        </p>
        <h1>
          All the details.
          <br />
          <em>One travel partner.</em>
        </h1>
        <p>
          From visa guidance and flight bookings to hotels and holidays, get
          practical help for the journey ahead.
        </p>
        <Link
          className="inline-flex items-center justify-center gap-3 rounded-md bg-lime px-5 py-4 mt-6 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]"
          href="/contact"
        >
          Ask us about your trip <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </ScrollRevealSection>
  );
}
