export interface FooterLinkItem {
  to: string;
  label: string;
}

export const FOOTER_QUICK_LINKS: FooterLinkItem[] = [
  { to: '/', label: 'Главная' },
];

export const FOOTER_LEGAL_LINKS: FooterLinkItem[] = [
  { to: '#', label: 'Пользовательское соглашение' },
  { to: '#', label: 'Политика конфиденциальности' },
  { to: '#', label: 'Реквизиты' },
];

export const FOOTER_COMPANY_DESCRIPTION =
  'Мебелитто — мебель для дома. Шкафы, комоды, тумбы с доставкой и сборкой.';
export const FOOTER_COMPANY_DETAILS = 'ИНН 7707123456 · ОГРН 1157746123456';

export const FOOTER_CONTACTS = {
  phonePrimary: '+7 (495) 123-45-67',
  phoneSecondary: '+7 (800) 100-22-33',
  email: 'info@mebelitto.ru',
  address: 'г. Москва, ул. Примерная, д. 1',
  schedule: 'Пн–Пт: 9:00–19:00',
};
