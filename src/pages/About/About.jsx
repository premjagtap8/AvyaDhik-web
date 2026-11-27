import { Link } from 'react-router-dom';
import './About.css';

const pillars = ['Care', 'Equipment', 'Technology', 'Wellbeing'];

// Simple line icons, drawn inline so no icon library is needed.
const icons = {
  Care: <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />,
  Equipment: <path d="M4 8h16v11H4zM9 8V5h6v3M12 11v5M9.5 13.5h5" />,
  Technology: <path d="M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" />,
  Wellbeing: <path d="M5 19C5 10 11 5 20 5c0 9-5 14-13 14M5 19l8-8" />,
};

const philosophy = [
  {
    title: 'Care',
    text: 'Represents the people and facilities we aim to support.',
  },
  {
    title: 'Equipment',
    text: 'Represents the infrastructure and tools required to deliver services.',
  },
  {
    title: 'Technology',
    text: 'Represents the systems and digital solutions that help organisations function efficiently.',
  },
  {
    title: 'Wellbeing',
    text: 'Represents the broader objective of supporting better environments, services and experiences.',
  },
];

const portfolio = [
  {
    id: 'healthcare',
    title: 'Hospital & Healthcare Services',
    text: 'Regulatory documentation, licensing assistance, empanelment coordination and healthcare information services.',
    to: '/services/hospital-healthcare',
  },
  {
    id: 'facility',
    title: 'Care, Equipment & Facility Support',
    text: 'Care-provider information, recruitment assistance, medical equipment supply and maintenance, and facility support.',
    to: '/services/care-equipment-facility',
  },
  {
    id: 'digital',
    title: 'Digital & Technology Services',
    text: 'ERP, business software, web development, digital marketing and communication solutions.',
    to: '/services/digital-technology',
  },
];

// Scrolls without changing the URL, so it works with any router.
function scrollToPortfolio() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document
    .getElementById('about-portfolio')
    ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
}

export default function About() {
  return (
    <div className="about">
      {/* Page hero */}
      <section className="about-hero" aria-labelledby="about-title">
        <div className="container about-hero__inner">
          <p className="about-eyebrow">About Us</p>
          <h1 id="about-title">About AVYADHIK Healthcare Group</h1>
          <ul className="about-hero__tagline" role="list">
            {pillars.map((word) => (
              <li key={word}>{word}.</li>
            ))}
          </ul>
          <p className="about-hero__text">
            AVYADHIK Healthcare Group is a multi-service organisation bringing
            together capabilities across healthcare services, equipment and
            facility support, and digital technology. Our portfolio is designed
            to address a range of requirements associated with healthcare
            establishments, care providers, businesses and individuals. From
            regulatory and empanelment assistance to equipment, facility support
            and technology solutions, we work across services that help
            organisations manage their operational requirements.
          </p>
          <div className="about-hero__actions">
            <Link to="/contact" className="about-btn about-btn--primary">
              Contact Us
            </Link>
            <button
              type="button"
              className="about-btn about-btn--ghost"
              onClick={scrollToPortfolio}
            >
              Explore Our Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-section" aria-labelledby="about-who-title">
        <div className="container about-who">
          <header className="about-reveal">
            <p className="about-eyebrow">Who We Are</p>
            <h2 id="about-who-title">A Group Built Around Connected Services</h2>
          </header>
          <p className="about-who__text about-reveal">
            Healthcare and business operations often require access to multiple
            services, suppliers, systems and support providers. AVYADHIK
            Healthcare Group brings together a diverse range of services under a
            common platform, enabling clients to explore and access support
            across different requirements. Our focus is on practical solutions,
            organised coordination and building service capabilities that
            address evolving requirements across healthcare and business
            environments.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="about-section about-section--tint" aria-label="Vision and mission">
        <div className="container about-vm">
          <article className="about-vm__card about-reveal">
            <h2>Our Vision</h2>
            <p>
              To build a connected ecosystem of services, infrastructure and
              technology that supports healthcare establishments, care
              providers, businesses and individuals.
            </p>
          </article>
          <article className="about-vm__card about-reveal">
            <h2>Our Mission</h2>
            <p>
              To simplify access to healthcare-related services, equipment,
              operational support and technology through practical solutions,
              organised coordination and responsible business practices.
            </p>
          </article>
        </div>
      </section>

      {/* Philosophy (bento grid) */}
      <section className="about-section" aria-labelledby="about-philosophy-title">
        <div className="container">
          <div className="about-head about-reveal">
            <p className="about-eyebrow">Our Philosophy</p>
            <h2 id="about-philosophy-title">Care. Equipment. Technology. Wellbeing.</h2>
          </div>

          <ul className="about-philosophy" role="list">
            {philosophy.map((item) => (
              <li className="about-philosophy__item about-reveal" key={item.title}>
                <svg
                  className="about-philosophy__icon"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  {icons[item.title]}
                </svg>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Portfolio summary */}
      <section
        id="about-portfolio"
        className="about-section about-section--tint"
        aria-labelledby="about-portfolio-title"
      >
        <div className="container">
          <div className="about-head about-reveal">
            <p className="about-eyebrow">Our Portfolio</p>
            <h2 id="about-portfolio-title">Three Connected Portfolios</h2>
          </div>

          <ul className="about-portfolio" role="list">
            {portfolio.map((item, index) => (
              <li className="about-reveal" key={item.id}>
                <Link
                  to={item.to}
                  className="about-portfolio__card"
                  aria-labelledby={`about-${item.id}-title`}
                  aria-describedby={`about-${item.id}-text`}
                >
                  <span className="about-portfolio__number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="about-portfolio__body">
                    <h3 id={`about-${item.id}-title`}>{item.title}</h3>
                    <p id={`about-${item.id}-text`}>{item.text}</p>
                    <span className="about-portfolio__link" aria-hidden="true">
                      Learn more <span className="about-portfolio__arrow">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta" aria-labelledby="about-cta-title">
        <div className="container">
          <div className="about-cta__inner about-reveal">
            <h2 id="about-cta-title">Let&apos;s Discuss Your Requirements</h2>
            <p>
              We would be happy to hear from you and explore how we may be able to
              assist.
            </p>
            <Link to="/contact" className="about-btn about-btn--light">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
