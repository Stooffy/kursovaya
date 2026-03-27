import { Link } from 'react-router-dom';
import { CartItemsList } from '@/features/cart-products';
import { CheckoutOrderForm } from '@/features/order-checkout';

export const CartPage = () => {

  return (
    <section className="min-h-screen max-w-7xl mx-auto px-4 py-10 md:py-12">
      <div className="mb-8">
        <Link
          to="/catalog"
          className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-700 hover:bg-gray-50"
        >
          ← Вернуться в каталог
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2">
          <CartItemsList />
        </div>
        <div className="lg:col-span-1">
          <CheckoutOrderForm />
        </div>
      </div>
    </section>
  );
};
