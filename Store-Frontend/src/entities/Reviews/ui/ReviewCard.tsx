import { FaStar } from 'react-icons/fa';
import { reviewIcons } from '../const/reviews';
import type { ReviewItem } from '../const/reviews';

interface ReviewCardProps {
  testimonial: ReviewItem;
  bgClass: string;
}

export const ReviewCard = ({ testimonial, bgClass }: ReviewCardProps) => {
  const AvatarIcon = reviewIcons[testimonial.avatar];

  return (
    <article className="group h-full">
      <div
        className={`relative ${bgClass} rounded-2xl border border-gray-200 p-8 transition-all duration-300 h-full flex flex-col hover:border-accent-sage hover:shadow-lg hover:shadow-accent-sage/10 overflow-hidden`}
      >
        <span
          className="absolute top-6 right-6 text-8xl font-serif leading-none text-accent-sage/20 select-none"
          aria-hidden
        >
          "
        </span>
        <div className="flex gap-0.5 mb-5" aria-label={`Оценка: ${testimonial.rating} из 5`}>
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar
              key={i + 1}
              className={`w-5 h-5 transition-colors ${
                i + 1 <= testimonial.rating ? 'text-accent-pink' : 'text-gray-200'
              }`}
            />
          ))}
        </div>
        <blockquote className="relative flex-grow mb-8">
          <p className="text-base md:text-lg text-gray-700 leading-relaxed font-light pr-6">
            {testimonial.text}
          </p>
        </blockquote>
        <footer className="flex items-center mt-auto pt-6 border-t border-gray-100">
          <div className="w-14 h-14 rounded-full bg-accent-sage/25 flex items-center justify-center shrink-0 ring-2 ring-white shadow-sm">
            {AvatarIcon && <AvatarIcon className="w-7 h-7 text-accent-sage" />}
          </div>
          <div className="ml-4 min-w-0">
            <cite className="not-italic font-semibold text-gray-900 text-base block">{testimonial.name}</cite>
            <p className="text-sm text-gray-500 font-light">Покупатель</p>
          </div>
        </footer>
      </div>
    </article>
  );
};
