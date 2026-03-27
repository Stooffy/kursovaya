import { Link } from 'react-router-dom';
import { useCartCount } from '@/features/cart-products';

export const CartIcon = () => {
  const cartCount = useCartCount();

  return (
    <Link to="/cart" className="relative hover:text-gray-600 transition-colors" title="Корзина">
      <img
        src="https://cdn-icons-png.flaticon.com/512/263/263142.png"
        alt="Корзина"
        className="w-6 h-6 object-contain"
        loading="lazy"
      />
      {cartCount > 0 ? (
        <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1 rounded-full bg-accent-pink text-[11px] leading-5 text-center font-bold text-gray-900">
          {cartCount}
        </span>
      ) : null}
    </Link>
  );
};


export const Logo = () => {
  return (
    <Link to="/" className="flex items-center gap-1">
      <span className="text-3xl md:text-3xl font-black text-black tracking-tight select-none">Мебелитто</span>
    </Link>
  );
};
