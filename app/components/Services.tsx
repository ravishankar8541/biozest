import styles from "./Services.module.css";

const services = [
  {
    title: "Oncology Medicines",
    intro: "We source anticancer tablets, capsules and injections for hospitals and distributors.",
    detail: "For a specific product, share the active ingredient, strength and preferred brand.",
    path: "M7 2c0 11 10 9 10 20M17 2C17 13 7 11 7 22M8 6h8M8 18h8M10 9h4M10 15h4",
  },
  {
    title: "General Medicines",
    intro: "Our general medicine range includes oral formulations and injectable antibiotics.",
    detail: "Tell us the dosage form and pack size you need so we can check available options.",
    path: "M4 12 12 4a5.66 5.66 0 0 1 8 8l-8 8a5.66 5.66 0 0 1-8-8ZM8 8l8 8",
  },
  {
    title: "Infusion Solutions",
    intro: "We handle supply enquiries for human albumin and other infusion products.",
    detail: "Include the concentration, volume per vial and number of units in your request.",
    path: "M10 5V4a2 2 0 0 1 4 0v1M6 5h12v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2ZM6 10h12M12 17v5M9 13h2",
  },
  {
    title: "Product Sourcing",
    intro: "We check product availability and pricing against your purchase requirements.",
    detail: "Send a list of medicines with quantities and the delivery destination for a quotation.",
    path: "M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0Zm-2 6 6 6M7 10h6M10 7v6",
  },
  {
    title: "Export Documentation",
    intro: "We work with importers to identify the paperwork needed for each shipment.",
    detail: "Share your destination country and any document requirements from your local importer.",
    path: "M5 2h9l5 5v15H5ZM14 2v6h5M8 12h8M8 16h5",
  },
  {
    title: "Cold Chain Planning",
    intro: "We discuss packaging and transit times for temperature-sensitive medicines.",
    detail: "Before ordering, confirm the product storage requirements and delivery arrangements with our team.",
    path: "M12 2v20M8 5l4 3 4-3M8 19l4-3 4 3M3 7l18 10M3 17 21 7M3 11l4-2-1-4m12 0-1 4 4 2M3 13l4 2-1 4m12 0-1-4 4-2",
  },
];

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className={styles.section}>
      <header>
        <span>Our Services</span>
        <h2 id="services-heading">Pharmaceutical supply<br /><em>and export services</em></h2>
      </header>
      <div className={styles.grid}>
        {services.map(({ title, intro, detail, path }) => (
          <article key={title}>
            <div className={styles.card}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
                <path d={path} />
              </svg>
              <h3>{title}</h3>
              <p>{intro}</p>
              <details>
                <summary>
                  <span>Read More</span><span>Show Less</span>
                  <span className="sr-only"> about {title}</span>
                </summary>
                <p>{detail}</p>
              </details>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
