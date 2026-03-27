import { ReviewCard, reviewTestimonials } from '@/entities';
import {
  REVIEWS_CARD_BG_CLASSES,
  REVIEWS_PER_PAGE,
  useReviewsSlider,
} from '@/features/reviews-slider';

export const ReviewsSection = () => {
  const { currentSlide, setCurrentSlide, totalSlides, goPrev, goNext } = useReviewsSlider();

  return (
    <section id="reviews" className="py-20 md:py-24 border-b border-gray-100 overflow-hidden scroll-mt-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Что говорят клиенты
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Реальные отзывы о мебели и сервисе Мебелитто
          </p>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                <div
                  key={slideIndex}
                  className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 gap-8 px-1"
                >
                  {reviewTestimonials
                    .slice(slideIndex * REVIEWS_PER_PAGE, slideIndex * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE)
                    .map((testimonial, i) => (
                      <ReviewCard
                        key={testimonial.id}
                        testimonial={testimonial}
                        bgClass={
                          REVIEWS_CARD_BG_CLASSES[
                          (slideIndex * REVIEWS_PER_PAGE + i) % REVIEWS_CARD_BG_CLASSES.length
                          ]
                        }
                      />
                    ))}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Предыдущие отзывы"
              className="w-11 h-11 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-accent-sage hover:text-accent-sage hover:bg-accent-sage/10 hover:shadow-sm transition-all duration-200 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <div className="flex items-center gap-2">
              {Array.from({ length: totalSlides }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`Отзывы, страница ${i + 1}`}
                  aria-current={i === currentSlide ? 'true' : undefined}
                  className={`
                    h-2 rounded-full transition-all duration-300 ease-out
                    ${i === currentSlide
                      ? 'w-8 bg-accent-sage shadow-sm'
                      : 'w-2 bg-gray-300 hover:bg-gray-400 hover:w-2.5'
                    }
                  `}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={goNext}
              aria-label="Следующие отзывы"
              className="w-11 h-11 rounded-full border-2 border-gray-200 bg-white flex items-center justify-center text-gray-500 hover:border-accent-sage hover:text-accent-sage hover:bg-accent-sage/10 hover:shadow-sm transition-all duration-200 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
