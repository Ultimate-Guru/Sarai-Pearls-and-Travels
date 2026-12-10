import type { IconType } from "react-icons";
import { FiCompass, FiHome, FiSend, FiShield } from "react-icons/fi";
import ScrollRevealSection from "../scroll-reveal-section";

interface StripService {
  title: string;
  subtitle: string;
  Icon: IconType;
}

const stripServices: StripService[] = [
  {
    title: "Flights",
    subtitle: "Local & international",
    Icon: FiSend,
  },
  {
    title: "Visa support",
    subtitle: "Guidance that helps",
    Icon: FiShield,
  },
  {
    title: "Places to stay",
    subtitle: "Hotels & accommodation",
    Icon: FiHome,
  },
  {
    title: "Good adventures",
    subtitle: "Holidays & tours",
    Icon: FiCompass,
  },
];

function MarqueeServiceItem({ item }: { item: StripService }) {
  const { title, subtitle, Icon } = item;

  return (
    <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
      <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[#dce5d2] bg-[#f8faf3] text-green sm:size-9">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <strong className="block text-[13px] leading-tight font-semibold whitespace-nowrap text-forest sm:text-sm">
          {title}
        </strong>
        <small className="mt-0.5 block text-[11px] leading-tight whitespace-nowrap text-[#758076] sm:text-xs">
          {subtitle}
        </small>
      </span>
    </div>
  );
}

export default function TravelServicesMarquee() {
  return (
    <ScrollRevealSection
      className="group w-full overflow-hidden border-y border-[#e6ebd9] bg-[#f2f4e9]"
      aria-label="Sarai Pearls travel services"
    >
      <div className="service-marquee mx-auto flex w-[84%] max-w-277.5 flex-col gap-4 py-5 max-[1050px]:w-[88%] max-sm:w-[86%] md:min-h-29.5 md:flex-row md:items-center md:gap-8 md:py-6">
        <div className="shrink-0 text-base leading-[1.2] font-medium tracking-tight text-forest sm:text-lg md:w-44 md:text-[19px]">
          Good trips start
          <br />
          with good people.
        </div>

        <div className="relative min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
          <div className="service-marquee-track flex w-max items-center">
            <div className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9 lg:gap-11 lg:pr-11">
              {stripServices.map((item) => (
                <MarqueeServiceItem key={item.title} item={item} />
              ))}
            </div>

            <div
              className="flex shrink-0 items-center gap-7 pr-7 sm:gap-9 sm:pr-9 lg:gap-11 lg:pr-11"
              aria-hidden="true"
            >
              {stripServices.map((item) => (
                <MarqueeServiceItem key={`${item.title}-dup`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </ScrollRevealSection>
  );
}
