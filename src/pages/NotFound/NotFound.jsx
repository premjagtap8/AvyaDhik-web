import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './NotFound.css';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | AVYADHIK Healthcare Group';

    // Ask search engines not to index this page
    const robots = document.createElement('meta');
    robots.setAttribute('name', 'robots');
    robots.setAttribute('content', 'noindex');
    document.head.appendChild(robots);

    return () => {
      document.head.removeChild(robots);
    };
  }, []);

  return (
    <section className="nf-page">
      <div className="container nf-inner">
        <p className="nf-code">404</p>
        <h1>Page Not Found</h1>
        <p className="nf-text">
          The page you are looking for may have been moved, renamed or does not
          exist. You can return to the home page or explore our services.
        </p>

        <div className="nf-actions">
          <Link to="/" className="btn">
            Back to Home
          </Link>
          <Link to="/services/hospital-healthcare" className="btn btn--outline">
            Explore Our Services
          </Link>
        </div>

        <ul className="nf-links">
          <li><Link to="/about">About Us</Link></li>
          <li><Link to="/trust-credibility">Trust &amp; Credibility</Link></li>
          <li><Link to="/contact">Contact / Enquire</Link></li>
        </ul>
      </div>
    </section>
  );
}