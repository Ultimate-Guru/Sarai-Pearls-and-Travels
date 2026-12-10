import ScrollRevealSection from "../../components/scroll-reveal-section";

interface Value {
  number: string;
  title: string;
  text: string;
}

const values: Value[] = [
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

export default function AboutValuesSection() {
  return (
    <ScrollRevealSection className="bg-paper py-22.5 max-sm:py-17.5">
      <div className="mx-auto w-[84%] max-w-277.5 max-[1050px]:w-[88%] max-sm:w-[86%]">
        <div className="flex items-end justify-between gap-8.75 max-sm:block [&_h2]:m-0 [&_h2]:text-[clamp(38px,4.7vw,59px)] [&_h2]:font-normal [&_h2]:leading-tight [&_h2]:tracking-[-.055em] [&_h2]:text-forest [&_h2_em]:font-normal [&_h2_em]:text-green [&_p:not(.eyebrow)]:text-[15px] [&_p:not(.eyebrow)]:leading-[1.8] [&_p:not(.eyebrow)]:text-[#737d74] max-sm:[&_h2]:text-[clamp(42px,10vw,57px)]">
          <div>
            <p className="mb-6 flex items-center gap-2.5 text-[11px] font-bold tracking-[.17em] text-green [&>span]:inline-block [&>span]:h-px [&>span]:w-5.75 [&>span]:bg-leaf">
              <span /> WHAT YOU CAN EXPECT
            </p>
            <h2>
              Good support makes
              <br />
              <em>all the difference.</em>
            </h2>
          </div>
          <p className="mb-1 max-w-62.5 text-[15px] leading-[1.8] text-[#737d74] max-sm:mt-4.25">
            Our approach is simple: listen carefully, communicate clearly and
            help you plan the journey that works for you.
          </p>
        </div>
        <div className="mt-11 grid grid-cols-1 border-l border-t border-[#dfe3d9] sm:grid-cols-3 max-sm:mt-7.5">
          {values.map((value) => (
            <article
              className="min-h-53.75 border-b border-r border-[#dfe3d9] p-6.25 max-sm:p-5.25 [&_h3]:mb-2.5 [&_h3]:mt-6 [&_h3]:text-[25px] [&_h3]:font-normal [&_h3]:text-forest [&_p]:max-w-77.5 [&_p]:text-[15px] [&_p]:leading-[1.75] [&_p]:text-[#657167]"
              key={value.number}
            >
              <span>{value.number}</span>
              <h3>{value.title}</h3>
              <p>{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </ScrollRevealSection>
  );
}
