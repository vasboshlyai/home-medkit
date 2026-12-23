import { Link } from 'react-router-dom';
import { useShoppingList } from '../context/ShoppingListContext';
import { mockMedicines } from '../data/mockMedicines';

export function ShoppingListPage() {
  const { shoppingIds, removeFromShoppingList } = useShoppingList();

  const selectedMedicines = mockMedicines.filter((item) => shoppingIds.includes(item.id));

  return (
    <section className="page-card">
      <h2>Список покупок в аптеку ({selectedMedicines.length})</h2>
      <p className="page-desc">
        Препараты, которые нужно докупить или обновить в домашней аптечке.
      </p>

      {selectedMedicines.length === 0 ? (
        <p className="empty-state">Список покупок пуст.</p>
      ) : (
        <ul className="links-list" style={{ marginBottom: '20px' }}>
          {selectedMedicines.map((item) => (
            <li key={item.id} className="shopping-row">
              <div>
                <strong>{item.name}</strong> ({item.category}, текущий остаток: {item.quantity}{' '}
                {item.unit})
              </div>
              <button
                type="button"
                className="btn-danger"
                onClick={() => removeFromShoppingList(item.id)}
              >
                Удалить
              </button>
            </li>
          ))}
        </ul>
      )}

      <Link to="/medicines" className="btn-secondary">
        ← Перейти в каталог препаратов
      </Link>
    </section>
  );
}
