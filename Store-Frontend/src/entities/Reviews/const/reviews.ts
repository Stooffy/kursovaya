import { FaUser, FaUserGraduate, FaUserTie } from 'react-icons/fa';
import type { IconType } from 'react-icons';

export const reviewIcons = {
  user: FaUser,
  userTie: FaUserTie,
  userGraduate: FaUserGraduate,
} satisfies Record<string, IconType>;

export type ReviewAvatarKey = keyof typeof reviewIcons;

export interface ReviewItem {
  id: number;
  name: string;
  rating: number;
  text: string;
  avatar: ReviewAvatarKey;
}

export const reviewTestimonials: ReviewItem[] = [
  {
    id: 1,
    name: 'Александр',
    rating: 5,
    text: 'Заказывал комод в прихожую. Собрали, привезли, качество отличное. Рекомендую.',
    avatar: 'userTie',
  },
  {
    id: 2,
    name: 'Мария',
    rating: 5,
    text: 'Купила тумбу под ТВ — ровно то, что на фото. Доставка быстрая, упаковано аккуратно.',
    avatar: 'user',
  },
  {
    id: 3,
    name: 'Дмитрий',
    rating: 4,
    text: 'Хороший выбор шкафов. Хотелось бы больше вариантов по цвету фасада.',
    avatar: 'userGraduate',
  },
  {
    id: 4,
    name: 'Елена',
    rating: 5,
    text: 'Заказывали шкаф-купе в спальню. Выезжали на замеры, помогли с выбором материала. Очень довольны результатом.',
    avatar: 'user',
  },
  {
    id: 5,
    name: 'Игорь',
    rating: 5,
    text: 'Тумба в ванную — идеально вписалась. Качество сборки на высоте, ничего не скрипит.',
    avatar: 'userTie',
  },
  {
    id: 6,
    name: 'Ольга',
    rating: 4,
    text: 'Комод приехал без царапин, упаковка надёжная. Консультант подсказал по размерам — всё сошлось.',
    avatar: 'userGraduate',
  },
  {
    id: 7,
    name: 'Андрей',
    rating: 5,
    text: 'Третий заказ уже. Шкаф, потом комод, теперь тумба у кровати. Всё ровно как в каталоге, сервис супер.',
    avatar: 'userTie',
  },
  {
    id: 8,
    name: 'Наталья',
    rating: 5,
    text: 'Долго выбирали детскую мебель. Помогли подобрать под наш размер комнаты. Ребёнок в восторге от нового шкафа.',
    avatar: 'user',
  },
  {
    id: 9,
    name: 'Сергей',
    rating: 4,
    text: 'Доставка в удобное время, сборщики аккуратные. Комод выглядит дороже, чем цена — приятно удивили.',
    avatar: 'userGraduate',
  },
  {
    id: 10,
    name: 'Татьяна',
    rating: 5,
    text: 'Искала недорогой, но симпатичный комод — нашла здесь. Фото соответствуют, цвет приятный, запаха нет.',
    avatar: 'user',
  },
  {
    id: 11,
    name: 'Михаил',
    rating: 5,
    text: 'Заказывал тумбу под раковину. Подогнали под нестандартный размер. Рекомендую тем, кому нужна мебель под заказ.',
    avatar: 'userTie',
  },
  {
    id: 12,
    name: 'Виктория',
    rating: 4,
    text: 'Шкаф пришёл в срок. Сборка заняла пару часов — всё понятно в инструкции. Довольна покупкой.',
    avatar: 'userGraduate',
  },
];
