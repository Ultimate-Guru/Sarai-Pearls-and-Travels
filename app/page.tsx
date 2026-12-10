import FAQSection from "./components/faq-section";
import DestinationsSection from "./components/home/DestinationsSection";
import HeroSection from "./components/home/HeroSection";
import ServicesOverviewSection from "./components/home/ServicesOverviewSection";
import TestimonialsBanner from "./components/home/TestimonialsBanner";
import TravelPartnerSection from "./components/home/TravelPartnerSection";
import TravelServicesMarquee from "./components/home/TravelServicesMarquee";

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

      <HeroSection />
      <TravelServicesMarquee />
      <TravelPartnerSection />
      <ServicesOverviewSection />
      <DestinationsSection />
      <TestimonialsBanner />
      <FAQSection page="home" />
    </main>
  );
}