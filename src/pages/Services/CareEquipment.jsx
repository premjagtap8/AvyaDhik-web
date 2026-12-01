import React from "react";
import "./CareEquipment.css";
import Hero from "../../components/Hero/Hero"; // <-- adjust to wherever your shared Hero.jsx lives
import heroImage from "../../assets/images/CareEquipmentImage.png";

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
  eldercare: (
    <svg {...iconProps}>
      <path d="M8 22v-7a4 4 0 0 1 4-4h24a4 4 0 0 1 4 4v7" />
      <path d="M5 30v-3a5 5 0 0 1 5-5h28a5 5 0 0 1 5 5v3z" />
      <path d="M5 30v6M43 30v6" />
      <path d="M12 22v-2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v2M25 22v-2a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v2" />
    </svg>
  ),
  recruitment: (
    <svg {...iconProps}>
      <circle cx="17" cy="15" r="5.5" />
      <circle cx="33" cy="17" r="4.5" />
      <path d="M6 38v-3a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v3" />
      <path d="M30 27h3a9 9 0 0 1 9 9v2" />
    </svg>
  ),
  supply: (
    <svg {...iconProps}>
      <path d="M4 7h6l5 22h21l4-16H12" />
      <circle cx="18" cy="38" r="2.5" />
      <circle cx="33" cy="38" r="2.5" />
      <path d="M24 16v9M19.5 20.5h9" />
    </svg>
  ),
  maintenance: (
    <svg {...iconProps}>
      <path d="M33 5a9 9 0 0 0-8 12L7 35a3.5 3.5 0 0 0 5 5l18-18a9 9 0 0 0 12-8l-6 5-5-1-1-5z" />
      <path d="M31 31l10 10M36 26l-3 3" />
      <path d="M8 8l8 8M5 11l6-6" />
    </svg>
  ),
  facility: (
    <svg {...iconProps}>
      <circle cx="24" cy="24" r="6" />
      <path d="M24 4v6M24 38v6M4 24h6M38 24h6M9.9 9.9l4.2 4.2M33.9 33.9l4.2 4.2M9.9 38.1l4.2-4.2M33.9 14.1l4.2-4.2" />
      <circle cx="24" cy="24" r="13" />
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
    title: "Eldercare & Assisted Living Information",
    text: "Information about old-age homes, assisted living and senior care options.",
    icon: Icons.eldercare,
    href: "#eldercare",
  },
  {
    title: "Healthcare Recruitment Assistance",
    text: "Initial candidate connection and CV sharing (hiring is by the employer).",
    icon: Icons.recruitment,
    href: "#recruitment",
  },
  {
    title: "Medical Equipment Supply",
    text: "Hospital furniture, patient care, critical care, diagnostic and OT equipment.",
    icon: Icons.supply,
    href: "#equipment-supply",
  },
  {
    title: "Equipment Maintenance & AMC",
    text: "Repairs, preventive maintenance, AMC and service coordination.",
    icon: Icons.maintenance,
    href: "#maintenance-amc",
  },
  {
    title: "Facility Equipment & Maintenance",
    text: "AC, water purification (RO) and other facility equipment \u2014 supply, installation and maintenance.",
    icon: Icons.facility,
    href: "#facility-equipment",
    wide: true,
  },
];

const CareEquipment = () => {
  return (
    <section className="ce" id="care-equipment-facility">
      {/* ---------- Hero (shared component: arc, ring and sizing come from Hero.css) ---------- */}
      <Hero
        tagline="Our Services"
        title={
          <>
            Care, Equipment &amp;
            <br />
            Facility Support
          </>
        }
        text="Supporting care providers and healthcare establishments through information, recruitment, equipment, maintenance and facility support."
        image={heroImage}
        alt="Modern hospital room with a patient bed and monitoring equipment"
        imagePosition="center"
      />

      {/* ---------- Our Service Areas ---------- */}
      <div className="ce__areas">
        <h2 className="ce__heading">Our Service Areas</h2>

        <div className="ce__grid">
          {serviceAreas.map((item) => (
            <article
              className={`ce__card${item.wide ? " ce__card--wide" : ""}`}
              key={item.title}
            >
              <span className="ce__card-icon">{item.icon}</span>

              <div className="ce__card-body">
                <h3 className="ce__card-title">{item.title}</h3>
                <p className="ce__card-text">{item.text}</p>
              </div>

              <a
                className="ce__card-arrow"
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

export default CareEquipment;