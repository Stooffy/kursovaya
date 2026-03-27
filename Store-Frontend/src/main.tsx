import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryProvider } from '@/app/providers/QueryProvider';
import { ScrollToHash } from '@/app/providers/ScrollToHash';
import App from '@/App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryProvider>
      <BrowserRouter>
        <ScrollToHash />
        <App />
      </BrowserRouter>
    </QueryProvider>
  </StrictMode>
);
