import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import './index.css';
import './compat.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60 * 1000 },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <App />
            <Toaster
              position="top-right"
              toastOptions={{
                style: {
                  background: 'var(--surface-2, #131b24)',
                  color: 'var(--text-primary, #f0f6fc)',
                  border: '1px solid var(--border, rgba(255,255,255,0.06))',
                  borderRadius: '10px',
                  fontSize: '14px',
                  fontFamily: 'Inter, -apple-system, sans-serif',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
                },
                success: { iconTheme: { primary: '#00d2be', secondary: '#000' } },
                error: { iconTheme: { primary: '#f85149', secondary: '#000' } },
              }}
            />
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);
