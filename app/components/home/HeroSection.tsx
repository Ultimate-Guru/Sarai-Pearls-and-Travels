import Link from "next/link";
import { FiArrowRight, FiArrowUpRight, FiStar } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

export default function HeroSection() {
  return (
    <ScrollRevealSection
      className="relative flex min-h-[min(680px,calc(100svh-127px))] items-center overflow-hidden bg-[#25372a] text-[#fffdf2] max-sm:min-h-158.75 max-sm:items-end"
      id="home"
    >
      <div
        className="absolute inset-0 scale-[1.015] bg-[linear-gradient(90deg,rgba(13,30,21,.74),rgba(19,40,28,.52)_43%,rgba(23,41,28,.05)),linear-gradient(0deg,rgba(13,28,20,.35),transparent_34%),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90')] bg-cover bg-center max-sm:bg-[linear-gradient(0deg,rgba(13,30,21,.83),rgba(19,40,28,.47)_55%,rgba(23,41,28,.05)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85')] max-sm:bg-position-[center,56%_center]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#142c1d]/20 to-transparent"
        aria-hidden="true"
      />
      <div className="relative z-10 ml-[12.1%] w-[min(690px,68%)] py-19 pb-23 max-[1500px]:ml-[max(12.1%,calc((100%-1120px)/2))] max-sm:ml-0 max-sm:w-full max-sm:px-[7%] max-sm:pt-25 max-sm:pb-16.5 [&_h1]:m-0 [&_h1]:text-[clamp(61px,8.3vw,118px)] [&_h1]:leading-[.93] [&_h1]:font-normal [&_h1]:tracking-[-.055em] max-sm:[&_h1]:text-[clamp(61px,14vw,88px)] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-white">
        <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-white/80 [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
          <span /> YOUR NEXT CHAPTER STARTS HERE
        </p>
        <h1>
          Your journey.
          <br />
          Our <em>priority.</em>
        </h1>
        <p className="my-6 mb-7 max-w-106.25 text-[17px] leading-[1.75] text-white/85 max-sm:text-base">
          Explore the world with confidence. We make travel easier, smoother
          and less stressful, with the details and support taken care of along
          the way.
        </p>
        <div className="flex flex-wrap gap-3 max-[390px]:gap-2">
          <Link
            className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98] max-[390px]:px-3.5 max-[390px]:text-xs"
            href="/contact"
          >
            Plan your trip <FiArrowUpRight aria-hidden="true" />
          </Link>
          <Link
            className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md border border-white/50 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15 max-[390px]:px-3.5 max-[390px]:text-xs"
            href="/services"
          >
            Explore our services <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        <div className="mt-9 flex items-center gap-3 text-[13px] leading-relaxed text-white/80 max-sm:text-xs">
          <span className="grid size-9 shrink-0 place-items-center rounded-full border border-lime/60 text-lime">
            <FiStar aria-hidden="true" />
          </span>
          <span>
            <strong>From Lagos to everywhere</strong>
            <br />
            Personal travel support, every step of the way
          </span>
        </div>
      </div>
    </ScrollRevealSection>
  );
}
