import { Link } from "react-router-dom";

const LINK_COLUMNS = [
  {
    heading: "Product",
    links: [
      { label: "How it works", href: "/#features" },
      { label: "Success stories", href: "/#testimonials" },
      { label: "Pricing", href: "/contact" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/contact" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Mentor application", href: "/contact" },
      { label: "Student handbook", href: "/about" },
      { label: "FAQs", href: "/contact" },
    ],
  },
];

const SOCIALS = [
  {
    label: "Twitter / X",
    href: "https://twitter.com",
    icon: (
      <path d="M3 3l8.5 11L3.6 21H6l6-6.8L17.5 21H21l-9-11.7L20.6 3h-2.4l-5.5 6.3L8.3 3H3Z" />
    ),
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <path d="M4 4h4v16H4V4Zm6 0h4v2.2c.8-1.4 2.3-2.5 4.5-2.5 3.4 0 5.5 2.2 5.5 6.4V20h-4v-9c0-2-1-3.2-2.7-3.2-1.7 0-2.9 1.1-3.3 2.3V20h-4V4Z" />
    ),
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: (
      <path d="M22 8.5s-.2-1.6-.9-2.3c-.8-.9-1.8-.9-2.3-1C15.6 5 12 5 12 5h0s-3.6 0-6.8.2c-.5.1-1.5.1-2.3 1C2.2 6.9 2 8.5 2 8.5S1.8 10.4 1.8 12.3v1.4C1.8 15.6 2 17.5 2 17.5s.2 1.6.9 2.3c.8.9 1.9.9 2.4 1 1.7.2 7.3.2 7.3 .2 0 0 0 0 0 0s5.6 0 7.3-.2c.5-.1 1.6-.1 2.4-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.8v-1.4c0-1.9-.2-3.8-.2-3.8ZM9.9 15.4V9.6l5.4 2.9-5.4 2.9Z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-top">
        <div className="footer-brand">
          <span className="footer-logo">SkillPath</span>
          <p>
            Cohort-based courses for people who want proof, not just a certificate. Plan your
            path, ship real projects, get hired.
          </p>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-columns">
          {LINK_COLUMNS.map((col) => (
            <div className="footer-column" key={col.heading}>
              <h4>{col.heading}</h4>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {new Date().getFullYear()} SkillPath. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/contact">Privacy</Link>
            <Link to="/contact">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}