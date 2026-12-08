import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import EnquiryForm from "../components/enquiry-form";
import FAQSection from "../components/faq-section";
import LiveMap from "../components/live-map";
import ScrollRevealSection from "../components/scroll-reveal-section";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone, FiStar } from "react-icons/fi";

export const metadata: Metadata = {
  title: "Contact Sarai Pearls | Plan your trip",
  description: "Contact Sarai Pearls Travels & Tours, or send us a travel enquiry.",
};

const phoneNumbers = [
  // ["+234 907 112 4626", "+2349071124626"],
  ["+234 806 027 4221", "+2348060274221"],
  ["+234 912 324 4695", "+2349123244695"],
  ["+234 911 438 2282", "+2349114382282"],
];

export default function ContactPage() {
  return (
    <main>
      <ScrollRevealSection className="relative flex min-h-110 items-center overflow-hidden bg-[#24402e] text-[#fffef4] before:absolute before:inset-0 before:z-10 before:bg-[linear-gradient(90deg,rgba(14,35,22,.79),rgba(19,40,27,.46)_58%,rgba(19,40,27,.12))] before:content-[''] max-sm:min-h-101.25">

        <Image
          src="/hero_img.avif"
          alt="Background Image"
          fill
          preload
          className="object-cover object-center" />

        <div className="relative z-20 mx-auto w-[84%] max-w-277.5 py-18.75 max-sm:w-[86%] max-sm:py-15.75 [&_h1]:m-0 [&_h1]:text-[clamp(47px,7vw,88px)] [&_h1]:font-normal [&_h1]:leading-[.98] [&_h1]:tracking-[-.055em] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_p:not(.eyebrow)]:mt-6 [&_p:not(.eyebrow)]:max-w-150 [&_p:not(.eyebrow)]:text-lg [&_p:not(.eyebrow)]:leading-[1.75] [&_p:not(.eyebrow)]:text-white/90 [&_.button]:mt-6.5">
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> WE&apos;RE HERE TO HELP
          </p>
          <h1>Have somewhere<br />in mind? <em>Let&apos;s talk.</em></h1>
          <p>Tell us a little about your plans. We&apos;ll help you figure out the next step and get your journey moving.</p>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="grid grid-cols-1 items-start gap-9.5 py-17 lg:grid-cols-[minmax(250px,.72fr)_minmax(0,1.28fr)] lg:gap-[clamp(35px,7vw,90px)] lg:py-22.5 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <aside className="pt-1.75 [&_h2]:m-0 [&_h2]:text-[clamp(43px,5.3vw,67px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green">
          <p className="mb-6 flex items-center gap-2.5 text-xs font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> GET IN TOUCH</p>
          <h2>Start with<br /><em>a hello.</em></h2>
          <p className="mt-4.5 mb-5 text-base leading-[1.85] text-[#59685d]">
            Have a question or ready to plan? <br /> Reach out to our team using the details below, or send a trip enquiry.
          </p>

          <div className="grid grid-cols-[39px_minmax(0,1fr)] gap-3.25 border-t border-[#e3e7df] py-4.75 [&_h3]:mb-2.25 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-forest [&_a]:mb-1.5 [&_a]:block [&_a]:w-fit [&_a]:rounded-md [&_a]:border [&_a]:border-[#dfe5db] [&_a]:px-3 [&_a]:py-2 [&_a]:text-sm [&_a]:leading-relaxed [&_a]:text-[#5e6d62] [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#5e6d62]">
            <span className="grid size-9 place-items-center rounded-full bg-[#eaf0e2] text-green"><FiPhone aria-hidden="true" /></span>
            <div>
              <h3>Call</h3>
              {phoneNumbers.map(([display, number]) => (
                <Link href={`tel:${number}`} key={number}>{display}</Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-[39px_minmax(0,1fr)] gap-3.25 border-t border-[#e3e7df] py-4.75 [&_h3]:mb-2.25 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-forest [&_a]:mb-1.5 [&_a]:block [&_a]:w-fit [&_a]:rounded-md [&_a]:border [&_a]:border-[#dfe5db] [&_a]:px-3 [&_a]:py-2 [&_a]:text-sm [&_a]:leading-relaxed [&_a]:text-[#5e6d62] [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#5e6d62]">
            <span className="grid size-9 place-items-center rounded-full bg-[#eaf0e2] text-green"><FiMail aria-hidden="true" /></span>

            <div>
              <h3>Email</h3>
              <Link href="mailto:saraipearlstravelsandtours@gmail.com">saraipearlstravelsandtours@gmail.com</Link>
            </div>
          </div>

          <div className="grid grid-cols-[39px_minmax(0,1fr)] gap-3.25 border-t border-[#e3e7df] py-4.75 [&_h3]:mb-2.25 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-forest [&_a]:mb-1.5 [&_a]:block [&_a]:w-fit [&_a]:rounded-md [&_a]:border [&_a]:border-[#dfe5db] [&_a]:px-3 [&_a]:py-2 [&_a]:text-sm [&_a]:leading-relaxed [&_a]:text-[#5e6d62] [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-[#5e6d62]">
            <span className="grid size-9 place-items-center rounded-full bg-[#eaf0e2] text-green">
              <FiMapPin aria-hidden="true" />
            </span>
            <div>
              <h3>Visit us</h3>
              <p>722 Road B Close, House 29<br />Festac Town, Lagos, Nigeria</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-4.25 gap-y-2.75 border-t border-[#e3e7df] pt-4.5 text-sm font-semibold text-green [&>span]:w-full [&>span]:text-xs [&>span]:tracking-widest [&>span]:text-[#7a857c]">
            <span>FOLLOW ALONG</span>

            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dfe5db] px-3 py-2 transition-colors hover:bg-[#f5f8ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              href="https://instagram.com/saraipearls_travels"
              target="_blank"
              rel="noreferrer">
              <FaInstagram aria-hidden="true" /> Instagram <FiArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-[#dfe5db] px-3 py-2 transition-colors hover:bg-[#f5f8ee] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green"
              href="https://facebook.com/saraipearlstravelsandtours" target="_blank"
              rel="noreferrer">
              <FaFacebookF aria-hidden="true" />Facebook <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </aside>

        <div className="space-y-8">
          <LiveMap compact />

          <section className="border border-[#e1e6dc] bg-white">
            <div className="flex items-center justify-between gap-5 border-b border-[#e7eae3] px-7 pb-5 pt-6.25 max-sm:px-4.75 [&_h2]:m-0 [&_h2]:text-[clamp(24px,3vw,33px)] [&_h2]:font-normal [&_h2]:tracking-tight [&_h2]:text-forest">
              <div>
                <p className="mb-6 flex items-center gap-2.5 text-xs font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
                  <span /> YOUR TRIP STARTS HERE
                </p>
                <h2>Tell us about your plans.</h2>
              </div>
              <FiStar className="size-6 text-leaf" aria-hidden="true" />
            </div>
            <p className="m-0 px-7 pt-5 text-[15px] leading-relaxed text-[#667368] max-sm:px-4.75">
              Share as much or as little as you know. When you send the form, your enquiry will open in WhatsApp so our team can get back to you.
            </p>
            <EnquiryForm />
          </section>
        </div>
      </ScrollRevealSection>

      <FAQSection page="contact" />
    </main>
  );
}
