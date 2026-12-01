import React from "react";
import "./Hero.css";

const Hero = ({
  tagline,
  title,
  text,
  image,
  alt = "",
  imagePosition = "center",
  children,
}) => {
  return (
    <section className="heroo" aria-labelledby="heroo-title">
      <div className="heroo__content">
        {tagline && <p className="heroo__tagline">{tagline}</p>}

        <h1 className="heroo__title" id="heroo-title">
          {title}
        </h1>

        {text && <p className="heroo__text">{text}</p>}

        {children && <div className="heroo__actions">{children}</div>}
      </div>

      <div className="heroo__media">
        <span className="heroo__ring" aria-hidden="true" />
        <img
          src={image}
          alt={alt}
          className="heroo__image"
          style={{ objectPosition: imagePosition }}
          decoding="async"
        />
      </div>
    </section>
  );
}

export default Hero;