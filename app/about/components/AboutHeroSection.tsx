import Image from "next/image";
import ScrollRevealSection from "../../components/scroll-reveal-section";

export default function AboutHeroSection() {
  return (
    <ScrollRevealSection className="relative flex min-h-110 items-center overflow-hidden bg-[#24402e] text-[#fffef4] before:absolute before:inset-0 before:z-10 before:bg-[linear-gradient(90deg,rgba(14,35,22,.79),rgba(19,40,27,.46)_58%,rgba(19,40,27,.12))] before:content-[''] max-sm:min-h-101.25">
      <Image
        src="/about_img.avif"
        alt="Background Image"
        fill
        preload
        className="object-cover object-center"
      />

      <div className="relative z-10 mx-auto w-[84%] max-w-277.5 py-18.75 max-sm:w-[86%] max-sm:py-15.75 [&_h1]:m-0 [&_h1]:text-[clamp(47px,7vw,88px)] [&_h1]:font-normal [&_h1]:leading-[.98] [&_h1]:tracking-[-.055em] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_p:not(.eyebrow)]:mt-6 [&_p:not(.eyebrow)]:max-w-150 [&_p:not(.eyebrow)]:text-lg [&_p:not(.eyebrow)]:leading-[1.75] [&_p:not(.eyebrow)]:text-white/90 [&_.button]:mt-6.5">
        <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 text-white/80 [&>span]:bg-lime">
          <span /> THE PEOPLE BEHIND THE PLANS
        </p>
        <h1>
          Travel feels better
          <br />
          when you&apos;re <em>in good hands.</em>
        </h1>
        <p>
          We&apos;re Sarai Pearls Travels &amp; Tours, a Lagos-based travel agency
          helping people plan trips with care, clarity and personal support.
        </p>
      </div>
    </ScrollRevealSection>
  );
}
