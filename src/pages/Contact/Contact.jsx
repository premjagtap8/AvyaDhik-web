import { useEffect, useRef, useState } from 'react';
import {
  enquiryTypes,
  serviceGroups,
  contactMethods,
  contactInfo,
} from '../../data/enquiryOptions';
import { validateEnquiry } from '../../utils/validateEnquiry';
import { submitEnquiry } from '../../api/enquiry';
import './Contact.css';

const initialValues = {
  name: '',
  mobile: '',
  email: '',
  organisation: '',
  designation: '',
  city: '',
  enquiryType: '',
  services: [],
  details: '',
  preferredContact: '',
  consent: false,
  company_website: '', // honeypot: real users never see or fill this
};

// DOM order of validated fields, so the first error we focus is the one
// closest to the top of the form (object key order is not guaranteed to match).
const FIELD_ORDER = ['name', 'mobile', 'email', 'enquiryType', 'consent'];

/* ---------- Contact info config (static, so built once at module level) ---------- */
const firstEntry = (v) => v.split(/[\/,;]/)[0].trim();

const INFO_FIELDS = [
  { key: 'address', label: 'Address' },
  {
    key: 'phone',
    label: 'Phone',
    href: (v) => `tel:${firstEntry(v).replace(/[^\d+]/g, '')}`,
  },
  {
    key: 'whatsapp',
    label: 'WhatsApp',
    href: (v) => `https://wa.me/${firstEntry(v).replace(/\D/g, '')}`,
    external: true,
  },
  { key: 'email', label: 'Email', href: (v) => `mailto:${v.trim()}` },
  { key: 'hours', label: 'Business hours' },
];

const infoRows = INFO_FIELDS.map((f) => ({ ...f, value: contactInfo[f.key] })).filter(
  (r) => typeof r.value === 'string' && r.value.trim() !== ''
);

/* ---------- Small inline icons (no extra dependency) ---------- */
const ICONS = {
  address: (
    <>
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  phone: (
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  ),
  whatsapp: <path d="M21 12a9 9 0 0 1-13.4 7.8L3 21l1.3-4.4A9 9 0 1 1 21 12z" />,
  email: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  hours: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
};

function Icon({ name }) {
  return (
    <svg
      className="ct-icon"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

function Contact() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const topRef = useRef(null);
  const successRef = useRef(null);

  const submitting = status === 'submitting';

  /* After a successful send: move focus to the confirmation (screen readers)
     and bring it into view, respecting the reduced-motion preference. */
  useEffect(() => {
    if (status !== 'success') return;
    successRef.current?.focus({ preventScroll: true });
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    topRef.current?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    });
  }, [status]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  // Validate a single field when the user leaves it (instant feedback).
  const handleBlur = (e) => {
    const { name } = e.target;
    const found = validateEnquiry(values);
    setErrors((prev) => ({ ...prev, [name]: found[name] }));
  };

  const toggleService = (service) => {
    setValues((prev) => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter((s) => s !== service)
        : [...prev.services, service],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return; // guard against double submits

    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = FIELD_ORDER.find((k) => found[k]) ?? Object.keys(found)[0];
      document.getElementById(`field-${first}`)?.focus();
      return;
    }

    setStatus('submitting');
    setServerError('');
    try {
      await submitEnquiry({
        ...values,
        name: values.name.trim(),
        mobile: values.mobile.replace(/[\s-]/g, ''),
        email: values.email.trim(),
        source: 'AVYADHIK Healthcare Group Website',
      });
      setStatus('success');
      setValues(initialValues);
      setErrors({});
    } catch (err) {
      setServerError(err?.message || '');
      setStatus('error');
    }
  };

  const startAnother = () => {
    setStatus('idle');
    // wait for the form to mount, then focus its first field
    requestAnimationFrame(() => document.getElementById('field-name')?.focus());
  };

  const fieldError = (name) =>
    errors[name] ? (
      <span className="ct-error" id={`error-${name}`} role="alert">
        {errors[name]}
      </span>
    ) : null;

  const selectedIn = (category) =>
    values.services.filter((s) => s.startsWith(`${category}: `)).length;

  return (
    <div className="ct-page">
      <header className="ct-hero">
        <div className="container ct-hero__inner">
          <p className="ct-eyebrow">Contact / Enquire</p>
          <h1>Let&apos;s Connect</h1>
          <p className="ct-hero__intro">
            Tell us a little about your requirement. Whether you are a healthcare
            establishment, business, care provider, healthcare professional or
            individual, we would be happy to hear from you.
          </p>
        </div>
      </header>

      <section className="ct-section" ref={topRef} aria-label="Enquiry">
        <div className="container ct-layout">
          {/* Form first in the DOM: on mobile it appears before the contact card,
              and keyboard / screen-reader users reach it sooner. CSS grid areas
              place the info card on the left on desktop. */}
          <div className="ct-formwrap">
            {status === 'success' ? (
              <div className="ct-success" role="status">
                <span className="ct-success__tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="32" height="32" fill="none">
                    <path
                      d="M5 12.5l4.5 4.5L19 7.5"
                      pathLength="1"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <h2 tabIndex={-1} ref={successRef}>
                  Thank you
                </h2>
                <p>
                  Thank you for contacting AVYADHIK Healthcare Group. We have
                  received your enquiry. Our team will review the information and
                  contact you regarding your requirement.
                </p>
                <button type="button" className="btn" onClick={startAnother}>
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form
                className="ct-form"
                onSubmit={handleSubmit}
                noValidate
                aria-busy={submitting}
              >
                <div className="ct-form__head">
                  <h2>Enquiry form</h2>
                  <p className="ct-form__note">
                    Fields marked <span className="ct-req" aria-hidden="true">*</span>{' '}
                    are required.
                  </p>
                </div>

                {/* Honeypot: hidden from sighted users and assistive tech */}
                <div className="ct-hp" aria-hidden="true">
                  <label htmlFor="company_website">Leave this field empty</label>
                  <input
                    type="text"
                    id="company_website"
                    name="company_website"
                    value={values.company_website}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                {/* ---- Block 1: who you are ---- */}
                <section className="ct-block" aria-labelledby="ct-h-details">
                  <h3 className="ct-block__title" id="ct-h-details">
                    Your details
                  </h3>

                  <div className="ct-grid">
                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-name">
                        Name <span className="ct-req" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="ct-input"
                        id="field-name"
                        name="name"
                        type="text"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="name"
                        autoCapitalize="words"
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                      />
                      {fieldError('name')}
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-mobile">
                        Mobile number <span className="ct-req" aria-hidden="true">*</span>
                      </label>
                      <input
                        className="ct-input"
                        id="field-mobile"
                        name="mobile"
                        type="tel"
                        inputMode="tel"
                        value={values.mobile}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="tel"
                        aria-required="true"
                        aria-invalid={!!errors.mobile}
                        aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                      />
                      {fieldError('mobile')}
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-email">
                        Email address
                      </label>
                      <input
                        className="ct-input"
                        id="field-email"
                        name="email"
                        type="email"
                        inputMode="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        autoComplete="email"
                        autoCapitalize="none"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                      />
                      {fieldError('email')}
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-organisation">
                        Organisation / facility name
                      </label>
                      <input
                        className="ct-input"
                        id="field-organisation"
                        name="organisation"
                        type="text"
                        value={values.organisation}
                        onChange={handleChange}
                        autoComplete="organization"
                      />
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-designation">
                        Designation
                      </label>
                      <input
                        className="ct-input"
                        id="field-designation"
                        name="designation"
                        type="text"
                        value={values.designation}
                        onChange={handleChange}
                        autoComplete="organization-title"
                      />
                    </div>

                    <div className="ct-field">
                      <label className="ct-label" htmlFor="field-city">
                        City / location
                      </label>
                      <input
                        className="ct-input"
                        id="field-city"
                        name="city"
                        type="text"
                        value={values.city}
                        onChange={handleChange}
                        autoComplete="address-level2"
                      />
                    </div>
                  </div>
                </section>

                {/* ---- Block 2: what you need ---- */}
                <section className="ct-block" aria-labelledby="ct-h-requirement">
                  <h3 className="ct-block__title" id="ct-h-requirement">
                    Your requirement
                  </h3>

                  <div className="ct-field">
                    <label className="ct-label" htmlFor="field-enquiryType">
                      Enquiry type <span className="ct-req" aria-hidden="true">*</span>
                    </label>
                    <select
                      className="ct-input ct-select"
                      id="field-enquiryType"
                      name="enquiryType"
                      value={values.enquiryType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-required="true"
                      aria-invalid={!!errors.enquiryType}
                      aria-describedby={
                        errors.enquiryType ? 'error-enquiryType' : undefined
                      }
                    >
                      <option value="">Select enquiry type</option>
                      {enquiryTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                    {fieldError('enquiryType')}
                  </div>

                  <fieldset className="ct-services">
                    <legend className="ct-label">
                      Services required
                      {values.services.length > 0 && (
                        <span className="ct-count" aria-live="polite">
                          {values.services.length} selected
                        </span>
                      )}
                    </legend>
                    <p className="ct-hint">Select all that apply.</p>

                    {serviceGroups.map((group, gi) => {
                      const count = selectedIn(group.category);
                      return (
                        <div className="ct-services__group" key={group.category}>
                          <h4 className="ct-services__title">
                            {group.category}
                            {count > 0 && (
                              <span className="ct-badge">{count}</span>
                            )}
                          </h4>
                          <div className="ct-chips">
                            {group.services.map((service, si) => {
                              // Index-based id: service names contain spaces and
                              // punctuation, which are invalid in HTML ids.
                              const id = `svc-${gi}-${si}`;
                              const value = `${group.category}: ${service}`;
                              return (
                                <label className="ct-chip" htmlFor={id} key={id}>
                                  <input
                                    id={id}
                                    type="checkbox"
                                    checked={values.services.includes(value)}
                                    onChange={() => toggleService(value)}
                                  />
                                  <span>{service}</span>
                                </label>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </fieldset>

                  <div className="ct-field">
                    <label className="ct-label" htmlFor="field-details">
                      Requirement details
                    </label>
                    <textarea
                      className="ct-input"
                      id="field-details"
                      name="details"
                      rows="5"
                      value={values.details}
                      onChange={handleChange}
                      placeholder="Describe your requirement, the service you are looking for or anything else that helps us understand your enquiry."
                    />
                  </div>
                </section>

                {/* ---- Block 3: how to reach you ---- */}
                <section className="ct-block" aria-labelledby="ct-h-contact">
                  <h3 className="ct-block__title" id="ct-h-contact">
                    How should we reach you?
                  </h3>

                  <fieldset className="ct-radios">
                    <legend className="ct-label">Preferred contact method</legend>
                    <div className="ct-chips">
                      {contactMethods.map((m) => (
                        <label className="ct-chip" key={m}>
                          <input
                            type="radio"
                            name="preferredContact"
                            value={m}
                            checked={values.preferredContact === m}
                            onChange={handleChange}
                          />
                          <span>{m}</span>
                        </label>
                      ))}
                    </div>
                  </fieldset>

                  <div className="ct-field ct-field--consent">
                    <label className="ct-check" htmlFor="field-consent">
                      <input
                        id="field-consent"
                        name="consent"
                        type="checkbox"
                        checked={values.consent}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={!!errors.consent}
                        aria-describedby={errors.consent ? 'error-consent' : undefined}
                      />
                      <span>
                        I consent to AVYADHIK Healthcare Group contacting me
                        regarding my enquiry and understand that my information
                        will be used in accordance with the{' '}
                        <a href="/privacy-policy" target="_blank" rel="noreferrer">
                          Privacy Policy
                        </a>
                        . <span className="ct-req" aria-hidden="true">*</span>
                      </span>
                    </label>
                    {fieldError('consent')}
                  </div>
                </section>

                {status === 'error' && (
                  <p className="ct-alert" role="alert">
                    {serverError ||
                      'We could not send your enquiry. Check your connection and try again, or use the contact details on this page.'}
                  </p>
                )}

                <button type="submit" className="btn ct-submit" disabled={submitting}>
                  {submitting && <span className="ct-spinner" aria-hidden="true" />}
                  {submitting ? 'Sending…' : 'Send enquiry'}
                </button>
              </form>
            )}
          </div>

          {/* Contact information (rows with no value are hidden) */}
          <aside className="ct-info" aria-labelledby="ct-h-info">
            <h2 id="ct-h-info">Contact information</h2>
            {infoRows.length > 0 ? (
              <dl className="ct-info__list">
                {infoRows.map(({ key, label, value, href, external }) => (
                  <div className="ct-info__row" key={key}>
                    <dt>
                      <Icon name={key} />
                      <span>{label}</span>
                    </dt>
                    <dd>
                      {href ? (
                        <a
                          href={href(value)}
                          {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                        >
                          {value}
                        </a>
                      ) : (
                        value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="ct-info__empty">
                Please use the enquiry form and our team will get in touch with you.
              </p>
            )}
            {contactInfo.mapUrl && (
              <iframe
                className="ct-map"
                title="AVYADHIK Healthcare Group office location"
                src={contactInfo.mapUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </aside>
        </div>
      </section>
    </div>
  );
}

export default Contact;
