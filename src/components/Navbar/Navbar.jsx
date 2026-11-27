import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

// Files in /public are served from the site root, so no import is needed.
// Source file: avyadhik-web/public/icon-512.png
const LOGO_SRC = '/icon-512.png';

// The four words shown under the logo
const TAGLINE = ['Care', 'Equipment', 'Technology', 'Wellbeing'];

const serviceLinks = [
  { label: 'Hospital & Healthcare Services', to: '/services/hospital-healthcare' },
  { label: 'Care, Equipment & Facility Support', to: '/services/care-equipment-facility' },
  { label: 'Digital & Technology Services', to: '/services/digital-technology' },
];

// Keep these in sync with the 900px breakpoint in Navbar.css
const MOBILE_QUERY = '(max-width: 900px)';
const HOVER_QUERY = '(min-width: 901px) and (hover: hover)';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownBtnRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  // Close menus whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  // Close menus when clicking / tapping outside
  useEffect(() => {
    const handlePointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  // Escape closes the open dropdown / mobile menu and returns focus to its trigger
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        dropdownBtnRef.current?.focus();
      } else if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [servicesOpen, menuOpen]);

  // Add a shadow once the page is scrolled
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // If the viewport grows past the mobile breakpoint, reset the mobile menu
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const onChange = (e) => {
      if (!e.matches) {
        setMenuOpen(false);
        setServicesOpen(false);
      }
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    if (!menuOpen || !window.matchMedia(MOBILE_QUERY).matches) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  const canHover = () => window.matchMedia(HOVER_QUERY).matches;

  // Hover-to-open only for real mouse pointers on desktop (not touch)
  const handlePointerEnter = (e) => {
    if (e.pointerType === 'mouse' && canHover()) setServicesOpen(true);
  };
  const handlePointerLeave = (e) => {
    if (e.pointerType === 'mouse' && canHover()) setServicesOpen(false);
  };

  // A mouse click on desktop must not close a menu that hover just opened.
  // Keyboard activation (detail === 0) and touch still toggle normally.
  const handleServicesClick = (e) => {
    if (e.detail > 0 && canHover()) {
      setServicesOpen(true);
      return;
    }
    setServicesOpen((open) => !open);
  };

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      ref={headerRef}
      className={`navbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}
    >
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="AVYADHIK Healthcare Group home">
          {/*
            Logo comes from public/icon-512.png (512x512 source). The width and
            height attributes reserve space so the header never jumps while the
            image loads; the displayed size is set in Navbar.css (--logo-h).
          */}
          <img
            src={LOGO_SRC}
            alt="AVYADHIK Healthcare Group"
            className="navbar__logo-img"
            width="512"
            height="512"
            decoding="async"
            loading="eager"
            fetchPriority="high"
          />

          {/* Brand name, real text under the logo image */}
          <span className="navbar__brand-name" aria-hidden="true">AVYADHIK</span>

          {/*
            Real text (not part of the PNG) so it is always sharp and readable.
            The separators are drawn in CSS, so the markup stays clean.
            It sits inside the link, so clicking it also goes Home.
          */}
          <span className="navbar__tagline" aria-hidden="true">
            {TAGLINE.map((word) => (
              <span key={word} className="navbar__tagline-item">{word}</span>
            ))}
          </span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="primary-menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-menu"
          aria-label="Primary"
          className={`navbar__menu ${menuOpen ? 'is-open' : ''}`}
        >
          <ul className="navbar__list">
            <li>
              <NavLink to="/" end className="navbar__link">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" className="navbar__link">About Us</NavLink>
            </li>

            <li
              className="navbar__dropdown"
              ref={dropdownRef}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
            >
              <button
                ref={dropdownBtnRef}
                type="button"
                className={`navbar__link navbar__dropdown-btn ${isServicesActive ? 'active' : ''}`}
                onClick={handleServicesClick}
                aria-expanded={servicesOpen}
                aria-haspopup="true"
                aria-controls="services-submenu"
              >
                Our Services
                <span className={`navbar__caret ${servicesOpen ? 'is-open' : ''}`} aria-hidden="true">▾</span>
              </button>

              <ul
                id="services-submenu"
                className={`navbar__submenu ${servicesOpen ? 'is-open' : ''}`}
              >
                {serviceLinks.map((item) => (
                  <li key={item.to}>
                    <NavLink to={item.to} className="navbar__sublink">{item.label}</NavLink>
                  </li>
                ))}
              </ul>
            </li>

            <li>
              <NavLink to="/trust-credibility" className="navbar__link">Trust &amp; Credibility</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="navbar__cta">Contact / Enquire</NavLink>
            </li>
          </ul>
        </nav>
      </div>

      {/* Dims the page behind the mobile menu; tap to close */}
      <div
        className={`navbar__backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />
    </header>
  );
}
