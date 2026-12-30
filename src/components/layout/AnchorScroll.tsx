import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router';

export function AnchorScroll() {
  const location = useLocation();
  const previous = useRef({ path: '', top: 0 });

  useLayoutEffect(() => {
    const { path, top } = previous.current;
    if (path === location.pathname && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const target = scrollY;
      scrollTo({ top, behavior: 'instant' });
      scrollTo({ top: target, behavior: 'smooth' });
    }
    return () => {
      previous.current = { path: location.pathname, top: scrollY };
    };
  }, [location]);

  return null;
}
