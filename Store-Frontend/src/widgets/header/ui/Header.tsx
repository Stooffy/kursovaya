import { memo } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './Navigation';
import MobileMenu from './MobileMenu';
import { useHeader } from '../model/hooks/useHeader';
import { Logo, CartIcon } from './icons/HeaderIcons';

const Header = memo(() => {
  const {
    mobileMenuOpen,
    isMobileMenuVisible,
    isMobileMenuAnimating,
    navLinks,
    telegramUrl,
    toggleMobileMenu,
    closeMobileMenu,
  } = useHeader();

  return (
    <>
      <header className="w-full bg-white/95 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50 h-[10vh] min-h-[56px]">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between h-full px-4">
          {/* Логотип + навигация + поиск */}
          <div className="hidden md:flex items-center gap-10 flex-1 min-w-0">
            <span className="font-black text-xl md:text-lg text-black tracking-tight select-none flex-shrink-0">
              <Logo />
            </span>
            <nav className="flex items-center gap-2 flex-shrink-0">
              <Link
                to="/catalog"
                className="group px-6 py-2.5 rounded-full bg-accent-pink text-gray-900 font-semibold hover:opacity-90 hover:shadow-md hover:shadow-accent-pink/25 transition-all duration-200 flex items-center gap-2"
              >
                Каталог
                <svg className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                to="/#about-company"
                className="group px-4 py-2.5 rounded-full text-gray-600 font-medium hover:text-gray-900 hover:bg-gray-100/80 transition-all duration-200"
              >
                О компании
              </Link>
              <Link
                to="/#reviews"
                className="group px-4 py-2.5 rounded-full text-gray-600 font-medium hover:text-gray-900 hover:bg-gray-100/80 transition-all duration-200"
              >
                Отзывы
              </Link>
            </nav>
            <div className="flex-1 max-w-xs">
              <div className="relative">
                <input
                  type="search"
                  placeholder="Поиск..."
                  className="w-full pl-10 pr-4 py-2 rounded-full border-2 border-accent-pink/40 bg-gray-50/80 text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:border-accent-pink focus:ring-2 focus:ring-accent-pink/25 focus:bg-white transition-all"
                />
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Логотип (mobile) */}
          <div className="md:hidden flex-shrink-0">
            <span className="font-black text-xl text-black tracking-tight select-none">
              <Logo />
            </span>
          </div>

          {/* Корзина (desktop) */}
          <div className="hidden md:flex items-center flex-shrink-0">
            <Navigation />
          </div>

          {/* Корзина и бургер (mobile) */}
          <div className="md:hidden flex items-center gap-1">
            <CartIcon />
            <button
              className="p-2 -mr-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={toggleMobileMenu}
              aria-label="Открыть меню"
            >
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="4" y1="6" x2="20" y2="6" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="18" x2="20" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* MobileMenu с плавной анимацией */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-300 ${mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      >
        <MobileMenu
          isVisible={isMobileMenuVisible}
          isAnimating={isMobileMenuAnimating}
          links={navLinks}
          telegramUrl={telegramUrl}
          onClose={closeMobileMenu}
        />
      </div>
    </>
  );
});

export default Header;
