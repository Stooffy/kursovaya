import { Navigate, Route, Routes } from 'react-router-dom';
import { CatalogPage, CartPage, CategoryCatalogPage, HomePage, ProductPage } from '@/pages';

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/catalog" element={<CatalogPage />} />
    <Route path="/catalog/:categorySlug" element={<CategoryCatalogPage />} />
    <Route path="/product/:id" element={<ProductPage />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
