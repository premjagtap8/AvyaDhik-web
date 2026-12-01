import React from "react";
import "./HospitalHealthCare.css";
import Hero from "../../components/Hero/Hero";
import heroImage from "../../assets/images/HospitalAndHealthCareServices.png";

/* ---------- Inline SVG icons (no extra dependency needed) ---------- */
const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const Icons = {
  licensing: (
    <svg {...iconProps}>
      <path d="M28 6H14a3 3 0 0 0-3 3v30a3 3 0 0 0 3 3h20a3 3 0 0 0 3-3V15z" />
      <path d="M28 6v9h9" />
      <path d="M17 24h14M17 30h8" />
      <path d="M26 35l3 3 6-7" />
    </svg>
  ),
  insurance: (
    <svg {...iconProps}>
      <path d="M24 5l15 5v11c0 10-6.5 18-15 22C15.5 39 9 31 9 21V10z" />
      <path d="M16.5 24l5 5 10-11" />
    </svg>
  ),
  government: (
    <svg {...iconProps}>
      <path d="M24 5L6 14v4h36v-4z" />
      <path d="M10 22v14M19 22v14M29 22v14M38 22v14" />
      <path d="M6 40h36M8 36h32" />
    </svg>
  ),
  information: (
    <svg {...iconProps}>
      <circle cx="17" cy="15" r="5.5" />
      <circle cx="33" cy="17" r="4.5" />
      <path d="M6 38v-3a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v3" />
      <path d="M30 27h3a9 9 0 0 1 9 9v2" />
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

const serviceAreas = [
  {
    title: "Licensing & Regulatory Compliance",
    text: "Registration, renewals and compliance support (Form C, BMW, Fire, MPCB, ROHINI etc.).",
    icon: Icons.licensing,
    href: "#licensing-compliance",
  },
  {
    title: "Insurance & TPA Empanelment",
    text: "Application, documentation and coordination for insurance and TPA empanelment.",
    icon: Icons.insurance,
    href: "#insurance-tpa",
  },
  {
    title: "Government Scheme Empanelment",
    text: "Support for schemes such as MJPJAY, PM-JAY, ESIC, CGHS and other applicable schemes.",
    icon: Icons.government,
    href: "#government-schemes",
  },
  {
    title: "Hospital Information & Access Support",
    text: "Factual information about facilities, services and scheme availability (no medical advice).",
    icon: Icons.information,
    href: "#hospital-information",
  },
];

const HospitalHealthCare = () => {
  return (
    <section className="hhc" id="hospital-healthcare">
      {/* ---------- Hero (shared component, tuned in HospitalHealthCare.css) ---------- */}
      <div className="hhc__hero-wrap">
        <Hero
          tagline="Our Services"
          title={
            <>
              Hospital &amp;
              <br />
              Healthcare Services
            </>
          }
          text="Supporting healthcare establishments through documentation, coordination and operational assistance."
          image={heroImage}
          alt="Hospital corridor with healthcare staff walking"
          imagePosition="45% 55%"
        />
      </div>

      {/* ---------- Our Service Areas ---------- */}
      <div className="hhc__areas">
        <h2 className="hhc__heading">Our Service Areas</h2>

        <div className="hhc__grid">
          {serviceAreas.map((item) => (
            <article className="hhc__card" key={item.title}>
              <div className="hhc__card-head">
                <span className="hhc__card-icon">{item.icon}</span>
                <h3 className="hhc__card-title">{item.title}</h3>
              </div>
              <p className="hhc__card-text">{item.text}</p>
              <a
                className="hhc__card-arrow"
                href={item.href}
                aria-label={`Learn more about ${item.title}`}
              >
                {Icons.arrow}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HospitalHealthCare;