import type { ReactNode } from "react";
import TestimonialsSection from "./components/TestimonialsSection";
import FAQ from "./components/FAQ";
import ContactFormSection from "./components/ContactFormSection";
import Hero from "./components/Hero";
import HighlightsSection from "./components/HighlightsSection";
import ProductRange, { AboutSection } from "./components/ProductRange";
import FamilyWellness from "./components/FamilyWellness";
import WhySection from "./components/WhySection";
import ReachSection from "./components/ReachSection";
import Navbar from "./components/Navbar";
import { getHomeLayout } from "@/lib/data";

const sections: Record<string, ReactNode> = {
  hero: <Hero />,
  highlights: <HighlightsSection />,
  range: <ProductRange />,
  about: <AboutSection />,
  wellness: <FamilyWellness />,
  why: <WhySection />,
  reach: <ReachSection />,
  faq: <FAQ />,
  contact: <ContactFormSection />,
  testimonials: <TestimonialsSection />,
};

export default async function Home() {
  const { order, hidden } = await getHomeLayout();
  const shown = order.filter(key => !hidden.includes(key));
  return (
    <>
      <Navbar />
      {/* the hero leaves room for the fixed header itself; any other first section needs it here */}
      <main className={shown[0] === "hero" ? "home-page" : "home-page pt-[var(--nav-height)]"}>
        {shown.map(key => <div key={key} style={{ display: "contents" }}>{sections[key]}</div>)}
      </main>
    </>
  );
}
