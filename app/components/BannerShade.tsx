// The maroon of "Our Reach" laid over a page banner's picture, deeper behind the words.
// Put it inside a banner that has `relative isolate`, with light text.
export default function BannerShade() {
  return (
    <>
      <span aria-hidden="true" style={{ background: "linear-gradient(120deg, #a8283d 0%, #6b1523 50%, #3d0d15 100%)" }}
        className="absolute inset-0 -z-10 opacity-70 mix-blend-multiply" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#3d0d15] via-[#3d0d15]/60 via-40% to-transparent to-75%" />
    </>
  );
}
