import Link from "next/link";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

interface Destination {
  name: string;
  detail: string;
  image: string;
}

const destinations: Destination[] = [
  {
    name: "Zanzibar",
    detail: "Tanzania",
    image:
      "bg-[url('https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Qatar",
    detail: "A city & desert escape",
    image:
      "bg-[url('https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Rwanda",
    detail: "Land of a thousand hills",
    image:
      "bg-[url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Morocco",
    detail: "Culture & colour",
    image:
      "bg-[url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Kenya",
    detail: "Wild landscapes",
    image:
      "bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Egypt",
    detail: "History around every turn",
    image:
      "bg-[url('https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=900&q=85')]",
  },
];

export default function DestinationsSection() {
  return (
    <ScrollRevealSection
      className="py-28.25 max-sm:py-19.25 pt-14 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]"
      id="packages"
    >
      <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> IDEAS FOR YOUR NEXT GETAWAY
          </p>
          <h2>
            Where will you
            <br />
            <em>go from here?</em>
          </h2>
        </div>
        <div className="mb-0.5 max-w-62 max-sm:mt-4.25 [&_p]:mb-3.25 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#6e796f] [&_span]:text-xs [&_span]:italic [&_span]:text-[#9a9f96]">
          <p>
            These are just a few ideas to get you dreaming. Ask us about a
            destination you have in mind.
          </p>
          <span className="font-semibold">
            Destinations and packages are subject to availability.
          </span>
        </div>
      </div>
      <div className="mt-10.25 grid grid-cols-2 gap-2.25 sm:grid-cols-2 max-sm:mt-6.5 lg:grid-cols-3">
        {destinations.map((destination, index) => (
          <Link
            className="group relative block h-[clamp(210px,62vw,355px)] overflow-hidden bg-[#596953] text-white after:absolute after:inset-0 after:bg-linear-to-b after:from-black/10 after:via-transparent after:to-black/70 after:content-[''] sm:h-77.5 lg:h-88.75"
            href="/contact"
            key={destination.name}
          >
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 ${destination.image}`}
            />
            <span className="absolute left-4 top-4 z-10 text-xs tracking-widest text-white/85">
              0{index + 1}
            </span>
            <div className="absolute bottom-6 left-4.25 right-3.75 z-10 max-sm:bottom-4.5 max-sm:left-3 max-sm:right-2 [&>span]:text-xs [&>span]:text-white/80 [&_h3]:mt-1.25 [&_h3]:text-[29px] [&_h3]:font-normal [&_h3]:tracking-tight max-sm:[&_h3]:text-2xl">
              <span>{destination.detail}</span>
              <h3>{destination.name}</h3>
            </div>
            <span className="absolute bottom-6 right-3.5 z-10 grid size-8 place-items-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-forest max-sm:bottom-4.5 max-sm:right-2.25 max-sm:size-6.5">
              <FiArrowUpRight aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </ScrollRevealSection>
  );
}
