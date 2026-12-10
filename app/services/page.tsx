import type { Metadata } from "next";
import FAQSection from "../components/faq-section";
import DestinationsSection from "./components/DestinationsSection";
import ServicesCtaSection from "./components/ServicesCtaSection";
import ServicesHeroSection from "./components/ServicesHeroSection";
import ServicesOverviewSection from "./components/ServicesOverviewSection";

export const metadata: Metadata = {
  title: "Travel Services | Sarai Pearls Travels & Tours",
  description:
    "Explore visa assistance, flights, hotels, holiday packages and travel planning from Sarai Pearls.",
};

export default function ServicesPage() {
  return (
    <main>
      <ServicesHeroSection />
      <ServicesOverviewSection />
      <DestinationsSection />
      <FAQSection page="services" />
      <ServicesCtaSection />
    </main>
  );
}
