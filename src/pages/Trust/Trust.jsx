import { Link } from 'react-router-dom';
import credibility from '../../data/credibility';
import './Trust.css';

const profileLabels = {
  legalName: 'Legal Entity Name',
  brandName: 'Brand Name',
  established: 'Year of Establishment',
  registeredOffice: 'Registered Office',
  operatingLocations: 'Operating Locations',
  registrationDetails: 'Company Registration',
  gstDetails: 'GST Details',
  contact: 'Contact Information',
  website: 'Website & Digital Platforms',
};

// Order and labels for the "Selected Work" details
const workFields = [
  ['requirement', 'Requirement'],
  ['scope', 'Scope of work'],
  ['services', 'Services provided'],
  ['outcome', 'Outcome'],
  ['location', 'Location'],
];

const filled = (v) => typeof v === 'string' && v.trim() !== '';

// Shared section wrapper, so every section has the same heading structure.
function Section({ id, title, intro, children }) {
  return (
    <section className="tc-section" aria-labelledby={id}>
      <div className="container">
        <div className="tc-head tc-reveal">
          <h2 id={id}>{title}</h2>
          {intro && <p>{intro}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}

function Trust() {
  const {
    hero,
    companyProfile,
    registrations,
    metrics,
    capabilities,
    partners,
    selectedWork,
    testimonials,
    cta,
  } = credibility;

  const profileRows = Object.entries(companyProfile).filter(([, v]) => filled(v));
  const visiblePartners = partners.filter(
    (p) => p.permission && p.names && p.names.length > 0
  );
  const visibleTestimonials = testimonials.filter(
    (t) => t.permission && filled(t.quote) && filled(t.name)
  );

  return (
    <div className="tc-page">
      {/* Hero */}
      <header className="tc-hero">
        <div className="container tc-hero__inner">
          <p className="tc-eyebrow">{hero.eyebrow}</p>
          <h1>{hero.title}</h1>
          <p className="tc-hero__intro">{hero.intro}</p>
        </div>
      </header>

      {/* Company profile */}
      {profileRows.length > 0 && (
        <Section id="tc-profile-title" title="Company Profile">
          <dl className="tc-profile tc-reveal">
            {profileRows.map(([key, value]) => (
              <div className="tc-profile__row" key={key}>
                <dt>{profileLabels[key] ?? key}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {/* Registrations */}
      {registrations.length > 0 && (
        <Section id="tc-registrations-title" title="Registrations & Credentials">
          <div className="tc-cards">
            {registrations.map((r, i) => (
              <article className="tc-card tc-reveal" key={i}>
                <h3>{r.name}</h3>
                {filled(r.detail) && <p>{r.detail}</p>}
              </article>
            ))}
          </div>
        </Section>
      )}

      {/* Capabilities (always shown) */}
      <Section
        id="tc-capabilities-title"
        title="Service Capabilities"
        intro="A portfolio spanning healthcare compliance, empanelment, equipment, facility support and technology."
      >
        <ul className="tc-list" role="list">
          {capabilities.map((c) => (
            <li className="tc-reveal" key={c}>
              {c}
            </li>
          ))}
        </ul>
      </Section>

      {/* Experience metrics */}
      {metrics.length > 0 && (
        <Section id="tc-metrics-title" title="Experience & Capabilities">
          <ul className="tc-metrics" role="list">
            {metrics.map((m, i) => (
              <li className="tc-metric tc-reveal" key={i}>
                <span className="tc-metric__value">{m.value}</span>
                <span className="tc-metric__label">{m.label}</span>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Partners */}
      {visiblePartners.length > 0 && (
        <Section
          id="tc-partners-title"
          title="Partners & Associations"
          intro="We work with relevant service providers, suppliers, technical partners and professionals where required to support our service capabilities."
        >
          <div className="tc-cards">
            {visiblePartners.map((p, i) => (
              <article className="tc-card tc-reveal" key={i}>
                <h3>{p.category}</h3>
                <ul className="tc-chips" role="list">
                  {p.names.map((n) => (
                    <li key={n}>{n}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>
      )}

      {/* Selected work */}
      {selectedWork.length > 0 && (
        <Section id="tc-work-title" title="Selected Work">
          <div className="tc-cards">
            {selectedWork.map((w, i) => (
              <article className="tc-card tc-reveal" key={i}>
                {filled(w.organisationType) && (
                  <p className="tc-card__meta">{w.organisationType}</p>
                )}
                <h3>{w.title}</h3>
                <dl className="tc-work">
                  {workFields
                    .filter(([key]) => filled(w[key]))
                    .map(([key, label]) => (
                      <div key={key}>
                        <dt>{label}</dt>
                        <dd>{w[key]}</dd>
                      </div>
                    ))}
                </dl>
              </article>
            ))}
          </div>
        </Section>
      )}

      {/* Client feedback */}
      {visibleTestimonials.length > 0 && (
        <Section id="tc-feedback-title" title="Client Feedback">
          <div className="tc-cards">
            {visibleTestimonials.map((t, i) => (
              <figure className="tc-card tc-quote tc-reveal" key={i}>
                <blockquote>
                  <p>{t.quote}</p>
                </blockquote>
                <figcaption>
                  {t.name}
                  {filled(t.organisation) && `, ${t.organisation}`}
                </figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      {/* CTA */}
      <aside className="tc-cta" aria-labelledby="tc-cta-title">
        <div className="container">
          <div className="tc-cta__inner tc-reveal">
            <h2 id="tc-cta-title">{cta.title}</h2>
            <p>{cta.text}</p>
            <Link to="/contact" className="tc-btn">
              {cta.button}
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default Trust;
