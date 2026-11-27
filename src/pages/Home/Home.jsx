import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import './Home.css';

const portfolios = [
  {
    title: 'Hospital & Healthcare Services',
    text: 'Supporting healthcare establishments with regulatory documentation, licensing coordination, insurance and government scheme empanelment, and healthcare information services.',
    items: [
      'Licensing & Regulatory Compliance',
      'Insurance & TPA Empanelment',
      'Government Scheme Empanelment',
      'Hospital Information & Patient Assistance',
    ],
    button: 'Explore Healthcare Services',
    to: '/services/hospital-healthcare',
  },
  {
    title: 'Care, Equipment & Facility Support',
    text: 'Supporting care providers and healthcare establishments through care information, healthcare recruitment assistance, medical equipment supply and maintenance, and facility support.',
    items: [
      'Eldercare & Assisted Living Information',
      'Healthcare Recruitment Assistance',
      'Medical Equipment Supply',
      'Medical Equipment Maintenance & AMC',
      'Facility Equipment & Maintenance',
    ],
    button: 'Explore Support Services',
    to: '/services/care-equipment-facility',
  },
  {
    title: 'Digital & Technology Services',
    text: 'Technology, software, digital presence and business communication solutions designed to support healthcare establishments and businesses.',
    items: [
      'ERP & Business Software',
      'Website Development',
      'Digital Marketing',
      'Traditional Marketing & Business Communication',
    ],
    button: 'Explore Digital Services',
    to: '/services/digital-technology',
  },
];

const clients = [
  'Hospitals',
  'Nursing Homes',
  'Maternity Homes',
  'Clinics & Specialised Centres',
  'Diagnostic & Imaging Centres',
  'Healthcare Professionals',
  'Care Facilities',
  'Businesses & Institutions',
  'Individuals & Families',
];

const steps = [
  {
    no: '01',
    title: 'Understand',
    text: 'Understand the requirements, operational challenges and objectives.',
  },
  {
    no: '02',
    title: 'Coordinate',
    text: 'Identify, organise and coordinate appropriate services and solutions.',
  },
  {
    no: '03',
    title: 'Support',
    text: 'Support implementation, documentation, coordination and follow-up as applicable.',
  },
];

const reasons = [
  {
    title: 'Multiple Service Capabilities',
    text: 'A portfolio spanning healthcare compliance, empanelment, equipment, facility support and technology.',
  },
  {
    title: 'Requirement-Based Approach',
    text: 'Solutions and support based on specific requirements.',
  },
  {
    title: 'Practical Coordination',
    text: 'Assistance with documentation, sourcing, implementation, service coordination and communication.',
  },
  {
    title: 'Technology & Operational Focus',
    text: 'Software and digital solutions that support business processes, visibility and operational requirements.',
  },
];

// Fades elements in as they scroll into view. Content stays visible if
// JavaScript or IntersectionObserver is unavailable, or motion is reduced.
function useScrollReveal() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) return undefined;

    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          if (!isIntersecting) return;
          target.dataset.revealState = 'shown';
          observer.unobserve(target);
        });
      },
      { rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((element) => {
      // Only hide what is still below the screen, so nothing visible flickers.
      if (element.getBoundingClientRect().top < window.innerHeight) return;
      element.dataset.revealState = 'pending';
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      elements.forEach((element) => delete element.dataset.revealState);
    };
  }, []);
}

// Staggers items that appear together.
const delay = (index) => ({ '--reveal-delay': `${index * 80}ms` });

export default function Home() {
  useScrollReveal();

  return (
    <>
      <Hero />

      {/* Introduction */}
      <section className="home-section">
        <div className="container home-intro" data-reveal>
          <div>
            <p className="home-eyebrow">Healthcare. Infrastructure. Technology.</p>
            <h2>More than clinical services: the support behind them</h2>
          </div>
          <p className="home-intro__text">
            Healthcare establishments and businesses require more than just
            clinical services. They need regulatory support, infrastructure,
            equipment, operational systems, technology and dependable service
            partners. AVYADHIK Healthcare Group brings together a range of
            specialised services designed to support healthcare establishments,
            care providers and businesses across different operational
            requirements. Our portfolio combines healthcare services, equipment
            and facility support, and digital solutions under one group.
          </p>
        </div>
      </section>

      {/* Our Services */}
      <section className="home-section home-section--tint">
        <div className="container">
          <div className="home-head" data-reveal>
            <p className="home-eyebrow">Our Services</p>
            <h2>Three connected portfolios</h2>
          </div>

          <div className="home-cards">
            {portfolios.map((p, index) => (
              <article
                className="service-card"
                key={p.title}
                data-reveal
                style={delay(index)}
              >
                <h3>{p.title}</h3>
                <p className="service-card__text">{p.text}</p>
                <ul className="service-card__list">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <Link to={p.to} className="btn btn--outline service-card__btn">
                  {p.button}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="home-section">
        <div className="container">
          <div className="home-head" data-reveal>
            <p className="home-eyebrow">Who We Work With</p>
            <h2>Supporting a diverse range of healthcare and business needs</h2>
          </div>

          <ul className="home-chips" data-reveal>
            {clients.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Approach */}
      <section className="home-section home-section--tint">
        <div className="container">
          <div className="home-head" data-reveal>
            <p className="home-eyebrow">Our Approach</p>
            <h2>Practical Support. Connected Solutions.</h2>
            <p className="home-head__text">
              We believe that access to the right information, services,
              equipment and technology can make business processes simpler and
              more organised. Whether it is regulatory documentation,
              empanelment assistance, equipment requirements or technology
              implementation, we aim to provide a practical and organised
              approach to every engagement.
            </p>
          </div>

          <ol className="home-steps">
            {steps.map((s, index) => (
              <li className="step" key={s.no} data-reveal style={delay(index)}>
                <span className="step__no" aria-hidden="true">{s.no}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Why AVYADHIK */}
      <section className="home-section">
        <div className="container">
          <div className="home-head" data-reveal>
            <p className="home-eyebrow">Why AVYADHIK</p>
            <h2>A Connected Portfolio of Services</h2>
          </div>

          <div className="home-reasons">
            {reasons.map((r, index) => (
              <div className="reason" key={r.title} data-reveal style={delay(index)}>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Credibility teaser */}
      <section className="home-section home-section--tint">
        <div className="container">
          <div className="home-teaser" data-reveal>
            <p className="home-eyebrow">Trust &amp; Credibility</p>
            <h2>Our Capabilities &amp; Credentials</h2>
            <p className="home-teaser__text">
              We believe in transparent communication, clearly defined services
              and verifiable credentials. Explore our company profile,
              registrations, capabilities, service experience, partnerships and
              selected work as these details become available.
            </p>
            <Link to="/trust-credibility" className="btn btn--primary">
              View Our Credentials
            </Link>
          </div>
        </div>
      </section>

      {/* Home CTA */}
      <section className="home-cta">
        <div className="container">
          <div className="home-cta__inner" data-reveal>
            <h2>Let&apos;s Discuss Your Requirements</h2>
            <p>
              Whether you are a healthcare establishment, business, care provider
              or individual looking for assistance with a specific requirement, we
              would be happy to hear from you. Get in touch with AVYADHIK
              Healthcare Group to discuss how we may be able to assist.
            </p>
            <div className="home-cta__actions">
              <Link to="/contact" className="btn btn--light">
                Enquire With Us
              </Link>
              <Link to="/contact" className="btn btn--ghost">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}