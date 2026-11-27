import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // Keep in-page jumps (like #section links) working
    if (hash) return;
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return null;
}