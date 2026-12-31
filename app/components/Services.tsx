import Image from "next/image";
import styles from "./Services.module.css";
import { externalImage } from "@/lib/media";
import { lines, type servicesPageDefaults } from "@/lib/pageContent";

export default function Services({ content }: { content: typeof servicesPageDefaults }) {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <header>
        <h2 id="services-heading">{content.portfolioTitle}</h2>
        <p>{content.portfolioText}</p>
      </header>
      {content.services.map(({ title, image, intro, points }, i) => (
        <article key={i} className={styles.card}>
          <div className={styles.photo}>
            {image && <Image src={image} unoptimized={externalImage(image)} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1440px) 40vw, 560px" />}
          </div>
          <div className={styles.copy}>
            <h3>{title}</h3>
            <p>{intro}</p>
            <ul>
              {lines(points).map(point => (
                <li key={point}>
                  <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22">
                    <path d="m6 12 4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}
