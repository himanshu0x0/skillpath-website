const ICONS = {
  mentor: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="9.5" r="4.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M5 23c0-4.4 4-7 9-7s9 2.6 9 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  path: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <path
        d="M5 22 9 16 16 18 23 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="22" r="2.2" fill="currentColor" />
      <circle cx="16" cy="18" r="2.2" fill="currentColor" />
      <circle cx="23" cy="6" r="2.2" fill="currentColor" />
    </svg>
  ),
  certificate: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="M9 23l2.4-5M19 23l-2.4-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M11 11l2 2 4-4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  community: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="3.4" stroke="currentColor" strokeWidth="2" />
      <circle cx="19" cy="12" r="2.6" stroke="currentColor" strokeWidth="2" />
      <path
        d="M3.5 22c0-3.6 3-5.8 6.5-5.8s6.5 2.2 6.5 5.8M17 22c.3-2.6 1.6-4.4 4-4.9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="2" />
      <path d="M14 8.5V14l4 2.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  compass: (
    <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
      <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="2" />
      <path
        d="M17.5 10.5 15 15l-4.5 2.5L13 13l4.5-2.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

/**
 * FeatureCard — a reusable benefit/value card.
 * `icon` accepts one of the keys above ("mentor", "path", "certificate",
 * "community", "clock", "compass"); `accent` accepts "amber" | "coral" | "teal".
 */
export default function FeatureCard({ icon = "path", title, description, accent = "amber" }) {
  return (
    <article className={`feature-card feature-card--${accent}`}>
      <div className="feature-card-icon">{ICONS[icon] ?? ICONS.path}</div>
      <h3 className="feature-card-title">{title}</h3>
      <p className="feature-card-description">{description}</p>
    </article>
  );
}