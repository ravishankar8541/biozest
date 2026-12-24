import Link from "next/link";
import HeroWelcome from "./HeroWelcome";

const ranges = [
  "Anticancer Injections",
  "Antibiotic Injections",
  "Antifungal Medicines",
  "Tablets & Capsules",
];

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-video-wrapper">
        <video className="hero-bg-video" autoPlay muted loop playsInline>
          <source src="/images/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />
        <HeroWelcome />
      </div>

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow hero-rise">Established 2013 · New Delhi, India</p>
          <h1>
            <span className="hero-line">
              <span>Quality Medicines,</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent font-serif">Within Reach.</span>
            </span>
          </h1>
          <div className="hero-rotator hero-rise">
            <span className="hero-rotator-label">We supply</span>
            <span className="hero-rotator-window">
              <span className="hero-rotator-track">
                {[...ranges, ranges[0]].map((range, i) => (
                  <span key={i} aria-hidden={i === ranges.length}>
                    {range}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <p className="hero-text hero-rise">
            Supplier and exporter of pharmaceutical injections, tablets and capsules, committed
            to quality healthcare at affordable prices.
          </p>
          <div className="hero-actions hero-rise">
            <Link href="/#contact" className="btn-default">
              Send Enquiry
            </Link>
            <a href="#about" className="hero-btn-ghost">
              About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
