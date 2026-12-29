"use client";

import { useState, type FormEvent } from "react";
import styles from "./Appointment.module.css";

const icons = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  phone: "M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2",
  chat: "M4 5h16v11H9l-5 4z M8 9h8M8 12h5",
};

function Icon({ d }: { d: string }) {
  return (
    <svg className={styles.icon} aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

const defaultCopy = {
  pill: "Get in touch", title: "Talk to our", titleAccent: "pharma team",
  text: "Speak with us about medicine availability, pricing, cold chain and export requirements. Our team replies quickly.",
  points: ["Medicine availability and pricing", "Export documentation guidance", "Cold chain and packaging support"],
  callLabel: "Call anytime", availability: "Available 24 hours · Export enquiries welcome",
};

export default function Appointment({ copy = defaultCopy }: { copy?: typeof defaultCopy }) {
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState("");
  const [ok, setOk] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setPending(true);
    setMessage("");
    setOk(false);
    try {
      const response = await fetch("/api/appointments", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data),
      });
      if (response.status === 400) {
        setMessage("Please check your name, email, phone number and message.");
        return;
      }
      if (response.status !== 201) throw new Error();
      form.reset();
      setOk(true);
      setMessage("Request received. Our team will contact you shortly.");
    } catch {
      setMessage("We couldn't save your request. Please try again or call 99995 01258.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="appointment-title" className={styles.wrap}>
      <div className={styles.banner}>
        <div className={styles.layout}>
          <div className={styles.copy}>
            <span className={styles.pill}>{copy.pill}</span>
            <h2 id="appointment-title">{copy.title} <em>{copy.titleAccent}</em></h2>
            <p>{copy.text}</p>
            <ul className={styles.points}>
              {copy.points.map(p => <li key={p}>{p}</li>)}
            </ul>
            <div className={styles.hours}>
              <div className={styles.phoneIcon}>
                <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
              </div>
              <div>
                <small>{copy.callLabel}</small>
                <a href="tel:+919999501258">+91 99995 01258</a>
                <p>{copy.availability}</p>
              </div>
            </div>
          </div>
          <form onSubmit={submit} className={styles.form}>
            <span className={styles.field}><Icon d={icons.user} /><input name="first" aria-label="First name" placeholder="First Name *" autoComplete="given-name" maxLength={80} required /></span>
            <span className={styles.field}><Icon d={icons.user} /><input name="last" aria-label="Last name" placeholder="Last Name *" autoComplete="family-name" maxLength={80} required /></span>
            <span className={`${styles.field} ${styles.full}`}><Icon d={icons.mail} /><input type="email" name="email" aria-label="Email address" placeholder="E-mail Address *" autoComplete="email" maxLength={150} required /></span>
            <span className={`${styles.field} ${styles.full}`}><Icon d={icons.phone} /><input type="tel" name="phone" aria-label="Phone number" placeholder="Phone no. (with country code) *" autoComplete="tel" maxLength={24} required /></span>
            <span className={`${styles.field} ${styles.area} ${styles.full}`}><Icon d={icons.chat} /><textarea name="message" aria-label="Message" placeholder="Medicine name, strength, quantity & destination *" rows={3} maxLength={2000} required /></span>
            <button className={styles.full} disabled={pending}>
              {pending ? "Submitting..." : "Send Enquiry"}
              <b aria-hidden="true">→</b>
            </button>
            <p className={`${styles.full} ${styles.status}`} data-state={ok ? "ok" : message ? "error" : "idle"} role="status">
              {message || "All fields are required. Your details stay private."}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
