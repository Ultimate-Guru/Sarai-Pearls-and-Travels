import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import FAQSection from "../components/faq-section";
import ScrollRevealSection from "../components/scroll-reveal-section";

export const metadata: Metadata = {
  title: "About Sarai Pearls | Travel with care",
  description: "Get to know Sarai Pearls Travels & Tours, your Lagos travel planning partner.",
};

const reviews = [
  {
    name: "TA Masters Crib Channelo",
    location: "Lagos, Nigeria",
    image: "/TaMaster.jpeg",
    text: "Excellent, fast and exceptional service. I got my canada visa for 10 years in under 3 weeks. Please keep up the good work. thanks",
  },
  {
    name: "Florence Olukoya",
    location: "Canada",
    image: "/florence.jpeg",
    text: [
      "I have been a client of Sarai Pearls for over three years and have found them to be reliable, helpful, and effective at securing visa approvals.",
      "They have maintained a perfect track record with Canadian visa applications for every client I have referred to them, with no rejections to date.",
    ]
  },
  {
    name: "Debbie Nefo",
    location: "Lagos, Nigeria",
    image: "/debbie.jpeg",
    text: "Swift response, the customer service i received was amazing and their follow up team is 💯👍👏. Weldone ma and God will continue to elevate your business. Amen"
  },
  {
    name: "Jonathan Yisa",
    location: "Lagos, Nigeria",
    image: "/jonathan.jpeg",
    text: "Thanks to Sarai Pearls, I enjoyed their service, WONDERFUL SERVICE, I recommend them to anyone that wants to travel abroad.",
  },
];

const values = [
  {
    number: "01",
    title: "People first",
    text: "We listen to what matters to you, then help shape a trip around your priorities.",
  },
  {
    number: "02",
    title: "Clear support",
    text: "Travel plans can feel complicated. We help you understand the next steps and keep the details organized.",
  },
  {
    number: "03",
    title: "There when you need us",
    text: "From your first question to the final details, our team is here to help you plan with confidence.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <ScrollRevealSection className="relative flex min-h-110 items-center overflow-hidden bg-[#24402e] text-[#fffef4] before:absolute before:inset-0 before:z-10 before:bg-[linear-gradient(90deg,rgba(14,35,22,.79),rgba(19,40,27,.46)_58%,rgba(19,40,27,.12))] before:content-[''] max-sm:min-h-101.25">

        <Image
          src="/about_img.avif"
          alt="Background Image"
          fill
          preload
          className="object-cover object-center" />

        <div className="relative z-10 mx-auto w-[84%] max-w-277.5 py-18.75 max-sm:w-[86%] max-sm:py-15.75 [&_h1]:m-0 [&_h1]:text-[clamp(47px,7vw,88px)] [&_h1]:font-normal [&_h1]:leading-[.98] [&_h1]:tracking-[-.055em] [&_h1_em]:font-normal [&_h1_em]:text-lime [&_p:not(.eyebrow)]:mt-6 [&_p:not(.eyebrow)]:max-w-150 [&_p:not(.eyebrow)]:text-lg [&_p:not(.eyebrow)]:leading-[1.75] [&_p:not(.eyebrow)]:text-white/90 [&_.button]:mt-6.5">
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 text-white/80 [&>span]:bg-lime"><span /> THE PEOPLE BEHIND THE PLANS</p>
          <h1>Travel feels better<br />when you&apos;re <em>in good hands.</em></h1>
          <p>We&apos;re Sarai Pearls Travels &amp; Tours, a Lagos-based travel agency helping people plan trips with care, clarity and personal support.</p>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="py-24.5 max-sm:py-17.5 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <div className="flex items-center gap-3 text-xs font-semibold tracking-[.12em] text-[#788177]"><span className="text-[11px] text-green">01</span> A LITTLE ABOUT US</div>
        <div className="mt-8.5 grid grid-cols-1 items-start gap-5.75 md:grid-cols-[1fr_.85fr] md:gap-[11%] max-sm:mt-6.5 [&_h2]:m-0 [&_h2]:text-[clamp(43px,5.3vw,67px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p]:mb-5 [&_p]:text-base [&_p]:leading-[1.85] [&_p]:text-[#59685d]">
          <h2>Every trip begins<br />with <em>a conversation.</em></h2>
          <div>
            <p>
              At Sarai Pearls, we believe planning a trip should feel exciting, not overwhelming. We bring together the support you need for flights, visa assistance, accommodation and holiday packages, so you can focus on the reason you&apos;re travelling.
            </p>
            <p>
              Whether you&apos;re visiting family, travelling for work, celebrating something special or taking a well-earned break, we&apos;ll listen to your plans and help you take the next steps.
            </p>
            <Link className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-lime border border-[#dfe5db] px-4 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]" href="/services">
              See how we can help <FiArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="bg-paper py-22.5 max-sm:py-17.5">
        <div className="mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
          <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
            <div>
              <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> WHAT YOU CAN EXPECT</p>
              <h2>Good support makes<br /><em>all the difference.</em></h2>
            </div>
            <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">Our approach is simple: listen carefully, communicate clearly and help you plan the journey that works for you.</p>
          </div>
          <div className="mt-11 grid grid-cols-1 border-l border-t border-[#dfe3d9] sm:grid-cols-3 max-sm:mt-7.5">
            {values.map((value) => (
              <article className="min-h-53.75 border-b border-r border-[#dfe3d9] p-6.25 max-sm:p-5.25 [&_h3]:mb-2.5 [&_h3]:mt-6 [&_h3]:text-[25px] [&_h3]:font-normal [&_h3]:text-forest [&_p]:max-w-77.5 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#657167]" key={value.number}>
                <span>{value.number}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </ScrollRevealSection>

      <ScrollRevealSection className="scroll-mt-6 py-25 max-sm:py-18 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]" id="testimonials">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf"><span /> KIND WORDS FROM OUR CUSTOMERS</p>
            <h2>Stories from the<br /><em>people who travelled.</em></h2>
          </div>
          <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">A selection of the Google feedback shared with us by our customers.</p>
        </div>
        <div className="mt-10.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 max-sm:mt-7">
          {reviews.map((review) => (
            <article className="flex min-h-65 flex-col rounded-md border border-[#e3e7df] bg-white p-5.25 shadow-xs max-sm:min-h-55 max-sm:p-4.75 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_small]:mt-0.75 [&_small]:block [&_small]:text-xs [&_small]:text-[#78837a]" key={review.name}>
              <div className="flex min-h-14 items-center gap-2.75">
                <Image
                  src={review.image}
                  alt={review.name}
                  width={37}
                  height={37}
                  className="size-9.25 shrink-0 rounded-full object-cover"
                />
                <span className="min-w-0">
                  <strong>{review.name}</strong>
                  <small>{review.location}</small>
                </span>
              </div>
              <blockquote className="mt-5.5 whitespace-pre-line text-sm leading-relaxed text-[#45554a]">
                {Array.isArray(review.text) ? review.text.join("\n") : review.text}
              </blockquote>
            </article>
          ))}
        </div>
        <div className="mt-8 flex justify-center">
          <a
            href="https://maps.app.goo.gl/pKJbXgEGD3rvqJ9y8"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-[#dfe5db] bg-lime px-5 py-2 text-sm font-semibold text-green transition-colors hover:border-lime hover:bg-[#f5f8ee]"
          >
            See all Google reviews <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </ScrollRevealSection>

      <FAQSection page="about" />

      <ScrollRevealSection className="bg-forest text-white">
        <div className="mx-auto flex min-h-75 w-[84%] max-w-277.5 items-center justify-between gap-9 py-13.75 max-sm:w-[86%] max-sm:min-h-67.5 max-sm:flex-col max-sm:items-start max-sm:justify-center [&_h2]:text-[clamp(42px,5.2vw,65px)] [&_h2]:font-normal [&_h2]:leading-none [&_h2]:tracking-tighter [&_h2_em]:font-normal [&_h2_em]:text-lime">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 text-white/80 [&>span]:bg-lime"><span /> LET&apos;S GET YOU THERE</p>
            <h2>Your next journey<br />starts <em>with a hello.</em></h2>
          </div>
          <Link className="inline-flex min-h-12.5 items-center justify-center gap-3 rounded-md bg-lime px-5 text-sm font-semibold text-deep-forest transition-colors hover:bg-[#d4ef98]" href="/contact">Talk to our team <FiArrowUpRight aria-hidden="true" /></Link>
        </div>
      </ScrollRevealSection>
    </main>
  );
}
