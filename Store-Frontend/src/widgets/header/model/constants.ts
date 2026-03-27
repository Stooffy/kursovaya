export interface HeaderLinkItem {
  to: string;
  label: string;
}

export const HEADER_NAV_LINKS: HeaderLinkItem[] = [
  { to: '/', label: 'Главная' },
  { to: '/#about-company', label: 'О компании' },
  { to: '/catalog', label: 'Каталог' },
  { to: '/#reviews', label: 'Отзывы' },
  { to: '/cart', label: 'Корзина' },
];

export const HEADER_TELEGRAM_URL = 'https://t.me/your_username';

export const MOBILE_MENU_ANIMATION_DELAY_MS = 10;
export const MOBILE_MENU_CLOSE_DURATION_MS = 300;
