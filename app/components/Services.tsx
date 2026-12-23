import Image from "next/image";
import styles from "./Services.module.css";

const services = [
  {
    title: "Retail Supply Services",
    photo: "retail",
    intro: "Patients and families can contact BioZest Healthcare to check the availability of everyday prescriptions and specialty medicines.",
    points: [
      "Check the prescribed brand, strength and pack size.",
      "Ask about sourcing medicines that are difficult to find locally.",
      "Confirm the price and available quantity before ordering.",
      "Discuss delivery options for a first order or refill.",
      "Explore patient assistance programs and their eligibility criteria.",
    ],
  },
  {
    title: "Wholesale Distribution",
    photo: "wholesale",
    intro: "We help pharmacies and distributors plan bulk purchases. Share your product list and destination with our New Delhi team for a quotation.",
    points: [
      "Request quantity-based quotes for tablets, capsules and injections.",
      "Check stock against your purchase list before confirming an order.",
      "Plan packaging and transit for temperature-sensitive products.",
      "Coordinate dispatch and export paperwork with your importer.",
    ],
  },
  {
    title: "Specialty Medicine Supply",
    photo: "specialty",
    intro: "Our team sources specialty medicines, including oncology treatments, antifungals and human albumin. We review each request against the exact formulation you need.",
    points: [
      "Identify products by active ingredient, brand and dosage form.",
      "Confirm vial volume, concentration and available pack sizes.",
      "Review storage conditions and cold chain needs before dispatch.",
      "Check sourcing timelines for urgent requests.",
      "Ask about assistance programs for the requested medicine.",
    ],
  },
  {
    title: "Hospital Supply",
    photo: "hospital",
    intro: "We work with hospital pharmacies and purchasing teams to source essential medicines and specialty products for planned and urgent requirements.",
    points: [
      "Source injectable antibiotics, oncology medicines and infusions.",
      "Match required quantities to available hospital pack sizes.",
      "Review delivery timelines with the receiving pharmacy.",
      "Coordinate order documents and shipment details.",
      "Help hospital teams find patient assistance information.",
    ],
  },
];
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <header>
        <h2 id="services-heading">Our Service Portfolio</h2>
        <p>How we supply medicines to patients, pharmacies, distributors and hospitals.</p>
      </header>
      {services.map(({ title, photo, intro, points }) => (
        <article key={photo} className={styles.card}>
          <div className={styles.photo}>
            <Image src={`/service-${photo}.webp`} alt="" fill sizes="(max-width: 767px) 100vw, (max-width: 1440px) 40vw, 560px" />
          </div>
          <div className={styles.copy}>
            <h3>{title}</h3>
            <p>{intro}</p>
            <ul>
              {points.map(point => (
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
