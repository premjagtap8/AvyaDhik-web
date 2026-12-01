import React from "react";
import "./DigitalTechnology.css";
import Hero from "../../components/Hero/Hero";
import heroImage from "../../assets/images/DigitalAndTechnologyServicesImage.png";

/* ---------- Inline SVG icons (no extra dependency needed) ---------- */
const iconProps = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const Icons = {
  erp: (
    <svg {...iconProps}>
      <rect x="5" y="7" width="38" height="26" rx="3" />
      <path d="M17 41h14M24 33v8" />
      <path d="M24 14v8M20 18h8" />
    </svg>
  ),
  web: (
    <svg {...iconProps}>
      <path d="M17 13L6 24l11 11" />
      <path d="M31 13l11 11-11 11" />
      <path d="M27 9l-6 30" />
    </svg>
  ),
  marketing: (
    <svg {...iconProps}>
      <path d="M6 20v8a2 2 0 0 0 2 2h6l16 9V9l-16 9H8a2 2 0 0 0-2 2z" />
      <path d="M14 30l3 10h5l-3-9" />
      <path d="M36 18c2.5 1.5 4 3.5 4 6s-1.5 4.5-4 6" />
    </svg>
  ),
  print: (
    <svg {...iconProps}>
      <rect x="8" y="6" width="24" height="34" rx="2" />
      <path d="M32 14h6a2 2 0 0 1 2 2v22a2 2 0 0 1-2 2H14" />
      <path d="M14 14h12M14 21h12M14 28h7" />
    </svg>
  ),
};

const serviceAreas = [
  {
    title: "ERP & Business Software",
    icon: Icons.erp,
    items: [
      "Hospital Management System",
      "Pharmacy Management Software",
      "Eldercare & Facility Management",
      "Custom ERP & Business Software",
      "Workforce & Attendance Management",
    ],
  },
  {
    title: "Website Design & Development",
    icon: Icons.web,
    items: [
      "Corporate & business websites",
      "Landing pages & web applications",
      "E-commerce development",
      "Website maintenance",
      "SEO & Google Business Profile",
    ],
  },
  {
    title: "Digital Marketing",
    icon: Icons.marketing,
    items: [
      "Digital strategy & campaigns",
      "Social media management",
      "Search engine optimisation",
      "Online advertising",
      "Content development",
    ],
  },
  {
    title: "Traditional Marketing & Business Communication",
    icon: Icons.print,
    items: [
      "Brochures, business profiles",
      "Presentations & print materials",
      "Branding & communication material",
      "Outdoor & local marketing support",
    ],
  },
];

const DigitalTechnology = () => {
  return (
    <section className="dt" id="digital-technology">
      {/* ---------- Hero (shared component, styled from DigitalTechnology.css) ---------- */}
      <Hero
        tagline="Our Services"
        title={
          <>
            Digital &amp;
            <br />
            Technology Services
          </>
        }
        text="Technology, software and communication solutions that support business operations and growth."
        image={heroImage}
        alt="Laptop displaying business analytics dashboards and charts"
        /* Hero.jsx applies this inline, so it must be set here, not in CSS.
           Pushes the crop toward the laptop and away from the plant/phone. */
        imagePosition="75% 50%"
      />

      {/* ---------- Our Service Areas ---------- */}
      <div className="dt__areas">
        <h2 className="dt__heading">Our Service Areas</h2>

        <div className="dt__grid">
          {serviceAreas.map((area) => (
            <article className="dt__card" key={area.title}>
              <header className="dt__card-head">
                <span className="dt__card-icon">{area.icon}</span>
                <h3 className="dt__card-title">{area.title}</h3>
              </header>

              <ul className="dt__list">
                {area.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DigitalTechnology;