import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ServicePage.css';

/*
  Expected data shape:
  {
    eyebrow, title, subtitle, intro,
    sections: [
      {
        id, title, heading?, text?,
        items?: [string],
        groups?: [{ title, text?, items?: [string] }],
        note?: string
      }
    ],
    cta: { title, text, button }
  }
*/

// Highlights the jump link of the section currently being read.
function useActiveSection(sections, navRef) {
  const [activeId, setActiveId] = useState(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      // A section is "current" once its top passes just below the sticky bar.
      const line = (navRef.current?.getBoundingClientRect().bottom ?? 0) + 24;
      let current = null;
      sections.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      });
      setActiveId(current);
    };

    // At most one measurement per animation frame
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [sections, navRef]);

  return activeId;
}

const scrollBehavior = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export default function ServicePage({ data }) {
  const location = useLocation();
  const navRef = useRef(null);
  const scrollerRef = useRef(null);
  const activeId = useActiveSection(data.sections, navRef);

  // Scroll to the section in the URL: on jump-link click and on direct visits.
  useEffect(() => {
    if (!location.hash) return undefined;

    const frame = requestAnimationFrame(() => {
      const target = document.getElementById(location.hash.slice(1));
      if (!target) return;
      target.focus({ preventScroll: true }); // keeps keyboard users in place
      target.scrollIntoView({ behavior: scrollBehavior() });
    });

    return () => cancelAnimationFrame(frame);
  }, [location.key, location.hash]);

  // Keep the active chip in view inside the swipeable bar (mobile).
  useEffect(() => {
    const scroller = scrollerRef.current;
    const link = scroller?.querySelector('[aria-current="location"]');
    if (!link) return;

    scroller.scrollTo({
      left: link.offsetLeft - (scroller.clientWidth - link.offsetWidth) / 2,
      behavior: scrollBehavior(),
    });
  }, [activeId]);

  return (
    <div className="sp">
      {/* Hero */}
      <section className="sp-hero" aria-labelledby="sp-title">
        <div className="container sp-hero__inner">
          <p className="sp-eyebrow">{data.eyebrow}</p>
          <h1 id="sp-title">{data.title}</h1>
          <p className="sp-hero__subtitle">{data.subtitle}</p>
          <p className="sp-hero__intro">{data.intro}</p>
        </div>
      </section>

      {/* Jump links: outside the hero so the bar can stick for the whole page */}
      <nav className="sp-jump" aria-label="On this page" ref={navRef}>
        <div className="sp-jump__scroller" ref={scrollerRef}>
          <ul className="sp-jump__list" role="list">
            {data.sections.map((s) => (
              <li key={s.id}>
                <Link
                  to={{ search: location.search, hash: `#${s.id}` }}
                  replace
                  preventScrollReset
                  className="sp-jump__link"
                  aria-current={activeId === s.id ? 'location' : undefined}
                >
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Sections */}
      {data.sections.map((s, index) => (
        <section
          id={s.id}
          key={s.id}
          tabIndex={-1}
          aria-labelledby={`${s.id}-title`}
          className={`sp-section${index % 2 === 1 ? ' sp-section--tint' : ''}`}
        >
          <div className="container">
            <div className="sp-head sp-reveal">
              <h2 id={`${s.id}-title`}>{s.title}</h2>
              {s.heading && <p className="sp-head__heading">{s.heading}</p>}
              {s.text && <p className="sp-head__text">{s.text}</p>}
            </div>

            {s.items?.length > 0 && (
              <ul className="sp-list" role="list">
                {s.items.map((item) => (
                  <li className="sp-reveal" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            )}

            {s.groups?.length > 0 && (
              <div className="sp-groups">
                {s.groups.map((g) => (
                  <article className="sp-group sp-reveal" key={g.title}>
                    <h3>{g.title}</h3>
                    {g.text && <p>{g.text}</p>}
                    {g.items?.length > 0 && (
                      <ul className="sp-group__list" role="list">
                        {g.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            )}

            {s.note && (
              <p className="sp-note sp-reveal" role="note">
                {s.note}
              </p>
            )}
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="sp-cta" aria-labelledby="sp-cta-title">
        <div className="container">
          <div className="sp-cta__inner sp-reveal">
            <h2 id="sp-cta-title">{data.cta.title}</h2>
            <p>{data.cta.text}</p>
            <Link to="/contact" className="sp-btn">
              {data.cta.button}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
