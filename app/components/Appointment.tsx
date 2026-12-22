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

export default function Appointment() {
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
      setMessage("We couldn't save your request. Please try again or call 96435 01258.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section id="contact" aria-labelledby="appointment-title" className={styles.banner}>
      <div className={styles.layout}>
        <div className={styles.copy}>
          <span>Get in touch</span>
          <h2 id="appointment-title">Talk to our <em>pharma team</em></h2>
          <p>Speak with us about medicine availability, pricing and export requirements.</p>
          <ul className={styles.points}>
            <li>Medicine availability and pricing</li>
            <li>Export documentation guidance</li>
            <li>Cold chain and packaging queries</li>
          </ul>
          <div className={styles.hours}>
            <div className={styles.phoneIcon}>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
              </svg>
            </div>
            <div>
              <a href="tel:+919643501258">96435 01258</a>
              <p>Available 24 hours</p>
            </div>
          </div>
        </div>
        <form onSubmit={submit} className={styles.form}>
          <div className={`${styles.full} ${styles.formHead}`}>
            <h3>Send your enquiry</h3>
            <p>Share your requirement and our team will get back to you.</p>
          </div>
          <label>First name<span className={styles.field}><Icon d={icons.user} /><input name="first" placeholder="Your first name" autoComplete="given-name" maxLength={80} required /></span></label>
          <label>Last name<span className={styles.field}><Icon d={icons.user} /><input name="last" placeholder="Your last name" autoComplete="family-name" maxLength={80} required /></span></label>
          <label>Email address<span className={styles.field}><Icon d={icons.mail} /><input type="email" name="email" placeholder="you@company.com" autoComplete="email" maxLength={150} required /></span></label>
          <label>Phone number<span className={styles.field}><Icon d={icons.phone} /><input type="tel" name="phone" placeholder="Include country code" autoComplete="tel" maxLength={24} required /></span></label>
          <label className={styles.full}>Message<span className={`${styles.field} ${styles.area}`}><Icon d={icons.chat} /><textarea name="message" placeholder="Medicine name, strength, quantity and destination" rows={3} maxLength={2000} required /></span></label>
          <button className={styles.full} disabled={pending}>
            {pending ? "Submitting..." : "Send Enquiry"}
            <b aria-hidden="true">→</b>
          </button>
          <p className={`${styles.full} ${styles.status}`} data-state={ok ? "ok" : message ? "error" : "idle"} role="status">
            {!message && (
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
            )}
            {message || "All fields are required. Your details stay private."}
          </p>
        </form>
      </div>
    </section>
  );
}
