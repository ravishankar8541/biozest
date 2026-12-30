import Link from "next/link";
import HeroSound from "./HeroSound";

import { getGroups, getHero } from "@/lib/data";

export default async function Hero() {
  const [h, groups] = await Promise.all([getHero(), getGroups()]);
  const ranges = groups.map(group => group.label);
  return (
    <section className="hero">
      <div className="hero-video-wrapper">
        <video className="hero-bg-video" autoPlay muted loop playsInline>
          <source src={h.video || "/images/hero-video.mp4"} type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />
      </div>

      <HeroSound />

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow hero-rise">{h.eyebrow}</p>
          <h1>
            <span className="hero-line">
              <span>{h.line1}</span>
            </span>
            <span className="hero-line">
              <span className="hero-accent font-serif">{h.accent}</span>
            </span>
          </h1>
          <div className="hero-rotator hero-rise">
            <span className="hero-rotator-label">{h.rotatorLabel}</span>
            <span className="hero-rotator-window">
              <span
                className="hero-rotator-track"
                style={{
                  animationDuration: ranges.length * 2.5 + "s",
                  animationTimingFunction: "steps(" + ranges.length + ")",
                }}
              >
                {ranges.map((range) => (
                  <span key={range}>
                    {range}
                  </span>
                ))}
              </span>
            </span>
          </div>
          <p className="hero-text hero-rise">
            {h.text}
          </p>
          <div className="hero-actions hero-rise">
            <Link href="/contact" className="btn-default">
              {h.primaryButton}
            </Link>
            <Link href="/about" className="hero-btn-ghost">
              {h.secondaryButton}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
