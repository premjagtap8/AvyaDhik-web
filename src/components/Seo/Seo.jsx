import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_NAME, defaultSeo, seoByPath } from '../../data/seo';

// Find a <meta> tag in <head> (or create it) and set its content
function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export default function Seo() {
  const { pathname } = useLocation();

  useEffect(() => {
    // '/about/' and '/about' should match the same entry
    const path = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
    const seo = seoByPath[path] || defaultSeo;

    document.title = seo.title;
    setMeta('name', 'description', seo.description);

    // Open Graph (used by link previews)
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:title', seo.title);
    setMeta('property', 'og:description', seo.description);
  }, [pathname]);

  return null;
}