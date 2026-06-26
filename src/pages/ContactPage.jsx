import { useState } from "react";

const INITIAL_FORM = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const FIELDS = [
  { name: "name", label: "Name", type: "text", placeholder: "Ada Lovelace" },
  { name: "email", label: "Email", type: "email", placeholder: "ada@example.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "Question about the frontend path" },
];

export default function ContactPage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear a field's error as soon as the person starts fixing it
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function validate(values) {
    const nextErrors = {};
    if (!values.name.trim()) nextErrors.name = "Enter your name.";
    if (!values.email.trim()) {
      nextErrors.email = "Enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!values.subject.trim()) nextErrors.subject = "Enter a subject.";
    if (!values.message.trim()) nextErrors.message = "Write a message before sending.";
    return nextErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const nextErrors = validate(form);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // No backend yet — this is where a real API call would go.
    setSubmitted(true);
    setForm(INITIAL_FORM);
  }

  return (
    <section className="contact-page">
      <div className="container contact-inner">
        <div className="contact-intro">
          <p className="eyebrow">Get in touch</p>
          <h1>Tell us what you're trying to learn.</h1>
          <p className="contact-subtitle">
            Whether you're choosing between paths or just have a question about how cohorts run,
            an admissions mentor replies within one business day.
          </p>

          <ul className="contact-meta">
            <li>
              <span className="contact-meta-label">Email</span>
              <span>hello@skillpath.dev</span>
            </li>
            <li>
              <span className="contact-meta-label">Response time</span>
              <span>Within 1 business day</span>
            </li>
          </ul>
        </div>

        <div className="contact-form-panel">
          {submitted && (
            <p className="form-success" role="status">
              Thanks — your message is in. We'll reply at the email you gave us within one
              business day.
            </p>
          )}

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            {FIELDS.map((field) => (
              <div className="form-group" key={field.name}>
                <label htmlFor={field.name}>{field.label}</label>
                <input
                  id={field.name}
                  name={field.name}
                  type={field.type}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors[field.name])}
                  aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                  className={errors[field.name] ? "has-error" : ""}
                />
                {errors[field.name] && (
                  <span className="form-error" id={`${field.name}-error`}>
                    {errors[field.name]}
                  </span>
                )}
              </div>
            ))}

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="What are you trying to figure out?"
                value={form.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "message-error" : undefined}
                className={errors.message ? "has-error" : ""}
              />
              {errors.message && (
                <span className="form-error" id="message-error">
                  {errors.message}
                </span>
              )}
            </div>

            <button type="submit" className="btn btn-primary contact-submit">
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}