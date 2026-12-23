import { Link, useParams } from 'react-router-dom';
import { MedicineCard } from '../components/MedicineCard';
import { useShoppingList } from '../context/ShoppingListContext';
import { mockMedicines } from '../data/mockMedicines';

export function MedicineDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { shoppingIds, addToShoppingList } = useShoppingList();

  const medicine = mockMedicines.find((item) => item.id === id);

  if (!medicine) {
    return (
      <section className="page-card">
        <h2>Препарат не найден</h2>
        <p className="page-desc">Позиция с идентификатором «{id}» отсутствует в справочнике.</p>
        <Link to="/medicines" className="btn-secondary">
          ← Вернуться к списку препаратов
        </Link>
      </section>
    );
  }

  return (
    <section className="page-card">
      <h2>Карточка препарата</h2>
      <div className="detail-meta">
        <p><strong>Дата покупки:</strong> {medicine.purchaseDate}</p>
        <p><strong>Срок годности:</strong> {medicine.expiryDate}</p>
      </div>

      <MedicineCard
        medicine={medicine}
        isAdded={shoppingIds.includes(medicine.id)}
        onAdd={addToShoppingList}
        showDetailsLink={false}
      />

      <div style={{ marginTop: '16px' }}>
        <Link to="/medicines" className="btn-secondary">
          ← Назад в каталог
        </Link>
      </div>
    </section>
  );
}
