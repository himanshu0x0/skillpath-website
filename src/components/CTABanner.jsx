import { Link } from "react-router-dom";

/**
 * CTABanner — a reusable, bold closing banner.
 * All copy is overridable via props so it can be reused on different pages
 * (landing page, about page, etc.) without becoming a different component.
 */
export default function CTABanner({
  heading = "Your next role is closer than you think.",
  subtext = "Join the next cohort and get a mentor, a project plan, and a deadline that keeps you moving.",
  ctaText = "Claim your seat",
  ctaTo = "/contact",
}) {
  return (
    <section className="cta-banner">
      <div className="container cta-banner-inner">
        <div className="cta-banner-copy">
          <h2>{heading}</h2>
          <p>{subtext}</p>
        </div>
        <Link to={ctaTo} className="btn btn-dark cta-banner-btn">
          {ctaText}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M3 8h10M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Link>
      </div>
    </section>
  );
}