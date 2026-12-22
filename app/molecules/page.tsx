import Navbar from "../components/Navbar";

export default function Molecules() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 pb-20 pt-[calc(var(--nav-height)+4rem)] text-wine">
        <h1 className="text-5xl font-semibold tracking-tight">Molecules</h1>
        <p className="mt-4 text-muted">Selected active ingredients from the BioZest product range.</p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {["Darbepoetin alfa", "Denosumab"].map((name) => (
            <li key={name} className="py-5 text-xl font-medium">{name}</li>
          ))}
        </ul>
      </main>
    </>
  );
}
