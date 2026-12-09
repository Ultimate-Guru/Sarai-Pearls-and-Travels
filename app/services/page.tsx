import type { Metadata } from "next";
import Link from "next/link";
import FAQSection from "../components/faq-section";
import ScrollRevealSection from "../components/scroll-reveal-section";
import {
  FiArrowUpRight,
  FiCompass,
  FiFileText,
  FiHome,
  FiMapPin,
  FiMessageCircle,
  FiSend,
  FiShield,
  FiSun,
} from "react-icons/fi";

export const metadata: Metadata = {
  title: "Travel Services | Sarai Pearls Travels & Tours",
  description: "Explore visa assistance, flights, hotels, holiday packages and travel planning from Sarai Pearls.",
};

const services = [
  {
    number: "01",
    Icon: FiFileText,
    title: "Visa assistance",
    text: "Get guidance on visa requirements and application preparation for your chosen destination.",
  },
  {
    number: "02",
    Icon: FiSend,
    title: "Flight bookings",
    text: "We help you explore local and international flight options for your travel dates.",
  },
  {
    number: "03",
    Icon: FiHome,
    title: "Hotel reservations",
    text: "Find accommodation options that fit the location, comfort and budget you have in mind.",
  },
  {
    number: "04",
    Icon: FiSun,
    title: "Holiday & tour packages",
    text: "Plan a getaway for yourself, your family or a group, with trip details brought together in one place.",
  },
  {
    number: "05",
    Icon: FiShield,
    title: "Travel insurance",
    text: "Ask us about arranging travel insurance as part of your travel planning.",
  },
  {
    number: "06",
    Icon: FiMapPin,
    title: "Airport transfers",
    text: "Include airport transfer arrangements as you plan the practical details of your trip.",
  },
  {
    number: "07",
    Icon: FiMessageCircle,
    title: "Travel consultation",
    text: "Talk through your destination, timing and travel needs with our team before you book.",
  },
  {
    number: "08",
    Icon: FiCompass,
    title: "Personal travel planning",
    text: "Have a specific request? Tell us what you need and we’ll help you explore the available options.",
  },
];

const destinations = [
  {
    name: "Zanzibar",
    detail: "Tanzania",
    image: "bg-[url('https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Qatar",
    detail: "A city & desert escape",
    image: "bg-[url('https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Rwanda",
    detail: "Land of a thousand hills",
    image: "bg-[url('https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Morocco",
    detail: "Culture & colour",
    image: "bg-[url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Kenya",
    detail: "Wild landscapes",
    image: "bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Egypt",
    detail: "History around every turn",
    image: "bg-[url('https://images.unsplash.com/photo-1539768942893-daf53e448371?auto=format&fit=crop&w=900&q=85')]",
  },
];

export default function ServicesPage() {
  return (
    <main>
      <ScrollRevealSection className="relative flex min-h-110 items-center overflow-hidden bg-[#24402e] bg-cover bg-center text-[#fffef4] before:absolute before:inset-0 before:bg-[linear-gradient(90deg,rgba(14,35,22,.79),rgba(19,40,27,.46)_58%,rgba(19,40,27,.12))] before:content-[''] max-sm:min-h-101.25 bg-[url('https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=2000&q=85')]">
        <div className="relative z-10 mx-auto w-[84%] max-w-277.5 py-18.75 max-sm:w-[86%] max-sm:py-15.75 [&_h1]:m-0 [&_h1]:text-[clamp(47px,7vw,88px)] [&_h1]:font-normal [&_h1]:leading-[.98] [&_h1]:tracking-[-.055em] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_p:not(.eyebrow)]:mt-6 [&_p:not(.eyebrow)]:max-w-150 [&_p:not(.eyebrow)]:text-lg [&_p:not(.eyebrow)]:leading-[1.75] [&_p:not(.eyebrow)]:text-white/90 [&_.button]:mt-6.5">
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf text-white/80"><span /> A LITTLE HELP GOES A LONG WAY</p>
          <h1>All the details.<br /><em>One travel partner.</em></h1>
          <p>From visa guidance and flight bookings to hotels and holidays, get practical help for the journey ahead.</p>
          <Link className="inline-flex items-center justify-center gap-3 rounded-md bg-lime px-5 py-4 mt-6 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]" href="/contact">Ask us about your trip <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="mx-auto w-[84%] max-w-277.5 py-24 max-sm:w-[86%] max-sm:py-18 max-[1050px]:w-[88%]">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(35px,9vw,48px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> HOW WE CAN HELP</p>
            <h2>Travel support for<br /><em>the whole journey.</em></h2>
          </div>
          <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">Tell us what you need, and we&apos;ll help you understand the next steps. Services and bookings are subject to requirements and availability.</p>
        </div>
        <div className="mt-11 grid grid-cols-1 border-l border-t border-[#dfe3d9] max-sm:mt-7.5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article className="flex min-h-67.5 flex-col items-start border-b border-r border-[#dfe3d9] p-6 transition-colors hover:bg-white max-sm:min-h-0 max-sm:p-5 [&_h3]:mb-2.5 [&_h3]:mt-6 [&_h3]:text-2xl [&_h3]:font-normal [&_h3]:tracking-tight [&_h3]:text-forest [&_p]:mb-5 [&_p]:text-[15px] [&_p]:leading-[1.7] [&_p]:text-[#717b72] max-sm:[&_h3]:text-xl max-sm:[&_p]:text-sm" key={service.number}>
              <div className="flex w-full items-center justify-between text-xs font-semibold tracking-widest text-[#889088]"><span>{service.number} / 08</span><span className="grid size-8.5 place-items-center rounded-full bg-[#e9f0dd] text-green"><service.Icon size={18} aria-hidden="true" /></span></div>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
              <Link className="mt-auto inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors bg-lime hover:border-lime hover:bg-[#f5f8ee]" href="/contact">Enquire <FiArrowUpRight aria-hidden="true" /></Link>
            </article>
          ))}
        </div>
        <p className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-[#69756c]"><span className="size-2 shrink-0 rounded-full bg-leaf" /> Visa decisions are made by the relevant authorities. We provide assistance with the application process, not a guarantee of approval.</p>
      </ScrollRevealSection>

      <ScrollRevealSection className="py-28.25 max-sm:py-19.25 pt-14 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]" id="packages">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> IDEAS FOR YOUR NEXT GETAWAY</p>
            <h2>Where will you<br /><em>go from here?</em></h2>
          </div>
          <div className="mb-0.5 max-w-62 max-sm:mt-4.25 [&_p]:mb-3.25 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#6e796f] [&_span]:text-xs [&_span]:italic [&_span]:text-[#9a9f96]">
            <p>These are just a few ideas to get you dreaming. Ask us about a destination you have in mind.</p>
            <span className="font-semibold">Destinations and packages are subject to availability.</span>
          </div>
        </div>
        <div className="mt-10.25 grid grid-cols-2 gap-2.25 sm:grid-cols-2 max-sm:mt-6.5 lg:grid-cols-3">
          {destinations.map((destination, index) => (
            <Link className="group relative block h-[clamp(210px,62vw,355px)] overflow-hidden bg-[#596953] text-white after:absolute after:inset-0 after:bg-linear-to-b after:from-black/10 after:via-transparent after:to-black/70 after:content-[''] sm:h-77.5 lg:h-88.75" href="/contact" key={destination.name}>
              <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 ${destination.image}`} />
              <span className="absolute left-4 top-4 z-10 text-xs tracking-widest text-white/85">0{index + 1}</span>
              <div className="absolute bottom-6 left-4.25 right-3.75 z-10 max-sm:bottom-4.5 max-sm:left-3 max-sm:right-2 [&>span]:text-xs [&>span]:text-white/80 [&_h3]:mt-1.25 [&_h3]:text-[29px] [&_h3]:font-normal [&_h3]:tracking-tight max-sm:[&_h3]:text-2xl"><span>{destination.detail}</span><h3>{destination.name}</h3></div>
              <span className="absolute bottom-6 right-3.5 z-10 grid size-8 place-items-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-forest max-sm:bottom-4.5 max-sm:right-2.25 max-sm:size-6.5"><FiArrowUpRight aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </ScrollRevealSection>

      <FAQSection page="services" />

      <ScrollRevealSection className="bg-forest text-white">
        <div className="mx-auto flex min-h-72.5 w-[84%] max-w-277.5 items-center justify-between gap-9 py-13.75 max-sm:w-[86%] max-sm:min-h-67.5 max-sm:flex-col max-sm:items-start max-sm:justify-center [&_h2]:text-[clamp(42px,5.2vw,65px)] [&_h2]:font-normal [&_h2]:leading-none [&_h2]:tracking-tighter [&_h2_em]:font-normal [&_h2_em]:text-lime">
          <div><p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf text-white/80"><span /> TELL US WHAT YOU HAVE IN MIND</p><h2>Let&apos;s plan a trip<br /><em>that feels like yours.</em></h2></div>
          <Link className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98] " href="/contact">Start planning <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </ScrollRevealSection>
    </main>
  );
}
