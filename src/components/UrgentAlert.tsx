import type { MedicineItem, MedicineStatus } from '../types/medicine';

export interface EnrichedMedicine extends MedicineItem {
  status: MedicineStatus;
}

interface UrgentAlertProps {
  items: EnrichedMedicine[];
  statusLabels: Record<MedicineStatus, string>;
}

export function UrgentAlert({ items, statusLabels }: UrgentAlertProps) {
  if (items.length === 0) return null;

  return (
    <section className="alert-box">
      <h2>Требуют внимания ({items.length})</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <strong>{item.name}</strong> — {statusLabels[item.status]} (остаток: {item.quantity}{' '}
            {item.unit}, годен до {item.expiryDate})
          </li>
        ))}
      </ul>
    </section>
  );
}

