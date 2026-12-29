import Link from "next/link";
import { getGroups, getSettings } from "@/lib/data";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Products", href: "/products" },
  { label: "Molecules", href: "/molecules" },
  { label: "Services", href: "/services" },
  { label: "Certificates", href: "/certificates" },
  { label: "Corporate Gallery", href: "/corporate-gallery" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

// Links are set in admin → Logo & site settings. An icon with a "home" address always shows and
// opens that site until your own page link is filled in; the others stay hidden while empty.
const socials = [
  {
    label: "LinkedIn",
    key: "linkedin",
    path: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.83v1.54h.05c.53-1 1.84-2.06 3.78-2.06 4.04 0 4.79 2.66 4.79 6.12V21h-4v-5.6c0-1.34-.02-3.05-1.86-3.05-1.86 0-2.14 1.45-2.14 2.95V21h-4V9.75Z",
  },
  {
    label: "Facebook",
    key: "facebook",
    home: "https://www.facebook.com/",
    path: "M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.25-1.5 1.55-1.5h1.65V3.4c-.3 0-1.25-.1-2.4-.1-2.4 0-4.05 1.45-4.05 4.15v2.35H7.5V13h2.75v8h3.25Z",
  },
  {
    label: "Instagram",
    key: "instagram",
    home: "https://www.instagram.com/",
    path: "M7.5 3h9A4.5 4.5 0 0 1 21 7.5v9a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16.5v-9A4.5 4.5 0 0 1 7.5 3Zm0 1.8A2.7 2.7 0 0 0 4.8 7.5v9a2.7 2.7 0 0 0 2.7 2.7h9a2.7 2.7 0 0 0 2.7-2.7v-9a2.7 2.7 0 0 0-2.7-2.7h-9ZM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 1.8a2.7 2.7 0 1 0 0 5.4 2.7 2.7 0 0 0 0-5.4Zm4.7-2.6a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1Z",
  },
  {
    label: "YouTube",
    key: "youtube",
    home: "https://www.youtube.com/",
    path: "M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.3 5 12 5 12 5s-6.3 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.7 19 12 19 12 19s6.3 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z",
  },
] as const;

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const iconPhone =
  "M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2Z";
const iconMail =
  "M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm9 7.2L4.6 7 4 8.6l8 5.4 8-5.4L19.4 7 12 12.2Z";
const iconPin =
  "M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7Zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z";
const iconPerson =
  "M12 3a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm0 11c4.4 0 8 2.200 8 5v2H4v-2c0-2.800 3.600-5 8-5Z";
const iconClock =
  "M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20Zm-1 5v5.4l4.2 2.5.8-1.3-3.5-2V7H11Z";

export default async function Footer() {
  const [st, groups] = await Promise.all([getSettings(), getGroups()]);
  const products = [
    ...groups.filter(g => g.items.length).map(g => ({ label: g.label, href: "/products/" + g.slug })),
    { label: "All Products", href: "/products" },
  ];
  const links = socials.flatMap(s => {
    const own = /^https?:\/\//i.test(st[s.key] ?? "") ? st[s.key] : "";
    const href = own || ("home" in s ? s.home : "");
    return href ? [{ ...s, href }] : [];
  });
  const tel = (p: string) => "tel:+" + (p.replace(/\D/g, "").length === 10 ? "91" : "") + p.replace(/\D/g, "");
  return (
    <footer className="site-footer">
      <div className="footer-cta">
        <div className="footer-cta-text">
          <h2>Quality medicines. Trusted worldwide.</h2>
        </div>
        {/* a plain link, so it also opens the top of the page when you are already on Contact */}
        <a href="/contact" className="footer-cta-btn">
          Get in Touch <span aria-hidden="true">&rarr;</span>
        </a>
      </div>

      <div className="footer-grid">
        <div className="footer-col footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={st.logo} alt="BioZest Healthcare Pvt. Ltd." />
          <p>
            {st.footerAbout}
          </p>
          {links.length > 0 && (
            <div className="footer-social">
              {links.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                  <Icon d={s.path} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul>
            {quickLinks.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3>Our Products</h3>
          <ul>
            {products.map((l) => (
              <li key={l.label}>
                <Link href={l.href}>{l.label}</Link>
              </li>
            ))}
          </ul>
          <h3 className="footer-sub-h">Working Hours</h3>
          <ul className="footer-hours">
            <li>Available 24 Hours</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Contact Details</h3>
          <ul className="footer-contact">
            <li>
              <span className="fc-icon"><Icon d={iconPerson} /></span>
              <span>Contact Person: {st.contactPerson}</span>
            </li>
            <li>
              <span className="fc-icon"><Icon d={iconPin} /></span>
              <span>{st.address}</span>
            </li>
            <li>
              <span className="fc-icon"><Icon d={iconPhone} /></span>
              <span>
                <a href={tel(st.phone1)}>{st.phone1}</a>
                <br />
                <a href={tel(st.phone2)}>{st.phone2}</a>
              </span>
            </li>
            <li>
              <span className="fc-icon"><Icon d={iconMail} /></span>
              <a href={"mailto:" + st.email} style={{ overflowWrap: "anywhere" }}>
                {st.email}
              </a>
            </li>
            <li>
              <span className="fc-icon"><Icon d={iconClock} /></span>
              <span>{st.supportLine}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 BioZest Healthcare Pvt. Ltd. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
