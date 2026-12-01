import React, { useState } from "react";
import "./Contact.css";
// Check this path: point it to wherever Hero.jsx lives (same file Home/About use)
import Hero from "../../components/Hero/Hero";
import connectHero from "../../assets/images/LetsConnect.png";
import { submitEnquiry } from "../../api/enquiry";
import { validateEnquiry } from "../../utils/validateEnquiry";

/* ---------- Inline SVG icons (no extra dependency needed) ---------- */
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const Icons = {
  location: (
    <svg {...iconProps}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  phone: (
    <svg {...iconProps}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  ),
  whatsapp: (
    <svg {...iconProps}>
      <path d="M3 21l1.6-4.8A8.5 8.5 0 1 1 8 19.5z" />
      <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2-1-1 .8a4 4 0 0 1-2-2l.8-1-1-2z" />
    </svg>
  ),
  email: (
    <svg {...iconProps}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  ),
  clock: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  arrow: (
    <svg {...iconProps}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
};

const contactItems = [
  {
    icon: Icons.location,
    label: "Office Address",
    lines: ["[Your office address here]"],
  },
  {
    icon: Icons.phone,
    label: "Phone",
    lines: ["+91 98765 43210"],
    href: "tel:+919876543210",
    action: "Call",
  },
  {
    icon: Icons.whatsapp,
    label: "WhatsApp",
    lines: ["+91 98765 43210"],
    // wa.me needs the country code and number, digits only
    href: "https://wa.me/919876543210",
    action: "Chat on WhatsApp at",
    newTab: true,
  },
  {
    icon: Icons.email,
    label: "Email",
    lines: ["connect@avyadhik.com"],
    href: "mailto:connect@avyadhik.com",
    action: "Send an email to",
  },
  {
    icon: Icons.clock,
    label: "Business Hours",
    lines: ["Mon – Sat, 10:00 AM – 6:00 PM"],
  },
];

const enquiryTypes = [
  "General Enquiry",
  "Regulatory Assistance",
  "Empanelment Support",
  "Equipment & AMC",
  "Recruitment Assistance",
  "Software & ERP",
  "Digital Solutions",
];

const services = [
  "Regulatory Assistance",
  "Empanelment Support",
  "Equipment & AMC",
  "Recruitment Assistance",
  "Software & ERP",
  "Digital Solutions",
];

const initialForm = {
  name: "",
  mobile: "",
  email: "",
  organisation: "",
  enquiryType: "",
  service: "",
  details: "",
  consent: false,
};

const Contact = () => {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverError, setServerError] = useState("");

  const submitting = status === "submitting";

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  };

  /* Payload: only the 7 form fields (+ the consent tick the backend requires) */
  const buildPayload = () => ({
    name: form.name.trim(),
    mobile: form.mobile.replace(/[\s-]/g, ""),
    email: form.email.trim(),
    organisation: form.organisation.trim(),
    enquiryType: form.enquiryType,
    services: form.service ? [form.service] : [],
    details: form.details.trim(),
    consent: form.consent,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // guard against double submits

    const payload = buildPayload();

    const found = validateEnquiry(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("submitting");
    setServerError("");
    try {
      await submitEnquiry(payload);
      setStatus("success");
      setForm(initialForm);
      setErrors({});
    } catch (err) {
      // keep the user's input so nothing is lost
      setServerError(err?.message || "");
      setStatus("error");
    }
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span className="contact__error" id={`error-${name}`} role="alert">
        {errors[name]}
      </span>
    ) : null;

  return (
    <section className="contact" id="contact">
      {/* ---------- Hero (shared component, restyled in Contact.css) ---------- */}
      <Hero
        title={<>Let&rsquo;s Connect.</>}
        text="Tell us about your requirement. Our team will be happy to hear from you."
        image={connectHero}
        alt="Customer support executive smiling while wearing a headset"
        imagePosition="80% 20%" /* photo crop: horizontal, vertical */
      />

      {/* ---------- Details + Form ---------- */}
      <div className="contact__body">
        <div className="contact__grid">
          {/* Get in Touch */}
          <aside className="contact__info">
            <h2 className="contact__info-title">Get in Touch</h2>
            <ul className="contact__list">
              {contactItems.map((item) => {
                // Items with an href become links; only web links open a new tab
                const linkProps = {
                  href: item.href,
                  ...(item.newTab && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  }),
                };

                return (
                  <li className="contact__item" key={item.label}>
                    {item.href ? (
                      /* Mouse / touch shortcut: keyboard users use the number link */
                      <a
                        {...linkProps}
                        className="contact__item-icon"
                        tabIndex={-1}
                        aria-hidden="true"
                      >
                        {item.icon}
                      </a>
                    ) : (
                      <span className="contact__item-icon">{item.icon}</span>
                    )}
                    <div>
                      <h3 className="contact__item-label">{item.label}</h3>
                      {item.lines.map((line) => (
                        <p className="contact__item-text" key={line}>
                          {item.href ? (
                            <a
                              {...linkProps}
                              className="contact__item-link"
                              aria-label={`${item.action} ${line}${
                                item.newTab ? " (opens in a new tab)" : ""
                              }`}
                            >
                              {line}
                            </a>
                          ) : (
                            line
                          )}
                        </p>
                      ))}
                    </div>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Submit Your Enquiry */}
          <div className="contact__form-card">
            <h2 className="contact__form-title">Submit Your Enquiry</h2>

            <form
              className="contact__form"
              onSubmit={handleSubmit}
              noValidate
              aria-busy={submitting}
            >
              <div className="contact__row">
                <div className="contact__group">
                  <input
                    className="contact__field"
                    type="text"
                    name="name"
                    placeholder="Name *"
                    aria-label="Name"
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "error-name" : undefined}
                  />
                  {fieldError("name")}
                </div>
                <div className="contact__group">
                  <input
                    className="contact__field"
                    type="tel"
                    inputMode="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    value={form.mobile}
                    onChange={handleChange}
                    autoComplete="tel"
                    aria-required="true"
                    aria-invalid={!!errors.mobile}
                    aria-describedby={errors.mobile ? "error-mobile" : undefined}
                  />
                  {fieldError("mobile")}
                </div>
              </div>

              <div className="contact__row">
                <div className="contact__group">
                  <input
                    className="contact__field"
                    type="email"
                    inputMode="email"
                    name="email"
                    placeholder="Email Address"
                    aria-label="Email Address"
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "error-email" : undefined}
                  />
                  {fieldError("email")}
                </div>
                <div className="contact__group">
                  <input
                    className="contact__field"
                    type="text"
                    name="organisation"
                    placeholder="Organisation / Facility"
                    aria-label="Organisation or Facility"
                    value={form.organisation}
                    onChange={handleChange}
                    autoComplete="organization"
                  />
                </div>
              </div>

              <div className="contact__row">
                <div className="contact__group">
                  <select
                    className={`contact__field contact__select${
                      form.enquiryType === "" ? " contact__select--empty" : ""
                    }`}
                    name="enquiryType"
                    aria-label="Enquiry Type"
                    value={form.enquiryType}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.enquiryType}
                    aria-describedby={
                      errors.enquiryType ? "error-enquiryType" : undefined
                    }
                  >
                    <option value="" disabled>
                      Enquiry Type *
                    </option>
                    {enquiryTypes.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                  {fieldError("enquiryType")}
                </div>
                <div className="contact__group">
                  <select
                    className={`contact__field contact__select${
                      form.service === "" ? " contact__select--empty" : ""
                    }`}
                    name="service"
                    aria-label="Services Required"
                    value={form.service}
                    onChange={handleChange}
                  >
                    <option value="" disabled>
                      Services Required
                    </option>
                    {services.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <textarea
                className="contact__field contact__textarea"
                name="details"
                placeholder="Requirement Details"
                aria-label="Requirement Details"
                rows="5"
                value={form.details}
                onChange={handleChange}
              />

              <div className="contact__group">
                <label className="contact__consent">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={handleChange}
                    aria-required="true"
                    aria-invalid={!!errors.consent}
                    aria-describedby={errors.consent ? "error-consent" : undefined}
                  />
                  <span>
                    I consent to AVYADHIK Healthcare Group contacting me
                    regarding my enquiry as per the{" "}
                    <a
                      href="/privacy-policy"
                      className="contact__link"
                      target="_blank"
                      rel="noreferrer"
                    >
                      Privacy Policy
                    </a>
                    . *
                  </span>
                </label>
                {fieldError("consent")}
              </div>

              {status === "error" && (
                <p className="contact__alert" role="alert">
                  {serverError ||
                    "We could not send your enquiry. Check your connection and try again, or use the contact details on this page."}
                </p>
              )}

              <button
                type="submit"
                className="contact__submit"
                disabled={submitting}
              >
                {submitting && (
                  <span className="contact__spinner" aria-hidden="true" />
                )}
                <span>{submitting ? "Sending…" : "Submit Enquiry"}</span>
                {!submitting && (
                  <span className="contact__submit-icon">{Icons.arrow}</span>
                )}
              </button>

              {status === "success" && (
                <p className="contact__success" role="status">
                  Thank you! Your enquiry has been submitted. Our team will get
                  back to you shortly.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;