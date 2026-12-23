import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Appointment from "./components/Appointment";
// import Services from "./components/Services";
import Hero from "./components/Hero";
import HealthcareHighlights from "./components/HealthcareHighlights";
import ProductRange from "./components/ProductRange";
import FamilyWellness from "./components/FamilyWellness";
import WhyBiozest from "./components/WhyBiozest";
import Navbar from "./components/Navbar";
import OurReach from "./components/OurReach";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HealthcareHighlights />
        <ProductRange />
        <FamilyWellness />
        <WhyBiozest />
        <OurReach />
        <FAQ />
        <Appointment />
        <Testimonials />
        {/* <Services /> */}
      </main>
    </>
  );
}

