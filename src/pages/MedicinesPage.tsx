import { Link } from 'react-router-dom';
import { MedicineCard } from '../components/MedicineCard';
import { useShoppingList } from '../context/ShoppingListContext';
import { mockMedicines } from '../data/mockMedicines';

export function MedicinesPage() {
  const { shoppingIds, addToShoppingList } = useShoppingList();

  return (
    <section className="page-card">
      <div className="page-title-row">
        <h2>Все препараты</h2>
        <Link to="/medicines/new" className="btn-primary">
          + Добавить препарат
        </Link>
      </div>
      <p className="page-desc">
        Полный каталог домашней аптечки. Добавляйте заканчивающиеся средства в список покупок или
        открывайте карточку препарата.
      </p>

      <div className="cards-stack">
        {mockMedicines.map((item) => (
          <MedicineCard
            key={item.id}
            medicine={item}
            isAdded={shoppingIds.includes(item.id)}
            onAdd={addToShoppingList}
          />
        ))}
      </div>
    </section>
  );
}
