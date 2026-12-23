import { createContext, useContext, useState, type ReactNode } from 'react';

interface ShoppingListContextValue {
  shoppingIds: string[];
  addToShoppingList: (id: string) => void;
  removeFromShoppingList: (id: string) => void;
}

const ShoppingListContext = createContext<ShoppingListContextValue | null>(null);

export function ShoppingListProvider({ children }: { children: ReactNode }) {
  const [shoppingIds, setShoppingIds] = useState<string[]>([]);

  const addToShoppingList = (id: string) => {
    setShoppingIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const removeFromShoppingList = (id: string) => {
    setShoppingIds((prev) => prev.filter((itemId) => itemId !== id));
  };

  return (
    <ShoppingListContext.Provider
      value={{ shoppingIds, addToShoppingList, removeFromShoppingList }}
    >
      {children}
    </ShoppingListContext.Provider>
  );
}

export function useShoppingList() {
  const context = useContext(ShoppingListContext);
  if (!context) {
    throw new Error('useShoppingList должен использоваться внутри ShoppingListProvider');
  }
  return context;
}
