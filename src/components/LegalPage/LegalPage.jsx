import { Link } from 'react-router-dom';
import './LegalPage.css';

export default function LegalPage({ data }) {
  const { eyebrow, title, intro, lastUpdated, draftNotice, sections } = data;

  return (
    <div className="lg-page">
      <header className="lg-hero">
        <div className="container lg-hero__inner">
          <p className="lg-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lastUpdated && (
            <p className="lg-updated">Last updated: {lastUpdated}</p>
          )}
        </div>
      </header>

      <div className="container lg-body">
        {draftNotice && (
          <p className="lg-draft" role="note">
            {draftNotice}
          </p>
        )}

        <p className="lg-intro">{intro}</p>

        {sections.length > 4 && (
          <nav className="lg-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`}>{s.title}</a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {sections.map((s, i) => (
          <section className="lg-section" id={s.id} key={s.id}>
            <h2>
              {i + 1}. {s.title}
            </h2>
            {s.paragraphs &&
              s.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            {s.items && s.items.length > 0 && (
              <ul className="lg-list">
                {s.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {s.note && <p className="lg-note">{s.note}</p>}
          </section>
        ))}

        <p className="lg-footer">
          Questions? <Link to="/contact">Contact us</Link>.
        </p>
      </div>
    </div>
  );
}