import "./HeroBanner.css";

export default function HeroBanner({ eyebrow, title, text, image, imagePosition = "center", children }) {
  return (
    <section className="hb">
      <div className="hb__content">
        {eyebrow && <p className="hb__eyebrow">{eyebrow}</p>}
        <h1 className="hb__title">{title}</h1>
        {text && <p className="hb__text">{text}</p>}
        {children}
      </div>

      <div className="hb__visual" aria-hidden="true">
        <img src={image} alt="" style={{ objectPosition: imagePosition }} />
      </div>
    </section>
  );
}