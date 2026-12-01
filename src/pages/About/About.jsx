import { Link } from 'react-router-dom';
import Hero from '../../components/Hero/Hero';
import heroImage from '../../assets/images/AboutUsSectionImage.png';
import './About.css';

// Shared wrapper so every icon has the same line style
const Icon = ({ children, viewBox = '0 0 48 48' }) => (
  <svg
    className="about__icon"
    viewBox={viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    {children}
  </svg>
);

const TargetIcon = () => (
  <Icon>
    <path d="M30.5 7.8A19 19 0 1 0 40.2 17.5" />
    <path d="M26.5 14.3a11.5 11.5 0 1 0 7.2 7.2" />
    <circle cx="23" cy="25" r="4" />
    <path d="M23 25 38 10M34 8v6h6l5-5h-5V4z" />
  </Icon>
);

const RocketIcon = () => (
  <Icon>
    <path d="M17 28c3-11 12-21 27-24-2 15-11 24-23 28z" />
    <circle cx="32" cy="16" r="3.5" />
    <path d="M20 20h-8l-7 9 11 1M28 29v7l-9 7-1-12" />
    <path d="M11 34c-5 1-7 5-7 10 5 0 9-2 10-7" />
  </Icon>
);

const LotusIcon = () => (
  <Icon viewBox="0 0 64 48">
    <path d="M32 5c-8 7-11 14-10 21 1 6 5 11 10 13 5-2 9-7 10-13 1-7-2-14-10-21z" />
    <path d="M22 28c-3-7-7-11-12-13-2 12 5 22 22 24M42 28c3-7 7-11 12-13 2 12-5 22-22 24" />
    <path d="M14 30c-4-1-8 0-11 1 4 9 15 13 29 8M50 30c4-1 8 0 11 1-4 9-15 13-29 8" />
  </Icon>
);

const HospitalIcon = () => (
  <Icon>
    <path d="M15 44V5h18v39M15 17H5v27h38V17H33" />
    <path d="M24 10v8M20 14h8M21 44v-8h6v8" />
    <path d="M21 25h.1M27 25h.1M21 30h.1M27 30h.1M10 24h.1M10 30h.1M10 36h.1M38 24h.1M38 30h.1M38 36h.1" />
  </Icon>
);

const StethoscopeIcon = () => (
  <Icon>
    <path d="M12 6H8v13a10 10 0 0 0 20 0V6h-4" />
    <path d="M18 29v5a9 9 0 0 0 18 0v-6" />
    <circle cx="36" cy="22" r="6" />
  </Icon>
);

const MonitorIcon = () => (
  <Icon>
    <rect x="4" y="7" width="40" height="28" rx="3" />
    <path d="M21 35l-2 8M27 35l2 8M14 43h20" />
    <path d="M19 24c0-6 4-8 10-8 0 6-4 9-10 8zM19 25l5-4" />
  </Icon>
);

// Each text is split into the exact lines shown in the reference design.
// On desktop every line is its own row; on phones the lines flow as a
// normal paragraph (see .about__line in About.css).
const purposeCards = [
  {
    title: 'Our Vision',
    Graphic: TargetIcon,
    lines: [
      'To build a connected',
      'ecosystem of services',
      'that supports healthcare',
      'establishments, care',
      'providers and businesses.',
    ],
  },
  {
    title: 'Our Mission',
    Graphic: RocketIcon,
    lines: [
      'To simplify access to',
      'healthcare-related services,',
      'equipment, operational',
      'support and technology.',
    ],
  },
  {
    title: 'Our Philosophy',
    Graphic: LotusIcon,
    lines: [
      'Care, Equipment,',
      'Technology and Wellbeing',
      '\u2014 for better services,',
      'environments and',
      'experiences.',
    ],
  },
];

// Routes match the Services dropdown in Navbar.jsx
const portfolioCards = [
  {
    lines: ['Hospital &', 'Healthcare Services'],
    Graphic: HospitalIcon,
    to: '/services/hospital-healthcare',
  },
  {
    lines: ['Care, Equipment &', 'Facility Support'],
    Graphic: StethoscopeIcon,
    to: '/services/care-equipment-facility',
  },
  {
    lines: ['Digital &', 'Technology Services'],
    Graphic: MonitorIcon,
    to: '/services/digital-technology',
  },
];

// Renders an array of lines; the trailing space keeps the words apart
// when the lines flow together on small screens.
const Lines = ({ lines }) =>
  lines.map((line) => (
    <span key={line} className="about__line">
      {line}{' '}
    </span>
  ));

export default function About() {
  return (
    // id is the target of the Navbar's "Skip to content" link
    <main id="main-content" className="about">
      {/* ---------- Hero (shared component, same ring as Home) ---------- */}
      <Hero
        tagline="About Us"
        title={<>A Group Built Around<br />Connected Services.</>}
        text="AVYADHIK Healthcare Group is a multi-service organisation bringing together capabilities across healthcare services, equipment and facility support, and digital technology."
        image={heroImage}
        alt="AVYADHIK Healthcare Group signage on a glass-fronted building"
        imagePosition="70% center"
      />

      {/* ---------- Our Purpose ---------- */}
      <section className="about__section about__purpose" aria-labelledby="purpose-title">
        <div className="about__container">
          <h2 id="purpose-title" className="about__heading">Our Purpose</h2>

          <ul className="about__grid">
            {purposeCards.map(({ title, lines, Graphic }) => (
              <li key={title} className="about__card about__purpose-card">
                <span className="about__icon-box">
                  <Graphic />
                </span>
                <h3 className="about__card-title">{title}</h3>
                <p className="about__card-text">
                  <Lines lines={lines} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ---------- Our Portfolio ---------- */}
      <section className="about__section about__portfolio" aria-labelledby="portfolio-title">
        <div className="about__container">
          <h2 id="portfolio-title" className="about__heading">Our Portfolio</h2>

          <ul className="about__grid">
            {portfolioCards.map(({ lines, to, Graphic }) => (
              <li key={to}>
                <Link to={to} className="about__card about__portfolio-card">
                  <span className="about__icon-box">
                    <Graphic />
                  </span>
                  <h3 className="about__portfolio-title">
                    <Lines lines={lines} />
                  </h3>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}