import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../../assets/AVYADHIK_Logo_High_Resolution.png';
import './Navbar.css';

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
            The "Care | Equipment | Technology | Wellbeing" line is part of the
            PNG itself, so it can only be made readable by rendering the logo
            larger. Size is controlled in Navbar.css (.navbar__logo-img).
            eager + high priority = the logo is never lazy / blurry on first paint.
          */}
          <img
            src={logo}
            alt="AVYADHIK Healthcare Group - Care, Equipment, Technology, Wellbeing"
            className="navbar__logo-img"
            decoding="async"
            loading="eager"
            fetchPriority="high"
          />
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