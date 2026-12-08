import Image from "next/image";
import Link from "next/link";
import { FaFacebookF, FaInstagram, FaWhatsapp } from "react-icons/fa6";
import { FiArrowUpRight } from "react-icons/fi";

const linkClass =
  "inline-flex items-center gap-2 rounded-md py-1.5";

export default function SiteFooter() {
  return (
    <footer className="bg-[#fffefa]">
      <div className="mx-auto grid w-[84%] max-w-277.5 grid-cols-2 gap-x-5 gap-y-7 py-10 md:grid-cols-3 md:gap-x-6 lg:flex lg:justify-between lg:gap-8 lg:py-12 max-sm:w-[86%]">
        
        <div>
          <Link className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green" href="/" aria-label="Sarai Pearls Travels & Tours home">
            <Image
              src="/logo_2.png"
              alt="Sarai Pearls Travels & Tours"
              width={300}
              height={200}
              className="h-auto w-48 object-contain max-sm:w-40" />
          </Link>
          <p className="mt-px text-[13px] leading-relaxed text-[#707b71]">
            Your journey, our priority.<br />Let&apos;s make every trip memorable.
          </p>
        </div>

        <div className="flex flex-col items-start pt-2 text-[13px] text-[#68746a]">
          <strong className="mb-2 text-sm tracking-widest text-forest">EXPLORE</strong>
          <Link className={linkClass} href="/">Home</Link>
          <Link className={linkClass} href="/about">About us</Link>
          <Link className={linkClass} href="/services">Our services</Link>
          <Link className={linkClass} href="https://maps.app.goo.gl/pKJbXgEGD3rvqJ9y8" target="_blank" rel="noreferrer">
            Google reviews
          </Link>
          <Link className={linkClass} href="/contact">Contact us</Link>
        </div>

        <div className="flex flex-col items-start gap-1.5 pt-2 text-[13px] text-[#545a55]">
          <strong className="mb-2 text-sm tracking-widest text-forest">
            COME SAY HELLO
          </strong>
          <span className="leading-relaxed">
            722 Road B Close, House 29<br />Festac Town, Lagos, Nigeria
          </span>

          <Link className={linkClass} href="https://instagram.com/saraipearls_travels" target="_blank" rel="noreferrer">
            <FaInstagram aria-hidden="true" /> Instagram <FiArrowUpRight aria-hidden="true" />
          </Link>

          <Link className={linkClass} href="https://facebook.com/saraipearlstravelsandtours" target="_blank" rel="noreferrer">
            <FaFacebookF aria-hidden="true" /> Facebook <FiArrowUpRight aria-hidden="true" />
          </Link>

          <Link className={linkClass} href="https://wa.me/2349071124626" target="_blank" rel="noreferrer">
            <FaWhatsapp aria-hidden="true" /> WhatsApp <FiArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div className="flex min-h-12 items-center justify-between border-t border-[#e1e4dc] px-[7%] text-[#545a55] max-sm:gap-2.5 text-xs">
        <span>&copy; 2026 Sarai Pearls Travels &amp; Tours</span>
        <p className="inline-flex items-center gap-1">
          Built by{" "}
          <Link
            href="https://oluwatosindaniel.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green transition-colors hover:text-forest">
            Oluwatosin
          </Link>
        </p>
      </div>
    </footer>
  );
}
