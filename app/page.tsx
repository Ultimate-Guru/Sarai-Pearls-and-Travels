import Link from "next/link";
import FAQSection from "./components/faq-section";
import ScrollRevealSection from "./components/scroll-reveal-section";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCompass,
  FiFileText,
  FiHome,
  FiSend,
  FiShield,
  FiStar,
  FiSun,
} from "react-icons/fi";

const destinations = [
  {
    name: "Zanzibar",
    country: "Tanzania",
    image: "bg-[url('https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Qatar",
    country: "City lights & desert days",
    image: "bg-[url('https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Kenya",
    country: "Big skies, wild places",
    image: "bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85')]",
  },
  {
    name: "Morocco",
    country: "Colour around every corner",
    image: "bg-[url('https://images.unsplash.com/photo-1539020140153-e479b8c22e70?auto=format&fit=crop&w=900&q=85')]",
  },
];

const highlights = [
  { Icon: FiFileText, title: "Visa assistance", description: "Guidance for your application and destination." },
  { Icon: FiSend, title: "Flight bookings", description: "Local and international flight reservations." },
  { Icon: FiHome, title: "Hotels & stays", description: "Accommodation to suit your plans and budget." },
  { Icon: FiSun, title: "Holiday packages", description: "Thoughtful trips for couples, families and groups." },
];

export default function Home() {
  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sarai Pearls Travels & Tours",
    alternateName: ["Sarai Pearls", "Sarai Pearls Travels"],
    url: "https://www.saraipearlstravels.com/",
  };
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <ScrollRevealSection className="relative flex min-h-[min(680px,calc(100svh-127px))] items-center overflow-hidden bg-[#25372a] text-[#fffdf2] max-sm:min-h-158.75 max-sm:items-end" id="home">
        <div className="absolute inset-0 scale-[1.015] bg-[linear-gradient(90deg,rgba(13,30,21,.74),rgba(19,40,28,.52)_43%,rgba(23,41,28,.05)),linear-gradient(0deg,rgba(13,28,20,.35),transparent_34%),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2200&q=90')] bg-cover bg-center max-sm:bg-[linear-gradient(0deg,rgba(13,30,21,.83),rgba(19,40,28,.47)_55%,rgba(23,41,28,.05)),url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1400&q=85')] max-sm:bg-position-[center,56%_center]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-[#142c1d]/20 to-transparent" aria-hidden="true" />
        <div className="relative z-10 ml-[12.1%] w-[min(690px,68%)] py-19 pb-23 max-[1500px]:ml-[max(12.1%,calc((100%-1120px)/2))] max-sm:ml-0 max-sm:w-full max-sm:px-[7%] max-sm:pt-25 max-sm:pb-16.5 [&_h1]:m-0 [&_h1]:text-[clamp(61px,8.3vw,118px)] [&_h1]:font-normal [&_h1]:leading-[.93] [&_h1]:tracking-[-.055em] max-sm:[&_h1]:text-[clamp(61px,14vw,88px)] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-white">
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-white/80 [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> YOUR NEXT CHAPTER STARTS HERE</p>
          <h1>Your journey.<br />Our <em>priority.</em></h1>
          <p className="my-6 mb-7 max-w-106.25 text-[17px] leading-[1.75] text-white/85 max-sm:text-base">
            Explore the world with confidence. We make travel easier, smoother and less stressful, with the details and support taken care of along the way.
          </p>
          <div className="flex flex-wrap gap-3 max-[390px]:gap-2">
            <Link className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98] max-[390px]:px-3.5 max-[390px]:text-xs" href="/contact">Plan your trip <FiArrowUpRight aria-hidden="true" /></Link>
            <Link className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md border border-white/50 bg-white/10 px-5 text-sm font-semibold text-white backdrop-blur-md transition-colors hover:bg-white/15 max-[390px]:px-3.5 max-[390px]:text-xs" href="/services">Explore our services <FiArrowRight aria-hidden="true" /></Link>
          </div>
          <div className="mt-9 flex items-center gap-3 text-[13px] leading-relaxed text-white/80 max-sm:text-xs">
            <span className="grid size-9 place-items-center rounded-full border border-lime/60 text-lime"><FiStar aria-hidden="true" /></span>
            <span><strong>From Lagos to everywhere</strong><br />Personal travel support, every step of the way</span>
          </div>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="flex min-h-29.5 items-center justify-between gap-6 bg-[#f2f4e9] px-[10%] py-5 max-sm:grid max-sm:grid-cols-2 max-sm:gap-x-3.5 max-sm:gap-y-5 max-sm:px-[7%] max-sm:py-6 max-[390px]:gap-x-2" aria-label="Sarai Pearls travel services">
        <div className="text-[19px] leading-[1.15] tracking-tight text-forest max-sm:col-span-full max-sm:text-lg">Good trips start<br />with good people.</div>
        <div className="flex items-center gap-3 max-[390px]:gap-1.75 [&_strong]:mb-1 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-forest [&_small]:block [&_small]:text-xs [&_small]:text-[#758076]"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#dce5d2] text-green max-sm:size-8"><FiSend aria-hidden="true" /></span><span><strong>Flights</strong><small>Local &amp; international</small></span></div>
        <div className="flex items-center gap-3 max-[390px]:gap-1.75 [&_strong]:mb-1 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-forest [&_small]:block [&_small]:text-xs [&_small]:text-[#758076]"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#dce5d2] text-green max-sm:size-8"><FiShield aria-hidden="true" /></span><span><strong>Visa support</strong><small>Guidance that helps</small></span></div>
        <div className="flex items-center gap-3 max-[390px]:gap-1.75 [&_strong]:mb-1 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-forest [&_small]:block [&_small]:text-xs [&_small]:text-[#758076]"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#dce5d2] text-green max-sm:size-8"><FiHome aria-hidden="true" /></span><span><strong>Places to stay</strong><small>Hotels &amp; accommodation</small></span></div>
        <div className="flex items-center gap-3 max-[390px]:gap-1.75 [&_strong]:mb-1 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_strong]:text-forest [&_small]:block [&_small]:text-xs [&_small]:text-[#758076]"><span className="grid size-9 shrink-0 place-items-center rounded-full border border-[#dce5d2] text-green max-sm:size-8"><FiCompass aria-hidden="true" /></span><span><strong>Good adventures</strong><small>Holidays &amp; tours</small></span></div>
      </ScrollRevealSection>

      <ScrollRevealSection className="relative py-28 max-sm:py-19 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <div className="flex items-center gap-3 text-[11px] font-semibold tracking-[.14em] text-[#788177] max-sm:text-[10px]"><span className="text-[11px] text-green">01</span> A TRAVEL PARTNER THAT GETS YOU</div>
        <div className="mt-10 grid grid-cols-[1.05fr_.74fr] items-end gap-[11%] max-sm:mt-7 max-sm:grid-cols-1 max-sm:gap-5.5 [&_h2]:m-0 [&_h2]:text-[clamp(39px,5.2vw,67px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_span]:text-green [&_p]:mb-5.75 [&_p]:text-[15px] [&_p]:leading-[1.9] [&_p]:text-[#6c776e]">
          <h2>More than a booking.<br /><span>A better way to go.</span></h2>
          <div>
            <p>
              At Sarai Pearls Travels &amp; Tours, we bring flights, visa assistance, hotels and holidays together around you. Whether you&apos;re travelling for business, a family vacation or a special occasion, we&apos;ll help you plan with confidence.
            </p>
            <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee] bg-lime" href="/about">Get to know us <FiArrowUpRight aria-hidden="true" /></Link>
          </div>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="py-24 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> HELP FOR EVERY PART OF YOUR TRIP</p>
            <h2>Wherever you&apos;re going,<br /><em>we&apos;re here to help.</em></h2>
          </div>
          <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors bg-lime hover:border-lime hover:bg-[#f5f8ee]" href="/services">See all our services <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ Icon, title, description }) => (
            <article className="min-h-55 border border-[#dfe3d9] bg-paper p-6 transition-colors hover:bg-white [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-normal [&_h3]:text-forest [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#717b72]" key={title}>
              <span className="grid size-8.5 place-items-center rounded-full bg-[#e9f0dd] text-green"><Icon size={18} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="py-28.25 max-sm:py-19.25 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> A FEW PLACES TO BEGIN</p>
            <h2>Somewhere is<br /><em>calling your name.</em></h2>
          </div>
          <div className="mb-0.5 max-w-62 max-sm:mt-4.25 [&_p]:mb-3.25 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#6e796f] [&_span]:text-xs [&_span]:italic [&_span]:text-[#9a9f96]">
            <p>From slow island mornings to lively city nights, let&apos;s find the trip that feels like yours.</p>
            <span className="font-semibold">Packages are subject to availability.</span>
          </div>
        </div>
        <div className="mt-11 grid grid-cols-2 gap-2.5 sm:grid-cols-2 lg:grid-cols-4 max-sm:mt-7">
          {destinations.map((destination, index) => (
            <Link className="group relative block h-[clamp(210px,62vw,355px)] overflow-hidden bg-[#596953] text-white after:absolute after:inset-0 after:bg-linear-to-b after:from-black/10 after:via-transparent after:to-black/70 after:content-[''] sm:h-77.5 lg:h-88.75" href="/services#packages" key={destination.name}>
              <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105 ${destination.image}`} />
              <span className="absolute left-4 top-4 z-10 text-xs tracking-widest text-white/85">0{index + 1}</span>
              <div className="absolute bottom-6 left-4.25 right-3.75 z-10 max-sm:bottom-4.5 max-sm:left-3 max-sm:right-2 [&>span]:text-xs [&>span]:text-white/80 [&_h3]:mt-1.25 [&_h3]:text-[29px] [&_h3]:font-normal [&_h3]:tracking-tight max-sm:[&_h3]:text-2xl"><span>{destination.country}</span><h3>{destination.name}</h3></div>
              <span className="absolute bottom-6 right-3.5 z-10 grid size-8 place-items-center rounded-full border border-white/60 transition-colors group-hover:bg-white group-hover:text-forest max-sm:bottom-4.5 max-sm:right-2.25 max-sm:size-6.5"><FiArrowUpRight aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-sm text-[#737e74] max-sm:justify-start max-sm:gap-2">
          <span className="font-semibold">Also dreaming of Rwanda, Egypt, or somewhere else?</span>
          <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-lime border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]" href="/contact">Tell us where <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="bg-forest text-white">
        <div className="mx-auto flex min-h-80 w-[84%] max-w-277.5 items-center justify-between gap-8 py-16 max-sm:w-[86%] max-sm:flex-col max-sm:items-start max-sm:justify-center [&_h2]:text-[clamp(42px,5.2vw,65px)] [&_h2]:font-normal [&_h2]:leading-none [&_h2]:tracking-tighter [&_h2_em]:font-normal [&_h2_em]:text-lime">
          <FiStar className="size-10 text-lime" aria-hidden="true" />
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-white/80 [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-lime"><span /> KIND WORDS FROM OUR TRAVELLERS</p>
            <h2>Good journeys.<br /><em>Good people.</em></h2>
          </div>
          <Link className="inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]" href="/about#testimonials">Read our Google reviews <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </ScrollRevealSection>

      <FAQSection page="home" />
    </main>
  );
}
