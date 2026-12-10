import Image from "next/image";
import Link from "next/link";
import {
  FiArrowRight,
  FiArrowUpRight,
  FiMenu,
  FiStar,
  FiX,
} from "react-icons/fi";

const navigation = [
  ["Home", "/"],
  ["About us", "/about"],
  ["Services", "/services"],
  // ["Testimonials", "/about#testimonials"],
  ["Contact us", "/contact"],
];

const navigationLinkClass =
  "inline-flex items-center justify-center rounded-full border border-transparent px-3 py-2 text-sm font-medium text-[#425247] transition-colors hover:border-[#dfe5db] hover:bg-[#f5f8ee] hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green";

export default function SiteHeader() {
  return (
    <>
      <div className="flex min-h-9 items-center justify-center gap-2 bg-forest px-3 text-xs tracking-wide text-[#f5f6e8] max-sm:hidden">
        <FiStar className="size-3.5 text-lime" aria-hidden="true" />
        <span>Big plans? We&apos;ll help you get there.</span>
        <Link
          className="inline-flex items-center gap-1 rounded-full bg-lime/10 px-3 py-1 font-semibold text-lime transition-colors hover:bg-lime/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime max-[380px]:px-2 max-[380px]:text-[10px]"
          href="/contact">
          Let&apos;s plan your trip
          <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      <header className="relative z-30 flex min-h-22.75 items-center justify-between bg-white px-[7.1%] max-[1050px]:px-[5%] max-[900px]:min-h-19 max-[900px]:py-1">
        <Link
          className="flex h-22 w-52.5 shrink-0 items-center overflow-hidden max-[900px]:h-17.5 max-[900px]:w-41.25"
          href="/"
          aria-label="Sarai Pearls Travels & Tours home">
          <Image
            src="/logo_2.png"
            alt="Sarai Pearls Travels & Tours"
            width={220}
            height={180}
            priority
            className="h-auto w-full object-contain max-[900px]:translate-x-[-28%]"/>
        </Link>

        <nav className="hidden items-center gap-2 min-[901px]:flex" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <Link className={navigationLinkClass} href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>

        <Link
          className="inline-flex items-center gap-2 rounded-full bg-lime border-[#dfe5db] px-3 py-2 text-[13px] font-semibold text-forest transition-colors hover:border hover:border-lime hover:bg-[#f5f8ee] max-[1050px]:px-3 max-[1050px]:py-2 max-[900px]:hidden"
          href="/contact">
          Plan your trip
          <span className="grid size-6 place-items-center rounded-full bg-lime">
            <FiArrowUpRight className="size-4" aria-hidden="true" />
          </span>
        </Link>

        <details className="group relative hidden max-[900px]:block">
          <summary
            aria-label="Toggle main navigation"
            className="grid size-11 cursor-pointer list-none place-items-center rounded-lg border border-[#dfe5db] text-forest transition-colors hover:bg-[#f5f8ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green [&::-webkit-details-marker]:hidden">
            <FiMenu className="size-6 group-open:hidden" aria-hidden="true" />
            <FiX className="hidden size-6 group-open:block" aria-hidden="true" />
          </summary>
          <nav
            className="absolute right-0 top-full z-50 mt-2 grid w-[min(85vw,22rem)] gap-2 rounded-xl border border-[#dfe5db] bg-white p-3 shadow-xl"
            aria-label="Mobile navigation"
          >
            {navigation.map(([label, href]) => (
              <Link className={`${navigationLinkClass} w-full justify-start`} href={href} key={href}>
                {label}
              </Link>
            ))}
            <Link
              className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green px-4 py-3 font-semibold text-white transition-colors hover:bg-forest"
              href="/contact">
              Plan your trip
              <FiArrowUpRight aria-hidden="true" />
            </Link>
          </nav>
        </details>
      </header>
    </>
  );
}
