import { useState, useEffect } from 'react';

const ABOUT_IMAGES = [
  'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80',
  'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80',
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80',
];

export const AboutSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((s) => (s >= ABOUT_IMAGES.length - 1 ? 0 : s + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about-company" className="py-16 md:py-24 border-b border-gray-100 bg-white scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1 pl-0 lg:pl-8 lg:border-l-4 border-accent-sage">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-6">
              О компании
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              <strong className="text-gray-900">Мебелитто</strong> — мы помогаем обустраивать дома: подбираем шкафы, комоды и тумбы под ваш интерьер. Работаем с проверенными производителями, поэтому даём честные описания и размеры.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Удобная доставка и сборка, помощь с выбором по габаритам и материалам. Если нужна консультация — напишите нам, подскажем по каталогу.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="relative rounded-2xl overflow-hidden shadow-xl shadow-gray-200/50 aspect-[4/3] bg-gray-100">
              <div
                className="flex h-full transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {ABOUT_IMAGES.map((url, i) => (
                  <img
                    key={url}
                    src={url}
                    alt={`Интерьер с мебелью ${i + 1}`}
                    className="w-full flex-shrink-0 object-cover"
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                ))}
              </div>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {ABOUT_IMAGES.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setCurrentSlide(i)}
                    aria-label={`Фото ${i + 1}`}
                    className={`w-2.5 h-2.5 rounded-full transition-colors ${
                      i === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
