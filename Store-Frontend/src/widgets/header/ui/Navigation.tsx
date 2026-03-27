import { CartIcon } from './icons/HeaderIcons';

const Navigation = () => {
  return (
    <div className="flex items-center text-gray-900 gap-[6vw] md:gap-[2vw] text-lg md:text-base">
      <CartIcon />
    </div>
  );
};

export default Navigation;
