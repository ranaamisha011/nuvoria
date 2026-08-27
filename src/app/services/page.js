import Navbar from "@/components/layout/Navbar";
import CategoryTabs from "@/components/services/CategoryTabs";
import Hero from "@/components/services/Hero";
import SeniorCare from "@/components/services/SeniorCare";
import ServicesSection from "@/components/services/ServicesSection";
import WhyChooseUs from "@/components/services/WhyCooseUs";

export default function ServicesPage() {
  return (
    <>
        <Navbar />
        <main className="container"></main>
        <>
            <Hero />
            {/* <CategoryTabs /> */}
            <ServicesSection />
            <SeniorCare />
            <WhyChooseUs />
        </>
    </>
  );
}