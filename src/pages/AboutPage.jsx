import FeatureCard from "../components/FeatureCard.jsx";
import CTABanner from "../components/CTABanner.jsx";

const VALUES = [
  {
    icon: "compass",
    accent: "amber",
    title: "Direction over content volume",
    description:
      "We don't measure ourselves by how many hours of video we ship. We measure it by whether you knew what to do next, every single day.",
  },
  {
    icon: "mentor",
    accent: "coral",
    title: "A real person, not a chatbot",
    description:
      "Every mentor on SkillPath has shipped the thing they're teaching. They review your actual work, not a quiz score.",
  },
  {
    icon: "certificate",
    accent: "teal",
    title: "Proof, not just a certificate",
    description:
      "A certificate tells an employer you watched something. A shipped project with a write-up tells them you can do it.",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Pick a path",
    description: "Choose a role-based track — frontend, data, product design — built from real job postings, not a generic syllabus.",
  },
  {
    step: "02",
    title: "Ship weekly",
    description: "Work through milestones in small, gradable chunks. Submit, get reviewed, revise — the loop that actually builds skill.",
  },
  {
    step: "03",
    title: "Get unblocked fast",
    description: "Live doubt-clearing four times a week and a cohort chat that replies same-day, so a stuck afternoon doesn't become a stuck week.",
  },
  {
    step: "04",
    title: "Walk out with proof",
    description: "Finish with 2–3 shipped projects and a portfolio walkthrough reviewed by your mentor, ready to send to recruiters.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="about-hero">
        <div className="container about-hero-inner">
          <p className="eyebrow">About SkillPath</p>
          <h1>We built the course we wished we'd had.</h1>
          <p className="about-hero-subtitle">
            Most of us learned to code from scattered tutorials and unanswered forum posts.
            SkillPath exists because that path is slower and lonelier than it needs to be — so
            we built one with a sequence, a mentor, and a deadline baked in.
          </p>
        </div>
      </section>

      <section className="section about-mission">
        <div className="container about-mission-inner">
          <div className="about-mission-copy">
            <p className="eyebrow">Our purpose</p>
            <h2>Skill is built in public, with feedback — not in private, with playlists.</h2>
            <p>
              SkillPath pairs short, project-based courses with a mentor who reviews real work.
              Instead of a library of disconnected videos, every cohort moves through one
              ordered path with milestones, deadlines, and a person checking your progress —
              so finishing is the default outcome, not the exception.
            </p>
          </div>
          <dl className="about-mission-stats">
            <div>
              <dt>12,400+</dt>
              <dd>learners enrolled</dd>
            </div>
            <div>
              <dt>87%</dt>
              <dd>land a role within 6 months</dd>
            </div>
            <div>
              <dt>4.8 / 5</dt>
              <dd>average mentor rating</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section about-process">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">How a cohort runs</p>
            <h2>Four steps, the same order every time</h2>
            <p className="section-subtitle">
              No personalization gimmicks — just a sequence that's been refined across forty
              cohorts to keep people moving.
            </p>
          </div>

          <ol className="process-list">
            {PROCESS.map((item) => (
              <li className="process-step" key={item.step}>
                <span className="process-step-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">What we believe</p>
            <h2>The three things we refuse to compromise on</h2>
          </div>

          <div className="feature-grid feature-grid--three">
            {VALUES.map((value) => (
              <FeatureCard key={value.title} {...value} />
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        heading="Curious whether SkillPath fits how you learn?"
        subtext="Talk to an admissions mentor before you commit — no pressure, just a straight answer."
        ctaText="Talk to a mentor"
        ctaTo="/contact"
      />
    </>
  );
}