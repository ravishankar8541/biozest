import Link from "next/link";
import Navbar from "../components/Navbar";

export const metadata = { title: "Blogs | BioZest Healthcare" };

export default function Blogs() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-[calc(var(--nav-height)+4rem)] text-wine">
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Blogs</h1>
        <p className="mt-5 text-lg text-muted">
          No articles have been published yet.
        </p>
        <Link href="/" className="mt-8 inline-block font-medium text-brand underline underline-offset-4">
          Back to home
        </Link>
      </main>
    </>
  );
}
