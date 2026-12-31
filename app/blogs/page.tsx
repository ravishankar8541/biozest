import Navbar from "../components/Navbar";
import { getBlogs, getPage, getSettings } from "@/lib/data";
import BlogList from "./BlogList";
import { MedicineCta } from "./shared";

export const metadata = {
  title: "Blogs | BioZest Healthcare",
  description: "Simple, practical articles on medicine safety, affordability, cancer care and bone health.",
};

export default async function Blogs() {
  const [blogs, { phone1 }, content] = await Promise.all([getBlogs(), getSettings(), getPage("otherPages")]);
  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-[var(--page-width)] px-[clamp(16px,2vw,36px)] pb-20 pt-[calc(var(--nav-height)+3rem)] text-wine">
        <header className="text-center">
          <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">{content.blogTitle}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">{content.blogText}</p>
        </header>
        {blogs.length ? <BlogList blogs={blogs} /> : <p className="mt-10 text-center text-muted">No articles have been published yet.</p>}
        <div className="mt-14"><MedicineCta phone={phone1} title={content.blogCtaTitle} text={content.blogCtaText} /></div>
      </main>
    </>
  );
}
