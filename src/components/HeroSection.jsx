import { Link } from "react-router-dom";
import heroImage from "../assets/hero.png";

const STATS = [
  { value: "12,400+", label: "learners enrolled" },
  { value: "87%", label: "land a role in 6 months" },
  { value: "4.8 / 5", label: "average mentor rating" },
];

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Job-ready in 12 weeks</p>
          <h1 className="hero-title">
            Learn the skill.
            <br />
            Walk the path.
            <br />
            <span className="hero-title-accent">Get hired.</span>
          </h1>
          <p className="hero-subtitle">
            SkillPath pairs short, project-based courses with a real mentor who reviews your
            work, unblocks your doubts, and helps you ship a portfolio recruiters actually
            notice.
          </p>
          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Start learning free
            </Link>
            <a href="#features" className="btn btn-ghost-dark">
              See how it works
            </a>
          </div>

          <dl className="hero-stats">
            {STATS.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero-visual">
          <img
            src={heroImage}
            alt="Illustration of a winding learning path with milestone markers, a doubt resolved in a mentor chat, and a completed job-ready skill card"
            width="600"
            height="500"
          />
        </div>
      </div>
    </section>
  );
}