import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

interface Destination {
  name: string;
  country: string;
  image: string;
}

const destinations: Destination[] = [
  {
    name: "Zanzibar",
    country: "Tanzania",
    image:
      "bg-[url('https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Qatar",
    country: "City lights & desert days",
    image:
      "bg-[url('https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Kenya",
    country: "Big skies, wild places",
    image:
      "bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Morocco",
    country: "Colour around every corner",
    image:
      "bg-[url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85')]",
  },
];

export default function DestinationsSection() {
  return (
    <ScrollRevealSection className="mx-auto w-[84%] max-w-277.5 py-28.25 max-[1050px]:w-[88%] max-sm:w-[86%] max-sm:py-19.25">
      <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:leading-tight [&_h2]:font-normal [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> A FEW PLACES TO BEGIN
          </p>
          <h2>
            Somewhere is
            <br />
            <em>calling your name.</em>
          </h2>
        </div>
        <div className="mb-0.5 max-w-62 max-sm:mt-4.25 [&_p]:mb-3.25 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#6e796f] [&_span]:text-xs [&_span]:italic [&_span]:text-[#9a9f96]">
          <p>
            From slow island mornings to lively city nights, let&apos;s find
            the trip that feels like yours.
          </p>
          <span className="font-semibold">
            Packages are subject to availability.
          </span>
        </div>
      </div>
      <div className="mt-11 grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 max-sm:mt-7">
        {destinations.map((destination, index) => (
          <Link
            className="group relative block h-[clamp(210px,62vw,355px)] overflow-hidden bg-[#596953] text-white after:absolute after:inset-0 after:bg-linear-to-b after:from-black/10 after:via-transparent after:to-black/70 after:content-[''] sm:h-77.5 lg:h-88.75"
            href="/services#packages"
            key={destination.name}
          >
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 ${destination.image}`}
            />
            <span className="absolute top-4 left-4 z-10 text-xs tracking-widest text-white/85">
              0{index + 1}
            </span>
            <div className="absolute right-3.75 bottom-6 left-4.25 z-10 max-sm:right-2 max-sm:bottom-4.5 max-sm:left-3 [&>span]:text-xs [&>span]:text-white/80 [&_h3]:mt-1.25 [&_h3]:text-[29px] [&_h3]:font-normal [&_h3]:tracking-tight max-sm:[&_h3]:text-2xl">
              <span>{destination.country}</span>
              <h3>{destination.name}</h3>
            </div>
            <span className="absolute right-3.5 bottom-6 z-10 grid size-8 place-items-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-forest max-sm:right-2.25 max-sm:bottom-4.5 max-sm:size-6.5">
              <FiArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-sm text-[#737e74] max-sm:justify-start max-sm:gap-2">
        <span className="font-semibold">
          Also dreaming of Rwanda, Egypt, or somewhere else?
        </span>
        <Link
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] bg-lime px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]"
          href="/contact"
        >
          Tell us where <FiArrowUpRight aria-hidden="true" />
        </Link>
      </div>
    </ScrollRevealSection>
  );
}
