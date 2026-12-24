export default function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <div className="preloader-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/biozest-logo-new.png" alt="" />
      </div>
      <span className="preloader-bar" />
    </div>
  );
}
