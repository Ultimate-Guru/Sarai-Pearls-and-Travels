import type { Metadata } from "next";
import FAQSection from "../components/faq-section";
import AboutCtaSection from "./components/AboutCtaSection";
import AboutHeroSection from "./components/AboutHeroSection";
import AboutIntroSection from "./components/AboutIntroSection";
import AboutTestimonialsSection from "./components/AboutTestimonialsSection";
import AboutValuesSection from "./components/AboutValuesSection";

export const metadata: Metadata = {
  title: "About Sarai Pearls | Travel with care",
  description:
    "Get to know Sarai Pearls Travels & Tours, your Lagos travel planning partner.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHeroSection />
      <AboutIntroSection />
      <AboutValuesSection />
      <AboutTestimonialsSection />
      <FAQSection page="about" />
      <AboutCtaSection />
    </main>
  );
}
