import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

export default function AboutIntroSection() {
  return (
    <ScrollRevealSection className="py-24.5 max-sm:py-17.5 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
      <div className="flex items-center gap-3 text-xs font-semibold tracking-[.12em] text-[#788177]">
        <span className="text-[11px] text-green">01</span> A LITTLE ABOUT US
      </div>
      <div className="mt-8.5 grid grid-cols-1 items-start gap-5.75 md:grid-cols-[1fr_.85fr] md:gap-[11%] max-sm:mt-6.5 [&_h2]:m-0 [&_h2]:text-[clamp(43px,5.3vw,67px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p]:mb-5 [&_p]:text-base [&_p]:leading-[1.85] [&_p]:text-[#59685d]">
        <h2>
          Every trip begins
          <br />
          with <em>a conversation.</em>
        </h2>
        <div>
          <p>
            At Sarai Pearls, we believe planning a trip should feel exciting, not
            overwhelming. We bring together the support you need for flights,
            visa assistance, accommodation and holiday packages, so you can
            focus on the reason you&apos;re travelling.
          </p>
          <p>
            Whether you&apos;re visiting family, travelling for work,
            celebrating something special or taking a well-earned break,
            we&apos;ll listen to your plans and help you take the next steps.
          </p>
          <Link
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-lime border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]"
            href="/services"
          >
            See how we can help <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>
    </ScrollRevealSection>
  );
}
