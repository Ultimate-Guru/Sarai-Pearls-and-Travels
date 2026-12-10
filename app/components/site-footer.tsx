import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const navLinkClass =
  "inline-flex items-center gap-2 rounded-md py-1 text-[#68746a] transition-colors hover:text-[#2f3e32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green";

const socialLinkClass =
  "inline-flex items-center gap-2 rounded-md py-1 text-[#545a55] transition-colors hover:text-[#2f3e32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green";

export default function SiteFooter() {
  return (
    <footer className="border-t border-[#e1e4dc] bg-[#fffefa]">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 px-5 py-10 sm:grid-cols-2 sm:px-8 sm:py-12 lg:grid-cols-12 lg:gap-10 lg:py-14">
        {/* Brand column */}
        <div className="sm:col-span-2 lg:col-span-5">
          <Link
            href="/"
            aria-label="Sarai Pearls Travels & Tours home"
            className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
          >
            <Image
              src="/logo_2.png"
              alt="Sarai Pearls Travels & Tours"
              width={300}
              height={200}
              className="h-auto w-36 object-contain sm:w-44 lg:w-48"
            />
          </Link>
          <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#707b71]">
            Your journey, our priority.
            <br />
            Let&apos;s make every trip memorable.
          </p>
        </div>

        {/* Explore links */}
        <nav
          aria-label="Footer navigation"
          className="flex flex-col items-start gap-1 text-[13px] lg:col-span-3"
        >
          <strong className="mb-2 text-sm font-semibold tracking-widest text-forest uppercase">
            Explore
          </strong>
          <Link className={navLinkClass} href="/">
            Home
          </Link>
          <Link className={navLinkClass} href="/about">
            About us
          </Link>
          <Link className={navLinkClass} href="/services">
            Our services
          </Link>
          <a
            className={navLinkClass}
            href="https://maps.app.goo.gl/pKJbXgEGD3rvqJ9y8"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google reviews <FiArrowUpRight aria-hidden="true" />
          </a>
          <Link className={navLinkClass} href="/contact">
            Contact us
          </Link>
        </nav>

        {/* Contact & social links */}
        <div className="lg:mx-auto flex flex-col items-start gap-1.5 text-[13px] lg:col-span-4">
          <strong className="mb-2 text-sm font-semibold tracking-widest text-forest uppercase">
            Come say hello
          </strong>
          <address className="not-italic leading-relaxed text-[#545a55]">
            722 Road B Close, House 29
            <br />
            Festac Town, Lagos, Nigeria
          </address>

          <a
            className={socialLinkClass}
            href="https://instagram.com/saraipearls_travels"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram aria-hidden="true" /> Instagram{" "}
            <FiArrowUpRight aria-hidden="true" />
          </a>

          <a
            className={socialLinkClass}
            href="https://facebook.com/saraipearlstravelsandtours"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF aria-hidden="true" /> Facebook{" "}
            <FiArrowUpRight aria-hidden="true" />
          </a>

          <a
            className={socialLinkClass}
            href="https://wa.me/2349071124626"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaWhatsapp aria-hidden="true" /> WhatsApp{" "}
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[#e1e4dc]">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-1 px-5 py-4 text-xs text-[#545a55] sm:flex-row sm:items-center sm:px-8">
          <span>&copy; 2026 Sarai Pearls Travels &amp; Tours</span>
          <span>All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}