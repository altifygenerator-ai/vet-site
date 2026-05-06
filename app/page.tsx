import EmergencyBar from "@/components/EmergencyBar";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesPreview from "@/components/ServicesPreview";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <EmergencyBar />
      <Header />
      <Hero />
      <TrustBar />
      <ServicesPreview />
      <Footer />
    </>
  );
}