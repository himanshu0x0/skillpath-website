const student1 = "https://i.pravatar.cc/150?img=1";
const student2 = "https://i.pravatar.cc/150?img=2";
const student3 = "https://i.pravatar.cc/150?img=3";

const TESTIMONIALS = [
  {
    photo: student1,
    name: "Aarav Mehta",
    role: "Frontend Developer at Northwind",
    quote:
      "I shipped my first real project in week three. My mentor reviewed every pull request like a senior teammate would — that feedback loop is what got me hired.",
    rating: 5,
  },
  {
    photo: student2,
    name: "Priya Nair",
    role: "Data Analyst at Harbor Labs",
    quote:
      "I tried two other platforms before this one. SkillPath was the first place a doubt actually got answered within the hour instead of sitting in a forum for days.",
    rating: 5,
  },
  {
    photo: student3,
    name: "Rohan Verma",
    role: "Product Designer, Freelance",
    quote:
      "The portfolio review at the end of the path is worth the whole course by itself. I walked away with three case studies I was proud to send to clients.",
    rating: 4,
  },
];

function Stars({ count }) {
  return (
    <div className="testimonial-stars" aria-label={`Rated ${count} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path
            d="M10 1.5l2.6 5.5 6 .8-4.4 4.2 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.8l6-.8L10 1.5Z"
            fill={i < count ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.1"
          />
        </svg>
      ))}
    </div>
  );
}

export default function TestimonialSection() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">Success stories</p>
          <h2>Learners who walked the path before you</h2>
          <p className="section-subtitle">
            Real outcomes from people who started exactly where you are right now.
          </p>
        </div>

        <div className="testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <figure className="testimonial-card" key={t.name}>
              <Stars count={t.rating} />
              <blockquote>“{t.quote}”</blockquote>
              <figcaption>
                <img src={t.photo} alt="" width="48" height="48" />
                <div>
                  <span className="testimonial-name">{t.name}</span>
                  <span className="testimonial-role">{t.role}</span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}