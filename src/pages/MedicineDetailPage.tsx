import { Link, useParams } from 'react-router-dom';
import { mockMedicines } from '../data/mockMedicines';

export function MedicineDetailPage() {
  const { id } = useParams<{ id: string }>();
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
      <h2>{medicine.name}</h2>
      <p className="page-desc">
        Подробная карточка препарата. Здесь будут отображаться инструкция по применению и кнопки
        быстрого списания дозы после приёма.
      </p>
      <div className="detail-meta">
        <p><strong>Категория:</strong> {medicine.category}</p>
        <p><strong>Место хранения:</strong> {medicine.storagePlace}</p>
        <p><strong>Остаток:</strong> {medicine.quantity} {medicine.unit}</p>
        <p><strong>Срок годности:</strong> {medicine.expiryDate}</p>
      </div>
      <Link to="/medicines" className="btn-secondary">
        ← Назад в каталог
      </Link>
    </section>
  );
}
