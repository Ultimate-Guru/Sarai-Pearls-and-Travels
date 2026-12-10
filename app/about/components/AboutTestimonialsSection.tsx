import Image from "next/image";
import { FiArrowUpRight } from "react-icons/fi";
import ScrollRevealSection from "../../components/scroll-reveal-section";

interface Review {
  name: string;
  location: string;
  image: string;
  text: string | string[];
}

const reviews: Review[] = [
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
    ],
  },
  {
    name: "Debbie Nefo",
    location: "Lagos, Nigeria",
    image: "/debbie.jpeg",
    text: "Swift response, the customer service i received was amazing and their follow up team is 💯👍👏. Weldone ma and God will continue to elevate your business. Amen",
  },
  {
    name: "Jonathan Yisa",
    location: "Lagos, Nigeria",
    image: "/jonathan.jpeg",
    text: "Thanks to Sarai Pearls, I enjoyed their service, WONDERFUL SERVICE, I recommend them to anyone that wants to travel abroad.",
  },
];

export default function AboutTestimonialsSection() {
  return (
    <ScrollRevealSection
      className="scroll-mt-6 py-25 max-sm:py-18 mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]"
      id="testimonials"
    >
      <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
        <div>
          <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
            <span /> KIND WORDS FROM OUR CUSTOMERS
          </p>
          <h2>
            Stories from the
            <br />
            <em>people who travelled.</em>
          </h2>
        </div>
        <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">
          A selection of the Google feedback shared with us by our customers.
        </p>
      </div>
      <div className="mt-10.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 max-sm:mt-7">
        {reviews.map((review) => (
          <article
            className="flex min-h-65 flex-col rounded-md border border-[#e3e7df] bg-white p-5.25 shadow-xs max-sm:min-h-55 max-sm:p-4.75 [&_strong]:block [&_strong]:text-sm [&_strong]:font-semibold [&_small]:mt-0.75 [&_small]:block [&_small]:text-xs [&_small]:text-[#78837a]"
            key={review.name}
          >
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
              {Array.isArray(review.text)
                ? review.text.join("\n")
                : review.text}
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
  );
}
