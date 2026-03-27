import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from '../../header/ui/icons/HeaderIcons';
import { useFooter } from '../model/hooks/useFooter';
import { useCatalogCategories } from '@/features/catalog-categories';
import { ContactRequestForm } from '@/features/contact-requests';

const Footer = memo(() => {
  const { currentYear, quickLinks, legalLinks, companyDescription, companyDetails, contacts } = useFooter();
  const { categories } = useCatalogCategories();

  return (
    <footer className="w-full bg-white border-t border-accent-sage overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 text-center lg:text-left">
          {/* О компании + лого */}
          <div>
            <div className="flex justify-center lg:justify-start mb-4">
              <Logo />
            </div>
            <p className="text-gray-600 text-sm leading-relaxed mb-2">
              {companyDescription}
            </p>
            <p className="text-gray-500 text-sm">
              {companyDetails}
            </p>
          </div>

          {/* Навигация */}
          <div>
            <h3 className="font-semibold text-gray-900 text-base mb-4">Навигация</h3>
            <nav className="space-y-3">
              {quickLinks.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block text-gray-600 hover:text-accent-sage transition-colors text-sm"
                >
                  {item.label}
                </Link>
              ))}
              {categories.map((category) => (
                <Link
                  key={category.slug}
                  to={`/catalog/${category.slug}`}
                  className="block text-gray-600 hover:text-accent-sage transition-colors text-sm"
                >
                  {category.name}
                </Link>
              ))}
              <Link
                to="/cart"
                className="block text-gray-600 hover:text-accent-sage transition-colors text-sm"
              >
                Корзина
              </Link>
            </nav>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="font-semibold text-gray-900 text-base mb-4">Контакты</h3>
            <div className="space-y-2 text-sm text-gray-600">
              <p>{contacts.phonePrimary}</p>
              <p>{contacts.phoneSecondary}</p>
              <p>{contacts.email}</p>
              <p className="text-gray-500 pt-2">{contacts.address}</p>
              <p className="text-gray-500">{contacts.schedule}</p>
            </div>
          </div>

          <div>
            <ContactRequestForm />
          </div>
        </div>

        {/* Нижняя полоса */}
        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {currentYear} Мебелитто. Все права защищены.</p>
          <div className="flex flex-wrap justify-center gap-6">
            {legalLinks.map((item) => (
              <Link key={item.label} to={item.to} className="hover:text-accent-sage transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
