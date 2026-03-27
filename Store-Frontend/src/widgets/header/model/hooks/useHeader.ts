import { useCallback, useEffect, useState } from 'react';
import {
  HEADER_NAV_LINKS,
  HEADER_TELEGRAM_URL,
  MOBILE_MENU_ANIMATION_DELAY_MS,
  MOBILE_MENU_CLOSE_DURATION_MS,
} from '../constants';

export const useHeader = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobileMenuVisible, setIsMobileMenuVisible] = useState(false);
  const [isMobileMenuAnimating, setIsMobileMenuAnimating] = useState(false);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      setIsMobileMenuVisible(true);
      document.body.style.overflow = 'hidden';
      const openTimer = window.setTimeout(
        () => setIsMobileMenuAnimating(true),
        MOBILE_MENU_ANIMATION_DELAY_MS,
      );

      return () => window.clearTimeout(openTimer);
    }

    setIsMobileMenuAnimating(false);
    document.body.style.overflow = 'unset';
    const closeTimer = window.setTimeout(
      () => setIsMobileMenuVisible(false),
      MOBILE_MENU_CLOSE_DURATION_MS,
    );

    return () => window.clearTimeout(closeTimer);
  }, [mobileMenuOpen]);

  useEffect(() => {
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  return {
    mobileMenuOpen,
    isMobileMenuVisible,
    isMobileMenuAnimating,
    navLinks: HEADER_NAV_LINKS,
    telegramUrl: HEADER_TELEGRAM_URL,
    toggleMobileMenu,
    closeMobileMenu,
  };
};
