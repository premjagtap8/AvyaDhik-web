import { useRef } from 'react';
import { Link } from 'react-router-dom';
import heroImage from '../../assets/images/Hero.webp';
import './Hero.css';

// Short, scannable version of the services named in the paragraph below.
const SERVICES = [
  'Healthcare licensing',
  'Hospital empanelment',
  'Healthcare support',
  'Medical & facility equipment',
  'Technology & digital',
];

// Maximum image tilt, in degrees.
const MAX_TILT = 5;

export default function Hero() {
  const frameRef = useRef(null);

  // Writes CSS variables directly, so pointer movement causes no React re-renders.
  const handlePointerMove = (event) => {
    const frame = frameRef.current;
    if (!frame || event.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Measure the untransformed parent so the tilt does not skew the reading.
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;

    frame.style.setProperty('--tilt-x', `${(-y * MAX_TILT).toFixed(2)}deg`);
    frame.style.setProperty('--tilt-y', `${(x * MAX_TILT).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    frameRef.current?.style.removeProperty('--tilt-x');
    frameRef.current?.style.removeProperty('--tilt-y');
  };

  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">AVYADHIK HEALTHCARE GROUP</p>
          <h1 id="hero-title" className="hero__title">
            Care. Equipment. <span>Technology. Wellbeing.</span>
          </h1>
          <p className="hero__subtitle">Supporting Healthcare. Connecting Solutions.</p>
          <p className="hero__text">
            AVYADHIK Healthcare Group brings together specialised services across
            healthcare licensing, hospital empanelment, healthcare support, medical
            and facility equipment, technology and digital solutions. We work with
            hospitals, nursing homes, maternity homes, diagnostic centres,
            healthcare professionals, businesses and individuals to help them
            access the services, infrastructure and technology they need.
          </p>

          <div className="hero__actions">
            <Link to="/services/hospital-healthcare" className="btn btn--primary">
              Explore Our Services
            </Link>
            <Link to="/contact" className="btn btn--outline">
              Contact Us
            </Link>
          </div>

          <ul className="hero__services" aria-label="Service areas">
            {SERVICES.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div
          className="hero__media"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="hero__frame" ref={frameRef}>
            <img
              src={heroImage}
              alt="Illustration of three connected layers representing care, equipment and technology services"
              width="1254"
              height="1254"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
