"use client";

import { useEffect, useState, useRef } from "react";
import styles from "./Testimonials.module.css";

type Review = {
  id: number;
  quote: string;
  name: string;
  location: string;
  country: string;
};

const reviews: Review[] = [
  {
    id: 1,
    quote:
      "Quick delivery and helpful support from the team. A positive customer service experience.",
    name: "Annu Kumari",
    location: "Delhi",
    country: "India",
  },
  {
    id: 2,
    quote:
      "A positive service experience with prompt assistance, timely delivery and reasonable pricing.",
    name: "Johny",
    location: "Faridabad, Haryana",
    country: "India",
  },
  {
    id: 3,
    quote:
      "The team handled the order efficiently and provided helpful assistance throughout the process. Neelam was cooperative and supportive.",
    name: "Koushik Mandaa",
    location: "Kolkata, West Bengal",
    country: "India",
  },
  {
    id: 4,
    quote:
      "Helpful communication and affordable medicine prices. The assistance provided by the team was appreciated.",
    name: "Saran Pradhan",
    location: "Lucknow, Uttar Pradesh",
    country: "India",
  },
  {
    id: 5,
    quote:
      "Professional staff, timely delivery and helpful customer coordination contributed to a positive purchasing experience.",
    name: "Gaurav",
    location: "Delhi",
    country: "India",
  },
  {
    id: 6,
    quote:
      "Responsive communication, efficient delivery and good cooperation from the team throughout the ordering process.",
    name: "Sunil Kumar",
    location: "Ambala, Haryana",
    country: "India",
  },
  {
    id: 7,
    quote:
      "Timely delivery and helpful assistance from the staff throughout the ordering process made for a positive experience.",
    name: "Teena Rani",
    location: "Haridwar, Uttarakhand",
    country: "India",
  },
  {
    id: 8,
    quote:
      "Satisfied with the deal and the helpful assistance provided by Shalu during the purchasing process.",
    name: "Sukhwinder",
    location: "Ludhiana, Punjab",
    country: "India",
  },
  {
    id: 9,
    quote:
      "A positive experience across multiple orders, with consistent customer service, helpful communication and timely delivery.",
    name: "Md Alle Mustafa",
    location: "Faridabad, Haryana",
    country: "India",
  },
  {
    id: 10,
    quote:
      "Prompt responses, attentive customer support and competitive pricing. The assistance provided by the team was appreciated.",
    name: "Khageshwar Patel",
    location: "Jashpurnagar, Chhattisgarh",
    country: "India",
  },
  {
    id: 11,
    quote:
      "Quick and dependable delivery service, including delivery to distant locations. A positive experience with the delivery process.",
    name: "Prashant",
    location: "New Delhi",
    country: "India",
  },
  {
    id: 12,
    quote:
      "Reasonable pricing, proper packaging and timely delivery, along with responsive customer support during the ordering process.",
    name: "Umesh",
    location: "Belagavi, Karnataka",
    country: "India",
  },
];

// Add authentic international client reviews here.
function Avatar({ id }: { id: number }) {
  const [background, skin, shirt] = [
    ["#f6dcd9", "#d89165", "#882940"],
    ["#e3e8ed", "#ad6645", "#314660"],
    ["#f5e7cd", "#edb489", "#21625c"],
    ["#ede3f4", "#bc7855", "#6e447b"],
  ][(id - 1) % 4];
  return (
    <svg className={styles.avatar} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={background} />
      {id % 3 === 1 && <rect x="13" y="10" width="38" height="42" rx="17" fill="#39232a" />}
      <path d="M6 66Q8 46 32 46T58 66" fill={shirt} />
      <rect x="26" y="37" width="12" height="15" rx="6" fill={skin} />
      <rect x="17" y="12" width="30" height="32" rx="15" fill={skin} />
      <path fill="#39232a" d={[
        "M16 28Q11 10 26 9Q45 2 48 18L47 28L41 19Q31 25 20 21Z",
        "M15 29Q12 8 32 8Q51 8 49 31Q40 26 36 17Q31 25 15 29",
        "M16 29Q12 20 17 15Q15 8 26 10Q32 3 39 10Q51 8 47 28L42 20Q30 24 20 20Z",
      ][id % 3]} />
      <g stroke="#352026" strokeWidth="1.8" strokeLinecap="round" fill="none">
        <path d="M26 29v1m12-1v1m-10 6q4 4 8 0" />
        {id % 4 === 3 && <path d="M21 28h9v2a4.5 4.5 0 0 1-9 0zM34 28h9v2a4.5 4.5 0 0 1-9 0zM30 29h4" />}
      </g>
    </svg>
  );
}

export default function Testimonials() {
  const [page, setPage] = useState(0);
  const [perPage, setPerPage] = useState(3);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [focused, setFocused] = useState(false);
  const paused = reducedMotion || focused;
  const touch = useRef<number | null>(null);
  const pages = Math.ceil(reviews.length / perPage);
  const move = (step: number) => setPage(current => (current + step + pages) % pages);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => setReducedMotion(motion.matches);
    const resize = () => {
      const count = window.innerWidth < 720 ? 1 : window.innerWidth < 1100 ? 2 : 3;
      setPerPage(count);
      setPage(current => Math.min(current, Math.ceil(reviews.length / count) - 1));
    };
    resize();
    updateMotion();
    window.addEventListener("resize", resize);
    motion.addEventListener("change", updateMotion);
    return () => {
      window.removeEventListener("resize", resize);
      motion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => setPage(current => (current + 1) % pages), 5000);
    return () => window.clearTimeout(timer);
  }, [paused, page, pages]);

  return (
    <section className={styles.section} aria-labelledby="testimonials-title"
      onFocus={event => setFocused(event.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}>
      <p className={styles.label}>What our customers say</p>
      <h2 id="testimonials-title">Real People. Real Health Journeys.</h2>
      <div className={styles.slider}>
        <button type="button" aria-label="Previous reviews" onClick={() => move(-1)}>‹</button>
        <div key={page} className={styles.cards} aria-live={paused ? "polite" : "off"}
          onTouchStart={e => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={e => {
            if (touch.current === null) return;
            const delta = e.changedTouches[0].clientX - touch.current;
            touch.current = null;
            if (Math.abs(delta) > 45) {
              move(delta < 0 ? 1 : -1);
            }
          }}>
          {reviews.slice(page * perPage, (page + 1) * perPage).map(review => (
            <figure key={review.id} className={styles.card}>
              <Avatar id={review.id} />
              <blockquote>{review.quote}</blockquote>
              <figcaption>
                <strong>{review.name}</strong>
                <span>{review.location}, {review.country}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <button type="button" aria-label="Next reviews" onClick={() => move(1)}>›</button>
      </div>
      <div className={styles.controls}>
        {Array.from({ length: pages }, (_, i) => (
          <button type="button" key={i} aria-label={`Reviews page ${i + 1}`}
            aria-current={page === i ? "page" : undefined} onClick={() => setPage(i)} />
        ))}
      </div>
    </section>
  );
}
