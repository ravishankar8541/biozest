import Testimonials from "./Testimonials";
import { getSection, getTestimonials } from "@/lib/data";

export default async function TestimonialsSection() {
  const c = await getSection("testimonials");
  const rows = await getTestimonials();
  const reviews = rows.map((r, i) => ({
    id: i + 1,
    quote: String(r.quote ?? ""),
    name: String(r.name ?? ""),
    location: String(r.location ?? ""),
    country: String(r.country ?? ""),
  }));
  return reviews.length ? <Testimonials reviews={reviews} label={c.label} title={c.title} /> : null;
}
