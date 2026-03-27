import { Link } from 'react-router-dom';
import { Aurora } from '@/shared/ui/Aurora';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=85';

export const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden min-h-[85vh] md:min-h-[90vh] flex items-center">
      {/* Фон: белый + переливающаяся аврора в цветах сайта */}
      <div className="absolute inset-0 bg-white" />
      <div className="absolute inset-0 pointer-events-none">
        <Aurora
          colorStops={['#e8a6b3', '#d8cdd4', '#95cbd0']}
          blend={0.35}
          amplitude={0.6}
          speed={1.2}
          className="w-full h-full"
        />
      </div>
      {/* Тонкий паттерн */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, #1f2937 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Левая колонка: текст */}
          <div className="max-w-xl">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.25rem] font-semibold text-gray-900 tracking-tight leading-[1.1] mb-6">
              Мебель для дома,<br></br> в которую приятно возвращаться
            </h1>
            <p className="text-lg md:text-xl text-gray-600 leading-snug mb-8">
              Шкафы, комоды и тумбы с доставкой.<br></br> Подбираем под ваш интерьер и бюджет.
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-accent-pink text-gray-900 font-semibold text-base hover:opacity-90 transition-all duration-200"
              style={{ boxShadow: '-6px 6px 20px -4px rgba(0, 0, 0, 0.12)' }}
            >
              Смотреть коллекции
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            {/* Мини-блок доверия */}
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-gray-500">
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-sage shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
                Доставка
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-sage shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                Гарантия
              </span>
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5 text-accent-sage shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Консультация
              </span>
            </div>
          </div>

          {/* Правая колонка: изображение */}
          <div className="relative hidden lg:block">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-accent-sage/40 to-accent-pink/20 rounded-3xl blur-2xl" />
              {/* Розовый круг в правом нижнем углу картинки */}
              <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent-pink/75 blur-3xl pointer-events-none" />
              <div
                className="relative rounded-2xl overflow-hidden aspect-[4/3] max-h-[480px]"
                style={{ boxShadow: '-6px 6px 20px -4px rgba(0, 0, 0, 0.12)' }}
              >
                <img
                  src={HERO_IMAGE}
                  alt="Интерьер с мебелью"
                  className="w-full h-full object-cover"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
              {/* Декоративная плашка поверх угла */}
              <div
                className="absolute -bottom-4 -left-4 bg-white/95 backdrop-blur rounded-xl border border-gray-100 px-5 py-3 flex items-center gap-3"
                style={{ boxShadow: '-8px 8px 24px -2px rgba(0, 0, 0, 0.2)' }}
              >
                <div className="w-12 h-12 rounded-full bg-accent-pink flex items-center justify-center">
                  <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Поможем подобрать</p>
                  <p className="text-xs text-gray-500">Под ваш интерьер</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
