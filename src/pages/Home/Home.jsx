import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import Services from '../../components/Services/Services';
import heroImage from '../../assets/images/HeroSectionImage.png';
import './Home.css';

/* ---------- Inline SVG icons (no extra dependency needed) ---------- */
const iconProps = {
  viewBox: '0 0 48 48',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
};

const Icons = {
  hospital: (
    <svg {...iconProps}>
      <path d="M10 42V10h20v32M30 20h8v22M6 42h36" />
      <path d="M20 14v8M16 18h8M16 29h8M16 35h8" />
    </svg>
  ),
  nursingHome: (
    <svg {...iconProps}>
      <path d="M6 22L24 8l18 14" />
      <path d="M10 20v22h28V20" />
      <path d="M24 26v10M19 31h10" />
    </svg>
  ),
  diagnostic: (
    <svg {...iconProps}>
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="6" />
      <path d="M24 8v6M24 34v6M8 24h6M34 24h6" />
    </svg>
  ),
  eldercare: (
    <svg {...iconProps}>
      <circle cx="17" cy="15" r="5.5" />
      <circle cx="33" cy="17" r="4.5" />
      <path d="M6 38v-3a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v3" />
      <path d="M30 27h3a9 9 0 0 1 9 9v2" />
    </svg>
  ),
  pharma: (
    <svg {...iconProps}>
      <rect x="6" y="17" width="36" height="14" rx="7" transform="rotate(-35 24 24)" />
      <path d="M24 17v14" transform="rotate(-35 24 24)" />
    </svg>
  ),
  other: (
    <svg {...iconProps}>
      <rect x="5" y="7" width="38" height="26" rx="3" />
      <path d="M17 41h14M24 33v8" />
      <path d="M24 14v8M20 18h8" />
    </svg>
  ),
  understand: (
    <svg {...iconProps}>
      <circle cx="24" cy="24" r="16" />
      <circle cx="24" cy="24" r="9" />
      <circle cx="24" cy="24" r="2.5" />
    </svg>
  ),
  coordinate: (
    <svg {...iconProps}>
      <circle cx="24" cy="24" r="6" />
      <circle cx="24" cy="24" r="13" />
      <path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2" />
    </svg>
  ),
  support: (
    <svg {...iconProps}>
      <path d="M24 5l15 5v11c0 10-6.5 18-15 22C15.5 39 9 31 9 21V10z" />
      <path d="M16.5 24l5 5 10-11" />
    </svg>
  ),
  arrow: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 5l7 7-7 7" />
    </svg>
  ),
};

const audiences = [
  { label: 'Hospitals', icon: Icons.hospital },
  { label: 'Nursing Homes', icon: Icons.nursingHome },
  { label: 'Diagnostic & Imaging Centres', icon: Icons.diagnostic },
  { label: 'Eldercare Providers', icon: Icons.eldercare },
  { label: 'Pharma Businesses', icon: Icons.pharma },
  { label: 'Other Healthcare Businesses', icon: Icons.other },
];

const steps = [
  {
    title: 'Understand',
    text: 'Your requirements and priorities',
    icon: Icons.understand,
  },
  {
    title: 'Coordinate',
    text: 'The right resources, partners and processes',
    icon: Icons.coordinate,
  },
  {
    title: 'Support',
    text: 'Implementation, compliance and ongoing assistance',
    icon: Icons.support,
  },
];

export default function Home() {
  return (
    <div className="home">
      <Hero
        tagline="Care. Equipment. Technology. Wellbeing."
        title={<>Supporting<br />Healthcare.<br />Connecting Solutions.</>}
        text="A healthcare services group bringing together specialised services across compliance, equipment, facility support and digital technology."
        image={heroImage}
        alt="Doctor, nurse and healthcare professional reviewing information on a tablet"
      >
        <a href="#services" className="heroo__btn heroo__btn--primary">
          <span>Explore Our Services</span>
          <svg className="heroo__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor"
              strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
        <Link to="/contact" className="heroo__btn heroo__btn--secondary">
          <svg className="heroo__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25c1.1.37 2.3.57 3.6.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.6 21 3 13.4 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.6a1 1 0 0 1-.25 1l-2.2 2.2z"
              fill="currentColor" />
          </svg>
          <span>Contact Us</span>
        </Link>
      </Hero>

      <Services />

      {/* ---------- Who We Work With ---------- */}
      <section className="home__block" aria-labelledby="who-title">
        <div className="container">
          <div className="home__who">
            <h2 className="home__label home__who-title" id="who-title">
              Who We
              <br />
              Work With
            </h2>
            <ul className="home__who-list">
              {audiences.map((item) => (
                <li className="home__who-item" key={item.label}>
                  <span className="home__who-icon">{item.icon}</span>
                  <span className="home__who-label">{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ---------- Our Approach ---------- */}
      <section className="home__block" aria-labelledby="approach-title">
        <div className="container">
          <div className="home__approach">
            <div className="home__approach-intro">
              <h2 className="home__label" id="approach-title">
                Our Approach
              </h2>
              <p className="home__approach-text">
                A simple, collaborative and outcome-focused way of working.
              </p>
            </div>

            <ol className="home__steps">
              {steps.map((step, index) => (
                <Fragment key={step.title}>
                  <li className="home__step">
                    <span className="home__step-icon">{step.icon}</span>
                    <div>
                      <div className="home__step-head">
                        <span className="home__step-num" aria-hidden="true">
                          {index + 1}
                        </span>
                        <h3 className="home__step-title">{step.title}</h3>
                      </div>
                      <p className="home__step-text">{step.text}</p>
                    </div>
                  </li>
                  {index < steps.length - 1 && (
                    <li className="home__step-arrow" aria-hidden="true">
                      {Icons.arrow}
                    </li>
                  )}
                </Fragment>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ---------- Let's Discuss Your Requirements ---------- */}
      <section className="home__block home__block--end" aria-labelledby="cta-title">
        <div className="container">
          <div className="home__cta">
            <div>
              <h2 id="cta-title">Let&rsquo;s Discuss Your Requirements</h2>
              <p className="home__cta-text">
                Tell us about your needs, and our team will connect with you.
              </p>
            </div>
            <Link to="/contact" className="btn btn--light">
              <span>Enquire Now</span>
              <span className="home__cta-icon">{Icons.arrow}</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}