import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import type { HeaderLinkItem } from '../model/constants';

interface MobileMenuProps {
  isVisible: boolean;
  isAnimating: boolean;
  links: HeaderLinkItem[];
  telegramUrl: string;
  onClose: () => void;
}

const MobileMenu = ({ isVisible, isAnimating, links, telegramUrl, onClose }: MobileMenuProps) => {
  if (!isVisible) {
    return null;
  }

  return createPortal(
    <>
      <div
        className={`md:hidden fixed inset-0 bg-black transition-opacity duration-300 z-40 ${isAnimating ? 'opacity-50' : 'opacity-0'}`}
        onClick={onClose}
      />

      <div
        className={`md:hidden fixed inset-0 bg-white z-50 flex flex-col transition-transform duration-300 ease-out ${isAnimating ? 'transform translate-x-0' : 'transform translate-x-full'}`}
      >
        <header className="px-[5%] py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="text-3xl font-black text-black tracking-tight" onClick={onClose}>Мебелитто</Link>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full" aria-label="Закрыть меню">✕</button>
          </div>
        </header>

        <main className="flex-1 px-[5%] overflow-y-auto py-6">
          <nav className="flex flex-col gap-2">
            {links.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="py-4 px-6 text-black font-bold text-xl border-b border-gray-200 hover:bg-gray-100 transition-colors"
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
            <a
              href={telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 px-6 text-black font-bold text-xl hover:bg-gray-100 transition-colors"
              onClick={onClose}
            >
              Телеграм
            </a>
          </nav>
        </main>
      </div>
    </>,
    document.body
  );
};

export default MobileMenu;
