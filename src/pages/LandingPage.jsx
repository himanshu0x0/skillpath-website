import HeroSection from "../components/HeroSection.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import TestimonialSection from "../components/TestimonialSection.jsx";
import CTABanner from "../components/CTABanner.jsx";

const FEATURES = [
  {
    icon: "path",
    accent: "amber",
    title: "A path, not a playlist",
    description:
      "Every course is a sequence of milestones, not a pile of unordered videos. You always know what to do next and why it matters.",
  },
  {
    icon: "mentor",
    accent: "coral",
    title: "A mentor in your corner",
    description:
      "Submit your work and get specific, line-by-line feedback from someone who has shipped the thing you're learning to build.",
  },
  {
    icon: "community",
    accent: "teal",
    title: "Doubts answered same-day",
    description:
      "Live doubt-clearing sessions four times a week, plus a cohort chat that actually replies — no more 3-day-old forum threads.",
  },
  {
    icon: "certificate",
    accent: "amber",
    title: "A portfolio, not just a badge",
    description:
      "You finish with 2–3 shipped projects and a recruiter-ready case study walkthrough, reviewed in your final mentor session.",
  },
];

export default function LandingPage() {
  return (
    <>
      <HeroSection />

      <section className="section features" id="features">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Why SkillPath</p>
            <h2>Built around how people actually finish things</h2>
            <p className="section-subtitle">
              Most courses are easy to start and easy to abandon. SkillPath is structured so
              quitting is harder than continuing.
            </p>
          </div>

          <div className="feature-grid">
            {FEATURES.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      <div id="testimonials">
        <TestimonialSection />
      </div>

      <CTABanner />
    </>
  );
}