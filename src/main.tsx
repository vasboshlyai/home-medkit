import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ShoppingListProvider } from './context/ShoppingListContext.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ShoppingListProvider>
      <App />
    </ShoppingListProvider>
  </StrictMode>
);
