import { useState, useEffect, useRef, useCallback } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import './Navbar.css';

// Files in /public are served from the site root, so no import is needed.
// Source file: avyadhik-web/public/icon-512.png
const LOGO_SRC = '/icon-512.png';

const serviceLinks = [
  { label: 'Hospital & Healthcare Services', to: '/services/hospital-healthcare' },
  { label: 'Care, Equipment & Facility Support', to: '/services/care-equipment-facility' },
  { label: 'Digital & Technology Services', to: '/services/digital-technology' },
];

// Keep these in sync with the 900px breakpoint in Navbar.css.
// All visual sizing (including the mockup scale unit --u) lives in the CSS.
const MOBILE_QUERY = '(max-width: 900px)';
const HOVER_QUERY = '(min-width: 901px) and (hover: hover)';

// Envelope icon (the reference shows a mail icon, not a notepad/list icon)
const EnquireIcon = () => (
  <svg
    className="navbar__cta-icon"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
    <path d="M3.5 7.5 12 13.5l8.5-6" />
  </svg>
);

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const dropdownRef = useRef(null);
  const dropdownBtnRef = useRef(null);
  const toggleRef = useRef(null);
  const location = useLocation();

  const closeAll = useCallback(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, []);

  // Close menus whenever the route changes
  useEffect(() => {
    closeAll();
  }, [location.pathname, closeAll]);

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

  // Compact the header + add a shadow once the page is scrolled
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
      if (!e.matches) closeAll();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [closeAll]);

  // Lock page scroll while the mobile menu is open.
  // Padding replaces the scrollbar width so the page doesn't jump sideways.
  useEffect(() => {
    if (!menuOpen || !window.matchMedia(MOBILE_QUERY).matches) return undefined;
    const { body, documentElement } = document;
    const prevOverflow = body.style.overflow;
    const prevPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPadding;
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

  // Desktop: close the dropdown when keyboard focus leaves it entirely
  const handleDropdownBlur = (e) => {
    if (!canHover()) return;
    if (!e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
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

  // Any link tapped inside the menu closes it (also covers re-clicking the current page)
  const handleMenuClick = (e) => {
    if (e.target.closest('a')) closeAll();
  };

  const isServicesActive = location.pathname.startsWith('/services');

  return (
    <header
      ref={headerRef}
      className={`navbar${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-menu-open' : ''}`}
    >
      {/* Keyboard users can jump past the navigation */}
      <a href="#main-content" className="navbar__skip">Skip to content</a>

      <div className="navbar__inner">
        <Link to="/" className="navbar__logo" aria-label="AVYADHIK Healthcare Group home">
          {/*
            Logo from public/icon-512.png (512x512 source). width/height reserve
            space so the header never jumps while loading; the displayed size is
            set in Navbar.css (--logo-h). alt is empty because the link already
            has an aria-label.
          */}
          <img
            src={LOGO_SRC}
            alt=""
            className="navbar__logo-img"
            width="512"
            height="512"
            decoding="async"
            loading="eager"
            fetchPriority="high"
          />

          {/* Real text beside the logo, so it is always sharp and readable */}
          <span className="navbar__brand" aria-hidden="true">
            <span className="navbar__brand-name">AVYADHIK</span>
            <span className="navbar__brand-sub">Healthcare Group</span>
          </span>
        </Link>

        <button
          ref={toggleRef}
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          onClick={handleMenuClick}
        >
          <ul className="navbar__list">
            <li>
              <NavLink to="/" end className="navbar__link">Home</NavLink>
            </li>
            <li>
              <NavLink to="/about" className="navbar__link">About</NavLink>
            </li>

            <li
              className="navbar__dropdown"
              ref={dropdownRef}
              onPointerEnter={handlePointerEnter}
              onPointerLeave={handlePointerLeave}
              onBlur={handleDropdownBlur}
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
                Services
                <span className={`navbar__caret ${servicesOpen ? 'is-open' : ''}`} aria-hidden="true" />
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
              <NavLink to="/contact" className="navbar__link">Contact</NavLink>
            </li>
          </ul>

          <Link to="/contact" className="navbar__cta">
            <EnquireIcon />
            Enquire Now
          </Link>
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
