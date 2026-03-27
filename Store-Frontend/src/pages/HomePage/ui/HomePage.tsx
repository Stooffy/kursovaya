import { CatalogCategoriesGrid } from '@/features/catalog-categories';
import { HeroSection } from './HeroSection';
import { AboutSection } from './AboutSection';
import { BrightChangesSection } from './BrightChangesSection';
import { ReviewsSection } from './ReviewsSection';

export const HomePage = () => {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <div className="max-w-7xl mx-auto">
        <AboutSection />
        <section className="py-16 md:py-20 border-b border-gray-100 px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight mb-3">
              Категории
            </h2>
            <p className="text-gray-600 text-base md:text-lg">
              Выберите категорию мебели и перейдите в каталог
            </p>
          </div>
          <CatalogCategoriesGrid />
        </section>
        <BrightChangesSection />
        <ReviewsSection />
      </div>
    </div>
  );
};
