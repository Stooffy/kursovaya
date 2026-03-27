import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SCROLL_RETRY_DELAY_MS = 80;
const SCROLL_RETRY_COUNT = 10;

export const ScrollToHash = () => {
  const { hash, pathname, search } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      return;
    }

    const id = decodeURIComponent(hash.replace('#', ''));
    let attempts = 0;

    const tryScroll = () => {
      const element = document.getElementById(id);

      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }

      if (attempts < SCROLL_RETRY_COUNT) {
        attempts += 1;
        window.setTimeout(tryScroll, SCROLL_RETRY_DELAY_MS);
      }
    };

    window.requestAnimationFrame(tryScroll);
  }, [hash, pathname, search]);

  return null;
};
