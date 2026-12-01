import React from "react";
import "./Trust.css";
import Hero from "../../components/Hero/Hero"; // <-- adjust if your Hero lives elsewhere
import trustHero from "../../assets/images/TrustAndCredibility.png";

/* ---------- Inline SVG icons (no extra dependency needed) ---------- */
const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
};

const Icons = {
  regulatory: (
    <svg {...iconProps}>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
      <path d="M14 3v5h5" />
      <path d="M9 13l2 2 4-4" />
      <path d="M9 18h6" />
    </svg>
  ),
  empanelment: (
    <svg {...iconProps}>
      <path d="M6 3v6a4 4 0 0 0 8 0V3" />
      <path d="M5 3h2M13 3h2" />
      <path d="M10 13v2a4 4 0 0 0 8 0v-1" />
      <circle cx="18" cy="12" r="2" />
    </svg>
  ),
  equipment: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
    </svg>
  ),
  recruitment: (
    <svg {...iconProps}>
      <circle cx="12" cy="7" r="3" />
      <circle cx="5.5" cy="10" r="2.2" />
      <circle cx="18.5" cy="10" r="2.2" />
      <path d="M7 20v-2a5 5 0 0 1 10 0v2" />
      <path d="M1.5 18v-1a3.5 3.5 0 0 1 3.5-3.5M22.5 18v-1a3.5 3.5 0 0 0-3.5-3.5" />
    </svg>
  ),
  software: (
    <svg {...iconProps}>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="M6 11h3l1.5-3 2 5 1.5-2H18" />
    </svg>
  ),
  digital: (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  ),
  registrations: (
    <svg {...iconProps}>
      <circle cx="12" cy="9" r="6" />
      <path d="M9 9l2 2 4-4" />
      <path d="M8.5 14.5L7 22l5-3 5 3-1.5-7.5" />
    </svg>
  ),
  partners: (
    <svg {...iconProps}>
      <circle cx="12" cy="6" r="2.5" />
      <circle cx="5" cy="9" r="2" />
      <circle cx="19" cy="9" r="2" />
      <path d="M8 19v-2a4 4 0 0 1 8 0v2" />
      <path d="M2 18v-1a3 3 0 0 1 3-3M22 18v-1a3 3 0 0 0-3-3" />
      <path d="M5 12l-1 3M19 12l1 3" />
    </svg>
  ),
  selectedWork: (
    <svg {...iconProps}>
      <path d="M12 3l9 4.5-9 4.5-9-4.5z" />
      <path d="M3 12l9 4.5 9-4.5" />
      <path d="M3 16.5L12 21l9-4.5" />
    </svg>
  ),
};

const capabilities = [
  { title: "Regulatory Assistance", icon: Icons.regulatory },
  { title: "Empanelment Support", icon: Icons.empanelment },
  { title: "Equipment & AMC", icon: Icons.equipment },
  { title: "Recruitment Assistance", icon: Icons.recruitment },
  { title: "Software & ERP", icon: Icons.software },
  { title: "Digital Solutions", icon: Icons.digital },
];

const credentials = [
  {
    title: "Registrations",
    text: "Company, GST and other applicable registrations.",
    icon: Icons.registrations,
  },
  {
    title: "Partners",
    text: "Suppliers, technical and service partners (where applicable).",
    icon: Icons.partners,
  },
  {
    title: "Selected Work",
    text: "Healthcare, equipment and technology assignments.",
    icon: Icons.selectedWork,
  },
];

const Trust = () => {
  return (
    <section className="trust" id="trust-credibility">
      {/* ---------- Hero (reusable component, unchanged) ----------
          The wrapper div is only a styling hook: Trust.css re-skins
          the shared Hero into a full-width banner for this page only,
          so Home / About / Contact keep their own look. */}
      <div className="trust__hero-wrap">
        <Hero
          title={
            <>
              Trust. Transparency.
              <br />
              Capabilities.
            </>
          }
          text="Our organisational profile, credentials, capabilities and selected work."
          image={trustHero}
          alt="Doctor shaking hands with a business partner"
          imagePosition="center"
        />
      </div>

      {/* ---------- Our Capabilities ---------- */}
      <div className="trust__block">
        <h2 className="trust__heading">Our Capabilities</h2>
        <div className="trust__capabilities">
          {capabilities.map((item) => (
            <article className="trust__cap-card" key={item.title}>
              <span className="trust__cap-icon">{item.icon}</span>
              <h3 className="trust__cap-title">{item.title}</h3>
            </article>
          ))}
        </div>
      </div>

      {/* ---------- Credentials & Associations ---------- */}
      <div className="trust__block trust__block--credentials">
        <h2 className="trust__heading">Credentials &amp; Associations</h2>
        <div className="trust__credentials">
          {credentials.map((item) => (
            <article className="trust__cred-card" key={item.title}>
              <span className="trust__cred-icon">{item.icon}</span>
              <h3 className="trust__cred-title">{item.title}</h3>
              <p className="trust__cred-text">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trust;