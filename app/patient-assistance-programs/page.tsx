import Link from "next/link";
import Navbar from "../components/Navbar";

export default function PatientAssistancePrograms() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-[calc(var(--nav-height)+4rem)] text-wine">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
          Patient Assistance Programs
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          Looking for help with the cost of a medicine? Ask your hospital’s
          patient support team or the medicine manufacturer whether a program
          is available for your medicine and location.
        </p>
        <h2 className="mt-10 text-2xl font-semibold">Questions to ask</h2>
        <ul className="mt-4 list-disc space-y-3 pl-5 text-muted">
          <li>Which medicines does the program cover?</li>
          <li>Who can apply, and what documents are required?</li>
          <li>Where can I find the official application form?</li>
        </ul>
        <Link className="mt-8 inline-block font-medium text-brand underline underline-offset-4" href="/molecules">
          Browse molecules
        </Link>
      </main>
    </>
  );
}
