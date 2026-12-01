import { Link } from "react-router-dom";
import "./Services.css";

import hospitalImg from "../../assets/images/OurServicesFirstImages.png";
import careImg from "../../assets/images/OurServicesSecondImage.png";
import digitalImg from "../../assets/images/OurServiceThirdImage.png";

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const HospitalIcon = () => (
  <svg {...iconProps}>
    <path d="M3 21h18" />
    <path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16" />
    <path d="M12 7v6M9 10h6" />
    <path d="M10 21v-4h4v4" />
  </svg>
);

const CareIcon = () => (
  <svg {...iconProps}>
    <path d="M5 3H4v6a5 5 0 0 0 10 0V3h-1" />
    <path d="M9 14v2a5 5 0 0 0 10 0v-2" />
    <circle cx="19" cy="11.5" r="2.5" />
  </svg>
);

const DigitalIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="4" width="18" height="13" rx="2" />
    <path d="M8 21h8M12 17v4" />
  </svg>
);

const services = [
  {
    id: "hospital",
    image: hospitalImg,
    imageAlt: "Modern hospital building",
    Icon: HospitalIcon,
    title: ["Hospital &", "Healthcare Services"],
    description:
      "Licensing, compliance, insurance empanelment, government schemes and healthcare information support.",
    link: "/services/hospital-healthcare",
  },
  {
    id: "care",
    image: careImg,
    imageAlt: "Patient room with hospital bed and medical equipment",
    Icon: CareIcon,
    title: ["Care, Equipment &", "Facility Support"],
    description:
      "Eldercare information, nurse recruitment assistance, medical equipment, maintenance and facility support.",
    link: "/services/care-equipment-facility",
  },
  {
    id: "digital",
    image: digitalImg,
    imageAlt: "Laptop showing a healthcare analytics dashboard",
    Icon: DigitalIcon,
    title: ["Digital &", "Technology Services"],
    description:
      "Healthcare, pharma and care home software (ERP), business systems, web solutions and marketing support.",
    link: "/services/digital-technology",
  },
];

function Services() {
  return (
    <section className="services" id="services" aria-labelledby="services-heading">
      <div className="services__container">
        <header className="services__header">
          <h2 className="services__heading" id="services-heading">
            Our Service Portfolios
          </h2>
          <p className="services__subheading">
            Integrated services for healthcare establishments, care providers and
            businesses.
          </p>
        </header>

        <div className="services__grid">
          {services.map(({ id, image, imageAlt, Icon, title, description, link }) => (
            <article className="service-card" key={id}>
              <div className="service-card__media">
                <img src={image} alt={imageAlt} loading="lazy" />
              </div>

              <div className="service-card__body">
                <div className="service-card__head">
                  <span className="service-card__icon">
                    <Icon />
                  </span>
                  <h3 className="service-card__title">
                    <span>{title[0]} </span>
                    <span>{title[1]}</span>
                  </h3>
                </div>

                <p className="service-card__text">{description}</p>

                <Link
                  className="service-card__link"
                  to={link}
                  aria-label={`Explore ${title.join(" ")}`}
                >
                  Explore Services <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;