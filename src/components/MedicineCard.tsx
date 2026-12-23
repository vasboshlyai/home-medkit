import { Link } from 'react-router-dom';
import type { MedicineItem } from '../types/medicine';

interface MedicineCardProps {
  medicine: MedicineItem;
  isAdded: boolean;
  onAdd: (id: string) => void;
  showDetailsLink?: boolean;
}

export function MedicineCard({
  medicine,
  isAdded,
  onAdd,
  showDetailsLink = true,
}: MedicineCardProps) {
  return (
    <article className="med-card-item">
      <div className="med-card-top">
        <div>
          <h3>{medicine.name}</h3>
          <p className="med-card-meta">
            {medicine.category} • {medicine.storagePlace} • Остаток:{' '}
            <strong>
              {medicine.quantity} {medicine.unit}
            </strong>
          </p>
        </div>
        {medicine.isPrescription && <span className="rx-tag">Рецепт</span>}
      </div>

      <p className="page-desc">{medicine.description}</p>

      <div className="card-actions">
        <button
          type="button"
          className={isAdded ? 'btn-secondary' : 'btn-primary'}
          onClick={() => onAdd(medicine.id)}
          disabled={isAdded}
        >
          {isAdded ? 'В списке покупок ✓' : '+ В список покупок'}
        </button>

        {showDetailsLink && (
          <Link to={`/medicines/${medicine.id}`} className="btn-secondary">
            Открыть карточку
          </Link>
        )}
      </div>
    </article>
  );
}
